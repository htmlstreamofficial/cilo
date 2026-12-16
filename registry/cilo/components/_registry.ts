import { BEAM_COMPONENT } from "./beam/_registry";
import { CHAT_COMPOSER_COMPONENT } from "./chat-composer/_registry";
import { DATA_TABLE_COMPONENT } from "./data-table/_registry";
import { EVENT_CALENDAR_COMPONENT } from "./event-calendar/_registry";
import { FILE_UPLOAD_COMPONENT } from "./file-upload/_registry";
import { METER_COMPONENT } from "./meter/_registry";
import { NUMBER_FIELD_COMPONENT } from "./number-field/_registry";
import { PAYMENT_CARD_COMPONENT } from "./payment-card/_registry";
import { RATING_COMPONENT } from "./rating/_registry";
import { SORTABLE_COMPONENT } from "./sortable/_registry";
import { STEPPER_COMPONENT } from "./stepper/_registry";
import { THINKING_ORB_COMPONENT } from "./thinking-orb/_registry";
import { TREE_COMPONENT } from "./tree/_registry";
import { VOICE_GLOW_COMPONENT } from "./voice-glow/_registry";
import { VOICE_WORDS_COMPONENT } from "./voice-words/_registry";
import { WORKING_ARC_COMPONENT } from "./working-arc/_registry";

// Every component's items, each component a folder of its own beside this file.
export const COMPONENTS = [
  ...DATA_TABLE_COMPONENT,
  ...STEPPER_COMPONENT,
  ...TREE_COMPONENT,
  ...NUMBER_FIELD_COMPONENT,
  ...METER_COMPONENT,
  ...RATING_COMPONENT,
  ...FILE_UPLOAD_COMPONENT,
  ...SORTABLE_COMPONENT,
  ...THINKING_ORB_COMPONENT,
  ...BEAM_COMPONENT,
  ...VOICE_GLOW_COMPONENT,
  ...WORKING_ARC_COMPONENT,
  ...CHAT_COMPOSER_COMPONENT,
  ...VOICE_WORDS_COMPONENT,
  ...EVENT_CALENDAR_COMPONENT,
  ...PAYMENT_CARD_COMPONENT,
];
