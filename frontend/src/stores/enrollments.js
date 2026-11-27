
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useEnrollmentStore = defineStore('enrollments', () => {
  const enrolledStudents = ref([])
  const loading = ref(false)
  const error = ref('')
  const success = ref('')

  const API_URL = '/api'

  async function request(endpoint, method = 'GET', body) {
    loading.value = true
    error.value = ''
    success.value = ''

    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json'
        }
      }

      if (body) {
        options.body = JSON.stringify(body)
      }

      const response = await fetch(
        `${API_URL}/${endpoint}`,
        options
      )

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

  async function fetchEnrollments(courseId) {
    enrolledStudents.value = []

    if (!courseId) {
      return false
    }

    const data = await request(
      `enrollments/${encodeURIComponent(courseId)}`
    )

    if (data) {
      enrolledStudents.value = data
      return true
    }

    return false
  }

  async function addEnrollment(studentId, courseId) {
    const data = await request(
      'add-enrollment',
      'POST',
      { studentId, courseId }
    )

    if (data) {
      success.value = 'Enrollment created successfully!'
      return true
    }

    return false
  }

  return {
    enrolledStudents,
    loading,
    error,
    success,
    fetchEnrollments,
    addEnrollment
  }
})
