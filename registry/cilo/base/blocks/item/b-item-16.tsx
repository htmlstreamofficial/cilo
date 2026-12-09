"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";

const DELAY = 1200;

const APPS = [
  { id: "slack", name: "Slack" },
  { id: "shopify", name: "Shopify" },
  {
    id: "quickbooks",
    name: "QuickBooks",
    failsOnce: "the authorization expired",
  },
  {
    id: "xero",
    name: "Xero",
    comingSoon: "Coming soon · Not available in your region yet",
  },
];

type App = (typeof APPS)[number];
type Connection = {
  status: "idle" | "connecting" | "connected" | "failed";
  reason?: string;
};

// The verb keeps its button; the label puts the record in its name.
const ACTION = {
  idle: { verb: "Connect", label: (name: string) => `Connect ${name}` },
  connecting: {
    verb: "Connecting…",
    label: (name: string) => `Connecting to ${name}`,
  },
  connected: {
    verb: "Disconnect",
    label: (name: string) => `Disconnect ${name}`,
  },
  failed: {
    verb: "Retry",
    label: (name: string) => `Retry connecting ${name}`,
  },
} satisfies Record<Connection["status"], unknown>;

// While it waits the row still reads "Not connected"; the button shows the wait.
function describe({ status, reason }: Connection) {
  return status === "connected"
    ? "Connected"
    : status === "failed"
      ? `Couldn't connect: ${reason}`
      : "Not connected";
}

// Each row's button runs its own request: it shows a spinner and is disabled
// while it waits, then turns into Disconnect, or keeps the reason and offers Retry.
function IntegrationConnectionItems() {
  const [connections, setConnections] = React.useState<
    Record<string, Connection>
  >({ slack: { status: "connected" } });
  const [message, setMessage] = React.useState("");
  const failed = React.useRef(new Set<string>());
  const timers = React.useRef(new Set<ReturnType<typeof setTimeout>>());

  React.useEffect(() => {
    const pending = timers.current;

    return () => pending.forEach(clearTimeout);
  }, []);

  const update = (app: App, connection: Connection) =>
    setConnections((all) => ({ ...all, [app.id]: connection }));

  // A real app calls the server here; QuickBooks fails its first attempt.
  function connect(app: App) {
    update(app, { status: "connecting" });
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      if (app.failsOnce && !failed.current.has(app.id)) {
        failed.current.add(app.id);
        update(app, { status: "failed", reason: app.failsOnce });
        setMessage(`${app.name} couldn't connect: ${app.failsOnce}.`);
        return;
      }
      update(app, { status: "connected" });
      setMessage(`${app.name} connected.`);
    }, DELAY);
    timers.current.add(timer);
  }

  // Immediate here; a real app calls the server before the row goes back to Connect.
  function disconnect(app: App) {
    update(app, { status: "idle" });
    setMessage(`${app.name} disconnected.`);
  }

  return (
    <div className="w-full max-w-md">
      <ItemGroup aria-label="Integrations">
        {APPS.map((app) => {
          const connection = connections[app.id] ?? { status: "idle" };
          const pending = connection.status === "connecting";
          const action = ACTION[connection.status];

          return (
            <Item key={app.id} role="listitem" variant="outline">
              <ItemContent>
                <ItemTitle>{app.name}</ItemTitle>
                <ItemDescription>
                  {app.comingSoon ?? describe(connection)}
                </ItemDescription>
              </ItemContent>
              {!app.comingSoon && (
                <ItemActions>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pending}
                    aria-label={action.label(app.name)}
                    onClick={() =>
                      connection.status === "connected"
                        ? disconnect(app)
                        : connect(app)
                    }
                  >
                    {pending && <Spinner data-icon="inline-start" />}
                    {action.verb}
                  </Button>
                </ItemActions>
              )}
            </Item>
          );
        })}
      </ItemGroup>
      <p role="status" className="sr-only">
        {message}
      </p>
    </div>
  );
}

export { IntegrationConnectionItems };
