import { BookOpen, Code2, Database, Route, ShieldCheck, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, CardContent } from '../components/ui/Card'

const concepts = [
  { icon: Code2, title: 'React components', text: 'The interface is split into reusable components. Props pass data and event handlers, while children allow components to wrap other content.' },
  { icon: Sparkles, title: 'React Hooks', text: 'useState manages changing interface data. useEffect loads and synchronizes student records with browser LocalStorage.' },
  { icon: Route, title: 'Client-side routing', text: 'React Router switches between Dashboard, Students, Add Student, Edit Student and About without a full page reload.' },
  { icon: ShieldCheck, title: 'Form validation', text: 'Controlled inputs keep form values in React state. Validation checks required fields, email format and duplicate email addresses.' },
  { icon: Database, title: 'Local data storage', text: 'Student records remain available after a browser refresh on the same device through LocalStorage.' },
  { icon: BookOpen, title: 'Responsive interface', text: 'Tailwind CSS utility classes provide a layout that adapts to desktop, tablet and mobile screen sizes.' },
]

export default function About() {
  return (
    <div className="page-enter">
      <PageHeader eyebrow="Project information" title="About StudentHub" description="A student management single-page application created as a React learning project." />
      <Card className="mb-5 overflow-hidden"><div className="bg-gradient-to-br from-[#142b52] to-blue-700 p-7 text-white sm:p-9"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><Sparkles size={24} /></div><h2 className="text-2xl font-bold">Organize student information, simply.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">StudentHub brings student registration, directory management and an at-a-glance dashboard together in one responsive application.</p></div><CardContent className="grid gap-5 sm:grid-cols-3"><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Application type</p><p className="mt-1 font-semibold text-slate-800">React SPA</p></div><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Frontend tools</p><p className="mt-1 font-semibold text-slate-800">Vite · React · Tailwind</p></div><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Data storage</p><p className="mt-1 font-semibold text-slate-800">Browser LocalStorage</p></div></CardContent></Card>
      <h2 className="mb-4 text-lg font-bold text-slate-900">Concepts demonstrated</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{concepts.map(({ icon: Icon, title, text }) => <Card key={title}><CardContent className="p-5"><div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={20} /></div><h3 className="font-bold text-slate-800">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></CardContent></Card>)}</div>
      <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800"><strong>Learning-project note:</strong> LocalStorage is suitable for demonstrating persistence in a frontend assignment. It is not a replacement for a secure server database in a real university system.</p>
    </div>
  )
}
