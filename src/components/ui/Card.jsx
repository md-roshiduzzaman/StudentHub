import { cn } from '../../lib/utils'

export function Card({ children, className }) {
  return <section className={cn('rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40', className)}>{children}</section>
}

export function CardHeader({ children, className }) {
  return <div className={cn('flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4', className)}>{children}</div>
}

export function CardContent({ children, className }) {
  return <div className={cn('p-5', className)}>{children}</div>
}
