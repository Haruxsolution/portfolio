import { type ProjectPreviewType } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  type: ProjectPreviewType;
  compact?: boolean;
}

export function ProjectPreview({ type, compact = false }: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-border bg-background/95",
        compact ? "h-48" : "h-56 sm:h-60"
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgb(var(--accent)/0.20),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-border/80 bg-surface-subtle/60 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border-strong/70" />
          <span className="h-2 w-2 rounded-full bg-border-strong/50" />
          <span className="h-2 w-2 rounded-full bg-border-strong/35" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-subtle">
          Sample UI Preview
        </span>
      </div>

      <div className="relative z-10 h-[calc(100%-2rem)] p-3.5">
        {type === "business-website" ? (
          <div className="flex h-full flex-col justify-between rounded-lg border border-border/80 bg-surface/90 p-3.5">
            <div className="space-y-2">
              <div className="h-1.5 w-14 rounded-full bg-gradient-to-r from-accent to-cyan" />
              <div className="h-3.5 w-4/5 rounded bg-foreground/85" />
              <div className="h-3.5 w-3/5 rounded bg-foreground/55" />
              <div className="pt-1 h-2 w-11/12 rounded bg-border" />
              <div className="h-2 w-2/3 rounded bg-border/80" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-20 rounded-md bg-accent" />
              <div className="h-6 w-16 rounded-md border border-border bg-background" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Services", "Process", "Contact"].map((pillar) => (
                <div
                  key={pillar}
                  className="rounded-md border border-border/70 bg-background/80 px-2 py-1.5 text-center font-mono text-[8px] text-muted"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {type === "saas-workspace" ? (
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-3 flex flex-col gap-1.5 rounded-lg border border-border/80 bg-surface/85 p-2">
              <div className="h-2.5 w-12 rounded bg-foreground/25" />
              <div className="mt-2 h-2 w-full rounded bg-accent/60" />
              <div className="h-2 w-4/5 rounded bg-border" />
              <div className="h-2 w-3/4 rounded bg-border" />
              <div className="mt-auto h-2 w-2/3 rounded bg-border/80" />
            </div>
            <div className="col-span-9 flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                {["Backlog", "Active", "Done"].map((label, idx) => (
                  <div
                    key={label}
                    className="rounded-lg border border-border/80 bg-surface/85 p-2"
                  >
                    <p className="font-mono text-[8px] uppercase text-subtle">{label}</p>
                    <div
                      className={cn(
                        "mt-1.5 h-2 rounded-full",
                        idx === 0
                          ? "w-7 bg-border-strong/60"
                          : idx === 1
                            ? "w-10 bg-accent/80"
                            : "w-8 bg-cyan/70"
                      )}
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-1 flex-col justify-end rounded-lg border border-border/80 bg-surface/85 p-2.5">
                <div className="flex h-16 items-end gap-1.5">
                  {[34, 52, 46, 68, 58, 82, 66, 88, 74].map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t bg-gradient-to-t from-accent/40 to-cyan/85"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {type === "admin-dashboard" ? (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="h-5 flex-1 rounded-md border border-border/80 bg-surface/85 px-2 py-1 text-[8px] font-mono text-subtle">
                Search records...
              </div>
              <div className="h-5 w-14 rounded-md bg-accent" />
            </div>
            <div className="flex-1 overflow-hidden rounded-lg border border-border/80 bg-surface/90">
              <div className="grid grid-cols-4 border-b border-border/80 bg-surface-subtle/70 px-2.5 py-1.5 font-mono text-[8px] uppercase text-subtle">
                <span>Record</span>
                <span>Type</span>
                <span>Status</span>
                <span className="text-right">Action</span>
              </div>
              {[
                { name: "Item 01", type: "Request", state: "Open", dot: "bg-accent" },
                { name: "Item 02", type: "Order", state: "Review", dot: "bg-cyan" },
                { name: "Item 03", type: "Task", state: "Ready", dot: "bg-emerald" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-4 items-center border-b border-border/50 px-2.5 py-2 text-[9px] last:border-b-0"
                >
                  <span className="font-medium text-foreground/90">{row.name}</span>
                  <span className="text-subtle">{row.type}</span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <span className={cn("h-1.5 w-1.5 rounded-full", row.dot)} />
                    {row.state}
                  </span>
                  <span className="ml-auto h-1.5 w-6 rounded bg-border-strong/60" />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {type === "api-console" ? (
          <div className="flex h-full flex-col gap-2 font-mono">
            <div className="flex items-center justify-between rounded-lg border border-border/80 bg-surface/90 px-2.5 py-1.5 text-[9px]">
              <span className="text-cyan">POST /api/contact</span>
              <span className="rounded bg-accent/15 px-1.5 py-0.5 text-accent">VALIDATED</span>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-5 flex flex-col gap-1.5">
                {["Receive", "Validate", "Transform", "Deliver"].map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-center gap-2 rounded-md border border-border/80 bg-surface/85 px-2 py-1.5 text-[9px]"
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        idx % 2 === 0 ? "bg-accent" : "bg-cyan"
                      )}
                    />
                    <span className="text-foreground/85">{step}</span>
                  </div>
                ))}
              </div>
              <div className="col-span-7 rounded-lg border border-border/80 bg-surface/90 p-2 text-[9px] leading-relaxed text-muted">
                <div>{"{"}</div>
                <div className="pl-2">
                  &quot;event&quot;: <span className="text-cyan">&quot;form.submitted&quot;</span>,
                </div>
                <div className="pl-2">
                  &quot;schema&quot;: <span className="text-emerald">&quot;ok&quot;</span>,
                </div>
                <div className="pl-2">
                  &quot;auth&quot;: <span className="text-foreground">env</span>
                </div>
                <div>{"}"}</div>
              </div>
            </div>
          </div>
        ) : null}

        {type === "web-app-booking" ? (
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col rounded-lg border border-border/80 bg-surface/90 p-2.5">
              <div className="mb-2 flex items-center justify-between text-[9px] font-medium text-foreground/85">
                <span>Choose Date</span>
                <span className="font-mono text-subtle">UTC / Local</span>
              </div>
              <div className="grid flex-1 grid-cols-7 gap-1">
                {Array.from({ length: 21 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded",
                      idx === 9
                        ? "bg-accent"
                        : idx === 4 || idx === 11 || idx === 15
                          ? "border border-cyan/40 bg-cyan/15"
                          : "bg-surface-subtle/85"
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-1.5">
              {["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"].map((slot, idx) => (
                <div
                  key={slot}
                  className={cn(
                    "flex flex-1 items-center justify-center rounded-lg border font-mono text-[9px]",
                    idx === 1
                      ? "border-accent bg-accent/15 text-foreground"
                      : "border-border/80 bg-surface/85 text-muted"
                  )}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {type === "desktop-utility" ? (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between rounded-lg border border-border/80 bg-surface/90 px-2.5 py-1.5">
              <span className="font-mono text-[9px] text-foreground/85">Workspace Utility</span>
              <span className="h-2 w-10 rounded-full bg-cyan/70" />
            </div>
            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-4 flex flex-col gap-1.5 rounded-lg border border-border/80 bg-surface/85 p-2">
                {["Import", "Queue", "Export", "Logs"].map((tab, idx) => (
                  <div
                    key={tab}
                    className={cn(
                      "rounded px-2 py-1 text-[8px] font-medium",
                      idx === 0
                        ? "bg-accent/20 text-accent"
                        : "bg-background/70 text-subtle"
                    )}
                  >
                    {tab}
                  </div>
                ))}
              </div>
              <div className="col-span-8 flex flex-col justify-between rounded-lg border border-border/80 bg-surface/90 p-2.5">
                <div className="space-y-1.5">
                  <div className="h-2 w-3/4 rounded bg-foreground/20" />
                  <div className="h-1.5 w-full rounded bg-border" />
                  <div className="h-1.5 w-5/6 rounded bg-border" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[8px] text-subtle">
                    <span>Batch status</span>
                    <span>Ready</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-accent to-cyan" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
