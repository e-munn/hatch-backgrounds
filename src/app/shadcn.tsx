import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Live } from "./live";

// shadcn components with hatching. Solid means committed; hatched means in between.
// files: the component sources a card copies (from src/components/ui).
export const SHADCN: { name: string; files: string[]; preview: React.ReactNode }[] = [
  {
    name: "button",
    files: ["button"],
    preview: (
      <Live>
        <div className="flex items-center gap-3">
          <Button variant="hatch">Deploy</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </Live>
    ),
  },
  {
    name: "card",
    files: ["card"],
    preview: (
      <Card className="w-64">
        <CardHeader>
          <CardTitle>Section A</CardTitle>
          <CardDescription>Ground floor, north wing.</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
  {
    name: "badge",
    files: ["badge"],
    preview: (
      <div className="flex gap-2">
        <Badge variant="hatch">Existing</Badge>
        <Badge variant="hatch" className="tile-cross">Proposed</Badge>
        <Badge variant="hatch" className="tile-dots">Removed</Badge>
      </div>
    ),
  },
];
