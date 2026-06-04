import type { ApiErrorResponse } from "@/shared/types/api";

export function ErrorAlert({ error }: Readonly<{ error: ApiErrorResponse }>) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
      <p>{error.message}</p>
      {error.correlationId ? <p className="mt-1 text-xs text-destructive/80">Correlation: {error.correlationId}</p> : null}
    </div>
  );
}

export function EmptyState({ message }: Readonly<{ message: string }>) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-secondary/40 px-4 py-9 text-center text-sm text-muted-foreground">
      {message}
    </div>
  );
}
