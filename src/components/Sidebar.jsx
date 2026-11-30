import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, UserPlus, GraduationCap, X, BookOpen } from 'lucide-react'
import { cn } from '../lib/utils'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/students/new', label: 'Add student', icon: UserPlus },
  { to: '/about', label: 'About project', icon: BookOpen },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button aria-label="Close navigation overlay" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" />}
      <aside className={cn('fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#111d35] px-4 py-5 text-white transition-transform lg:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500"><GraduationCap size={23} /></div>
            <div><p className="text-lg font-bold tracking-tight">StudentHub</p><p className="text-[11px] text-slate-400">MANAGEMENT PORTAL</p></div>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden" aria-label="Close menu"><X size={19} /></button>
        </div>

        <p className="mb-3 mt-10 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Workspace</p>
        <nav className="space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition', isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/20' : 'text-slate-300 hover:bg-white/8 hover:text-white')}>
              <Icon size={18} strokeWidth={1.9} />{label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300"><GraduationCap size={17} /></div>
          <p className="text-sm font-semibold">Learning project</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">Built with React, Vite and Tailwind CSS.</p>
        </div>
        <p className="px-2 pt-5 text-[11px] text-slate-500">© 2026 StudentHub</p>
      </aside>
    </>
  )
}
