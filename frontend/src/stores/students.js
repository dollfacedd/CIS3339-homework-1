
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStudentStore = defineStore('students', () => {
  const student = ref(null)
  const students = ref([])
  const loading = ref(false)
  const error = ref('')
  const success = ref('')

  const API_URL = '/api'

  async function request(endpoint, body) {

    loading.value = true
    error.value = ''
    success.value = ''

    try {
      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Request failed')
      }

      return data
    } catch (err) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  async function searchStudent(name) {
    student.value = null

    const data = await request('find-student', { name })

    if (data) {
      student.value = data
      success.value = 'Student found!'
    }
  }

  async function addStudent(form) {
    const data = await request('add-student', form)

    if (data) {
      success.value = 'Student added successfully!'
      return true
    }

    return false
  }

  async function deleteStudent(id) {
    const data = await request('delete-student', { id })

    if (data) {
      student.value = null
      success.value = 'Student deleted successfully!'
    }
  }

async function fetchStudents() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch(`${API_URL}/students`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Unable to retrieve students')
    }

    students.value = data
    return true

  } catch (err) {
    error.value = err.message
    return false

  } finally {
    loading.value = false
  }
}

  return {
    student,
    students,
    loading,
    error,
    success,
    searchStudent,
    addStudent,
    deleteStudent,
    fetchStudents
    }
})
