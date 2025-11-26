<!--Form for creating new-->
<template>
  <div id="task-form">
    <form @submit.prevent="handleSubmit">
      <label>Title: </label>
      <input
        type="text"
        :class="{ 'has-error': submitting && invalidTitle }"
        v-model="task.title"
        @focus="clearStatus"
        ref="first"
      />
      <hr />
      <label>Description: </label>
      <input
        type="text"
        :class="{ 'has-error': submitting && invalidDescription }"
        v-model="task.description"
        @focus="clearStatus"
      />
      <hr />
      <!--Error & Confirmation-->
      <p v-if="error && submitting" class="error-message">
        ❗ Please give your task a title.
      </p>
      <button>Add To-Do</button>
      <p v-if="success" class="success-message">✅ Task successfully added</p>
    </form>
  </div>
</template>

<script>
import axios from "axios";
export default {
  title: "task-form",
  data() {
    return {
      task: { title: "", description: "" },
      submitting: false,
      error: false,
      success: false,
    };
  },
  computed: {
    invalidTitle() {
      return this.task.title === "" && this.submitting;
    },
  },
  methods: {
    async handleSubmit() {
      this.submitting = true;
      this.error = false;
      this.success = false;

      if (this.invalidTitle || this.invalidDescription) {
        this.error = true;
        return;
      }

      try {
        // Sends data to backend
        const response = await axios.post("http://localhost:3000/tasks", {
          title: this.task.title,
          description: this.task.description,
        });

        // Tells TodoPage to reload tasks
        this.$emit("task-created", response.data);

        // Reset fields
        this.task = { title: "", description: "" };
        this.success = true;
        this.submitting = false;
        this.$refs.first.focus();
      } catch (err) {
        console.error("Error creating task:", err);
        this.error = true;
        this.submitting = false;
      }
    },
  },
};
</script>

<!--Styling-->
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
