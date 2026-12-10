import clsx from 'clsx'

// Classes completas de cada variante (o Tailwind precisa encontrar o nome inteiro no código)
const variantes = {
  primary: 'bg-teal-600 text-white hover:bg-teal-700 focus-visible:ring-teal-400',
  secondary: 'bg-teal-100 text-teal-900 hover:bg-teal-200 focus-visible:ring-teal-300',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-400',
  outline: 'border-2 border-teal-600 text-teal-700 hover:bg-teal-50 focus-visible:ring-teal-300',
}

const tamanhos = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5',
  lg: 'px-7 py-3.5 text-lg',
}

function Button({ variant = 'primary', size = 'md', disabled = false, className, children, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition focus:outline-none focus-visible:ring-4',
        variantes[variant],
        tamanhos[size],
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
