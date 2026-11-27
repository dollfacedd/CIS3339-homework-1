
<script setup>
import FeedbackMessage from '../components/FeedbackMessage.vue'
import { reactive, onMounted } from 'vue'
import { useCourseStore } from '../stores/courses'

const store = useCourseStore()

const form = reactive({
  id: '',
  name: ''
})

onMounted(async () => {
  await store.fetchCourses()
})

async function handleAdd() {
  const added = await store.addCourse(form)

  if (added) {
    form.id = ''
    form.name = ''
  }
}

async function handleDelete(id, name) {
  if (confirm(`Delete course ${name}?`)) {
    await store.deleteCourse(id)
  }
}
</script>

<template>
  <h2>Course Management</h2>

  <h3>Add a Course</h3>

  <form @submit.prevent="handleAdd">
    <div>
      <label for="courseId">Course ID:</label>
      <input
        id="courseId"
        v-model="form.id"
        required
      />
    </div>

    <div>
      <label for="courseName">Course Name:</label>
      <input
        id="courseName"
        v-model="form.name"
        required
      />
    </div>

    <button type="submit" :disabled="store.loading">
      Add Course
    </button>
  </form>

  <FeedbackMessage
    :loading="store.loading"
    :error="store.error"
    :success="store.success"
  />

  <h3>Available Courses</h3>

<div class="table-wrapper" v-if="store.courses.length > 0">
  <table border="1">
    <thead>
      <tr>
        <th>Course ID</th>
        <th>Course Name</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="course in store.courses" :key="course._id">
        <td>{{ course.id }}</td>
        <td>{{ course.name }}</td>
        <td>
          <button
            class="danger"
            :disabled="store.loading"
            @click="handleDelete(course.id, course.name)"
          >
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>

  

  <p v-else-if="!store.loading">No courses available.</p>
</template>
