import clsx from 'clsx'

const estilos = {
  success: {
    caixa: 'bg-emerald-50 text-emerald-900 border-emerald-400',
    icone: 'bg-emerald-500',
    caminho: 'M5 13l4 4L19 7',
  },
  error: {
    caixa: 'bg-rose-50 text-rose-900 border-rose-400',
    icone: 'bg-rose-500',
    caminho: 'M6 6l12 12M18 6L6 18',
  },
  warning: {
    caixa: 'bg-amber-50 text-amber-900 border-amber-400',
    icone: 'bg-amber-500',
    caminho: 'M12 7v6m0 4h.01',
  },
}

function Alert({ variant = 'success', title, onClose, children }) {
  const estilo = estilos[variant]

  return (
    <div role="alert" className={clsx('flex items-start gap-3 rounded-2xl border-l-8 p-4', estilo.caixa)}>
      <span className={clsx('mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white', estilo.icone)}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={estilo.caminho} />
        </svg>
      </span>
      <div className="flex-1">
        {title && <p className="font-extrabold">{title}</p>}
        <div className="text-sm">{children}</div>
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Fechar alerta" className="rounded-full px-2 text-lg font-bold opacity-60 hover:opacity-100">
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
