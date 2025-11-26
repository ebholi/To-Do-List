<template>
  <div id="task-table">
    <p v-if="tasks.length < 1" class="empty-table">All tasks finished.</p>
    <!--Message for when no tasks are available / all are completed.-->
    <table v-else>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <!--Table headers-->
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="task in tasks" :key="task.id">
          <!--Title-->
          <td>
            <span v-if="editing !== task.id">{{ task.title }}</span>
            <input v-else v-model="editCopy.title" class="edit-input" />
          </td>

          <!--Description-->
          <td>
            <span v-if="editing !== task.id">{{ task.description }}</span>
            <input v-else v-model="editCopy.description" class="edit-input" />
          </td>

          <!--Action Buttons-->
          <td>
            <div v-if="editing === task.id">
              <button @click="saveTask(task.id)">Save</button>
              <button class="muted-button" @click="cancelEdit">Cancel</button>
            </div>
            <div v-else>
              <button @click="startEdit(task)">Edit</button>
              <button @click="$emit('delete:task', task.id)">Delete</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<!--Action Buttons code-->
<script>
export default {
  name: "TodoTable",
  props: { tasks: Array },
  data() {
    return {
      editing: null,
      editCopy: { title: "", description: "" },
    };
  },
  methods: {
    startEdit(task) {
      this.editing = task.id; // Gets task by ID
      this.editCopy = { ...task }; // Makes a temporary copy
    },
    cancelEdit() {
      this.editing = null;
      this.editCopy = { title: "", description: "" }; // If canceled, reverts to the copy
    },
    saveTask(id) {
      if (!this.editCopy.title || !this.editCopy.description) return; // Gives back the changed values
      this.$emit("edit:task", id, this.editCopy);
      this.cancelEdit();
    },
  },
};
</script>
<!--Styling-->
<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ccc;
  padding: 0.5rem;
  text-align: left;
}

.edit-input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.25rem;
  font-size: 1rem;
}

button {
  background: #009435;
  border: 1px solid #009435;
  color: white;
  padding: 0.25rem 0.5rem;
  margin-right: 0.25rem;
  cursor: pointer;
  font-size: 0.9rem;
}

button.muted-button {
  background: #ccc;
  color: #333;
}

.empty-table {
  font-style: italic;
  color: #666;
  margin-bottom: 1rem;
}
</style>
