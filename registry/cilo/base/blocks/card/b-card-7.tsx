import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

// border-t on the footer is a styling hook: every style adds the matching top
// padding (nova and lyra already draw the rule on every footer).
function CardFooterWithBorder() {
  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardContent>
        <p>
          The footer has a border-t class applied, creating a visual separation
          between the content and footer sections.
        </p>
      </CardContent>
      <CardFooter className="border-t">
        <Button variant="outline" className="w-full">
          Footer with Border
        </Button>
      </CardFooter>
    </Card>
  );
}

export { CardFooterWithBorder };
