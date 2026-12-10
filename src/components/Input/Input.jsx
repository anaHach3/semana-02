import clsx from 'clsx'

function Input({ id, label, type = 'text', placeholder, error, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-bold text-teal-900">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={clsx(
          'rounded-xl border-2 bg-white px-4 py-2.5 text-teal-950 placeholder:text-slate-400 focus:outline-none focus:ring-4',
          error
            ? 'border-rose-500 focus:ring-rose-100'
            : 'border-teal-200 focus:border-teal-500 focus:ring-teal-100',
        )}
        {...props}
      />
      {error && <p className="text-sm font-semibold text-rose-600">{error}</p>}
    </div>
  )
}

export default Input
