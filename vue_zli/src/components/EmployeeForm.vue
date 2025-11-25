<template>
  <div id="employee-form">
    <form @submit.prevent="handleSubmit">
      <label>Name</label>
      <input
        type="text"
        :class="{ 'has-error': submitting && invalidName }"
        v-model="employee.name"
        @focus="clearStatus"
        ref="first"
      />
      <label>Email</label>
      <input
        type="text"
        :class="{ 'has-error': submitting && invalidEmail }"
        v-model="employee.email"
        @focus="clearStatus"
      />
      <p v-if="error && submitting" class="error-message">
        ❗ Please fill out all required fields
      </p>
      <button>Add Employee</button>
      <p v-if="success" class="success-message">✅ Employee successfully added</p>
    </form>
  </div>
</template>

<script>
export default {
  name: 'employee-form',
  data() {
    return {
      employee: { name: '', email: '' },
      submitting: false,
      error: false,
      success: false,
    }
  },
  computed: {
    invalidName() {
      return this.employee.name === '' && this.submitting
    },
    invalidEmail() {
      return this.employee.email === '' && this.submitting
    },
  },
  methods: {
    handleSubmit() {
      this.submitting = true
      this.error = false
      this.success = false

      if (this.invalidName || this.invalidEmail) {
        this.error = true
        return
      }

      this.$emit('add-employee', { ...this.employee })
      this.employee = { name: '', email: '' }
      this.success = true
      this.submitting = false
      this.$refs.first.focus()
    },
    clearStatus() {
      this.error = false
      this.success = false
      this.submitting = false
    },
  },
}
</script>

<style scoped>
form {
  margin-bottom: 2rem;
}
.has-error {
  border-color: #d33c40;
}
.error-message {
  color: #d33c40;
  font-weight: 500;
}
.success-message {
  color: #32a95d;
  font-weight: 500;
}
</style>
