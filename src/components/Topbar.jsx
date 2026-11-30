import { Bell, Menu, Search } from 'lucide-react'

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu size={21} /></button>
        <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex"><Search size={16} /><span>Student management workspace</span></div>
        <span className="text-sm font-semibold text-slate-700 sm:hidden">StudentHub</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Bell size={19} className="text-slate-500" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border-2 border-white bg-blue-500" />
        </div>
        <div className="h-9 w-px bg-slate-200" />
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">AD</div>
          <div className="hidden sm:block"><p className="text-sm font-semibold text-slate-800">Admin</p><p className="text-[11px] text-slate-500">Administrator</p></div>
        </div>
      </div>
    </header>
  )
}
