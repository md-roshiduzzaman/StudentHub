import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, SlidersHorizontal, Users } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StudentTable from '../components/StudentTable'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export default function Students({ students, onDelete }) {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All departments')
  const departments = useMemo(() => [...new Set(students.map((s) => s.department))].sort(), [students])
  const filtered = students.filter((student) => {
    const text = `${student.name} ${student.id} ${student.email}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (department === 'All departments' || student.department === department)
  })

  return (
    <div className="page-enter">
      <PageHeader eyebrow="Directory" title="Students" description="Manage, search and organize all registered students." action={<Link to="/students/new"><Button><Plus size={17} /> Add student</Button></Link>} />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_240px]">
        <div className="relative"><Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, ID or email..." className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50" /></div>
        <div className="relative"><SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><select value={department} onChange={(event) => setDepartment(event.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"><option>All departments</option>{departments.map((name) => <option key={name}>{name}</option>)}</select></div>
      </div>
      <Card>
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-bold text-slate-900">All students <span className="ml-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">{filtered.length}</span></h2><p className="mt-1 text-xs text-slate-500">A complete list of your student records</p></div><Users size={19} className="text-slate-400" /></div>
        <StudentTable students={filtered} onDelete={onDelete} />
      </Card>
    </div>
  )
}
