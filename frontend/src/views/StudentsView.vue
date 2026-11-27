<script setup>
import { ref, reactive } from 'vue'
import { useStudentStore } from '../stores/students'

const store = useStudentStore()

const searchName = ref('')

const form = reactive({
  name: '',
  id: '',
  phone: '',
  zip: ''
})

async function handleSearch() {
  await store.searchStudent(searchName.value)
}

async function handleAdd() {
  const added = await store.addStudent(form)

  if (added) {
    form.name = ''
    form.id = ''
    form.phone = ''
    form.zip = ''
  }
}

async function handleDelete(id, name) {
  if (confirm(`Delete student ${name}?`)) {
    console.log('Deleting student ID:', id)
    await store.deleteStudent(id)
  }
}
</script>

<template>
  <h2>Search for a Student</h2>

  <form @submit.prevent="handleSearch">
    <label for="studentName">Student Name:</label>
    <input
      id="studentName"
      v-model="searchName"
      required
    />

    <button :disabled="store.loading" type="submit">
      Search
    </button>
  </form>

  <h2>Add a Student</h2>

  <form @submit.prevent="handleAdd">
    <div>
      <label for="addName">Name:</label>
      <input id="addName" v-model="form.name" required />
    </div>

    <div>
      <label for="addId">ID:</label>
      <input id="addId" v-model="form.id" required />
    </div>

    <div>
      <label for="addPhone">Phone:</label>
      <input id="addPhone" v-model="form.phone" required />
    </div>

    <div>
      <label for="addZip">ZIP:</label>
      <input id="addZip" v-model="form.zip" required />
    </div>

    <button :disabled="store.loading" type="submit">
      Add Student
    </button>
  </form>

  <p v-if="store.loading">Loading...</p>
  <p v-if="store.error" style="color: red">
    {{ store.error }}
  </p>
  <p v-if="store.success" style="color: green">
    {{ store.success }}
  </p>

  <h2>Result:</h2>

  <table v-if="store.student" border="1">
    <thead>
      <tr>
        <th>Name</th>
        <th>ID</th>
        <th>Phone</th>
        <th>ZIP</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>{{ store.student.name }}</td>
        <td>{{ store.student.id }}</td>
        <td>{{ store.student.phone }}</td>
        <td>{{ store.student.zip }}</td>
        <td>
          <button
            :disabled="store.loading"
            @click="handleDelete(store.student.id, store.student.name)"
          >
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>

  <p v-else>No student selected.</p>
</template>