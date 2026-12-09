"use client";

import * as React from "react";

import { toast } from "@/components/ui/toast";

const CONNECTION_ID = "connection-status";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

// One toast id follows the connection: urgent and lasting while offline, polite once it returns.
function ToastConnectionStatus() {
  const online = React.useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  const wasOffline = React.useRef(false);

  React.useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      toast.add({
        id: CONNECTION_ID,
        type: "warning",
        title: "Connection lost",
        description:
          "Changes you make are kept on this device and sync when you're back online.",
        priority: "high",
        timeout: 0,
      });
    } else if (wasOffline.current) {
      wasOffline.current = false;
      toast.add({
        id: CONNECTION_ID,
        type: "success",
        title: "Back online",
        description: "Changes made while offline are syncing now.",
        priority: "low",
        timeout: 5000,
      });
    }
  }, [online]);

  return (
    <p className="text-sm text-muted-foreground">
      {online
        ? "Online · changes sync as you make them."
        : "Offline · changes are kept on this device."}
    </p>
  );
}

export { ToastConnectionStatus };
