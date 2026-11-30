import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-h-screen lg:pl-64">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-[1440px] px-4 py-7 md:px-8 md:py-9"><Outlet /></main>
        <footer className="px-4 pb-6 text-center text-xs text-slate-400 md:px-8">StudentHub · A React learning project</footer>
      </div>
    </div>
  )
}
