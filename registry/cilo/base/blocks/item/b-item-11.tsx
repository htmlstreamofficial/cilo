import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemTitle,
} from "@/components/ui/item";

// ItemFooter spans the full row below the content, here the record's metadata.
function ItemFooterMeta() {
  return (
    <Item variant="outline" className="max-w-md">
      <ItemContent>
        <ItemTitle>Quarterly Report Q4 2024</ItemTitle>
        <ItemDescription>
          Financial overview including revenue, expenses, and growth metrics for
          the fourth quarter.
        </ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="text-muted-foreground">Last updated 2 hours ago</span>
      </ItemFooter>
    </Item>
  );
}

export { ItemFooterMeta };
