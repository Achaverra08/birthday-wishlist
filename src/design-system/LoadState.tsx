import { Button } from './Button'

/** Pantalla de espera o de error mientras no hay datos. */
export const LoadState = ({ failed, onRetry }: { failed: boolean; onRetry: () => void }) => (
  <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-5 px-6">
    {failed
      ? <><h1 className="text-4xl">No pudimos cargar la lista</h1><p>Revisa tu conexión y vuelve a intentarlo.</p><Button look="primary" onClick={onRetry}>Volver a intentar</Button></>
      : <p role="status" className="text-lg text-muted">Cargando la lista…</p>}
  </main>
)
