import clsx from 'clsx'

const cores = {
  teal: 'bg-teal-100 text-teal-800 ring-teal-300',
  blue: 'bg-sky-100 text-sky-800 ring-sky-300',
  green: 'bg-emerald-100 text-emerald-800 ring-emerald-300',
  red: 'bg-rose-100 text-rose-800 ring-rose-300',
  yellow: 'bg-amber-100 text-amber-800 ring-amber-300',
  gray: 'bg-slate-100 text-slate-700 ring-slate-300',
}

function Badge({ color = 'teal', children }) {
  return (
    <span className={clsx('inline-flex items-center rounded-full px-3 py-0.5 text-xs font-bold ring-1 ring-inset', cores[color])}>
      {children}
    </span>
  )
}

export default Badge
