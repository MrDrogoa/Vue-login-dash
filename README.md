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

## 📚 Lo que aprendí el segundo día

### 🛣️ **Configuración de Vue Router**
- Instalé **Vue Router** con el comando `npm install vue-router`
- Aprendí que Vue Router sirve para **gestionar la navegación** dentro de aplicaciones Vue de una sola página (SPA)
- Me permite crear diferentes "páginas" sin recargar el navegador

### 📁 **Organización con Views**
- Creé la carpeta **`views/`** para organizar mejor mi aplicación
- Creé **`FormViews.vue`** que contiene mi `LoginComponents`
- Creé **`DashViews.vue`** que contiene mi `DashboardComponent`
- Entendí que las **Views son contenedores** que organizan los componentes por página

### 🛤️ **Configuración del Router**
- Creé la carpeta **`router/`** con el archivo `index.js`
- Configuré las rutas:
  - `/form` → FormViews.vue
  - `/dash` → DashViews.vue
- Aprendí a importar y configurar `createRouter` y `createWebHistory`

### 🔧 **Modificación de archivos principales**
- **Modifiqué `main.js`** para que reconociera el router con `app.use(router)`
- **Modifiqué `App.vue`** para usar `<RouterView />` que permite renderizar las rutas
- Mantuve el **estado global** en `App.vue` con las funciones de envío y recibido

### 🔄 **Comunicación entre Views y App.vue**
**En FormViews.vue:**
- Usé **`defineProps(['usuarios'])`** para recibir el array de usuarios de App.vue
- Usé **`defineEmits(['usuario-registrado'])`** para enviar eventos hacia App.vue
- Creé una **arrow function** `handleUsuarioRegistrado` para manejar el evento del LoginComponents
- Conecté el componente: `<LoginComponents @usuario-registrado="handleUsuarioRegistrado" />`

**En DashViews.vue:**
- Creé una **constante con `defineProps(['usuarios'])`** para recibir el array
- Pasé los datos al componente: `<DashboardComponent :usuarios="props.usuarios" />`

### 🚀 **Solución del problema de navegación**
**El problema:** Mi formulario no guardaba los datos porque tenía `<router-link>` en el botón

**La solución:**
- **Importé `useRouter`** de vue-router en LoginComponents
- **Declaré el router** como función: `const router = useRouter()`
- **Agregué navegación programática** en `handleSubmit()`:
  ```js
  router.push('/dash');
  ```
- **Quité el `<router-link>`** del botón para que el formulario se ejecutara correctamente

### 🎯 **Flujo de navegación y datos logrado**
```
1. Usuario llena formulario en /form
2. LoginComponents emite datos → FormViews
3. FormViews reenvía datos → App.vue
4. App.vue guarda en estado global
5. Router navega a /dash programáticamente
6. DashViews recibe datos de App.vue
7. DashboardComponent muestra los datos en la tabla
```

### 🧠 **Conceptos nuevos dominados**
- **Vue Router**: Navegación SPA sin recarga de página
- **Views vs Components**: Organización por páginas vs funcionalidad
- **Navegación programática**: `router.push()` para navegar desde código
- **RouterView**: Contenedor dinámico que renderiza componentes según la ruta
- **Flujo de datos con rutas**: Mantener estado mientras se navega entre páginas

### 📂 **Estructura final del proyecto**
```
src/
├── views/
│   ├── FormViews.vue        # Página del formulario
│   └── DashViews.vue        # Página del dashboard
├── components/
│   ├── LoginComponents.vue   # Componente de formulario
│   └── DashboardComponent.vue # Componente de tabla
├── router/
│   └── index.js             # Configuración de rutas
├── App.vue                  # Estado global + RouterView
└── main.js                  # Configuración del router
```

---

Este proyecto me ayudó a entender los fundamentos de Vue 3, la comunicación entre componentes, el sistema de rutas con Vue Router y cómo estructurar una aplicación moderna con Vite y Tailwind CSS.