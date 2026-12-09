"use client";

import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";

type FileUploadStatus = "idle" | "done" | "error";
type FileUploadPhase =
  "idle" | "queued" | "uploading" | "processing" | "done" | "error";
type FileUploadRefusalReason = "type" | "size" | "count" | "invalid";
type FileUploadFailureReason = "transfer" | "canceled" | "unknown";
type FileUploadErrorReason = FileUploadRefusalReason | FileUploadFailureReason;
type FileUploadChangeReason =
  "add" | "replace" | "remove" | "clear" | "settle" | "reset" | "removed";
type FileUploadKind =
  | "image"
  | "video"
  | "audio"
  | "archive"
  | "spreadsheet"
  | "code"
  | "document"
  | "file";

// One row: settled facts only. Transfer state (queued, progress, canceling) lives in the
// component and is read through useFileUploadItem(). A held row may leave out a size not known.
interface FileUploadEntry<R = unknown> {
  id: string;
  file?: File;
  name: string;
  size?: number;
  type: string;
  previewUrl?: string;
  status: FileUploadStatus;
  error?: { reason: FileUploadErrorReason; message?: string };
  result?: R;
}

interface FileUploadChangeDetails {
  reason: FileUploadChangeReason;
  event: Event | undefined;
  ids: string[];
}

interface FileUploadRejection {
  file: File;
  reason: FileUploadRefusalReason;
  message: string;
}

// The limits as words take them: tokens of accept, a word per token, a formatted size.
interface FileUploadLimits {
  accept: string[];
  types: string[];
  maxSize: string | undefined;
  maxFiles: number | undefined;
}

interface FileUploadPosition {
  index: number;
  count: number;
}

interface FileUploadTransfer {
  signal: AbortSignal;
  attempt: number;
  onProgress: (fraction: number | null) => void;
  onProcessing: () => void;
}

interface FileUploadLabels {
  dropzone: string;
  choose: string;
  list: string;
  clear: string;
  hint: (limits: FileUploadLimits) => string;
  phase: Record<FileUploadPhase, string>;
  canceling: string;
  removing: string;
  checking: string;
  refusal: Record<FileUploadErrorReason, (limits: FileUploadLimits) => string>;
  reselect: string;
  required: string;
  busy: string;
  removeFailed: string;
  remove: (name: string, position: FileUploadPosition) => string;
  retry: (name: string, position: FileUploadPosition) => string;
  replace: (name: string, position: FileUploadPosition) => string;
  cancel: (name: string, position: FileUploadPosition) => string;
  progress: (name: string, position: FileUploadPosition) => string;
  progressText: (percent: number, locale: string) => string;
  announce: {
    added: (count: number) => string;
    refused: (refusals: { name: string; message: string }[]) => string;
    uploaded: (name: string) => string;
    failed: (name: string) => string;
    canceled: (name: string) => string;
    removed: (name: string) => string;
    cleared: (count: number) => string;
    removeFailed: (name: string) => string;
  };
  summary: {
    left: (count: number) => string;
    result: (done: number, failed: number) => string;
  };
}

type FileUploadLabelsInput = Partial<
  Omit<FileUploadLabels, "phase" | "refusal" | "announce" | "summary">
> & {
  phase?: Partial<FileUploadLabels["phase"]>;
  refusal?: Partial<FileUploadLabels["refusal"]>;
  announce?: Partial<FileUploadLabels["announce"]>;
  summary?: Partial<FileUploadLabels["summary"]>;
};

interface FileUploadCounts extends Record<FileUploadPhase, number> {
  refused: number;
  kept: number;
  total: number;
  // The failed rows retryFailed() would send now: they hold their File, and onUpload is given.
  retryable: number;
}

type FileUploadHeld<R> =
  | {
      value: readonly FileUploadEntry<R>[];
      defaultValue?: never;
      onValueChange?: (
        value: FileUploadEntry<R>[],
        details: FileUploadChangeDetails,
      ) => void;
    }
  | {
      value?: undefined;
      defaultValue?: readonly FileUploadEntry<R>[];
      onValueChange?: (
        value: FileUploadEntry<R>[],
        details: FileUploadChangeDetails,
      ) => void;
    };

type FileUploadProps<R = unknown> = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> &
  FileUploadHeld<R> & {
    accept?: string;
    maxSize?: number;
    maxFiles?: number;
    multiple?: boolean;
    validate?: (
      file: File,
      entries: readonly FileUploadEntry<R>[],
    ) => string | null;
    onReject?: (rejections: FileUploadRejection[]) => void;
    onUpload?: (
      entry: FileUploadEntry<R> & { file: File },
      transfer: FileUploadTransfer,
    ) => Promise<R>;
    onCheck?: (
      entry: FileUploadEntry<R>,
      options: { signal: AbortSignal },
    ) => Promise<{ result: R } | null>;
    onRemove?: (entry: FileUploadEntry<R>) => void | Promise<void>;
    onOrphan?: (entry: FileUploadEntry<R>, result: R) => void;
    onBusyChange?: (busy: boolean) => void;
    autoUpload?: boolean;
    concurrency?: number;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
    name?: string;
    form?: string;
    formValue?: (entry: FileUploadEntry<R>) => string;
    locale?: string;
    labels?: FileUploadLabelsInput;
  };

type FileUploadDropzoneProps = React.ComponentProps<typeof Empty>;

type FileUploadDropzoneHintProps = React.ComponentProps<
  typeof EmptyDescription
>;

type FileUploadTriggerProps = React.ComponentProps<typeof Button>;

type FileUploadListProps = Omit<React.ComponentProps<"ul">, "children"> & {
  children?: React.ReactNode | ((entry: FileUploadEntry) => React.ReactNode);
};

type FileUploadItemProps = Omit<
  React.ComponentProps<typeof Attachment>,
  "state"
> & {
  entry: FileUploadEntry;
};

type FileUploadItemPreviewProps = React.ComponentProps<
  typeof AttachmentMedia
> & {
  alt?: string;
};

// What useFileUploadPreview reads of a row.
type FileUploadPreviewSource = Pick<
  FileUploadEntry,
  "name" | "type" | "file" | "previewUrl"
>;

// enabled false makes no object URL and returns nothing.
interface FileUploadPreviewOptions {
  enabled?: boolean;
}

type FileUploadItemNameProps = React.ComponentProps<typeof AttachmentTitle>;

type FileUploadItemDescriptionProps = Omit<
  React.ComponentProps<typeof AttachmentDescription>,
  "id"
>;

type FileUploadItemProgressProps = Omit<
  React.ComponentProps<typeof Progress>,
  "value"
>;

type FileUploadItemActionProps = React.ComponentProps<typeof AttachmentAction>;

type FileUploadClearProps = React.ComponentProps<typeof Button>;

type FileUploadKindIconProps = Omit<
  React.ComponentProps<"span">,
  "children"
> & {
  kind?: FileUploadKind;
  file?: { name: string; type: string };
};

// What useFileUpload() returns: the rows, their tallies, and the actions a block wires.
interface FileUploadApi<R = unknown> {
  entries: readonly FileUploadEntry<R>[];
  counts: FileUploadCounts;
  keptBytes: number;
  busy: boolean;
  hasErrors: boolean;
  disabled: boolean;
  readOnly: boolean;
  locale: string;
  labels: FileUploadLabels;
  limits: FileUploadLimits;
  openPicker: () => void;
  addFiles: (files: Iterable<File> | ArrayLike<File>) => void;
  upload: (ids?: readonly string[]) => void;
  cancel: (id: string) => void;
  retry: (id: string) => void;
  retryFailed: () => void;
  remove: (id: string) => void;
  clear: () => void;
}

interface FileUploadItemState<R = unknown> {
  entry: FileUploadEntry<R>;
  phase: FileUploadPhase;
  progress: number | null;
  canceling: boolean;
  checking: boolean;
  removing: boolean;
  removeError: string | undefined;
  position: FileUploadPosition;
  descriptionId: string;
}

type FlightPhase = "queued" | "uploading" | "processing";

// One transfer attempt. Its callbacks hold the object and act only while it is the row's
// current flight, so a retried, removed or unmounted attempt changes nothing.
interface Flight {
  entry: FileUploadEntry;
  attempt: number;
  phase: FlightPhase;
  progress: number | null;
  // No progress said, by onProgress(null) or by a second of silence: the spinner's cue.
  indeterminate: boolean;
  canceling: boolean;
  confirmed: boolean;
  check: boolean;
  controller: AbortController | null;
  // An outcome that came while its row was asked to leave, held for the commit that decides.
  parked?: Outcome;
}

// A change the parent has yet to commit: its words and focus wait until its rows arrive or leave.
// focus lists the rows whose Remove may take it, in order, or names the first Trigger.
interface Notice {
  ids: string[];
  arrive: boolean;
  words: (changed: string[]) => string;
  first: string;
  focus: string[] | "trigger" | null;
  origin: Element | null;
  input: number;
  at: number;
}

// A row's in-flight facts as one render sees them.
interface RowView {
  phase: FlightPhase | undefined;
  progress: number | null;
  indeterminate: boolean;
  canceling: boolean;
  checking: boolean;
  removing: boolean;
  removeError: string | undefined;
}

type FocusRequest = { part: "remove" | "cancel"; id: string };

type RowActionName = "cancel" | "retry" | "replace" | "remove";

type InvalidKind = "required" | "busy";

type Outcome = { ok: true; result: unknown } | { ok: false; error: unknown };

// One message of the live region, a node of its own.
interface Message {
  key: number;
  text: string;
}

// The latest committed props, read by handlers and promise callbacks.
interface Settings {
  controlled: boolean;
  defaultValue: readonly FileUploadEntry[];
  onValueChange: FileUploadProps["onValueChange"];
  tokens: string[];
  maxSize: number | undefined;
  maxFiles: number;
  multiple: boolean;
  validate: FileUploadProps["validate"];
  onReject: FileUploadProps["onReject"];
  onUpload: FileUploadProps["onUpload"];
  onCheck: FileUploadProps["onCheck"];
  onRemove: FileUploadProps["onRemove"];
  onOrphan: FileUploadProps["onOrphan"];
  onBusyChange: FileUploadProps["onBusyChange"];
  autoUpload: boolean;
  concurrency: number;
  disabled: boolean;
  readOnly: boolean;
  labels: FileUploadLabels;
  limits: FileUploadLimits;
  prefix: string;
}

interface Setters {
  setInner: (value: readonly FileUploadEntry[]) => void;
  setView: (view: ReadonlyMap<string, RowView>) => void;
  bump: () => void;
  setMessages: React.Dispatch<React.SetStateAction<readonly Message[]>>;
  setInvalid: (kind: InvalidKind | null) => void;
  setHintIds: (ids: string[]) => void;
}

interface Actions {
  openPicker: () => void;
  addFiles: (files: Iterable<File> | ArrayLike<File>) => void;
  upload: (ids?: readonly string[]) => void;
  cancel: (id: string) => void;
  retry: (id: string) => void;
  retryFailed: () => void;
  remove: (id: string) => void;
  clear: () => void;
}

// Held in useState and written only through the module's functions, never read in render.
interface Controller extends Setters {
  settings: Settings;
  committed: readonly FileUploadEntry[];
  pending: readonly FileUploadEntry[] | null;
  flights: Map<string, Flight>;
  dropped: Set<Flight>;
  attempts: Map<string, number>;
  removing: Set<string>;
  removeErrors: Map<string, string>;
  expectedGone: Set<string>;
  ticks: Map<string, number | null>;
  cancelFrame: (() => void) | null;
  unmounted: boolean;
  // Busy as onBusyChange last said it.
  busy: boolean;
  nextId: number;
  // The row a Replace opened the picker for, and whether focus was inside that row.
  replaceTarget: { id: string; held: boolean } | null;
  opening: boolean;
  picker: HTMLInputElement | null;
  validity: HTMLInputElement | null;
  carrierFiles: readonly File[] | null;
  root: HTMLElement | null;
  triggers: Set<HTMLElement>;
  clears: Set<HTMLElement>;
  rows: Map<string, HTMLElement>;
  removeButtons: Map<string, HTMLElement>;
  cancelButtons: Map<string, HTMLElement>;
  hints: string[];
  focusTo: FocusRequest | null;
  // A row that left holding focus, with the rows whose Remove may take it, for its commit.
  leaving: { id: string; order: string[] } | null;
  notices: Notice[];
  inputs: number;
  // A person's submit runs in this task, and the refusal it met waits for the next commit.
  submitting: boolean;
  refused: InvalidKind | null;
  said: string[];
  // The key of the live region's next message, and the timers that take each message away.
  nextMessage: number;
  timers: Set<ReturnType<typeof setTimeout>>;
  actions: Actions;
}

interface RootContextValue {
  c: Controller;
  api: FileUploadApi;
  view: ReadonlyMap<string, RowView>;
  positions: ReadonlyMap<string, FileUploadPosition>;
  hint: string;
  hintIds: string[];
  describedBy: string | undefined;
  labelledBy: string | undefined;
  messageId: string;
  message: string | undefined;
  invalid: boolean;
  canUpload: boolean;
}

const NO_ENTRIES: readonly FileUploadEntry[] = [];
const NO_VIEW: ReadonlyMap<string, RowView> = new Map();
const LONE: FileUploadPosition = { index: 1, count: 1 };
const REFUSALS = new Set<FileUploadErrorReason>([
  "type",
  "size",
  "count",
  "invalid",
]);
const FAILURES = new Set<FileUploadErrorReason>([
  "transfer",
  "canceled",
  "unknown",
]);
const UNITS = ["B", "KB", "MB", "GB", "TB"];
const DEFAULT_CONCURRENCY = 3;
const NOTICE_TIMEOUT_MS = 3000;
// How long a message stays in the live region, as React Aria's announcer keeps one.
const MESSAGE_MS = 7000;
const SPIN_AFTER_MS = 1000;

// Elements that act on a click of their own: a click on one never also opens the picker.
const INTERACTIVE = "a, button, input, label, select, textarea, [role=button]";

// The stock Attachment's state for each phase: queued rows wait as idle ones do.
const ATTACHMENT_STATE: Record<
  FileUploadPhase,
  "idle" | "uploading" | "processing" | "done" | "error"
> = {
  idle: "idle",
  queued: "idle",
  uploading: "uploading",
  processing: "processing",
  done: "done",
  error: "error",
};

// Extensions per kind, read when the MIME type says nothing more specific.
const KIND_EXTENSIONS: [FileUploadKind, string][] = [
  ["image", "png jpg jpeg gif webp avif svg bmp ico tif tiff heic heif"],
  ["video", "mp4 mov webm mkv avi m4v"],
  ["audio", "mp3 wav ogg oga flac m4a aac opus"],
  ["archive", "zip rar 7z tar gz tgz bz2 xz"],
  ["spreadsheet", "csv tsv xls xlsx ods numbers"],
  [
    "code",
    "js jsx ts tsx json html css xml yml yaml py rb go rs java c cpp h sh",
  ],
  ["document", "pdf doc docx odt rtf txt md pages ppt pptx odp key"],
];

const MEDIA_WORDS: Record<string, string> = {
  image: "Images",
  video: "Videos",
  audio: "Audio",
  text: "Text",
};

function at(position: FileUploadPosition) {
  return position.count > 1 ? ` (${position.index} of ${position.count})` : "";
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function listWords(words: string[]) {
  if (words.length < 2) return words.join("");

  return `${words.slice(0, -1).join(", ")} or ${words[words.length - 1]}`;
}

// The words the component writes; FileUpload's labels prop replaces any of them, key by key.
const FILE_UPLOAD_LABELS: FileUploadLabels = {
  dropzone: "Drop files here",
  choose: "Choose files",
  list: "Files",
  clear: "Clear",
  hint: ({ types, maxSize, maxFiles }) => {
    const parts = [
      listWords(types),
      maxSize ? `up to ${maxSize}` : "",
      maxFiles === undefined
        ? ""
        : `${maxFiles} ${maxFiles === 1 ? "file" : "files"} at most`,
    ].filter(Boolean);
    const text = parts.join(", ");

    return text.charAt(0).toUpperCase() + text.slice(1);
  },
  phase: {
    idle: "Ready",
    queued: "Queued",
    uploading: "Uploading",
    processing: "Processing",
    done: "Uploaded",
    error: "Failed",
  },
  canceling: "Canceling",
  removing: "Removing",
  checking: "Checking",
  refusal: {
    type: () => "This file type isn't accepted",
    size: ({ maxSize }) => `Over the ${maxSize ?? "size"} limit`,
    count: ({ maxFiles }) =>
      maxFiles === undefined
        ? "Too many files"
        : `Over the limit of ${maxFiles} ${maxFiles === 1 ? "file" : "files"}`,
    invalid: () => "This file isn't accepted",
    transfer: () => "The upload failed",
    canceled: () => "Canceled",
    unknown: () => "Not known whether it arrived",
  },
  reselect: "Select it again",
  required: "Add at least one file",
  busy: "Wait for the uploads to finish",
  removeFailed: "It could not be removed",
  remove: (name, position) => `Remove ${name}${at(position)}`,
  retry: (name, position) => `Try ${name} again${at(position)}`,
  replace: (name, position) => `Replace ${name}${at(position)}`,
  cancel: (name, position) => `Cancel ${name}${at(position)}`,
  progress: (name, position) => `${name} upload progress${at(position)}`,
  progressText: (percent, locale = "en-US") =>
    formatPercent(percent / 100, locale),
  announce: {
    added: (count) => `${count} ${count === 1 ? "file" : "files"} added`,
    refused: (refusals) =>
      `${refusals.length} ${refusals.length === 1 ? "file" : "files"} refused: ${refusals
        .map(({ name, message }) => `${name}, ${lowerFirst(message)}`)
        .join("; ")}`,
    uploaded: (name) => `${name} uploaded`,
    failed: (name) => `${name} failed`,
    canceled: (name) => `${name} canceled`,
    removed: (name) => `${name} removed`,
    cleared: (count) => `${count} ${count === 1 ? "file" : "files"} removed`,
    removeFailed: (name) => `${name} could not be removed`,
  },
  summary: {
    left: (count) => `${count} left`,
    result: (done, failed) =>
      failed > 0 ? `${done} uploaded, ${failed} failed` : `${done} uploaded`,
  },
};

const FileUploadContext = React.createContext<RootContextValue | null>(null);
const FileUploadItemContext = React.createContext<FileUploadItemState | null>(
  null,
);
// Whether the row draws its description, which its actions name only while it is there.
const RowDescriptionContext = React.createContext<{
  described: boolean;
  describe: () => () => void;
}>({ described: false, describe: () => () => {} });
// The id of a drop zone's own hint, which a Trigger inside that zone names from the first render.
const DropzoneHintContext = React.createContext<string | undefined>(undefined);

// A bad concurrency is reported once per page, not once per render or per field.
let reportedConcurrency = false;
// A switch between controlled and uncontrolled is reported once per page.
let reportedMode = false;

// A transport's way to say the outcome is not known (a timeout after the bytes left), so
// Retry asks onCheck first; reason "transfer" is a plain failure.
class FileUploadError extends Error {
  reason: "transfer" | "unknown";

  constructor(message?: string, options?: { reason?: "transfer" | "unknown" }) {
    super(message);
    this.name = "FileUploadError";
    this.reason = options?.reason ?? "transfer";
  }
}

// Binary units (1 KB = 1024 bytes), as the size checks count them, the number in the locale.
function formatBytes(bytes: number, locale = "en-US") {
  let value = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  let unit = 0;
  // 1023.96 KB rounds to 1024 KB, so the step up looks at the rounded number.
  while (Math.round(value * 10) / 10 >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  return `${number.format(value)} ${UNITS[unit]}`;
}

function formatPercent(fraction: number, locale = "en-US") {
  return new Intl.NumberFormat(locale, { style: "percent" }).format(fraction);
}

function extensionOf(name: string) {
  const { extension } = splitFileName(name);

  return extension.slice(1).toLowerCase();
}

// The kind of a file by its MIME type, then its extension; File.type is often empty.
function getFileKind(file: { name: string; type: string }): FileUploadKind {
  const type = file.type.toLowerCase();
  const major = type.split("/")[0];
  if (major === "image" || major === "video" || major === "audio") return major;
  const extension = extensionOf(file.name);
  for (const [kind, extensions] of KIND_EXTENSIONS) {
    if (extensions.split(" ").includes(extension)) return kind;
  }
  if (/zip|compressed|tar|rar|7z/.test(type)) return "archive";
  if (/spreadsheet|excel|csv/.test(type)) return "spreadsheet";
  if (/json|javascript|xml|html|css/.test(type)) return "code";
  if (/pdf|word|document|presentation|text/.test(type)) return "document";

  return "file";
}

// The name at its last dot; a name starting with its only dot (.env) stays whole.
function splitFileName(name: string) {
  const dot = name.lastIndexOf(".");
  if (dot <= 0 || dot === name.length - 1) return { stem: name, extension: "" };

  return { stem: name.slice(0, dot), extension: name.slice(dot) };
}

// accept's valid tokens, lower-cased: .ext, type/*, type/subtype; anything else is ignored.
function parseAccept(accept: string | undefined) {
  return (accept ?? "")
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(
      (token) =>
        /^\.[^./\s]+(\.[^./\s]+)*$/.test(token) ||
        /^[a-z0-9!#$&^_.+-]+\/(\*|[a-z0-9!#$&^_.+-]+)$/.test(token),
    );
}

function matchesAccept(file: { name: string; type: string }, tokens: string[]) {
  if (tokens.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return tokens.some((token) => {
    if (token.startsWith(".")) return name.endsWith(token) && name !== token;
    if (token.endsWith("/*")) {
      const major = token.slice(0, -2);
      if (type) return type.startsWith(`${major}/`);

      return getFileKind(file) === major;
    }

    return type === token;
  });
}

function acceptWord(token: string) {
  if (token.startsWith(".")) return token.slice(1).toUpperCase();
  const [major = "", subtype = ""] = token.split("/");
  if (subtype === "*") {
    return MEDIA_WORDS[major] ?? major.charAt(0).toUpperCase() + major.slice(1);
  }

  return (
    subtype.replace(/^(x-|vnd\.)/, "").split(/[.+]/)[0] ?? ""
  ).toUpperCase();
}

function isRefused(entry: FileUploadEntry) {
  return (
    entry.status === "error" && REFUSALS.has(entry.error?.reason ?? "type")
  );
}

function isKept(entry: FileUploadEntry) {
  return !isRefused(entry);
}

// A row the server holds, uploaded or given with its result: removing it asks onRemove first. A
// draft without its File is local, so it leaves at once.
function isPersisted(entry: FileUploadEntry) {
  return entry.status === "done" || entry.result !== undefined;
}

// A kept row meets required while it holds its File or was uploaded; a File-less draft does not.
function meetsRequired(entry: FileUploadEntry) {
  return isKept(entry) && (entry.file !== undefined || entry.status === "done");
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { then?: unknown }).then === "function"
  );
}

function messageOf(error: unknown) {
  if (typeof error !== "object" || error === null) return undefined;
  const message = (error as { message?: unknown }).message;

  return typeof message === "string" && message.trim() ? message : undefined;
}

function isUnknownOutcome(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { name?: unknown }).name === "FileUploadError" &&
    (error as { reason?: unknown }).reason === "unknown"
  );
}

function joinIds(...ids: (string | undefined | false)[]) {
  return [...new Set(ids.filter(Boolean))].join(" ") || undefined;
}

// The second click of a double-click: one gesture acts once.
function repeated(event: React.MouseEvent) {
  return event.detail > 1;
}

// Only drags that carry files are the drop zone's; text and links pass through untouched.
function hasFiles(event: React.DragEvent) {
  const types = event.dataTransfer?.types;

  return !!types && Array.from(types).includes("Files");
}

// Makes a picture's object URL and returns the cleanup that revokes and forgets it, so each one
// lives exactly as long as the effect that shows it and is never returned once revoked.
function showPreview(
  file: File,
  set: React.Dispatch<React.SetStateAction<{ file: File; url: string } | null>>,
) {
  if (typeof URL.createObjectURL !== "function") return undefined;
  const url = URL.createObjectURL(file);
  set({ file, url });

  return () => {
    URL.revokeObjectURL(url);
    set((held) => (held?.url === url ? null : held));
  };
}

function phaseOf(entry: FileUploadEntry, row: RowView | undefined) {
  return row?.phase ?? entry.status;
}

// One helper for the kept rows: the counts and the bytes read it.
function tally(
  entries: readonly FileUploadEntry[],
  view: ReadonlyMap<string, RowView>,
  canUpload: boolean,
) {
  const counts: FileUploadCounts = {
    idle: 0,
    queued: 0,
    uploading: 0,
    processing: 0,
    done: 0,
    error: 0,
    refused: 0,
    kept: 0,
    total: entries.length,
    retryable: 0,
  };
  let keptBytes = 0;
  for (const entry of entries) {
    const phase = phaseOf(entry, view.get(entry.id));
    counts[phase]++;
    if (phase === "error" && retryable(entry, canUpload)) counts.retryable++;
    if (isRefused(entry)) counts.refused++;
    else {
      counts.kept++;
      keptBytes += entry.size ?? 0;
    }
  }

  return { counts, keptBytes };
}

function keptFiles(entries: readonly FileUploadEntry[]) {
  return entries.flatMap((entry) =>
    isKept(entry) && entry.file ? [entry.file] : [],
  );
}

function positionsOf(entries: readonly FileUploadEntry[]) {
  const totals = new Map<string, number>();
  for (const { name } of entries) totals.set(name, (totals.get(name) ?? 0) + 1);
  const seen = new Map<string, number>();
  const positions = new Map<string, FileUploadPosition>();
  for (const { id, name } of entries) {
    const index = (seen.get(name) ?? 0) + 1;
    seen.set(name, index);
    positions.set(id, { index, count: totals.get(name) ?? 1 });
  }

  return positions;
}

function mergeLabels(
  input: FileUploadLabelsInput | undefined,
): FileUploadLabels {
  const base = FILE_UPLOAD_LABELS;

  return {
    dropzone: input?.dropzone ?? base.dropzone,
    choose: input?.choose ?? base.choose,
    list: input?.list ?? base.list,
    clear: input?.clear ?? base.clear,
    hint: input?.hint ?? base.hint,
    phase: {
      idle: input?.phase?.idle ?? base.phase.idle,
      queued: input?.phase?.queued ?? base.phase.queued,
      uploading: input?.phase?.uploading ?? base.phase.uploading,
      processing: input?.phase?.processing ?? base.phase.processing,
      done: input?.phase?.done ?? base.phase.done,
      error: input?.phase?.error ?? base.phase.error,
    },
    canceling: input?.canceling ?? base.canceling,
    removing: input?.removing ?? base.removing,
    checking: input?.checking ?? base.checking,
    refusal: {
      type: input?.refusal?.type ?? base.refusal.type,
      size: input?.refusal?.size ?? base.refusal.size,
      count: input?.refusal?.count ?? base.refusal.count,
      invalid: input?.refusal?.invalid ?? base.refusal.invalid,
      transfer: input?.refusal?.transfer ?? base.refusal.transfer,
      canceled: input?.refusal?.canceled ?? base.refusal.canceled,
      unknown: input?.refusal?.unknown ?? base.refusal.unknown,
    },
    reselect: input?.reselect ?? base.reselect,
    required: input?.required ?? base.required,
    busy: input?.busy ?? base.busy,
    removeFailed: input?.removeFailed ?? base.removeFailed,
    remove: input?.remove ?? base.remove,
    retry: input?.retry ?? base.retry,
    replace: input?.replace ?? base.replace,
    cancel: input?.cancel ?? base.cancel,
    progress: input?.progress ?? base.progress,
    progressText: input?.progressText ?? base.progressText,
    announce: {
      added: input?.announce?.added ?? base.announce.added,
      refused: input?.announce?.refused ?? base.announce.refused,
      uploaded: input?.announce?.uploaded ?? base.announce.uploaded,
      failed: input?.announce?.failed ?? base.announce.failed,
      canceled: input?.announce?.canceled ?? base.announce.canceled,
      removed: input?.announce?.removed ?? base.announce.removed,
      cleared: input?.announce?.cleared ?? base.announce.cleared,
      removeFailed: input?.announce?.removeFailed ?? base.announce.removeFailed,
    },
    summary: {
      left: input?.summary?.left ?? base.summary.left,
      result: input?.summary?.result ?? base.summary.result,
    },
  };
}

function scheduleFrame(run: () => void): () => void {
  if (typeof requestAnimationFrame === "function") {
    const handle = requestAnimationFrame(run);

    return () => cancelAnimationFrame(handle);
  }
  const timer = setTimeout(run, 16);

  return () => clearTimeout(timer);
}

function createController(setters: Setters): Controller {
  const c: Controller = {
    ...setters,
    settings: {
      controlled: false,
      defaultValue: NO_ENTRIES,
      onValueChange: undefined,
      tokens: [],
      maxSize: undefined,
      maxFiles: Infinity,
      multiple: false,
      validate: undefined,
      onReject: undefined,
      onUpload: undefined,
      onCheck: undefined,
      onRemove: undefined,
      onOrphan: undefined,
      onBusyChange: undefined,
      autoUpload: true,
      concurrency: DEFAULT_CONCURRENCY,
      disabled: false,
      readOnly: false,
      labels: FILE_UPLOAD_LABELS,
      limits: {
        accept: [],
        types: [],
        maxSize: undefined,
        maxFiles: undefined,
      },
      prefix: "",
    },
    committed: NO_ENTRIES,
    pending: null,
    flights: new Map(),
    dropped: new Set(),
    attempts: new Map(),
    removing: new Set(),
    removeErrors: new Map(),
    expectedGone: new Set(),
    ticks: new Map(),
    cancelFrame: null,
    unmounted: false,
    busy: false,
    nextId: 0,
    replaceTarget: null,
    opening: false,
    picker: null,
    validity: null,
    carrierFiles: null,
    root: null,
    triggers: new Set(),
    clears: new Set(),
    rows: new Map(),
    removeButtons: new Map(),
    cancelButtons: new Map(),
    hints: [],
    focusTo: null,
    leaving: null,
    notices: [],
    inputs: 0,
    submitting: false,
    refused: null,
    said: [],
    nextMessage: 0,
    timers: new Set(),
    actions: {
      openPicker: () => openPicker(c, null),
      addFiles: (files) => addFiles(c, Array.from(files), undefined, null),
      upload: (ids) => upload(c, ids),
      cancel: (id) => cancel(c, id),
      retry: (id) => retry(c, id),
      retryFailed: () => retryFailed(c),
      remove: (id) => removeRows(c, [id], "remove", undefined),
      clear: () =>
        removeRows(
          c,
          current(c).map((entry) => entry.id),
          "clear",
          undefined,
        ),
    },
  };

  return c;
}

// The value the next change builds on: what this tick already reported, or the committed one.
function current(c: Controller) {
  return c.pending ?? c.committed;
}

// Reports a change; the pending value lets a second change in the same tick build on it, and
// the bump renders even when a controlled parent declines, so the pending value is cleared.
function emit(
  c: Controller,
  next: FileUploadEntry[],
  reason: FileUploadChangeReason,
  ids: string[],
  event: Event | undefined,
) {
  c.pending = next;
  c.setInvalid(null);
  if (!c.settings.controlled) c.setInner(next);
  c.bump();
  c.settings.onValueChange?.(next, { reason, event, ids });
}

// Arms a notice with the person's input count and the time, which its focus move needs.
function notify(c: Controller, notice: Omit<Notice, "input" | "at">) {
  c.notices.push({ ...notice, input: c.inputs, at: performance.now() });
}

// Words said in one tick join into one message, appended as a node of its own as React Aria's
// announcer does: read in the order said, never cutting one off; it leaves after MESSAGE_MS.
function announce(c: Controller, text: string) {
  if (!text || c.said.at(-1) === text) return;
  c.said.push(text);
  if (c.said.length > 1) return;
  queueMicrotask(() => {
    const message = { key: c.nextMessage++, text: c.said.join(". ") };
    c.said = [];
    if (c.unmounted) return;
    c.setMessages((list) => [...list, message]);
    const timer = setTimeout(() => {
      c.timers.delete(timer);
      c.setMessages((list) => list.filter((one) => one !== message));
    }, MESSAGE_MS);
    c.timers.add(timer);
  });
}

function publish(c: Controller) {
  const ids = new Set([
    ...c.flights.keys(),
    ...c.removing,
    ...c.removeErrors.keys(),
  ]);
  const view = new Map<string, RowView>();
  for (const id of ids) {
    const flight = c.flights.get(id);
    view.set(id, {
      phase: flight?.phase,
      progress: flight?.progress ?? null,
      indeterminate: flight?.indeterminate ?? false,
      canceling: flight?.canceling ?? false,
      checking: !!flight?.check && !!flight.controller,
      removing: c.removing.has(id),
      removeError: c.removeErrors.get(id),
    });
  }
  c.setView(view);
}

function newId(c: Controller) {
  return `${c.settings.prefix}${c.nextId++}`;
}

function newEntry(
  c: Controller,
  file: File,
  error: FileUploadEntry["error"],
): FileUploadEntry {
  return {
    id: newId(c),
    file,
    name: file.name,
    size: file.size,
    type: file.type,
    status: error ? "error" : "idle",
    ...(error ? { error } : {}),
  };
}

// The picker remembers a Replace only while this call opens it; a label's click forgets it. A
// Replace takes one file, so its dialog chooses one: browsers read multiple as it opens.
function openPicker(c: Controller, target: string | null) {
  const { disabled, readOnly, multiple } = c.settings;
  const picker = c.picker;
  if (disabled || readOnly || !picker) return;
  c.replaceTarget = target
    ? {
        id: target,
        held: !!c.rows.get(target)?.contains(activeOf(anchorOf(c))),
      }
    : null;
  c.opening = true;
  if (target) picker.multiple = false;
  try {
    picker.click();
  } finally {
    c.opening = false;
    picker.multiple = multiple;
  }
}

function refusalOf(
  c: Controller,
  file: File,
  entries: readonly FileUploadEntry[],
  kept: number,
): FileUploadEntry["error"] | null {
  const { tokens, maxSize, validate, multiple, maxFiles } = c.settings;
  if (!matchesAccept(file, tokens)) return { reason: "type" };
  if (maxSize !== undefined && file.size > maxSize) return { reason: "size" };
  // An empty message lets the file in, as an empty custom validity means valid.
  const said = validate?.(file, entries);
  if (said) return { reason: "invalid", message: said };
  if (multiple && kept >= maxFiles) return { reason: "count" };

  return null;
}

function refusalText(
  c: Controller,
  error: NonNullable<FileUploadEntry["error"]>,
) {
  const { labels, limits } = c.settings;

  return error.message ?? labels.refusal[error.reason](limits);
}

// The one path for picked, dropped and hook-added files: each file checked in order, refused
// ones kept as rows with their reason; a single field's valid pick replaces what it held.
function addFiles(
  c: Controller,
  files: File[],
  event: Event | undefined,
  replace: { id: string; held: boolean } | null,
) {
  const replaceId = replace?.id ?? null;
  const {
    disabled,
    readOnly,
    multiple,
    onUpload,
    autoUpload,
    onReject,
    labels,
  } = c.settings;
  if (disabled || readOnly || c.unmounted || files.length === 0) return;
  const base = current(c);
  const replaceAt = replaceId
    ? base.findIndex((entry) => entry.id === replaceId)
    : -1;
  const single = !multiple || replaceAt >= 0;
  const rejections: FileUploadRejection[] = [];
  const added: FileUploadEntry[] = [];
  const refuse = (file: File, error: NonNullable<FileUploadEntry["error"]>) =>
    rejections.push({
      file,
      reason: error.reason as FileUploadRefusalReason,
      message: refusalText(c, error),
    });
  let kept = base.filter(
    (entry) => isKept(entry) && entry.id !== replaceId,
  ).length;
  if (single) {
    // The first valid file is taken: the files before it are refused for their own reasons, those
    // after it for the count. With none valid, the first refused one takes the row.
    let first: { file: File; error: FileUploadEntry["error"] } | null = null;
    let index = 0;
    for (; index < files.length; index++) {
      const file = files[index]!;
      const error = refusalOf(c, file, base, kept);
      if (!error) {
        first = { file, error: undefined };
        break;
      }
      refuse(file, error);
      first ??= { file, error };
    }
    if (first) added.push(newEntry(c, first.file, first.error));
    for (const file of files.slice(index + 1))
      refuse(file, { reason: "count" });
  } else {
    for (const file of files) {
      const error = refusalOf(c, file, [...base, ...added], kept);
      if (error) refuse(file, error);
      else kept++;
      added.push(newEntry(c, file, error ?? undefined));
    }
  }

  const fresh = added[0];
  let next: FileUploadEntry[];
  let gone: FileUploadEntry[];
  // A single field's valid file is its one row, a Replace's too: the kept row leaves with it.
  if (!multiple && fresh && !isRefused(fresh)) {
    gone = [...base];
    next = [fresh];
  } else if (replaceAt >= 0 && fresh) {
    gone = [base[replaceAt]!];
    next = base.map((entry, index) => (index === replaceAt ? fresh : entry));
  } else if (!multiple && fresh) {
    gone = base.filter(isRefused);
    next = [...base.filter((entry) => !isRefused(entry)), fresh];
  } else {
    gone = [];
    next = [...base, ...added];
  }
  const accepted = added.filter((entry) => !isRefused(entry));
  const refused =
    rejections.length > 0
      ? labels.announce.refused(
          rejections.map(({ file, message }) => ({ name: file.name, message })),
        )
      : "";

  if (added.length > 0) {
    // The refusals are the component's own verdict, said at once; the added count waits for its rows.
    const acceptedIds = new Set(accepted.map((entry) => entry.id));
    // A focus held in a row this add replaces goes to the new row's Remove, then the Remove order.
    const lost =
      gone.length > 0
        ? focusAfterRemoval(c, base, new Set(gone.map((entry) => entry.id)))
        : null;
    notify(c, {
      ids: added.map((entry) => entry.id),
      arrive: true,
      words: (arrived) => {
        const count = arrived.filter((id) => acceptedIds.has(id)).length;

        return count > 0 ? labels.announce.added(count) : "";
      },
      first: refused,
      focus:
        fresh && (replace?.held || lost) ? [fresh.id, ...(lost ?? [])] : lost,
      origin: null,
    });
    for (const entry of gone) c.expectedGone.add(entry.id);
    if (onUpload && autoUpload) {
      for (const entry of accepted) {
        c.attempts.set(entry.id, 1);
        c.flights.set(entry.id, {
          entry,
          attempt: 1,
          phase: "queued",
          progress: null,
          indeterminate: false,
          canceling: false,
          confirmed: false,
          check: false,
          controller: null,
        });
      }
      publish(c);
    }
    emit(
      c,
      next,
      gone.length > 0 ? "replace" : "add",
      [...gone, ...added].map((entry) => entry.id),
      event,
    );
  } else announce(c, refused);
  if (rejections.length > 0) onReject?.(rejections);
}

// Focus inside a row that leaves goes to the next row's Remove, then the previous one's, then
// the first Trigger: those rows in order, or null when focus is anywhere else.
function focusAfterRemoval(
  c: Controller,
  base: readonly FileUploadEntry[],
  gone: Set<string>,
) {
  const active = activeOf(anchorOf(c));
  const held = [...gone].some((id) => c.rows.get(id)?.contains(active));
  if (!held) return null;
  const first = base.findIndex((entry) => gone.has(entry.id));
  const after = base.slice(first).filter((entry) => !gone.has(entry.id));
  const before = base
    .slice(0, first)
    .reverse()
    .filter((entry) => !gone.has(entry.id));

  return [...after, ...before].map((entry) => entry.id);
}

// A focused Remove that turns disabled while onRemove runs hands focus on first, in the same
// order, to a Remove that stays usable.
function leaveRemove(c: Controller, id: string) {
  const order = focusAfterRemoval(c, current(c), new Set([id])) ?? [];
  focusOn(
    c,
    order.map((row) => c.removeButtons.get(row)),
  );
}

// origin is the control whose press asked for the rows, given while it holds focus: when they
// leave with focus still on it, focus goes to the first Trigger.
function dropRows(
  c: Controller,
  ids: string[],
  reason: "remove" | "clear",
  event: Event | undefined,
  origin: Element | null = null,
) {
  const gone = new Set(ids);
  const base = current(c);
  const leaving = base.filter((entry) => gone.has(entry.id));
  if (leaving.length === 0) return;
  for (const id of gone) {
    c.expectedGone.add(id);
    c.removeErrors.delete(id);
  }
  const names = new Map(leaving.map((entry) => [entry.id, entry.name]));
  const { labels } = c.settings;
  const held = origin?.contains(activeOf(origin)) ? origin : null;
  notify(c, {
    ids: [...names.keys()],
    arrive: false,
    // Rows that leave together are said as one: a name, or a count.
    words: (left) =>
      left.length > 1
        ? labels.announce.cleared(left.length)
        : labels.announce.removed(names.get(left[0] ?? "") ?? ""),
    first: "",
    focus: focusAfterRemoval(c, base, gone) ?? (held ? "trigger" : null),
    origin: held,
  });
  emit(
    c,
    base.filter((entry) => !gone.has(entry.id)),
    reason,
    leaving.map((entry) => entry.id),
    event,
  );
}

// A persisted row leaves once onRemove agrees; a rejection keeps it with the error's words. A
// pressed control that held focus (origin) hands it to the first Trigger as its last row leaves.
function removeRows(
  c: Controller,
  ids: string[],
  reason: "remove" | "clear",
  event: Event | undefined,
  origin: Element | null = null,
) {
  const { onRemove, labels } = c.settings;
  const wanted = new Set(ids);
  const now: string[] = [];
  // The rows still waiting for onRemove: while any does, the press keeps its focus.
  const waiting = new Set<string>();
  const handOn = () => (waiting.size > 0 ? null : origin);
  for (const entry of current(c)) {
    if (!wanted.has(entry.id) || c.removing.has(entry.id)) continue;
    if (!onRemove || !isPersisted(entry)) {
      now.push(entry.id);
      continue;
    }
    c.removeErrors.delete(entry.id);
    let answer: unknown;
    try {
      answer = onRemove(entry);
    } catch (error) {
      c.removeErrors.set(entry.id, messageOf(error) ?? labels.removeFailed);
      announce(c, labels.announce.removeFailed(entry.name));
      continue;
    }
    if (!isThenable(answer)) {
      now.push(entry.id);
      continue;
    }
    c.removing.add(entry.id);
    const { id, name } = entry;
    waiting.add(id);
    const button = c.removeButtons.get(id);
    if (button && isFocused(button)) leaveRemove(c, id);
    // A removal the server confirms is reported even while the field is hidden or gone.
    answer.then(
      () => {
        c.removing.delete(id);
        waiting.delete(id);
        dropRows(c, [id], reason, undefined, handOn());
        publish(c);
      },
      (error: unknown) => {
        const words = c.settings.labels;
        c.removing.delete(id);
        waiting.delete(id);
        c.removeErrors.set(id, messageOf(error) ?? words.removeFailed);
        announce(c, words.announce.removeFailed(name));
        publish(c);
      },
    );
  }
  dropRows(c, now, reason, event, handOn());
  publish(c);
}

function upload(c: Controller, ids?: readonly string[]) {
  if (!c.settings.onUpload) return;
  const wanted = ids ? new Set(ids) : null;
  for (const entry of current(c)) {
    if (wanted && !wanted.has(entry.id)) continue;
    if (c.flights.has(entry.id) || !entry.file || entry.status !== "idle")
      continue;
    queue(c, entry, false);
  }
  publish(c);
  pump(c);
}

function queue(c: Controller, entry: FileUploadEntry, check: boolean) {
  const attempt = (c.attempts.get(entry.id) ?? 0) + 1;
  c.attempts.set(entry.id, attempt);
  c.flights.set(entry.id, {
    entry,
    attempt,
    phase: "queued",
    progress: null,
    indeterminate: false,
    canceling: false,
    confirmed: true,
    check,
    controller: null,
  });
}

// A settled transfer failure with its File still held: the Retry part and retry() share it.
function retryable(entry: FileUploadEntry, canUpload: boolean) {
  return (
    canUpload &&
    entry.status === "error" &&
    FAILURES.has(entry.error?.reason ?? "type") &&
    !!entry.file
  );
}

function canRetry(c: Controller, entry: FileUploadEntry) {
  return !c.flights.has(entry.id) && retryable(entry, !!c.settings.onUpload);
}

function retry(c: Controller, id: string) {
  const entry = current(c).find((row) => row.id === id);
  if (!entry || !canRetry(c, entry)) return;
  queue(c, entry, entry.error?.reason === "unknown" && !!c.settings.onCheck);
  publish(c);
  pump(c);
}

function retryFailed(c: Controller) {
  const failed = current(c).filter((entry) => canRetry(c, entry));
  for (const entry of failed) {
    queue(c, entry, entry.error?.reason === "unknown" && !!c.settings.onCheck);
  }
  publish(c);
  pump(c);
}

// A queued row leaves the queue at once; a running one is aborted and waits for its transport. A
// parked outcome is past canceling: the commit that decides its row takes it.
function cancel(c: Controller, id: string) {
  const flight = c.flights.get(id);
  if (!flight || flight.parked || flight.canceling) return;
  if (flight.phase === "processing" && !flight.check) return;
  if (!flight.controller) {
    c.flights.delete(id);
    settleRow(c, flight, { ok: false, error: undefined }, true);
    publish(c);
    pump(c);

    return;
  }
  flight.canceling = true;
  flight.controller.abort();
  publish(c);
}

// Starts queued rows in the value's order while slots are free; a slot is a running flight.
function pump(c: Controller) {
  const { onUpload, concurrency } = c.settings;
  if (!onUpload) return;
  let running = 0;
  for (const flight of c.flights.values()) if (flight.controller) running++;
  for (const entry of current(c)) {
    if (running >= concurrency) break;
    const flight = c.flights.get(entry.id);
    if (!flight || flight.controller || !flight.confirmed) continue;
    running++;
    begin(c, flight);
  }
}

// A check sends nothing: its row reads Checking, as processing, until onCheck answers.
function begin(c: Controller, flight: Flight) {
  const { onUpload, onCheck } = c.settings;
  if (!onUpload) return;
  const controller = new AbortController();
  flight.check &&= !!onCheck;
  flight.controller = controller;
  flight.phase = flight.check ? "processing" : "uploading";
  flight.progress = null;
  flight.indeterminate = false;
  publish(c);
  if (!flight.check || !onCheck) {
    send(c, flight);

    return;
  }
  let answer: Promise<{ result: unknown } | null>;
  try {
    answer = Promise.resolve(
      onCheck(flight.entry, { signal: controller.signal }),
    );
  } catch (error) {
    answer = Promise.reject(error);
  }
  answer.then(
    (found) => {
      if (c.flights.get(flight.entry.id) !== flight) return;
      if (found) settle(c, flight, { ok: true, result: found.result });
      else if (flight.canceling)
        settle(c, flight, { ok: false, error: undefined });
      else {
        flight.check = false;
        flight.phase = "uploading";
        publish(c);
        send(c, flight);
      }
    },
    (error: unknown) => settle(c, flight, { ok: false, error }),
  );
}

function send(c: Controller, flight: Flight) {
  const { onUpload } = c.settings;
  const file = flight.entry.file;
  if (!flight.controller) return;
  // No transport now, or a row that lost its File: the slot frees, and the row waits queued
  // for onUpload or shows its committed state.
  if (!onUpload || !file) {
    flight.controller = null;
    if (file) {
      flight.phase = "queued";
      flight.check = false;
    } else c.flights.delete(flight.entry.id);
    publish(c);
    pump(c);

    return;
  }
  // The attempt's own entry: a retry no longer carries the failure it retries.
  const entry: FileUploadEntry & { file: File } = {
    ...flight.entry,
    status: "idle",
    file,
  };
  delete entry.error;
  spinLater(c, flight);
  let sent: Promise<unknown>;
  try {
    sent = Promise.resolve(
      onUpload(entry, {
        signal: flight.controller.signal,
        attempt: flight.attempt,
        onProgress: (fraction) => tick(c, flight, fraction),
        onProcessing: () => processing(c, flight),
      }),
    );
  } catch (error) {
    sent = Promise.reject(error);
  }
  sent.then(
    (result) => settle(c, flight, { ok: true, result }),
    (error: unknown) => settle(c, flight, { ok: false, error }),
  );
}

// A transfer that says nothing of its progress for a second spins, as onProgress(null) makes it.
function spinLater(c: Controller, flight: Flight) {
  const id = flight.entry.id;
  setTimeout(() => {
    if (c.unmounted || c.flights.get(id) !== flight) return;
    if (flight.phase !== "uploading" || flight.progress !== null) return;
    if (flight.indeterminate || c.ticks.has(id)) return;
    flight.indeterminate = true;
    publish(c);
  }, SPIN_AFTER_MS);
}

// Progress reaches the screen once per frame; the latest tick of each row wins.
function tick(c: Controller, flight: Flight, fraction: number | null) {
  if (c.flights.get(flight.entry.id) !== flight || flight.phase !== "uploading")
    return;
  const value =
    typeof fraction === "number" && Number.isFinite(fraction)
      ? Math.min(1, Math.max(0, fraction))
      : null;
  c.ticks.set(flight.entry.id, value);
  c.cancelFrame ??= scheduleFrame(() => flushTicks(c));
}

function flushTicks(c: Controller) {
  c.cancelFrame = null;
  let changed = false;
  for (const [id, value] of c.ticks) {
    const flight = c.flights.get(id);
    if (!flight || flight.phase !== "uploading") continue;
    // Every byte sent while the promise waits is the server's processing, not done.
    if (value !== null && value >= 1 && !flight.canceling)
      flight.phase = "processing";
    flight.progress = value;
    flight.indeterminate = value === null;
    changed = true;
  }
  c.ticks.clear();
  if (changed) publish(c);
}

function processing(c: Controller, flight: Flight) {
  if (c.flights.get(flight.entry.id) !== flight || flight.canceling) return;
  if (flight.phase !== "uploading") return;
  flight.phase = "processing";
  c.ticks.delete(flight.entry.id);
  publish(c);
}

// Writes a flight's outcome into its row; a canceled flight that still resolved has landed.
function settleRow(
  c: Controller,
  flight: Flight,
  outcome: Outcome,
  canceled: boolean,
) {
  const { labels } = c.settings;
  const { id, name } = flight.entry;
  const base = current(c);
  const index = base.findIndex((entry) => entry.id === id);
  const row = base[index];
  if (!row || c.unmounted) return;
  let settled: FileUploadEntry;
  if (outcome.ok) {
    settled = { ...row, status: "done", result: outcome.result };
    delete settled.error;
    announce(c, labels.announce.uploaded(name));
  } else {
    // A check that ends with no answer (it failed, or Cancel stopped it) leaves the upload's
    // outcome unknown with its words, so the next Retry asks onCheck again.
    const unresolved = flight.check;
    const reason = unresolved
      ? "unknown"
      : canceled
        ? "canceled"
        : isUnknownOutcome(outcome.error)
          ? "unknown"
          : "transfer";
    const message = unresolved
      ? row.error?.message
      : canceled
        ? undefined
        : messageOf(outcome.error);
    settled = {
      ...row,
      status: "error",
      error: message ? { reason, message } : { reason },
    };
    announce(
      c,
      canceled ? labels.announce.canceled(name) : labels.announce.failed(name),
    );
  }
  const next = base.slice();
  next[index] = settled;
  emit(c, next, "settle", [id], undefined);
}

function settle(c: Controller, flight: Flight, outcome: Outcome) {
  const id = flight.entry.id;
  const live = c.flights.get(id) === flight;
  // Unmounting: no commit will write the outcome, so a success is the consumer's.
  if (live && c.unmounted) {
    c.flights.delete(id);
    if (outcome.ok) c.settings.onOrphan?.(flight.entry, outcome.result);

    return;
  }
  // Its row was asked to leave and the commit that decides has not come: the outcome waits.
  if (live && c.expectedGone.has(id)) {
    flight.parked = outcome;
    flight.controller = null;
    flight.confirmed = false;
    c.ticks.delete(id);

    return;
  }
  if (!live) {
    // Removed, replaced, cleared or unmounted while it ran: a late success is the consumer's.
    if (c.dropped.delete(flight) && outcome.ok) {
      c.settings.onOrphan?.(flight.entry, outcome.result);
    }

    return;
  }
  c.flights.delete(id);
  c.ticks.delete(id);
  settleRow(c, flight, outcome, flight.canceling);
  publish(c);
  pump(c);
}

function dropFlight(c: Controller, flight: Flight) {
  if (!flight.controller) return;
  c.dropped.add(flight);
  flight.controller.abort();
}

// After each commit: flights whose rows left are aborted (silently when this component removed
// them), an add the parent declined starts nothing, and the confirmed queue starts.
function reconcile(c: Controller, value: readonly FileUploadEntry[]) {
  const present = new Map(value.map((entry) => [entry.id, entry]));
  const lost: string[] = [];
  let changed = false;
  for (const [id, flight] of c.flights) {
    const entry = present.get(id);
    const parked = flight.parked;
    // An outcome held for this commit: a row the parent kept takes it, one that left orphans it.
    if (entry && parked) {
      c.flights.delete(id);
      settleRow(c, { ...flight, entry }, parked, flight.canceling);
      changed = true;
      continue;
    }
    if (entry) {
      flight.entry = entry;
      flight.confirmed = true;
      continue;
    }
    c.flights.delete(id);
    c.ticks.delete(id);
    changed = true;
    if (parked) {
      if (parked.ok) c.settings.onOrphan?.(flight.entry, parked.result);
      continue;
    }
    if (!flight.confirmed) continue;
    dropFlight(c, flight);
    if (!c.expectedGone.has(id)) lost.push(id);
  }
  for (const id of c.attempts.keys()) {
    if (!present.has(id) && !c.flights.has(id)) c.attempts.delete(id);
  }
  for (const id of c.removeErrors.keys()) {
    if (!present.has(id)) changed = c.removeErrors.delete(id) || changed;
  }
  c.expectedGone.clear();
  if (changed) publish(c);
  // Built on what a parked outcome settled above, so the report keeps its row's result.
  if (lost.length > 0) emit(c, [...current(c)], "removed", lost, undefined);
}

// An Activity keeps the rows of a hidden field, so the cut-off transfers leave its view too.
function teardown(c: Controller) {
  for (const flight of c.flights.values()) dropFlight(c, flight);
  c.flights.clear();
  c.ticks.clear();
  c.cancelFrame?.();
  c.cancelFrame = null;
  for (const timer of c.timers) clearTimeout(timer);
  c.timers.clear();
  c.setMessages([]);
  publish(c);
}

// A control focus can move to: in the page, not natively disabled or hidden from assistive tech,
// and not in a row whose removal runs. Every focus move the component makes checks it.
function usable(
  c: Controller,
  node: HTMLElement | null | undefined,
): node is HTMLElement {
  if (!node?.isConnected || node.matches(":disabled")) return false;
  if (node.closest("[aria-hidden='true'], [inert]")) return false;

  return ![...c.removing].some((id) => c.rows.get(id)?.contains(node));
}

// The first Trigger, in the page's order, that can take focus.
function firstTrigger(c: Controller) {
  const nodes = [...c.triggers].filter((node) => usable(c, node));
  nodes.sort((a, b) =>
    a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  );

  return nodes[0] ?? null;
}

// Focuses the first candidate that can take focus, else the first Trigger that can; with
// neither, focus stays where it is.
function focusOn(c: Controller, candidates: (HTMLElement | undefined)[]) {
  (candidates.find((node) => usable(c, node)) ?? firstTrigger(c))?.focus();
}

// The document the field lives in: its frame's, not the page's that loaded the script.
function ownerOf(node: Node | null | undefined) {
  return node?.ownerDocument ?? document;
}

// Focus as the node's own tree sees it: a shadow root's focused element, else its document's.
function activeOf(node: Node | null | undefined): Element | null {
  const scope = node?.getRootNode() as
    Partial<DocumentOrShadowRoot> | undefined;

  return scope?.activeElement ?? ownerOf(node).activeElement;
}

// A node of the field that is in the page, for the controller's reads of focus.
function anchorOf(c: Controller): Node | null {
  return c.root ?? c.picker ?? c.validity ?? [...c.triggers][0] ?? null;
}

function isFocused(node: Element) {
  return activeOf(node) === node;
}

// Focus that sits nowhere useful: on the page itself, a removed element or a disabled one.
function focusLost(c: Controller) {
  const anchor = anchorOf(c);
  const active = activeOf(anchor);

  return (
    !active ||
    active === ownerOf(anchor).body ||
    !active.isConnected ||
    active.matches(":disabled")
  );
}

// The requested part, then the row's Remove; the first Trigger only when focus went with them.
function applyFocus(c: Controller) {
  const request = c.focusTo;
  c.focusTo = null;
  if (!request) return;
  const { id } = request;
  const parts =
    request.part === "cancel"
      ? [c.cancelButtons.get(id), c.removeButtons.get(id)]
      : [c.removeButtons.get(id)];
  const node = parts.find((part) => usable(c, part));
  if (node) node.focus();
  else if (focusLost(c)) firstTrigger(c)?.focus();
}

// Moves focus a landed change lost, or that still sits on the control that asked for it.
function landFocus(c: Controller, notice: Notice, present: Set<string>) {
  const { focus, origin } = notice;
  if (!focus) return;
  if (!focusLost(c) && !origin?.contains(activeOf(origin))) return;
  const rows = focus === "trigger" ? [] : focus.filter((id) => present.has(id));
  focusOn(
    c,
    rows.map((id) => c.removeButtons.get(id)),
  );
}

// A part of this field, or a control of the consumer's inside it.
function inField(c: Controller, node: HTMLElement) {
  return !!c.root?.contains(node) || c.triggers.has(node) || c.clears.has(node);
}

// A focused control in the field that this commit disabled hands focus on before the browser
// drops it: in a row, to its Remove, then the Remove order; elsewhere, to the first Trigger.
function rescueFocus(c: Controller, value: readonly FileUploadEntry[]) {
  const active = activeOf(anchorOf(c)) as HTMLElement | null;
  if (!active?.matches(":disabled") || !inField(c, active)) return;
  const row = value.find((entry) => c.rows.get(entry.id)?.contains(active));
  const order = row
    ? [row.id, ...(focusAfterRemoval(c, value, new Set([row.id])) ?? [])]
    : [];
  focusOn(
    c,
    order.map((id) => c.removeButtons.get(id)),
  );
}

// After a commit, a notice whose rows arrived or left in time says so and, with no key or press
// since, moves focus; one past the timeout is dropped. True when one that plans focus took its rows.
function settleNotices(c: Controller, value: readonly FileUploadEntry[]) {
  if (c.notices.length === 0) return false;
  const present = new Set(value.map((entry) => entry.id));
  const now = performance.now();
  const waiting: Notice[] = [];
  let decided = false;
  for (const notice of c.notices) {
    const changed = notice.ids.filter(
      (id) => present.has(id) === notice.arrive,
    );
    if (changed.length > 0 && notice.focus) decided = true;
    const recent = now - notice.at <= NOTICE_TIMEOUT_MS;
    const said = recent && changed.length > 0 ? notice.words(changed) : "";
    announce(c, [said, notice.first].filter(Boolean).join(". "));
    notice.first = "";
    if (!recent) continue;
    if (changed.length === 0) waiting.push(notice);
    else if (notice.input === c.inputs) landFocus(c, notice, present);
  }
  c.notices = waiting;

  return decided;
}

// A row that leaves holding focus records its Remove order before its li detaches. The commit that
// drops it takes the record; one no commit took, as when an Activity hides the rows, expires.
function holdLeaving(c: Controller, id: string, element: HTMLElement) {
  const at = c.committed.findIndex((entry) => entry.id === id);
  if (at < 0 || !element.contains(activeOf(element))) return;
  const after = c.committed.slice(at + 1);
  const before = c.committed.slice(0, at).reverse();
  const record = { id, order: [...after, ...before].map((entry) => entry.id) };
  c.leaving = record;
  queueMicrotask(() => {
    if (c.leaving === record) c.leaving = null;
  });
}

// A row a parent dropped while it held focus, with no action of the component's: once the browser has
// dropped that focus to the page, it goes on by the Remove order. A notice's own plan wins.
function landLeaving(
  c: Controller,
  value: readonly FileUploadEntry[],
  decided: boolean,
) {
  const record = c.leaving;
  c.leaving = null;
  if (!record || decided || !focusLost(c)) return;
  const present = new Set(value.map((entry) => entry.id));
  if (present.has(record.id)) return;
  const rows = record.order.filter((id) => present.has(id));
  focusOn(
    c,
    rows.map((id) => c.removeButtons.get(id)),
  );
}

// A press of a submit button of the field's form, or Enter in one of its inputs: the refusal a
// validation in the same task brings is a person's, and only that one moves focus.
function submits(c: Controller, event: Event) {
  const form = c.validity?.form;
  const target = event.target;
  if (!form || !(target instanceof Element)) return false;
  if (event.type === "keydown") {
    const field = target as HTMLInputElement;

    return (
      (event as KeyboardEvent).key === "Enter" &&
      field.tagName === "INPUT" &&
      field.form === form
    );
  }
  const button = target.closest("button, input") as HTMLInputElement | null;

  return (
    !!button &&
    button.form === form &&
    (button.type === "submit" || button.type === "image")
  );
}

// Counts the person's keys and presses: a focus move waiting for the parent expires on one.
// A submit is marked until the task that runs its validation ends.
function watchInput(c: Controller) {
  const anchor = anchorOf(c);
  const owner = ownerOf(anchor);
  // The field's form shares its shadow root, where a submit's target is not yet retargeted.
  const scope = anchor?.getRootNode() ?? owner;
  const count = () => {
    c.inputs++;
  };
  const submit = (event: Event) => {
    if (!submits(c, event)) return;
    c.submitting = true;
    setTimeout(() => {
      c.submitting = false;
    });
  };
  owner.addEventListener("pointerdown", count, true);
  owner.addEventListener("keydown", count, true);
  scope.addEventListener("keydown", submit, true);
  scope.addEventListener("click", submit, true);

  return () => {
    owner.removeEventListener("pointerdown", count, true);
    owner.removeEventListener("keydown", count, true);
    scope.removeEventListener("keydown", submit, true);
    scope.removeEventListener("click", submit, true);
  };
}

// The browser refused a submit: the words go to the Triggers' description. A person's submit
// moves focus there once they are drawn; a script's check moves nothing and says nothing.
function refuse(c: Controller, kind: InvalidKind) {
  c.setInvalid(kind);
  c.refused = c.submitting ? kind : null;
  c.bump();
}

// The words are said once: by the focused Trigger's description, or by the live region when
// focus is already there or no Trigger can take it.
function landInvalid(c: Controller) {
  const kind = c.refused;
  c.refused = null;
  if (!kind) return;
  const target = firstTrigger(c);
  if (target && !isFocused(target)) target.focus();
  else announce(c, c.settings.labels[kind]);
}

// The form carrier holds the kept files; DataTransfer is the only way to fill a file input.
function fillCarrier(
  c: Controller,
  input: HTMLInputElement | null,
  files: readonly File[],
) {
  if (!input || input.type !== "file" || typeof DataTransfer === "undefined")
    return;
  const held = c.carrierFiles;
  if (
    held &&
    held.length === files.length &&
    held.every((file, i) => file === files[i])
  ) {
    return;
  }
  try {
    const transfer = new DataTransfer();
    for (const file of files) transfer.items.add(file);
    input.files = transfer.files;
    c.carrierFiles = files;
  } catch {
    c.carrierFiles = null;
  }
}

// The browser has emptied the carrier: a read-only field keeps its rows and fills it again. A
// focus held in a row that leaves goes on by the Remove order once the rows have changed.
function resetTo(c: Controller, event: Event) {
  if (c.settings.readOnly) {
    c.carrierFiles = null;
    c.bump();

    return;
  }
  const base = current(c);
  const next = [...c.settings.defaultValue];
  const kept = new Set(next.map((entry) => entry.id));
  const gone = new Set(
    base.filter((entry) => !kept.has(entry.id)).map((entry) => entry.id),
  );
  for (const id of gone) c.expectedGone.add(id);
  const focus = focusAfterRemoval(c, base, gone);
  if (focus) {
    notify(c, {
      ids: [...gone],
      arrive: false,
      words: () => "",
      first: "",
      focus,
      origin: null,
    });
  }
  c.carrierFiles = null;
  emit(
    c,
    next,
    "reset",
    [...new Set([...base, ...next].map((entry) => entry.id))],
    event,
  );
}

// The committed props and value, then what waits for a commit: reconciliation, the queue, the
// notices, pending focus moves, a focus this commit disabled and the carrier's files.
function commit(
  c: Controller,
  settings: Settings,
  value: readonly FileUploadEntry[],
  files: readonly File[],
) {
  c.settings = settings;
  c.committed = value;
  c.pending = null;
  reconcile(c, value);
  pump(c);
  const decided = settleNotices(c, value);
  landLeaving(c, value, decided);
  applyFocus(c);
  landInvalid(c);
  rescueFocus(c, value);
  fillCarrier(c, settings.onUpload ? null : c.validity, files);
}

// Tells onBusyChange once per change of busy, after the commit that made it.
function reportBusy(c: Controller, busy: boolean) {
  if (busy === c.busy) return;
  c.busy = busy;
  c.settings.onBusyChange?.(busy);
}

// StrictMode's rehearsal unmount remounts at once: only a real unmount aborts, and says idle.
function mount(c: Controller) {
  c.unmounted = false;

  return () => {
    c.unmounted = true;
    queueMicrotask(() => {
      if (!c.unmounted) return;
      teardown(c);
      reportBusy(c, false);
    });
  };
}

// A click openPicker did not make, such as a label's, forgets the row a Replace was for.
function pickerClicked(c: Controller) {
  if (!c.opening) c.replaceTarget = null;
}

// Reads the picked files, then clears the input so the same file picked again still changes it.
function pickerChanged(
  c: Controller,
  event: React.ChangeEvent<HTMLInputElement>,
) {
  const input = event.currentTarget;
  const picked = Array.from(input.files ?? []);
  input.value = "";
  const target = c.replaceTarget;
  c.replaceTarget = null;
  addFiles(c, picked, event.nativeEvent, target);
}

// A shown hint joins every Trigger's description until it leaves.
function addHint(c: Controller, id: string) {
  c.hints = [...c.hints, id];
  c.setHintIds(c.hints);

  return () => {
    c.hints = c.hints.filter((hint) => hint !== id);
    c.setHintIds(c.hints);
  };
}

function attachInput(
  c: Controller,
  input: "picker" | "validity",
  node: HTMLInputElement | null,
) {
  c[input] = node;
}

function attachRoot(c: Controller, node: HTMLDivElement | null) {
  c.root = node;
}

// A Trigger or Clear joins its set while its element is in the page, portaled ones included.
function enlist(set: Set<HTMLElement>, node: HTMLElement | null) {
  if (!node) return undefined;
  set.add(node);

  return () => {
    set.delete(node);
  };
}

function requestFocus(c: Controller, request: FocusRequest) {
  c.focusTo = request;
}

function useRoot() {
  const context = React.useContext(FileUploadContext);
  if (!context)
    throw new Error("useFileUpload must be used within a <FileUpload />");

  return context;
}

function useItem() {
  const context = React.useContext(FileUploadItemContext);
  if (!context) {
    throw new Error(
      "useFileUploadItem must be used within a <FileUploadItem />",
    );
  }

  return context;
}

function useFileUpload<R = unknown>(): FileUploadApi<R> {
  return useRoot().api as unknown as FileUploadApi<R>;
}

function useFileUploadItem<R = unknown>(): FileUploadItemState<R> {
  return useItem() as unknown as FileUploadItemState<R>;
}

// mergeProps never merges refs, and Base UI's own ref merger is not public.
function useComposedRef<E>(
  first: React.Ref<E> | undefined,
  second: React.Ref<E> | undefined,
): React.RefCallback<E> {
  return React.useCallback(
    (node: E | null) => composeRefs([first, second], node),
    [first, second],
  );
}

function composeRefs<E>(refs: (React.Ref<E> | undefined)[], node: E | null) {
  const cleanups = refs.map((ref) => {
    if (typeof ref === "function") {
      const cleanup = ref(node);

      return typeof cleanup === "function" ? cleanup : () => ref(null);
    }
    if (!ref) return undefined;
    const object = ref as React.RefObject<E | null>;
    object.current = node;

    return () => {
      object.current = null;
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup?.());
}

// The root, generic in what onUpload resolves to; it holds the results as unknown. Its own props
// are named here, so the catalog lists them; each passes on as given.
function FileUpload<R = unknown>({
  value,
  defaultValue,
  onValueChange,
  accept,
  maxSize,
  maxFiles,
  multiple,
  validate,
  onReject,
  onUpload,
  onCheck,
  onRemove,
  onOrphan,
  onBusyChange,
  autoUpload,
  concurrency,
  disabled,
  readOnly,
  required,
  invalid,
  name,
  form,
  formValue,
  locale,
  labels,
  className,
  children,
  ...props
}: FileUploadProps<R>) {
  const own = {
    value,
    defaultValue,
    onValueChange,
    accept,
    maxSize,
    maxFiles,
    multiple,
    validate,
    onReject,
    onUpload,
    onCheck,
    onRemove,
    onOrphan,
    onBusyChange,
    autoUpload,
    concurrency,
    disabled,
    readOnly,
    required,
    invalid,
    name,
    form,
    formValue,
    locale,
    labels,
    className,
    children,
  };

  return <FileUploadRoot {...props} {...(own as unknown as FileUploadProps)} />;
}

function FileUploadRoot(props: FileUploadProps) {
  const {
    className,
    children,
    value: valueProp,
    defaultValue = NO_ENTRIES,
    onValueChange,
    accept,
    maxSize: maxSizeProp,
    maxFiles: maxFilesProp,
    multiple = false,
    validate,
    onReject,
    onUpload,
    onCheck,
    onRemove,
    onOrphan,
    onBusyChange,
    autoUpload = true,
    concurrency: concurrencyProp = DEFAULT_CONCURRENCY,
    disabled = false,
    readOnly = false,
    required = false,
    invalid = false,
    name,
    form,
    formValue,
    locale = "en-US",
    labels: labelsProp,
    id,
    ref,
    "aria-labelledby": labelledBy,
    "aria-describedby": describedBy,
    ...rest
  } = props;
  const [controlled] = React.useState(valueProp !== undefined);
  const [inner, setInner] =
    React.useState<readonly FileUploadEntry[]>(defaultValue);
  const [view, setView] = React.useState<ReadonlyMap<string, RowView>>(NO_VIEW);
  const [, setRevision] = React.useState(0);
  const [messages, setMessages] = React.useState<readonly Message[]>([]);
  const [invalidSeen, setInvalid] = React.useState<InvalidKind | null>(null);
  const [hintIds, setHintIds] = React.useState<string[]>([]);
  const [c] = React.useState(() =>
    createController({
      setInner,
      setView,
      bump: () => setRevision((n) => n + 1),
      setMessages,
      setInvalid,
      setHintIds,
    }),
  );
  const prefix = React.useId();
  const messageId = React.useId();
  const value = controlled ? (valueProp ?? inner) : inner;
  const switched = controlled !== (valueProp !== undefined);

  const validConcurrency =
    concurrencyProp === Infinity ||
    (Number.isInteger(concurrencyProp) && concurrencyProp >= 1);
  const concurrency = validConcurrency ? concurrencyProp : DEFAULT_CONCURRENCY;
  const maxSize =
    maxSizeProp !== undefined && Number.isFinite(maxSizeProp) && maxSizeProp > 0
      ? maxSizeProp
      : undefined;
  const maxFiles = !multiple
    ? 1
    : maxFilesProp !== undefined &&
        (maxFilesProp === Infinity ||
          (Number.isInteger(maxFilesProp) && maxFilesProp >= 1))
      ? maxFilesProp
      : Infinity;

  React.useEffect(() => {
    if (!switched || reportedMode) return;
    reportedMode = true;
    console.error(
      `FileUpload: a field changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Its first render decides, as in Base UI: a value other than undefined makes it controlled for good.`,
    );
  }, [switched, controlled]);

  React.useEffect(() => {
    if (validConcurrency || reportedConcurrency) return;
    reportedConcurrency = true;
    console.error(
      `FileUpload: concurrency must be a whole number of 1 or more, or Infinity, got ${concurrencyProp}.`,
    );
  }, [validConcurrency, concurrencyProp]);

  const labels = React.useMemo(() => mergeLabels(labelsProp), [labelsProp]);
  const tokens = React.useMemo(() => parseAccept(accept), [accept]);
  const limits = React.useMemo<FileUploadLimits>(
    () => ({
      accept: tokens,
      types: [...new Set(tokens.map(acceptWord))].filter(Boolean),
      maxSize: maxSize === undefined ? undefined : formatBytes(maxSize, locale),
      maxFiles: multiple && maxFiles !== Infinity ? maxFiles : undefined,
    }),
    [tokens, maxSize, maxFiles, multiple, locale],
  );
  const hint = labels.hint(limits);

  const canUpload = !!onUpload;
  const { counts, keptBytes } = React.useMemo(
    () => tally(value, view, canUpload),
    [value, view, canUpload],
  );
  const positions = React.useMemo(() => positionsOf(value), [value]);
  const files = React.useMemo(() => keptFiles(value), [value]);
  const met = React.useMemo(() => value.some(meetsRequired), [value]);
  const busy = counts.queued + counts.uploading + counts.processing > 0;
  // required yields under readOnly, as on a native read-only input; the busy hold stays.
  const seen = readOnly && invalidSeen === "required" ? null : invalidSeen;
  const message = seen ? labels[seen] : undefined;
  const marked = invalid || seen !== null;

  React.useLayoutEffect(() => {
    const settings: Settings = {
      controlled,
      defaultValue,
      onValueChange,
      tokens,
      maxSize,
      maxFiles,
      multiple,
      validate,
      onReject,
      onUpload,
      onCheck,
      onRemove,
      onOrphan,
      onBusyChange,
      autoUpload,
      concurrency,
      disabled,
      readOnly,
      labels,
      limits,
      prefix,
    };
    commit(c, settings, value, files);
    reportBusy(c, busy);
  });

  // Busy blocks a native submit while transfers run; the carrier is the one imperative sync.
  React.useLayoutEffect(() => {
    c.validity?.setCustomValidity(busy ? labels.busy : "");
  }, [c, busy, labels.busy, name, onUpload]);

  React.useEffect(() => mount(c), [c]);
  React.useEffect(() => watchInput(c), [c]);

  // A reset button's dispatch runs microtasks between listeners, so the rows follow once the
  // whole dispatch (React's onReset included) and the browser's own reset of its inputs are done.
  React.useEffect(() => {
    const owner = c.picker?.form;
    if (!owner) return;
    const onReset = (event: Event) => {
      setTimeout(() => {
        if (!event.defaultPrevented && !c.unmounted) resetTo(c, event);
      });
    };
    owner.addEventListener("reset", onReset);

    return () => owner.removeEventListener("reset", onReset);
  }, [c, form]);

  const api = React.useMemo<FileUploadApi>(
    () => ({
      entries: value,
      counts,
      keptBytes,
      busy,
      hasErrors: counts.error > 0,
      disabled,
      readOnly,
      locale,
      labels,
      limits,
      ...c.actions,
    }),
    [
      c,
      value,
      counts,
      keptBytes,
      busy,
      disabled,
      readOnly,
      locale,
      labels,
      limits,
    ],
  );

  const context = React.useMemo<RootContextValue>(
    () => ({
      c,
      api,
      view,
      positions,
      hint,
      hintIds,
      describedBy,
      labelledBy,
      messageId,
      message,
      invalid: marked,
      canUpload,
    }),
    [
      c,
      api,
      view,
      positions,
      hint,
      hintIds,
      describedBy,
      labelledBy,
      messageId,
      message,
      marked,
      canUpload,
    ],
  );

  const holdRoot = React.useCallback(
    (node: HTMLDivElement | null) => attachRoot(c, node),
    [c],
  );
  const rootRef = useComposedRef(holdRoot, ref);
  const pickerRef = React.useCallback(
    (node: HTMLInputElement | null) => attachInput(c, "picker", node),
    [c],
  );
  const validityRef = React.useCallback(
    (node: HTMLInputElement | null) => attachInput(c, "validity", node),
    [c],
  );
  // The picker and the carrier are hidden from assistive tech, as Base UI's hidden inputs are,
  // and hand a focus they get (a label's click) to the first Trigger, which carries the names.
  const toTrigger = () => firstTrigger(c)?.focus();
  const onInvalid = (event: React.FormEvent<HTMLInputElement>) => {
    event.preventDefault();
    refuse(c, event.currentTarget.validity.valueMissing ? "required" : "busy");
  };
  const validity = name !== undefined && (
    <input
      ref={validityRef}
      type="file"
      data-slot="file-upload-carrier"
      name={onUpload ? undefined : name}
      form={form}
      multiple={multiple}
      tabIndex={-1}
      aria-hidden="true"
      disabled={disabled}
      required={required && !readOnly && !met}
      onFocus={toTrigger}
      onInvalid={onInvalid}
      className="sr-only"
    />
  );

  return (
    <FileUploadContext.Provider value={context}>
      <div
        ref={rootRef}
        data-slot="file-upload"
        data-disabled={disabled || undefined}
        data-invalid={marked || undefined}
        className={cn("flex min-w-0 flex-col gap-3", className)}
        {...rest}
      >
        {children ?? (
          <>
            <FileUploadDropzone />
            <FileUploadList />
          </>
        )}
        <input
          ref={pickerRef}
          type="file"
          data-slot="file-upload-picker"
          id={id}
          form={form}
          accept={accept}
          multiple={multiple}
          disabled={disabled || readOnly}
          tabIndex={-1}
          aria-hidden="true"
          onFocus={toTrigger}
          onClick={() => pickerClicked(c)}
          onChange={(event) => pickerChanged(c, event)}
          className="sr-only"
        />
        {onUpload &&
          name !== undefined &&
          value
            .filter((entry) => entry.status === "done")
            .map((entry) => (
              <input
                key={entry.id}
                type="hidden"
                name={name}
                form={form}
                disabled={disabled}
                value={
                  formValue ? formValue(entry) : String(entry.result ?? "")
                }
              />
            ))}
        {validity}
        {message && (
          <span id={messageId} hidden>
            {message}
          </span>
        )}
        <div
          role="status"
          aria-atomic="false"
          aria-relevant="additions"
          className="sr-only"
        >
          {messages.map((message) => (
            <span key={message.key} className="block">
              {message.text}
            </span>
          ))}
        </div>
      </div>
    </FileUploadContext.Provider>
  );
}

// The drop target on stock Empty, outlined as shadcn's empty-outline, invalid as the stock Input; a click
// on its open area opens the picker. Every element entered is held until left or detached.
function FileUploadDropzone({
  className,
  children,
  onClick,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  ...props
}: FileUploadDropzoneProps) {
  const { c, api, hint, invalid } = useRoot();
  const [dragging, setDragging] = React.useState(false);
  const entered = React.useRef<Node[]>([]);
  const hintId = React.useId();
  const blocked = api.disabled || api.readOnly;

  // Every file drag is prevented, so a drop the field refuses never opens the file in the tab.
  const hold = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = blocked ? "none" : "copy";
    const target = event.target as Node;
    if (!entered.current.includes(target)) entered.current.push(target);
    setDragging(true);
  };

  return (
    <Empty
      data-slot="file-upload-dropzone"
      data-dragging={(dragging && !blocked) || undefined}
      data-disabled={api.disabled || undefined}
      data-invalid={invalid || undefined}
      className={cn(
        "border data-dragging:border-solid data-dragging:border-primary data-invalid:ring-3 data-invalid:ring-destructive/20 data-invalid:not-data-dragging:border-destructive dark:data-invalid:ring-destructive/40 dark:data-invalid:not-data-dragging:border-destructive/50",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        const hit = (event.target as Element).closest(INTERACTIVE);
        if (hit && event.currentTarget.contains(hit)) return;
        openPicker(c, null);
      }}
      onDragEnter={(event) => {
        onDragEnter?.(event);
        if (hasFiles(event)) hold(event);
      }}
      onDragOver={(event) => {
        onDragOver?.(event);
        if (hasFiles(event)) hold(event);
      }}
      onDragLeave={(event) => {
        onDragLeave?.(event);
        if (!hasFiles(event)) return;
        const zone = event.currentTarget;
        entered.current = entered.current.filter(
          (node) => node !== event.target && zone.contains(node),
        );
        if (entered.current.length === 0) setDragging(false);
      }}
      onDrop={(event) => {
        onDrop?.(event);
        if (!hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = blocked ? "none" : "copy";
        entered.current = [];
        setDragging(false);
        if (blocked) return;
        addFiles(
          c,
          Array.from(event.dataTransfer.files),
          event.nativeEvent,
          null,
        );
      }}
      {...props}
    >
      <DropzoneHintContext.Provider
        value={children === undefined && hint ? hintId : undefined}
      >
        {children ?? (
          <>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="CloudUploadIcon"
                  hugeicons="CloudUploadIcon"
                  phosphor="CloudArrowUpIcon"
                  tabler="IconCloudUpload"
                  remixicon="RiUploadCloud2Line"
                  aria-hidden="true"
                />
              </EmptyMedia>
              <EmptyTitle>{api.labels.dropzone}</EmptyTitle>
              <FileUploadDropzoneHint id={hintId} />
            </EmptyHeader>
            <EmptyContent>
              <FileUploadTrigger />
            </EmptyContent>
          </>
        )}
      </DropzoneHintContext.Provider>
    </Empty>
  );
}

// The limits in words (labels.hint), or children of your own; each hint shown describes every
// Trigger, and an empty one renders nothing.
function FileUploadDropzoneHint({
  id,
  children,
  ...props
}: FileUploadDropzoneHintProps) {
  const { c, hint } = useRoot();
  const generated = React.useId();
  const hintId = id ?? generated;
  const text = children ?? hint;
  const shown = !!text;
  React.useLayoutEffect(
    () => (shown ? addHint(c, hintId) : undefined),
    [c, hintId, shown],
  );
  if (!shown) return null;

  return (
    <EmptyDescription
      data-slot="file-upload-dropzone-hint"
      id={hintId}
      {...props}
    >
      {text}
    </EmptyDescription>
  );
}

// Opens the picker; named by the field's label and its own words, described by the limits. render
// replaces the outline Button wholly, as Base UI's render does, and gets the Trigger's props and ref.
function FileUploadTrigger({
  className,
  children,
  variant = "outline",
  size,
  render,
  disabled,
  onClick,
  id,
  ref,
  "aria-labelledby": ownLabelledBy,
  "aria-describedby": ownDescribedBy,
  ...props
}: FileUploadTriggerProps) {
  const { c, api, labelledBy, describedBy, hintIds, message, messageId } =
    useRoot();
  const zoneHint = React.useContext(DropzoneHintContext);
  const generated = React.useId();
  const triggerId = id ?? generated;
  const register = React.useCallback(
    (node: HTMLElement | null) => enlist(c.triggers, node),
    [c],
  );
  const composed = useComposedRef(register, ref);
  const off = !!disabled || api.disabled || api.readOnly;
  // A plain button render never submits, as the stock Button; a function render sets its own type.
  const plain = React.isValidElement(render) && render.type === "button";

  return useRender({
    render: render ?? <Button variant={variant} size={size} />,
    ref: composed,
    state: { disabled: off },
    props: mergeProps<"button">(
      { "data-slot": "file-upload-trigger" } as React.ComponentProps<"button">,
      {
        ...(plain ? { type: "button" as const } : {}),
        id: triggerId,
        disabled: off,
        "aria-labelledby":
          ownLabelledBy ??
          (labelledBy ? `${labelledBy} ${triggerId}` : undefined),
        "aria-describedby": joinIds(
          ownDescribedBy,
          describedBy,
          zoneHint,
          ...hintIds,
          message && messageId,
        ),
        onClick: (event) => {
          onClick?.(event);
          if (event.defaultPrevented || repeated(event)) return;
          openPicker(c, null);
        },
        children: children ?? (
          <>
            <IconPlaceholder
              lucide="UploadIcon"
              hugeicons="Upload01Icon"
              phosphor="UploadSimpleIcon"
              tabler="IconUpload"
              remixicon="RiUploadLine"
              data-icon="inline-start"
            />
            {api.labels.choose}
          </>
        ),
      },
      props as React.ComponentProps<"button">,
      { className: className as string | undefined },
    ),
  });
}

// The rows, only while there are any: one FileUploadItem each, or what children draws per entry.
function FileUploadList({
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: FileUploadListProps) {
  const { api } = useRoot();
  if (api.entries.length === 0) return null;
  const rows =
    typeof children === "function"
      ? api.entries.map((entry) => (
          <React.Fragment key={entry.id}>{children(entry)}</React.Fragment>
        ))
      : (children ??
        api.entries.map((entry) => (
          <FileUploadItem key={entry.id} entry={entry} />
        )));

  return (
    <ul
      data-slot="file-upload-list"
      aria-label={
        ariaLabel ?? (props["aria-labelledby"] ? undefined : api.labels.list)
      }
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {rows}
    </ul>
  );
}

// A list row: an li around the stock Attachment, its state following the row's phase.
function FileUploadItem({
  entry,
  className,
  children,
  orientation,
  ...props
}: FileUploadItemProps) {
  const { c, view, positions } = useRoot();
  const row = view.get(entry.id);
  const phase = phaseOf(entry, row);
  const position = positions.get(entry.id) ?? LONE;
  const descriptionId = React.useId();
  const [descriptions, setDescriptions] = React.useState(0);
  const describe = React.useCallback(() => {
    setDescriptions((count) => count + 1);

    return () => setDescriptions((count) => count - 1);
  }, []);
  const described = descriptions > 0;
  const description = React.useMemo(
    () => ({ described, describe }),
    [described, describe],
  );
  const node = React.useRef<HTMLLIElement>(null);
  const id = entry.id;
  React.useLayoutEffect(() => {
    const element = node.current;
    if (!element) return;
    c.rows.set(id, element);

    return () => {
      holdLeaving(c, id, element);
      if (c.rows.get(id) === element) c.rows.delete(id);
    };
  }, [c, id]);

  const item = React.useMemo<FileUploadItemState>(
    () => ({
      entry,
      phase,
      progress: row?.progress ?? null,
      canceling: row?.canceling ?? false,
      checking: row?.checking ?? false,
      removing: row?.removing ?? false,
      removeError: row?.removeError,
      position,
      descriptionId,
    }),
    [
      entry,
      phase,
      row?.progress,
      row?.canceling,
      row?.checking,
      row?.removing,
      row?.removeError,
      position,
      descriptionId,
    ],
  );

  return (
    <FileUploadItemContext.Provider value={item}>
      <RowDescriptionContext.Provider value={description}>
        <li ref={node} data-slot="file-upload-item" data-phase={phase}>
          <Attachment
            state={row?.removing ? "processing" : ATTACHMENT_STATE[phase]}
            orientation={orientation}
            className={cn(orientation !== "vertical" && "w-full", className)}
            {...props}
          >
            {children ?? (
              <>
                <FileUploadItemPreview />
                <AttachmentContent>
                  <FileUploadItemName />
                  <FileUploadItemDescription />
                  <FileUploadItemProgress />
                </AttachmentContent>
                <AttachmentActions>
                  <FileUploadItemCancel />
                  <FileUploadItemRetry />
                  <FileUploadItemReplace />
                  <FileUploadItemRemove />
                </AttachmentActions>
              </>
            )}
          </Attachment>
        </li>
      </RowDescriptionContext.Provider>
    </FileUploadItemContext.Provider>
  );
}

// The picture of a row: your previewUrl as given, else an image File's object URL, made after
// mount and revoked (never returned again) once not shown; none for any other file.
function useFileUploadPreview(
  entry: FileUploadPreviewSource | null | undefined,
  options?: FileUploadPreviewOptions,
): string | undefined {
  const enabled = options?.enabled ?? true;
  const file = entry?.file;
  const owned =
    enabled &&
    !!entry &&
    !entry.previewUrl &&
    !!file &&
    getFileKind(entry) === "image";
  const [preview, setPreview] = React.useState<{
    file: File;
    url: string;
  } | null>(null);
  React.useEffect(() => {
    if (!owned || !file) return;

    return showPreview(file, setPreview);
  }, [owned, file]);
  if (!enabled) return undefined;

  return (
    entry?.previewUrl ||
    (owned && preview?.file === file ? preview.url : undefined)
  );
}

// The row's picture through useFileUploadPreview; otherwise, or when the image fails to load, the
// kind icon. It keeps attachment-media: the stock styles pad the Attachment by that slot.
function FileUploadItemPreview({
  alt = "",
  variant,
  children,
  ...props
}: FileUploadItemPreviewProps) {
  const { view } = useRoot();
  const { entry, phase } = useItem();
  const [broken, setBroken] = React.useState<string | null>(null);
  const src = useFileUploadPreview(entry, { enabled: children === undefined });
  const image = !!src && src !== broken;
  // A transfer that says nothing of its share spins where the icon was; a picture stays.
  const spinning = phase === "uploading" && !!view.get(entry.id)?.indeterminate;

  return (
    <AttachmentMedia
      variant={variant ?? (image && children === undefined ? "image" : "icon")}
      {...props}
    >
      {children ??
        (image ? (
          <img src={src} alt={alt} onError={() => setBroken(src)} />
        ) : spinning ? (
          <Spinner aria-hidden="true" />
        ) : (
          <FileUploadKindIcon file={entry} />
        ))}
    </AttachmentMedia>
  );
}

// The stem truncates, the extension stays; an inline bdi starts any script at the row's start edge.
// Keyboard focus in the row wraps the name inline, extension last; reduced motion stills shimmer.
function FileUploadItemName({
  className,
  children,
  ...props
}: FileUploadItemNameProps) {
  const { entry } = useItem();
  const { stem, extension } = splitFileName(entry.name);

  return (
    <AttachmentTitle
      data-slot="file-upload-item-name"
      className={cn("motion-reduce:shimmer-none", className)}
      {...props}
    >
      {children ?? (
        <bdi className="inline-flex max-w-full align-top group-has-focus-visible/attachment:inline">
          <span className="truncate group-has-focus-visible/attachment:break-all group-has-focus-visible/attachment:whitespace-normal">
            {stem}
          </span>
          {extension && <span className="shrink-0">{extension}</span>}
        </bdi>
      )}
    </AttachmentTitle>
  );
}

function describeRow(api: FileUploadApi, item: FileUploadItemState) {
  const { labels, limits, locale } = api;
  const { entry, phase, progress, canceling, checking, removing, removeError } =
    item;
  if (removeError) return removeError;
  // A row given without a size says its words alone; a bdi keeps the size's number before its unit
  // in a right-to-left row, as the name's bdi keeps the name's order.
  const sized = (words: string) =>
    entry.size === undefined ? (
      words
    ) : (
      <>
        <bdi>{formatBytes(entry.size, locale)}</bdi> · {words}
      </>
    );
  if (removing) return sized(labels.removing);
  const error = entry.error;
  if (phase === "error" && error) {
    if (error.reason === "transfer" && error.message) {
      return `${labels.phase.error} · ${error.message}`;
    }
    const reason = error.message ?? labels.refusal[error.reason](limits);

    // A file over maxSize keeps its own size beside the limit it broke.
    return error.reason === "size" ? sized(reason) : reason;
  }
  if (!entry.file && entry.status === "idle" && entry.result === undefined) {
    return sized(labels.reselect);
  }
  const word = canceling
    ? labels.canceling
    : checking
      ? labels.checking
      : labels.phase[phase];
  const percent =
    phase === "uploading" && progress !== null
      ? ` · ${formatPercent(progress, locale)}`
      : "";

  return sized(`${word}${percent}`);
}

// Size and phase, or the error, which wraps; a check marks done and an alert any failure, so the
// state never rests on colour. The row's actions are described by it.
function FileUploadItemDescription({
  className,
  children,
  ...props
}: FileUploadItemDescriptionProps) {
  const { api } = useRoot();
  const item = useItem();
  const { describe } = React.useContext(RowDescriptionContext);
  const failed = item.phase === "error" || item.removeError !== undefined;
  React.useLayoutEffect(() => describe(), [describe]);

  return (
    <AttachmentDescription
      data-slot="file-upload-item-description"
      id={item.descriptionId}
      className={cn(
        "[&>svg]:me-1 [&>svg]:inline-block [&>svg:not([class*='size-'])]:size-3",
        failed && "whitespace-normal",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          {failed ? (
            <IconPlaceholder
              lucide="CircleAlertIcon"
              hugeicons="AlertCircleIcon"
              phosphor="WarningCircleIcon"
              tabler="IconAlertCircle"
              remixicon="RiErrorWarningLine"
              aria-hidden="true"
            />
          ) : item.phase === "done" && !item.removing ? (
            <IconPlaceholder
              lucide="CheckIcon"
              hugeicons="Tick02Icon"
              phosphor="CheckIcon"
              tabler="IconCheck"
              remixicon="RiCheckLine"
              aria-hidden="true"
            />
          ) : null}
          {describeRow(api, item)}
        </>
      )}
    </AttachmentDescription>
  );
}

// Stock Progress while the share sent is known; an unknown total draws no bar.
function FileUploadItemProgress({ ...props }: FileUploadItemProgressProps) {
  const { api } = useRoot();
  const { entry, phase, progress, position } = useItem();
  if (phase !== "uploading" || progress === null) return null;
  const percent = Math.round(progress * 100);

  return (
    <Progress
      data-slot="file-upload-item-progress"
      value={percent}
      aria-label={api.labels.progress(entry.name, position)}
      getAriaValueText={(_formatted, shown) =>
        api.labels.progressText(shown ?? percent, api.locale)
      }
      locale={api.locale}
      {...props}
    />
  );
}

// Where a row action's focus goes when it leaves: the part its own press would hand focus to. A
// Remove leaves with its row, whose removal moves focus itself.
function successorOf(action: RowActionName): FocusRequest["part"] | null {
  if (action === "retry") return "cancel";

  return action === "remove" ? null : "remove";
}

// A row action on the stock AttachmentAction. One that leaves while focused, as a Cancel when its
// upload ends or a Retry that retry() took, hands focus to its successor in the row.
function RowAction({
  action,
  rowId,
  ref,
  ...props
}: FileUploadItemActionProps & {
  action: RowActionName;
  rowId: string;
}) {
  const { c } = useRoot();
  const node = React.useRef<HTMLElement | null>(null);
  const composed = useComposedRef(node, ref);
  React.useLayoutEffect(() => {
    const element = node.current;
    const registry =
      action === "remove"
        ? c.removeButtons
        : action === "cancel"
          ? c.cancelButtons
          : null;
    if (element && registry) registry.set(rowId, element);

    return () => {
      if (element && registry?.get(rowId) === element) registry.delete(rowId);
      const part = successorOf(action);
      if (part && element && isFocused(element)) {
        const request: FocusRequest = { part, id: rowId };
        c.focusTo ??= request;
        // StrictMode re-runs this cleanup after the commit; a request no commit took expires.
        queueMicrotask(() => {
          if (c.focusTo === request) c.focusTo = null;
        });
      }
    };
  }, [c, action, rowId]);

  return <AttachmentAction ref={composed} {...props} />;
}

function FileUploadItemCancel({
  children,
  disabled,
  onClick,
  "aria-describedby": describedBy,
  ...props
}: FileUploadItemActionProps) {
  const { c, api } = useRoot();
  const { entry, phase, canceling, checking, position, descriptionId } =
    useItem();
  const { described } = React.useContext(RowDescriptionContext);
  const running = phase === "queued" || phase === "uploading" || checking;
  if (api.readOnly || !running) return null;

  return (
    <RowAction
      action="cancel"
      rowId={entry.id}
      data-slot="file-upload-item-cancel"
      aria-label={api.labels.cancel(entry.name, position)}
      aria-describedby={joinIds(described && descriptionId, describedBy)}
      disabled={disabled || api.disabled || canceling}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        // Focus moves first: the Cancel is disabled while its transport winds down.
        if (isFocused(event.currentTarget)) {
          focusOn(c, [c.removeButtons.get(entry.id)]);
        }
        cancel(c, entry.id);
      }}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="SquareIcon"
          hugeicons="StopIcon"
          phosphor="StopIcon"
          tabler="IconPlayerStop"
          remixicon="RiStopLine"
        />
      )}
    </RowAction>
  );
}

function FileUploadItemRetry({
  children,
  disabled,
  onClick,
  "aria-describedby": describedBy,
  ...props
}: FileUploadItemActionProps) {
  const { c, api, canUpload } = useRoot();
  const { entry, phase, position, descriptionId } = useItem();
  const { described } = React.useContext(RowDescriptionContext);
  if (api.readOnly || phase !== "error" || !retryable(entry, canUpload)) {
    return null;
  }

  return (
    <RowAction
      action="retry"
      rowId={entry.id}
      data-slot="file-upload-item-retry"
      aria-label={api.labels.retry(entry.name, position)}
      aria-describedby={joinIds(described && descriptionId, describedBy)}
      disabled={disabled || api.disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        if (isFocused(event.currentTarget)) {
          requestFocus(c, { part: "cancel", id: entry.id });
        }
        retry(c, entry.id);
      }}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="RotateCwIcon"
          hugeicons="Rotate01Icon"
          phosphor="ArrowClockwiseIcon"
          tabler="IconRotateClockwise2"
          remixicon="RiRefreshLine"
        />
      )}
    </RowAction>
  );
}

// On a refused row: picks a file for its place, checked again and given a new id.
function FileUploadItemReplace({
  children,
  disabled,
  onClick,
  "aria-describedby": describedBy,
  ...props
}: FileUploadItemActionProps) {
  const { c, api, view } = useRoot();
  const { entry, position, descriptionId } = useItem();
  const { described } = React.useContext(RowDescriptionContext);
  if (api.readOnly || !isRefused(entry) || view.get(entry.id)?.phase)
    return null;

  return (
    <RowAction
      action="replace"
      rowId={entry.id}
      data-slot="file-upload-item-replace"
      aria-label={api.labels.replace(entry.name, position)}
      aria-describedby={joinIds(described && descriptionId, describedBy)}
      disabled={disabled || api.disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        openPicker(c, entry.id);
      }}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="UploadIcon"
          hugeicons="Upload01Icon"
          phosphor="UploadSimpleIcon"
          tabler="IconUpload"
          remixicon="RiUploadLine"
        />
      )}
    </RowAction>
  );
}

// Drops the row, aborting a running transfer; a persisted row asks onRemove first, and its Remove
// is natively disabled while onRemove runs.
function FileUploadItemRemove({
  children,
  disabled,
  onClick,
  "aria-describedby": describedBy,
  ...props
}: FileUploadItemActionProps) {
  const { c, api } = useRoot();
  const { entry, removing, position, descriptionId } = useItem();
  const { described } = React.useContext(RowDescriptionContext);
  if (api.readOnly) return null;

  return (
    <RowAction
      action="remove"
      rowId={entry.id}
      data-slot="file-upload-item-remove"
      aria-label={api.labels.remove(entry.name, position)}
      aria-describedby={joinIds(described && descriptionId, describedBy)}
      disabled={disabled || api.disabled || removing}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        removeRows(c, [entry.id], "remove", event.nativeEvent);
      }}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="XIcon"
          hugeicons="Cancel01Icon"
          phosphor="XIcon"
          tabler="IconX"
          remixicon="RiCloseLine"
        />
      )}
    </RowAction>
  );
}

// Removes every row, aborting running transfers; natively disabled while there are none, when a
// focus it holds moves to the first Trigger in the same commit.
function FileUploadClear({
  children,
  variant = "ghost",
  disabled,
  onClick,
  ref,
  ...props
}: FileUploadClearProps) {
  const { c, api } = useRoot();
  const register = React.useCallback(
    (node: HTMLElement | null) => enlist(c.clears, node),
    [c],
  );
  const composed = useComposedRef(register, ref);
  if (api.readOnly) return null;

  return (
    <Button
      data-slot="file-upload-clear"
      ref={composed}
      variant={variant}
      disabled={disabled || api.disabled || api.entries.length === 0}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || repeated(event)) return;
        const held = isFocused(event.currentTarget);
        removeRows(
          c,
          api.entries.map((entry) => entry.id),
          "clear",
          event.nativeEvent,
          held ? event.currentTarget : null,
        );
      }}
      {...props}
    >
      {children ?? api.labels.clear}
    </Button>
  );
}

// A generic icon per kind of file; the span keeps the icon libraries' own props out of reach.
function FileUploadKindIcon({
  kind,
  file,
  className,
  ...props
}: FileUploadKindIconProps) {
  const resolved = kind ?? (file ? getFileKind(file) : "file");

  return (
    <span
      data-slot="file-upload-kind-icon"
      aria-hidden="true"
      className={cn("contents", className)}
      {...props}
    >
      {kindIcon(resolved)}
    </span>
  );
}

function kindIcon(kind: FileUploadKind) {
  switch (kind) {
    case "image":
      return (
        <IconPlaceholder
          lucide="FileImageIcon"
          hugeicons="Image01Icon"
          phosphor="FileImageIcon"
          tabler="IconPhoto"
          remixicon="RiFileImageLine"
        />
      );
    case "video":
      return (
        <IconPlaceholder
          lucide="FileVideoIcon"
          hugeicons="FileVideoIcon"
          phosphor="FileVideoIcon"
          tabler="IconVideo"
          remixicon="RiFileVideoLine"
        />
      );
    case "audio":
      return (
        <IconPlaceholder
          lucide="FileAudioIcon"
          hugeicons="FileAudioIcon"
          phosphor="FileAudioIcon"
          tabler="IconFileMusic"
          remixicon="RiFileMusicLine"
        />
      );
    case "archive":
      return (
        <IconPlaceholder
          lucide="FileArchiveIcon"
          hugeicons="FileZipIcon"
          phosphor="FileZipIcon"
          tabler="IconFileZip"
          remixicon="RiFileZipLine"
        />
      );
    case "spreadsheet":
      return (
        <IconPlaceholder
          lucide="FileSpreadsheetIcon"
          hugeicons="FileSpreadsheetIcon"
          phosphor="FileXlsIcon"
          tabler="IconFileSpreadsheet"
          remixicon="RiFileExcelLine"
        />
      );
    case "code":
      return (
        <IconPlaceholder
          lucide="FileCodeIcon"
          hugeicons="FileCodeIcon"
          phosphor="FileCodeIcon"
          tabler="IconFileCode"
          remixicon="RiFileCodeLine"
        />
      );
    case "document":
      return (
        <IconPlaceholder
          lucide="FileTextIcon"
          hugeicons="File02Icon"
          phosphor="FileTextIcon"
          tabler="IconFileText"
          remixicon="RiFileTextLine"
        />
      );
    default:
      return (
        <IconPlaceholder
          lucide="FileIcon"
          hugeicons="File01Icon"
          phosphor="FileIcon"
          tabler="IconFile"
          remixicon="RiFileLine"
        />
      );
  }
}

export {
  FileUpload,
  FileUploadDropzone,
  FileUploadDropzoneHint,
  FileUploadTrigger,
  FileUploadList,
  FileUploadItem,
  FileUploadItemPreview,
  FileUploadItemName,
  FileUploadItemDescription,
  FileUploadItemProgress,
  FileUploadItemCancel,
  FileUploadItemRetry,
  FileUploadItemReplace,
  FileUploadItemRemove,
  FileUploadClear,
  FileUploadKindIcon,
  FileUploadError,
  FILE_UPLOAD_LABELS,
  formatBytes,
  getFileKind,
  splitFileName,
  useFileUpload,
  useFileUploadItem,
  useFileUploadPreview,
};
export type {
  FileUploadProps,
  FileUploadDropzoneProps,
  FileUploadDropzoneHintProps,
  FileUploadTriggerProps,
  FileUploadListProps,
  FileUploadItemProps,
  FileUploadItemPreviewProps,
  FileUploadItemNameProps,
  FileUploadItemDescriptionProps,
  FileUploadItemProgressProps,
  FileUploadItemActionProps,
  FileUploadClearProps,
  FileUploadKindIconProps,
  FileUploadEntry,
  FileUploadStatus,
  FileUploadPhase,
  FileUploadErrorReason,
  FileUploadRefusalReason,
  FileUploadFailureReason,
  FileUploadChangeReason,
  FileUploadChangeDetails,
  FileUploadRejection,
  FileUploadLimits,
  FileUploadPosition,
  FileUploadTransfer,
  FileUploadLabels,
  FileUploadLabelsInput,
  FileUploadCounts,
  FileUploadKind,
  FileUploadApi,
  FileUploadItemState,
  FileUploadPreviewSource,
  FileUploadPreviewOptions,
};
