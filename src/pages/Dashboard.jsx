import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, UserCheck, UserRoundPlus, Users } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StudentTable from '../components/StudentTable'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader } from '../components/ui/Card'

export default function Dashboard({ students, onDelete }) {
  const active = students.filter((student) => student.status === 'Active').length
  const departments = new Set(students.map((student) => student.department)).size
  const recent = [...students].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5)
  const departmentCounts = Object.entries(students.reduce((acc, student) => {
    acc[student.department] = (acc[student.department] || 0) + 1
    return acc
  }, {})).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const maxCount = Math.max(1, ...departmentCounts.map((item) => item[1]))

  return (
    <div className="page-enter">
      <PageHeader eyebrow="Overview" title="Good morning, Admin 👋" description="Here's what's happening across your student community today." action={<Link to="/students/new"><Button><UserRoundPlus size={17} /> Add new student</Button></Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total students" value={students.length} note="Registered in StudentHub" icon={Users} tone="blue" />
        <StatCard title="Active students" value={active} note="Currently active records" icon={UserCheck} tone="emerald" />
        <StatCard title="Departments" value={departments} note="Represented departments" icon={GraduationCap} tone="violet" />
        <StatCard title="New this month" value={students.filter((s) => s.joined.slice(0, 7) === new Date().toISOString().slice(0, 7)).length} note="Based on join date" icon={UserRoundPlus} tone="amber" />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <Card>
          <CardHeader><div><h2 className="font-bold text-slate-900">Recent students</h2><p className="mt-1 text-xs text-slate-500">Latest student records in your directory</p></div><Link to="/students" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">View all <ArrowRight size={14} /></Link></CardHeader>
          <StudentTable students={recent} onDelete={onDelete} compact />
        </Card>
        <Card>
          <CardHeader><div><h2 className="font-bold text-slate-900">Students by department</h2><p className="mt-1 text-xs text-slate-500">Distribution across departments</p></div></CardHeader>
          <CardContent className="space-y-5">
            {departmentCounts.length ? departmentCounts.map(([name, count], index) => (
              <div key={name}><div className="mb-2 flex justify-between gap-3 text-sm"><span className="truncate font-medium text-slate-700">{name}</span><span className="font-semibold text-slate-500">{count}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500'][index]}`} style={{ width: `${(count / maxCount) * 100}%` }} /></div></div>
            )) : <p className="text-sm text-slate-500">No department data yet.</p>}
          </CardContent>
        </Card>
      </div>
      <div className="mt-5 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:flex sm:items-center sm:justify-between">
        <div><p className="text-lg font-bold">Keep your student records up to date</p><p className="mt-1 text-sm text-blue-100">Add a new student and keep your directory organized.</p></div>
        <Link to="/students/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:mt-0">Register student <ArrowRight size={16} /></Link>
      </div>
    </div>
  )
}
