<template>
  <div id="employee-table">
    <p v-if="employees.length < 1" class="empty-table">No employees</p>
    <table v-else>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="employee in employees" :key="employee.id">
          <!-- Editable mode -->
          <td v-if="editing === employee.id">
            <input v-model="employee.name" />
          </td>
          <td v-else>{{ employee.name }}</td>

          <td v-if="editing === employee.id">
            <input v-model="employee.email" />
          </td>
          <td v-else>{{ employee.email }}</td>

          <td v-if="editing === employee.id">
            <button @click="editEmployee(employee)">Save</button>
            <button class="muted-button" @click="editing = null">Cancel</button>
          </td>
          <td v-else>
            <button @click="editMode(employee.id)">Edit</button>
            <button @click="$emit('delete:employee', employee.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'employee-table',
  props: { employees: Array },
  data() {
    return { editing: null }
  },
  methods: {
    editMode(id) {
      this.editing = id
    },
    editEmployee(employee) {
      if (!employee.name || !employee.email) return
      this.$emit('edit:employee', employee.id, employee)
      this.editing = null
    },
  },
}
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #ccc;
  padding: 0.5rem;
}
.muted-button {
  background: #ccc;
  color: #333;
}
.empty-table {
  font-style: italic;
  color: #666;
}
</style>
