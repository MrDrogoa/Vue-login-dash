<script setup>
import { ref } from "vue";

import LoginComponents from "./components/LoginComponents.vue";
import DashboardComponent from "./components/DashboardComponent.vue";

// Array reactivo para almacenar usuarios
const usuarios = ref([]);

// Función que recibe los datos del formulario
const agregarUsuario = (nuevoUsuario) => {
  usuarios.value.push(nuevoUsuario);
};
</script>
<template>
  <div>
    <login-components @usuario-registrado="agregarUsuario" />
    <dashboard-component :usuarios="usuarios" />
  </div>
</template>

<style lang="scss" scoped></style>
