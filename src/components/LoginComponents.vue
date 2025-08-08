<script setup>
// import ref para darle funciones
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const form = ref({
  nombre: "",
  correo: "",
});

// Agregar defineEmits
const emit = defineEmits(["usuario-registrado"]);

const handleSubmit = () => {
  // Validar que los campos no estén vacíos
  if (form.value.nombre.trim() && form.value.correo.trim()) {
    // Emitir los datos al componente padre
    emit("usuario-registrado", {
      nombre: form.value.nombre.trim(),
      correo: form.value.correo.trim(),
    });

    // Limpiar el formulario
    form.value.nombre = "";
    form.value.correo = "";

    // NAVEGAR DESPUÉS de guardar
    router.push("/dash");
  }
};
</script>

<template>
  <div class="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-2 text-center text-3xl font-extrabold">
          Formulario de Registro
        </h2>
      </div>

      <form @submit.prevent="handleSubmit" class="mt-8 space-y-6">
        <div class="space-y-4">
          <!-- Campo Nombre -->
          <div>
            <label for="nombre" class="block text-sm font-medium mb-2">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              v-model="form.nombre"
              required
              class="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 rounded-md sm:text-sm transition duration-200"
              placeholder="Ingresa tu nombre"
            />
          </div>

          <!-- Campo Correo -->
          <div>
            <label for="correo" class="block text-sm font-medium mb-2">
              Correo Electrónico
            </label>
            <input
              id="correo"
              type="email"
              v-model="form.correo"
              required
              class="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 rounded-md sm:text-sm transition duration-200"
              placeholder="correo@ejemplo.com"
            />
          </div>
        </div>

        <!-- Botón Submit -->
        <div>
          <button
            type="submit"
            class="group cursor-pointer relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition duration-200"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
