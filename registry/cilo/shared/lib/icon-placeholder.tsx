import * as React from "react";
import * as LucideIcons from "lucide-react";
import { type LucideIcon } from "lucide-react";

interface IconPlaceholderProps extends React.SVGAttributes<SVGSVGElement> {
  lucide: string;
  hugeicons?: string;
  phosphor?: string;
  tabler?: string;
  remixicon?: string;
}

// Local-dev/Storybook stand-in only, never ships: shadcn's transformIcons swaps every
// <IconPlaceholder> for the real icon at install. Renders lucide, the one icon dep here.
export function IconPlaceholder({
  lucide,
  hugeicons: _hugeicons,
  phosphor: _phosphor,
  tabler: _tabler,
  remixicon: _remixicon,
  ...props
}: IconPlaceholderProps) {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;
  const Icon = icons[lucide];

  if (!Icon) return null;

  return <Icon {...props} />;
}
