<script setup>
defineProps({
  loading: Boolean,
  error: String,
  success: String
})
</script>

<template>
  <p v-if="loading" class="message loading" role="status">
    Loading...
  </p>

  <p v-if="error" class="message error" role="alert">
    {{ error }}
  </p>

  <p v-if="success" class="message success" role="status">
    {{ success }}
  </p>
</template>