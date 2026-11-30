import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-blue-600 text-white shadow-sm hover:bg-blue-700 focus-visible:ring-blue-500',
        secondary: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400',
        ghost: 'text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-400',
        destructive: 'bg-rose-50 text-rose-700 hover:bg-rose-100 focus-visible:ring-rose-400',
      },
      size: {
        default: 'px-4 py-2.5',
        sm: 'px-3 py-2 text-xs',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export function Button({ children, variant, size, className, ...props }) {
  const normalizedVariant = variant === 'primary' ? 'default' : variant === 'danger' ? 'destructive' : variant
  return (
    <button className={cn(buttonVariants({ variant: normalizedVariant, size, className }))} {...props}>
      {children}
    </button>
  )
}
