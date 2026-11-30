import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'
import { FormField, inputClass } from '../components/ui/FormField'

const emptyForm = { id: '', name: '', email: '', department: '', semester: '', status: 'Active', joined: new Date().toISOString().slice(0, 10) }
const departmentOptions = ['Computer Science', 'Electrical Engineering', 'Business Administration', 'English', 'Economics', 'Law']

export default function StudentForm({ students, onSave }) {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const editingStudent = students.find((student) => student.id === studentId)
  const isEditing = Boolean(studentId)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingStudent) setForm({ ...editingStudent })
    else if (!isEditing) setForm({ ...emptyForm, id: createStudentId(students) })
  }, [editingStudent, isEditing, students])

  function createStudentId(list) {
    const maxNumber = list.reduce((max, student) => {
      const number = Number(student.id.replace('STU-', ''))
      return Number.isFinite(number) ? Math.max(max, number) : max
    }, 1000)
    return `STU-${maxNumber + 1}`
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter the student name.'
    if (!form.email.trim()) next.email = 'Please enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.department) next.department = 'Please select a department.'
    if (!form.semester) next.semester = 'Please select a semester.'
    const duplicateEmail = students.some((student) => student.email.toLowerCase() === form.email.trim().toLowerCase() && student.id !== studentId)
    if (duplicateEmail) next.email = 'This email address is already registered.'
    return next
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    onSave({ ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() })
    navigate('/students')
  }

  if (isEditing && !editingStudent) {
    return <div className="page-enter"><PageHeader title="Student not found" description="This student record may have been deleted." /><Link to="/students"><Button variant="secondary"><ArrowLeft size={16} /> Back to students</Button></Link></div>
  }

  return (
    <div className="page-enter">
      <PageHeader eyebrow={isEditing ? 'Update record' : 'Registration'} title={isEditing ? 'Edit student' : 'Add a student'} description={isEditing ? 'Update the information for this student.' : 'Fill in the details below to register a new student.'} action={<Link to="/students"><Button variant="secondary"><ArrowLeft size={16} /> Back to students</Button></Link>} />
      <Card className="mx-auto max-w-3xl">
        <CardContent className="p-5 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Student full name *" htmlFor="name" error={errors.name}><input id="name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Ayesha Rahman" className={inputClass} /></FormField>
              <FormField label="Email address *" htmlFor="email" error={errors.email}><input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" className={inputClass} /></FormField>
              <FormField label="Student ID" htmlFor="id" hint="Generated automatically for new students."><input id="id" name="id" value={form.id} readOnly className={`${inputClass} bg-slate-50 text-slate-500`} /></FormField>
              <FormField label="Department *" htmlFor="department" error={errors.department}><select id="department" name="department" value={form.department} onChange={handleChange} className={inputClass}><option value="">Choose department</option>{departmentOptions.map((department) => <option key={department} value={department}>{department}</option>)}</select></FormField>
              <FormField label="Semester *" htmlFor="semester" error={errors.semester}><select id="semester" name="semester" value={form.semester} onChange={handleChange} className={inputClass}><option value="">Choose semester</option>{['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map((semester) => <option key={semester}>{semester}</option>)}</select></FormField>
              <FormField label="Status" htmlFor="status"><select id="status" name="status" value={form.status} onChange={handleChange} className={inputClass}><option>Active</option><option>Inactive</option></select></FormField>
              <FormField label="Joining date" htmlFor="joined"><input id="joined" name="joined" type="date" value={form.joined} onChange={handleChange} className={inputClass} /></FormField>
            </div>
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end"><Link to="/students"><Button type="button" variant="secondary" className="w-full sm:w-auto">Cancel</Button></Link><Button type="submit" className="w-full sm:w-auto"><Save size={16} /> {isEditing ? 'Save changes' : 'Register student'}</Button></div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
