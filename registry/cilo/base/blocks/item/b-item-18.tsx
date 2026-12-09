import * as React from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";

const CONTACTS = [
  { name: "Amara Kone", initials: "AK", role: "Site lead · North yard" },
  { name: "Jonas Lind", initials: "JL", role: "Estimator · Office" },
  { name: "Rosa Serrano", initials: "RS", role: "Safety officer · All sites" },
];

// The separator starts past the avatar column, so the faces read as one column,
// and none follows the last row.
function InsetSeparatorItems() {
  return (
    <ItemGroup className="max-w-sm" aria-label="Site contacts">
      {CONTACTS.map((contact, index) => (
        <React.Fragment key={contact.name}>
          <Item role="listitem">
            <ItemMedia aria-hidden="true">
              <Avatar>
                <AvatarFallback>{contact.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{contact.name}</ItemTitle>
              <ItemDescription>{contact.role}</ItemDescription>
            </ItemContent>
          </Item>
          {index < CONTACTS.length - 1 && (
            <ItemSeparator className="ms-14 data-horizontal:w-auto" />
          )}
        </React.Fragment>
      ))}
    </ItemGroup>
  );
}

export { InsetSeparatorItems };
