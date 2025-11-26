<!--Webapp for To-Do List-->
<template>
  <div class="todo-page">
    <h1>To-Do List</h1>

    <!--Loads the task creation section-->
    <TodoForm @task-created="loadTasks" />

    <!--Loads the task list-->
    <TodoTable :tasks="tasks" @edit:task="editTask" @delete:task="deleteTask" />
  </div>
</template>

<script>
// Importing Axios & page structure
import axios from "axios"; // Axios for HTTP requests from Browser
import TodoForm from "../components/TodoForm.vue";
import TodoTable from "../components/TodoTable.vue";

export default {
  name: "TodoPage",
  components: { TodoForm, TodoTable },

  data() {
    return {
      tasks: [],
    };
  },

  mounted() {
    this.loadTasks();
  },

  methods: {
    // Loads Task List
    async loadTasks() {
      try {
        const res = await axios.get("http://localhost:3000/tasks"); // Connection to backend
        this.tasks = res.data;
      } catch (err) {
        console.error("Error fetching tasks:", err); // Error message
      }
    },

    // Editing tasks
    async editTask(id, updatedTask) {
      try {
        await axios.put(`http://localhost:3000/tasks/${id}`, updatedTask); // Updates the task by sending it to server.js
        this.loadTasks();
      } catch (err) {
        console.error("Error updating task:", err);
      }
    },

    // Deleting tasks
    async deleteTask(id) {
      try {
        await axios.delete(`http://localhost:3000/tasks/${id}`); // Removes task
        this.loadTasks();
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    },
  },
};
</script>
