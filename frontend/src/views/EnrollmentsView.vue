
<script setup>
import FeedbackMessage from '../components/FeedbackMessage.vue'
import { ref, computed, onMounted } from 'vue'
import { useStudentStore } from '../stores/students'
import { useCourseStore } from '../stores/courses'
import { useEnrollmentStore } from '../stores/enrollments'

const studentStore = useStudentStore()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()

const selectedStudent = ref('')
const selectedCourse = ref('')
const rosterCourse = ref('')
const feedback = ref('')

const canEnroll = computed(() => {
  return Boolean(
    selectedStudent.value &&
    selectedCourse.value &&
    !enrollmentStore.loading
  )
})

onMounted(async () => {
  enrollmentStore.enrolledStudents = []
  enrollmentStore.error = ''
  enrollmentStore.success = ''

  await Promise.all([
    studentStore.fetchStudents(),
    courseStore.fetchCourses()
  ])
})

async function handleEnroll() {
  feedback.value = ''

  const added = await enrollmentStore.addEnrollment(
    selectedStudent.value,
    selectedCourse.value
  )

  if (added) {
    rosterCourse.value = selectedCourse.value

    await enrollmentStore.fetchEnrollments(
      rosterCourse.value
    )

    feedback.value = 'Enrollment created successfully!'
    selectedStudent.value = ''
    selectedCourse.value = ''
  }
}

async function handleRosterChange() {
  feedback.value = ''
  await enrollmentStore.fetchEnrollments(
    rosterCourse.value
  )
}
</script>

<template>
  <h2>Enrollment Management</h2>

  <h3>Enroll a Student</h3>

  <form @submit.prevent="handleEnroll">
    <div>
      <label for="studentSelect">Student:</label>

      <select
        id="studentSelect"
        v-model="selectedStudent"
        required
      >
        <option disabled value="">
          Select a student
        </option>

        <option
          v-for="student in studentStore.students"
          :key="student._id"
          :value="student.id"
        >
          {{ student.name }} ({{ student.id }})
        </option>
      </select>
    </div>

    <div>
      <label for="courseSelect">Course:</label>

      <select
        id="courseSelect"
        v-model="selectedCourse"
        required
      >
        <option disabled value="">
          Select a course
        </option>

        <option
          v-for="course in courseStore.courses"
          :key="course._id"
          :value="course.id"
        >
          {{ course.id }} - {{ course.name }}
        </option>
      </select>
    </div>

    <button type="submit" :disabled="!canEnroll">
      Enroll Student
    </button>
  </form>

  <FeedbackMessage
    :loading="studentStore.loading || courseStore.loading || enrollmentStore.loading"
    :error="studentStore.error || courseStore.error || enrollmentStore.error"
    :success="feedback"
  />

  <h3>Course Roster</h3>

  <label for="rosterCourse">Select Course:</label>

  <select
    id="rosterCourse"
    v-model="rosterCourse"
    @change="handleRosterChange"
    :disabled="enrollmentStore.loading"
  >
    <option value="">Select a course</option>

    <option
      v-for="course in courseStore.courses"
      :key="course._id"
      :value="course.id"
    >
      {{ course.id }} - {{ course.name }}
    </option>
  </select>

<div class="table-wrapper" v-if="enrollmentStore.enrolledStudents.length > 0">
    <table border="1">
  >
    <thead>
      <tr>
        <th>Name</th>
        <th>Student ID</th>
        <th>Phone</th>
        <th>ZIP</th>
      </tr>
    </thead>

    <tbody>
      <tr
        v-for="student in enrollmentStore.enrolledStudents"
        :key="student._id"
      >
        <td>{{ student.name }}</td>
        <td>{{ student.id }}</td>
        <td>{{ student.phone }}</td>
        <td>{{ student.zip }}</td>
      </tr>
    </tbody>
  </table>
</div>

  <p v-else-if="!rosterCourse">
    Select a course to view its roster.
  </p>

  <p v-else-if="!enrollmentStore.loading && !enrollmentStore.error">
    No students enrolled in this course.
  </p>
</template>
