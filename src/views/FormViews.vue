<script setup>
import LoginComponents from "../components/LoginComponents.vue";

// Recibir las props que vienen de App.vue a través de RouterView
const props = defineProps(["usuarios"]);

// Recibir la función emit que viene de App.vue
const emit = defineEmits(["usuario-registrado"]);

// Función que maneja el evento del LoginComponents
const handleUsuarioRegistrado = (nuevoUsuario) => {
  // Re-emitir el evento hacia App.vue
  emit("usuario-registrado", nuevoUsuario);
};
</script>
<template>
  <LoginComponents @usuario-registrado="handleUsuarioRegistrado" />
</template>

<style lang="scss" scoped></style>
