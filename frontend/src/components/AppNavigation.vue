<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <h1>Student Management System</h1>
      <p>Manage students, courses, and enrollments</p>

      <nav aria-label="Main navigation">
        <RouterLink to="/">Students</RouterLink>
        <RouterLink to="/courses">Courses</RouterLink>
        <RouterLink to="/enrollments">Enrollments</RouterLink>
      </nav>
    </div>
  </header>
</template>