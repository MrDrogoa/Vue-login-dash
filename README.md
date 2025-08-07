# Vue 3 + Vite + Tailwind CSS - Proyecto de Aprendizaje

## 📚 Lo que aprendí hoy

### 🚀 **Configuración inicial del proyecto**
- Instalé **Vite** con **Vue 3** como build tool y framework
- Configuré **Tailwind CSS** para el diseño y estilos
- Aprendí la diferencia entre usar Vite vs otros bundlers

### 🧩 **Componentes y organización**
- Desarrollé la separación por **componentes** en Vue
- Creé `LoginComponents.vue` para el formulario de registro
- Creé `DashboardComponent.vue` para mostrar la tabla de usuarios
- Entendí la importancia de mantener cada componente con una responsabilidad específica

### 📝 **Estructura de componentes Vue**
Aprendí a organizar cada componente en tres secciones principales:

#### **`<script setup>`**
- Zona donde van las importaciones e lógica del componente
- Uso de **`import { ref } from 'vue'`** para crear variables reactivas
- Los **imports** me permiten traer funcionalidades externas a mi componente

#### **`<template>`**
- Zona donde va el HTML del componente
- Uso de **`{{ }}`** (interpolación) para mostrar variables dinámicamente
- Implementé **`v-model`** para enlace bidireccional con los inputs del formulario
- Uso de **`@submit.prevent`** para enviar datos del formulario sin recargar la página

#### **`<style scoped>`**
- Zona para estilos específicos del componente (aunque usé principalmente Tailwind)

### 🔄 **Comunicación entre componentes**
Lo que más me costó entender pero finalmente comprendí:

#### **`defineProps`**
- Permite que un componente **reciba datos del componente padre**
- El componente hijo puede acceder a estos datos pero no modificarlos directamente
- En mi caso, `DashboardComponent` recibe la lista de usuarios de `App.vue`

#### **`defineEmits`**
- Permite que un componente **envíe datos al componente padre**
- El componente hijo emite eventos que el padre puede escuchar
- En mi caso, `LoginComponents` envía los datos del formulario a `App.vue`

#### **Flujo de datos**
```
LoginComponents (hijo) → emit evento → App.vue (padre) → pass props → DashboardComponent (hijo)
```

### 🎯 **Funcionalidades implementadas**
- **Formulario de registro** con validación básica
- **Dashboard con tabla** para mostrar usuarios registrados
- **Estado reactivo** que se actualiza automáticamente
- **Comunicación padre-hijo** mediante props y events
- **Diseño responsive** con Tailwind CSS

### 💡 **Conceptos Vue que dominé**
- **`ref()`**: Para crear variables reactivas
- **`v-model`**: Para enlace bidireccional con inputs
- **`@submit.prevent`**: Para manejar envío de formularios
- **`{{ }}`**: Para mostrar datos dinámicos en el template
- **`defineProps`** y **`defineEmits`**: Para comunicación entre componentes
- **`v-for`**: Para renderizar listas de elementos

### 🔧 **Desafíos superados**
- Inicialmente me confundí con `defineProps` y `defineEmits` pero ahora entiendo que:
  - `defineProps`: Recibir datos del padre
  - `defineEmits`: Enviar datos al padre
- La comunicación siempre va a través del componente raíz (`App.vue`)
- El flujo de datos es unidireccional: de padre a hijo via props, de hijo a padre via events

### 📂 **Estructura del proyecto**
```
src/
├── components/
│   ├── LoginComponents.vue    # Formulario de registro
│   └── DashboardComponent.vue # Tabla de usuarios
├── App.vue                    # Componente raíz (maneja el estado)
└── main.js                    # Punto de entrada de la aplicación
```

---

Este proyecto me ayudó a entender los fundamentos de Vue 3, la comunicación entre componentes y cómo estructurar una aplicación moderna con Vite y Tailwind CSS.