import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// The three shapes an alert takes: a title alone, a title with detail, and
// detail alone when there is nothing to headline.
function BasicAlert() {
  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <AlertTitle>Your changes have been saved</AlertTitle>
      </Alert>
      <Alert>
        <AlertTitle>Two-factor authentication is on</AlertTitle>
        <AlertDescription>
          You&apos;re asked for a code when you sign in on a new device.
        </AlertDescription>
      </Alert>
      <Alert>
        <AlertDescription>
          Deploys pause during Friday&apos;s maintenance window.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export { BasicAlert };
