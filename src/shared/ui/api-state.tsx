import type { ApiErrorResponse } from "@/shared/types/api";

export function ErrorAlert({ error }: Readonly<{ error: ApiErrorResponse }>) {
  return (
    <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
      <p>{error.message}</p>
      {error.correlationId ? <p className="mt-1 text-xs">Correlation: {error.correlationId}</p> : null}
    </div>
  );
}

export function EmptyState({ message }: Readonly<{ message: string }>) {
  return (
    <div className="rounded-md border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-600">
      {message}
    </div>
  );
}
