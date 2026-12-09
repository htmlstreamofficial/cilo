import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

// The default bottom sheet: a named header, a body of text and a footer whose
// one button closes it, since there is nothing to commit or cancel.
function BasicDrawer() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Shipping policy</DrawerTitle>
          <DrawerDescription>
            How and when your order reaches you.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <p>
            Orders placed before 2 pm ship the same business day. Delivery
            usually takes three to five business days, depending on your
            location and the shipping method you chose at checkout.
          </p>
          <p>
            You will receive a tracking link by email as soon as the parcel
            leaves our warehouse.
          </p>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Got it</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export { BasicDrawer };
