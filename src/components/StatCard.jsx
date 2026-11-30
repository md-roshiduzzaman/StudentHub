import { ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from './ui/Card'

export default function StatCard({ title, value, note, icon: Icon, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
  }
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p></div>
          <div className={`grid h-11 w-11 place-items-center rounded-xl ${tones[tone]}`}><Icon size={21} /></div>
        </div>
        <div className="mt-4 flex items-center gap-1 text-xs text-slate-500"><ArrowUpRight size={14} className="text-emerald-600" /><span>{note}</span></div>
      </CardContent>
    </Card>
  )
}
