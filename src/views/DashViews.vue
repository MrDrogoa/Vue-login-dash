<script setup>
import DashboardComponent from "../components/DashboardComponent.vue";
// Recibir los usuarios que vienen de App.vue a través de RouterView
const props = defineProps(["usuarios"]);
</script>
<template>
  <DashboardComponent :usuarios="props.usuarios" />
</template>

<style lang="scss" scoped></style>
