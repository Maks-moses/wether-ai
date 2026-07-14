import type { LucideIcon } from "lucide-react";

interface SectionHeadingProps {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export function SectionHeading({ icon: Icon, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <Icon aria-hidden="true" className="size-5 text-primary" strokeWidth={1.75} />
      <div>
        <h2 className="font-heading text-lg font-semibold text-foreground">{title}</h2>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
    </div>
  );
}
