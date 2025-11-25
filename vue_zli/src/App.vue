<template>
  <div id="app" class="small-container">
    <h1>Employees</h1>

    <!-- Form to add new employee -->
    <employee-form @add-employee="addEmployee" />

    <!-- Employee table with edit/delete -->
    <employee-table
      :employees="employees"
      @delete:employee="deleteEmployee"
      @edit:employee="editEmployee"
    />
  </div>
</template>

<script>
import EmployeeTable from '@/components/EmployeeTable.vue'
import EmployeeForm from '@/components/EmployeeForm.vue'

export default {
  name: 'app',
  components: {
    EmployeeTable,
    EmployeeForm,
  },
  data() {
    return {
      employees: [
        { id: 1, name: 'Nina Simpson', email: 'nina.simpson@example.com' },
        { id: 2, name: 'Rachel Bowman', email: 'rachel.bowman@example.com' },
        { id: 3, name: 'Kurt Ford', email: 'kurt.ford@example.com' },
      ],
    }
  },
  methods: {
    addEmployee(employee) {
      const lastId = this.employees.length
        ? this.employees[this.employees.length - 1].id
        : 0
      const id = lastId + 1
      const newEmployee = { ...employee, id }
      this.employees = [...this.employees, newEmployee]
    },
    deleteEmployee(id) {
      this.employees = this.employees.filter(emp => emp.id !== id)
    },
    editEmployee(id, updatedEmployee) {
      this.employees = this.employees.map(emp =>
        emp.id === id ? updatedEmployee : emp
      )
    },
  },
}
</script>

<style>
button {
  background: #009435;
  border: 1px solid #009435;
  color: white;
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
  cursor: pointer;
}

button.muted-button {
  background: #ccc;
  color: #333;
}

.small-container {
  max-width: 680px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
