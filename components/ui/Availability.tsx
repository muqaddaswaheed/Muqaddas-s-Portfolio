import StatusDot from "@/components/ui/StatusDot";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * The full availability line — roles, then project work. Inline from `sm` up
 * ("roles | projects") and stacked on phones; `stacked` keeps project work on
 * its own line at every width, for narrow cards.
 */
export default function Availability({
  stacked = false,
  className,
}: {
  stacked?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start gap-2.5 text-sm", className)}>
      {/* One line tall, so the dot sits level with the first line of text */}
      <span className="flex h-5 items-center">
        <StatusDot />
      </span>
      <p className="text-left leading-5 text-ink-muted">
        <span className="font-medium text-ink">{site.availability.roles}</span>
        {stacked ? (
          <br />
        ) : (
          <>
            <br className="sm:hidden" />
            <span aria-hidden className="mx-2 hidden text-line-strong sm:inline">
              |
            </span>
            <span className="sr-only">, </span>
          </>
        )}
        {site.availability.projects}
      </p>
    </div>
  );
}
