# SpaceHub

**Centro de Control de Misiones Espaciales**

Aplicación web desarrollada con **Angular**, **TypeScript** y **RxJS** que simula un centro de control de misiones espaciales. El proyecto permite consultar el estado de distintas misiones, monitorear astronautas, visualizar trayectorias orbitales, comunicarse mediante un chat simulado, consultar lanzamientos históricos y administrar misiones.

El proyecto fue desarrollado como parte del espacio curricular **Proyecto, Diseño e Implementación de Sitios Web Dinámicos**.

---

## Tecnologías utilizadas

* **Angular 18.2.14**
* **Angular CLI 18.2.21**
* **TypeScript 5.5.4**
* **RxJS 7.8.2**
* **Angular Material 18.2.14**
* **Chart.js 4.5.1**
* **SCSS**
* **pnpm**

La aplicación utiliza una arquitectura basada en **NgModules** y Lazy Loading para organizar las distintas funcionalidades.

---

## Funcionalidades

### Dashboard de Misiones

El dashboard funciona como pantalla principal del centro de control.

Permite visualizar:

* Misiones disponibles.
* Estado de cada misión.
* Porcentaje de progreso.
* Resumen general de las misiones.
* Gráfico con la distribución de estados.

Los datos se actualizan mediante servicios y flujos reactivos de RxJS.

### Mapa de Trayectoria

Permite visualizar de forma gráfica la trayectoria orbital de una misión.

Incluye:

* Representación de la órbita mediante Canvas.
* Posición del satélite o vehículo.
* Telemetría de la misión.
* Actualización de los datos en tiempo real.
* Controles de velocidad y pausa de la simulación.

### Astronautas

Muestra la información de los astronautas que forman parte de las misiones.

Para cada astronauta se puede consultar:

* Nombre.
* Rol.
* Misión.
* Estado de salud.
* Frecuencia cardíaca.
* Nivel de oxígeno.

Los valores biométricos se actualizan periódicamente mediante RxJS para simular un monitoreo en tiempo real.

### Chat de Control

Simula las comunicaciones entre el centro de control y las misiones.

El sistema permite enviar comandos y recibir respuestas mediante un flujo reactivo basado en `Subject`.

Comandos disponibles:

```text
help
status
telemetry
clear
```

También se generan mensajes simulados de la tripulación.

### Historial de Lanzamientos

Permite consultar un historial de lanzamientos espaciales.

Incluye:

* Tabla de lanzamientos.
* Búsqueda por texto.
* Filtro por año.
* Filtro por estado.
* Ordenamiento.
* Paginación.

Los filtros se procesan mediante operadores de RxJS.

### Alertas en Tiempo Real

El sistema cuenta con un sistema de alertas para informar eventos importantes del centro de control.

Las alertas utilizan `Subject` para emitir eventos en tiempo real y se muestran mediante notificaciones de Angular Material.

### Gestión de Misiones

Incluye un CRUD completo para administrar las misiones.

Permite:

* Crear misiones.
* Consultar misiones.
* Editar misiones.
* Eliminar misiones.

Los datos se almacenan localmente mediante un `BehaviorSubject`, simulando una fuente de datos persistente.

---

## Uso de RxJS

Uno de los objetivos principales del proyecto es aplicar programación reactiva mediante RxJS.

Entre los operadores y elementos utilizados se encuentran:

### Observable

Se utilizan Observables para exponer los datos de los servicios y permitir que los componentes reaccionen a sus cambios.

### Subject

Se utiliza para eventos que deben emitirse en tiempo real, principalmente:

* Mensajes del chat.
* Alertas del sistema.

### BehaviorSubject

Se utiliza para mantener estados actuales, como:

* Misiones.
* Astronautas.
* Datos del historial.

### map

Se utiliza para transformar información antes de mostrarla en la interfaz, por ejemplo para calcular estadísticas de las misiones.

### filter

Se utiliza para filtrar información según diferentes condiciones, como estados de misiones, alertas o lanzamientos.

### switchMap

Se utiliza dentro del sistema de búsqueda y filtrado del historial de lanzamientos para manejar los cambios en los flujos de búsqueda de forma reactiva.

---

## Arquitectura

El proyecto está organizado en módulos y funcionalidades para mantener una estructura clara y escalable.

```text
src/app/
├── core/
│   ├── models/
│   └── services/
│
├── shared/
│   ├── components/
│   └── pipes/
│
├── features/
│   ├── dashboard/
│   ├── missions/
│   ├── orbit-map/
│   ├── astronauts/
│   ├── chat/
│   └── launch-history/
│
├── app-routing.module.ts
├── app.module.ts
└── app.component.*
```

### Core

Contiene los modelos de datos y servicios principales de la aplicación.

### Shared

Contiene componentes y elementos reutilizables entre las diferentes partes de la aplicación.

### Features

Cada funcionalidad principal está separada en su propio módulo y utiliza Lazy Loading para cargarla cuando es necesaria.

---

## Instalación

Clonar el repositorio y acceder a la carpeta del proyecto:

```bash
git clone https://github.com/Alan-desing/SpaceHub
cd SpaceHub
```

Instalar las dependencias utilizando **pnpm**:

```bash
pnpm install
```

---

## Servidor de desarrollo

Para iniciar la aplicación en modo desarrollo:

```bash
pnpm ng serve
```

Luego acceder desde el navegador a:

```text
http://localhost:4200/
```

La aplicación se actualizará automáticamente al detectar cambios en los archivos.

---

## Build

Para generar una versión de producción:

```bash
pnpm build
```

Los archivos generados se encuentran en:

```text
dist/space-hub/
```

---

## Despliegue

El proyecto está preparado para ser desplegado como una aplicación Angular en servicios como **Vercel**.

Se incluye un archivo `vercel.json` para configurar el enrutamiento de la aplicación.

---

## Objetivos del proyecto

El desarrollo de SpaceHub busca aplicar de forma práctica diferentes conceptos de desarrollo web:

* Arquitectura modular de Angular.
* Componentes y servicios.
* Inyección de dependencias.
* Lazy Loading.
* Programación reactiva con RxJS.
* Uso de `Observable` y `Subject`.
* Manejo de formularios reactivos.
* Angular Material.
* Visualización de datos con Chart.js.
* Diseño responsive.
* Organización y mantenimiento de un proyecto web.

---

## Estado del proyecto

**Proyecto funcional — S1 a S7 implementados.**

Las funcionalidades principales del centro de control se encuentran implementadas y el proyecto compila correctamente mediante:

```bash
pnpm build
```
