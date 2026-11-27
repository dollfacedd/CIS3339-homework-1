
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])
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

  async function fetchCourses() {
    const data = await request('courses')

    if (data) {
      courses.value = data
      return true
    }

    return false
  }

  async function addCourse(form) {
    const data = await request('add-course', 'POST', form)

    if (data) {
      const refreshed = await fetchCourses()

      success.value = 'Course added successfully!'

      if (!refreshed) {
        error.value = 'Course added, but list could not refresh'
      }

      return true
    }

    return false
  }

  async function deleteCourse(id) {
    const data = await request('delete-course', 'POST', { id })

    if (data) {
      const refreshed = await fetchCourses()

      success.value = 'Course deleted successfully!'

      if (!refreshed) {
        error.value = 'Course deleted, but list could not refresh'
      }
    }
  }

  return {
    courses,
    loading,
    error,
    success,
    fetchCourses,
    addCourse,
    deleteCourse
  }
})
