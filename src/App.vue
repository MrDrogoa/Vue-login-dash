<script setup>
import { ref } from "vue";
import { RouterView } from "vue-router";

// Array reactivo para almacenar usuarios
const usuarios = ref([]);

// Función que recibe los datos del formulario
const agregarUsuario = (nuevoUsuario) => {
  usuarios.value.push(nuevoUsuario);
};
</script>
<template>
  <div>
    <RouterView :usuarios="usuarios" @usuario-registrado="agregarUsuario" />
  </div>
</template>

<style lang="scss" scoped></style>
