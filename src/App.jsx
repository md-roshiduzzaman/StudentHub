import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import { initialStudents } from './data/initialStudents'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import StudentForm from './pages/StudentForm'
import About from './pages/About'

const STORAGE_KEY = 'studenthub-students-v1'

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialStudents
    } catch {
      return initialStudents
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  function saveStudent(student) {
    setStudents((current) => {
      const exists = current.some((item) => item.id === student.id)
      return exists
        ? current.map((item) => item.id === student.id ? student : item)
        : [student, ...current]
    })
  }

  function deleteStudent(studentId) {
    const student = students.find((item) => item.id === studentId)
    if (!student) return
    if (window.confirm(`Delete ${student.name}'s record?`)) {
      setStudents((current) => current.filter((item) => item.id !== studentId))
    }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard students={students} onDelete={deleteStudent} />} />
        <Route path="students" element={<Students students={students} onDelete={deleteStudent} />} />
        <Route path="students/new" element={<StudentForm students={students} onSave={saveStudent} />} />
        <Route path="students/:studentId/edit" element={<StudentForm students={students} onSave={saveStudent} />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
