"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

// Membership changes are markers, not sender messages: the sentence says what
// happened (the icon is hidden) and bdi keeps a name from reordering it.
function MarkerMembership() {
  return (
    <div
      role="log"
      aria-label="Tower B steel"
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <Marker>
        <MarkerIcon>
          <IconPlaceholder
            lucide="UserPlusIcon"
            tabler="IconUserPlus"
            hugeicons="UserAdd01Icon"
            phosphor="UserPlusIcon"
            remixicon="RiUserAddLine"
          />
        </MarkerIcon>
        <MarkerContent>
          <bdi>Priya Shah</bdi> joined at{" "}
          <time dateTime="2026-10-12T10:02">10:02</time>
        </MarkerContent>
      </Marker>
      <div className="flex flex-col gap-1 text-sm">
        <p className="font-medium">Priya Shah</p>
        <p>Hi all, I&apos;m covering the crane schedule this week.</p>
      </div>
      <Marker>
        <MarkerIcon>
          <IconPlaceholder
            lucide="PencilIcon"
            tabler="IconPencil"
            hugeicons="EditIcon"
            phosphor="PencilIcon"
            remixicon="RiPencilLine"
          />
        </MarkerIcon>
        <MarkerContent>
          <bdi>Ken Ito</bdi> renamed the chat to <bdi>Tower B steel</bdi> at{" "}
          <time dateTime="2026-10-12T10:05">10:05</time>
        </MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <IconPlaceholder
            lucide="UserMinusIcon"
            tabler="IconUserMinus"
            hugeicons="UserRemove01Icon"
            phosphor="UserMinusIcon"
            remixicon="RiUserUnfollowLine"
          />
        </MarkerIcon>
        <MarkerContent>
          <bdi>Ana Ruiz</bdi> left at{" "}
          <time dateTime="2026-10-12T11:30">11:30</time>
        </MarkerContent>
      </Marker>
    </div>
  );
}

export { MarkerMembership };
