"use client";

export default function GlobalError({
  error,
  reset,
}: Readonly<{ error: Error & { digest?: string }; reset: () => void }>) {
  return (
    <html lang="pt-BR">
      <body className="p-6">
        <div className="mx-auto max-w-xl rounded-lg border border-red-300 bg-red-50 p-4">
          <h2 className="text-lg font-semibold text-red-800">Ocorreu um erro inesperado</h2>
          <p className="mt-2 text-sm text-red-700">{error.message}</p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-4 rounded bg-red-700 px-3 py-2 text-sm font-medium text-white"
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  );
}
