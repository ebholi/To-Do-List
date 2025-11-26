<!--Homepage-->
<template>
  <div class="home">
    <h1>Webapp Hub</h1>
    <p>The hub for all you webapp needs.</p>

    <router-link to="/todos">
      <button>To-Do List</button>
    </router-link>
  </div>
</template>

<script>
export default {
  name: "HomePage",
};
</script>