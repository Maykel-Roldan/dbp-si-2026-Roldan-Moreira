# Desarrollo Basado en Plataformas - Paralelo B

Repositorio grupal correspondiente a la asignatura **Desarrollo Basado en Plataformas (DBP)**, **Paralelo B**, periodo académico 2026.

## Integrantes

| Nombre Completo | Usuario de GitHub | Carpeta Asignada |
| :--- | :--- | :--- |
| Roldán Rezabala Maykel Antonio | [@Maykel-Roldan](https://github.com/Maykel-Roldan) | `roldan/` |
| Moreira Vélez Bryan Alexander | [@BryanAlexanderMoreiraVelez](https://github.com/BryanAlexanderMoreiraVelez) | `moreira/` |

---

## Estructura y Descripción de Proyectos

Cada integrante cuenta con su carpeta individual dentro del repositorio, incluyendo los siguientes proyectos desarrollados en Node.js:

### 1. `clase10-mi-primer-backend`
* **Ubicación:** `roldan/clase10-mi-primer-backend` y `moreira/clase10-mi-primer-backend`
* **Descripción:** Servidor web básico construido con Node.js y Express. Implementa la configuración inicial del entorno backend, manejo de rutas HTTP básicas (`GET`) y respuestas en formato texto/JSON para comprender el funcionamiento cliente-servidor.

### 2. `clase11-api-productos`
* **Ubicación:** `roldan/clase11-api-productos` y `moreira/clase11-api-productos`
* **Descripción:** API RESTful desarrollada con Node.js y Express orientada a la gestión de productos. Permite realizar operaciones CRUD (listar, consultar por ID, crear, actualizar y eliminar productos) mediante endpoints estructurados y manejo de datos en formato JSON.

---

## Instrucciones de Ejecución

Para ejecutar cualquiera de los proyectos localmente, asegúrate de tener instalado **Node.js** y sigue estos pasos en tu terminal:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/Maykel-Roldan/dbp-si-2026-Roldan-Moreira.git](https://github.com/Maykel-Roldan/dbp-si-2026-Roldan-Moreira.git)
   cd dbp-si-2026-Roldan-Moreira
   ```

2. **Ingresar a la carpeta del proyecto deseado** (por ejemplo, dentro de `moreira/` o `roldan/`):
   ```bash
   cd moreira/clase10-mi-primer-backend
   ```
   *(O para el segundo proyecto: `cd moreira/clase11-api-productos`)*

3. **Instalar las dependencias:**
   ```bash
   npm install
   ```

4. **Iniciar el servidor:**
   ```bash
   node server.js
   ```