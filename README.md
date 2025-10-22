# ToDo App - Aplicación de Gestión de Tareas

## Descripción General

**ToDo App** es una aplicación móvil desarrollada con **Ionic** y **SQLite** que permite a los usuarios gestionar sus tareas diarias de manera eficiente. La aplicación funciona como un organizador personal que integra operaciones básicas de gestión de información local mediante SQLite.

## Características Principales

### ✅ Funcionalidades Implementadas

- **Creación de tareas**: Registro de nuevas tareas con título, descripción, categoría, prioridad y estado
- **Listado de tareas**: Visualización de todas las tareas con opciones de filtrado por categoría y prioridad
- **Actualización**: Edición completa de la información de tareas existentes
- **Marcar como completada**: Cambio de estado de tareas a "completada" con un simple toque
- **Eliminación**: Opción para eliminar tareas individuales con confirmación
- **Persistencia local**: Almacenamiento seguro usando SQLite que mantiene los datos tras cerrar la app
- **Interfaz amigable**: Diseño intuitivo con componentes nativos de Ionic

### 🎨 Componentes de Interfaz

- **Vista principal**: Lista de tareas con filtros y acciones rápidas
- **Modal de tareas**: Formulario para crear y editar tareas
- **Página de créditos**: Información del proyecto y desarrollador
- **Componentes Ionic**: ion-list, ion-item, ion-input, ion-select, ion-segment, ion-button, ion-fab, ion-chip

### 🗄️ Base de Datos

La aplicación utiliza SQLite con la siguiente estructura:

**Tabla: tasks**
- `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
- `title` (TEXT NOT NULL)
- `description` (TEXT)
- `category` (TEXT NOT NULL)
- `priority` (TEXT NOT NULL)
- `status` (TEXT NOT NULL)

### 🔧 Operaciones CRUD

- **Create**: Inserción de nuevas tareas
- **Read**: Listado y filtrado de tareas existentes
- **Update**: Modificación de datos de tareas
- **Delete**: Eliminación de tareas específicas

## Requisitos del Sistema

### Tecnologías Utilizadas

- **Ionic Framework** (v8.0.0)
- **Angular** (v20.0.0)
- **SQLite** (mediante @capacitor-community/sqlite)
- **Capacitor** para funcionalidades nativas
- **TypeScript**
- **SCSS** para estilos

### Requisitos de Desarrollo

- Node.js (v16 o superior)
- npm o yarn
- Ionic CLI
- Android Studio (para compilación APK)
- Capacitor CLI

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone [URL_DEL_REPOSITORIO]
cd TareaGestapp
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Agregar Plataforma Android

```bash
ionic capacitor add android
```

### 4. Compilar y Sincronizar

```bash
ionic capacitor build android
ionic capacitor sync android
```

### 5. Ejecutar en Desarrollo

```bash
# Para navegador web
ionic serve

# Para dispositivo Android
ionic capacitor run android
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── services/
│   │   └── database.service.ts     # Servicio de base de datos SQLite
│   ├── home/                       # Página principal
│   │   ├── home.page.html
│   │   ├── home.page.ts
│   │   └── home.page.scss
│   ├── task-modal/                 # Modal para crear/editar tareas
│   │   ├── task-modal.page.html
│   │   ├── task-modal.page.ts
│   │   └── task-modal.page.scss
│   ├── credits/                    # Página de créditos
│   │   ├── credits.page.html
│   │   ├── credits.page.ts
│   │   └── credits.page.scss
│   └── app.module.ts
└── assets/                         # Recursos estáticos
```

## Uso de la Aplicación

### Crear Nueva Tarea

1. Presionar el botón flotante "+" en la pantalla principal
2. Completar los campos obligatorios:
   - Título de la tarea
   - Descripción
   - Categoría (Trabajo, Estudios, Hogar, Personal, Salud)
   - Prioridad (Baja, Media, Alta)
3. Guardar la tarea

### Gestionar Tareas Existentes

- **Filtrar**: Usar los segmentos de categoría y prioridad
- **Completar**: Tocar el checkbox junto a la tarea
- **Editar**: Presionar el botón de edición (lápiz)
- **Eliminar**: Presionar el botón de eliminación (papelera) y confirmar

### Acceder a Créditos

- Presionar el botón "Créditos" en la esquina superior derecha de la pantalla principal

## Compilación para Producción

### Generar APK

```bash
# Compilar para producción
ionic capacitor build android --prod

# Abrir en Android Studio
ionic capacitor open android

# En Android Studio: Build > Generate Signed Bundle / APK
```

## Autor y Créditos

**Desarrollado por**: [Nombre del Estudiante]  
**Programa**: [Nombre del Programa]  
**Institución**: Instituto Profesional AIEP  
**Curso**: Taller de App Móviles - PRO401  
**Fecha**: Octubre 2025

### Tecnologías y Herramientas

- Ionic Framework para desarrollo híbrido
- SQLite para persistencia local
- Angular para la lógica de aplicación
- Capacitor para acceso a funcionalidades nativas
- TypeScript para tipado estático

## Licencia

Este proyecto fue desarrollado como parte de la evaluación del curso PRO401 en el Instituto Profesional AIEP.

---

**© 2025 Instituto Profesional AIEP - Todos los derechos reservados**