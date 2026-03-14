import React, { useState, useEffect } from 'react'

const students = [
  { id: 1, name: 'John Doe', course: 'Computer Science', grade: 'A' },
  { id: 2, name: 'Jane Smith', course: 'Mathematics', grade: 'B' },
  { id: 3, name: 'Alice Johnson', course: 'Physics', grade: 'A' },
  { id: 4, name: 'Bob Williams', course: 'Chemistry', grade: 'B' },
  { id: 5, name: 'Eva Brown', course: 'Biology', grade: 'A' }
]

const StudentManagement = () => {
  const [student, setStudents] = useState({ id: '', name: '', course: '', grade: '' })
  const [studentList, setStudentList] = useState(students)

  useEffect(() => {
    setStudentList(students)
  }, [])

  const handleChange = (e) => {
    setStudents({ ...student, [e.target.name]: e.target.value })
  }

  const handleStudent = (e) => {
    e.preventDefault()
    if (!student.id || !student.name || !student.course || !student.grade) {
      alert('Please fill in all fields')
      return
    }
    const newStudent = { ...student, id: Number(student.id) }
    setStudentList([...studentList, newStudent])
    setStudents({ id: '', name: '', course: '', grade: '' })
  }

  const handleEdit = (id) => {
    const studentToEdit = studentList.find((s) => s.id === id)
    setStudents(studentToEdit)
    setStudentList(studentList.filter((s) => s.id !== id))
  }

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete student with ID: ${id}?`)) {
      setStudentList(studentList.filter((s) => s.id !== id))
    }
  }

  return (
    <>
      <div><h2>Student Management</h2></div>

      <form onSubmit={handleStudent}>
        <label>ID:</label>
        <input type="number" name="id" value={student.id} placeholder="Student ID" onChange={handleChange} />
        <br />
        <label>Name:</label>
        <input type="text" name="name" value={student.name} placeholder="Student Name" onChange={handleChange} />
        <br />
        <label>Course:</label>
        <input type="text" name="course" value={student.course} placeholder="Student Course" onChange={handleChange} />
        <br />
        <label>Grade:</label>
        <input type="text" name="grade" value={student.grade} placeholder="Student Grade" onChange={handleChange} />
        <br />
        <button type="submit">Add Student</button>
      </form>

      <table border="1" style={{ width: '100%', textAlign: 'center' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {studentList.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.grade}</td>
              <td>
                <button onClick={() => handleEdit(s.id)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default StudentManagement