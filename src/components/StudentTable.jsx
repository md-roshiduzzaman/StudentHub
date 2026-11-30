import { Link } from 'react-router-dom'
import { Edit2, Trash2, Users } from 'lucide-react'
import { Button } from './ui/Button'
import { initials } from '../lib/utils'

const avatarColors = ['bg-blue-100 text-blue-700', 'bg-violet-100 text-violet-700', 'bg-emerald-100 text-emerald-700', 'bg-amber-100 text-amber-700']

export default function StudentTable({ students, onDelete, compact = false }) {
  if (!students.length) {
    return <div className="flex flex-col items-center py-12 text-center"><div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><Users size={22} /></div><p className="font-semibold text-slate-700">No students found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or add a student.</p></div>
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] text-left">
        <thead><tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400"><th className="px-5 py-3">Student</th><th className="px-4 py-3">Student ID</th><th className="px-4 py-3">Department</th><th className="px-4 py-3">Semester</th><th className="px-4 py-3">Status</th>{!compact && <th className="px-4 py-3 text-right">Actions</th>}</tr></thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((student, index) => (
            <tr key={student.id} className="transition hover:bg-slate-50/80">
              <td className="px-5 py-3.5"><div className="flex items-center gap-3"><div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold ${avatarColors[index % avatarColors.length]}`}>{initials(student.name)}</div><div><p className="text-sm font-semibold text-slate-800">{student.name}</p><p className="text-xs text-slate-500">{student.email}</p></div></div></td>
              <td className="px-4 py-3.5 text-sm font-medium text-slate-600">{student.id}</td>
              <td className="px-4 py-3.5 text-sm text-slate-600">{student.department}</td>
              <td className="px-4 py-3.5 text-sm text-slate-600">{student.semester}</td>
              <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{student.status}</span></td>
              {!compact && <td className="px-4 py-3.5"><div className="flex justify-end gap-1"><Link to={`/students/${encodeURIComponent(student.id)}/edit`} className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600" aria-label={`Edit ${student.name}`}><Edit2 size={16} /></Link><Button variant="ghost" className="p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" onClick={() => onDelete(student.id)} aria-label={`Delete ${student.name}`}><Trash2 size={16} /></Button></div></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
