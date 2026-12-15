# 🛠️ Developer Commands

**Proyecto:** davidfernandez.si  
**Stack:** Astro · React · TypeScript · Tailwind CSS  
**Package Manager:** pnpm

## Desarrollo

| Comando           | Función                                    |
| ----------------- | ------------------------------------------ |
| `pnpm dev`        | Iniciar servidor de desarrollo             |
| `pnpm dev --host` | Acceder desde otros dispositivos de la red |
| `pnpm build`      | Generar versión de producción              |
| `pnpm preview`    | Visualizar la versión compilada            |

## Calidad de código

| Comando             | Función                     |
| ------------------- | --------------------------- |
| `pnpm check`        | Verificar errores de código |
| `pnpm format`       | Formatear todo el proyecto  |
| `pnpm format:check` | Verificar el formato        |

## Dependencias

| Comando               | Función                                             |
| --------------------- | --------------------------------------------------- |
| `pnpm install`        | Instalar dependencias                               |
| `pnpm list --depth 0` | Listar dependencias directas                        |
| `pnpm add paquete`    | Instalar una dependencia                            |
| `pnpm add -D paquete` | Instalar una dependencia de desarrollo              |
| `pnpm remove paquete` | Eliminar una dependencia                            |
| `pnpm outdated`       | Consultar actualizaciones disponibles               |
| `pnpm update`         | Actualizar dependencias según los rangos permitidos |

## Verificación del entorno

| Comando                     | Función               |
| --------------------------- | --------------------- |
| `node -v`                   | Versión de Node.js    |
| `pnpm -v`                   | Versión de pnpm       |
| `pnpm exec tsc --version`   | Versión de TypeScript |
| `pnpm exec astro --version` | Versión de Astro      |

## 📋 ¿Cuándo utilizar cada comando?

| Comando             | Función                                     | Cuándo ejecutarlo                                             |
| ------------------- | ------------------------------------------- | ------------------------------------------------------------- |
| `pnpm dev`          | Servidor de desarrollo                      | Al comenzar a trabajar                                        |
| `pnpm check`        | Comprobar tipos y errores de código         | Después de implementar una funcionalidad                      |
| `pnpm format`       | Formatear todos los archivos compatibles    | Antes de un commit o cuando sea necesario                     |
| `pnpm format:check` | Verificar el formato sin modificar archivos | Antes de un Pull Request                                      |
| `pnpm build`        | Generar la versión de producción            | Al finalizar una funcionalidad importante o antes de publicar |
| `pnpm preview`      | Visualizar la versión compilada             | Después de ejecutar `build`, cuando quieras probar producción |

---

## 🚀 Guía rápida de desarrollo

| Situación                       | Comando recomendado              |
| ------------------------------- | -------------------------------- |
| Comenzar a programar            | `pnpm dev`                       |
| Modificar colores o estilos CSS | Ninguno, guardar el archivo      |
| Crear un componente             | `pnpm check` al finalizar        |
| Cambiar lógica TypeScript       | `pnpm check`                     |
| Corregir formato general        | `pnpm format`                    |
| Finalizar una funcionalidad     | `pnpm validate`                  |
| Antes de un Pull Request        | `pnpm validate`                  |
| Antes de publicar               | `pnpm validate`                  |
| Probar producción localmente    | `pnpm preview` después del build |

> **Nota:** El comando `pnpm validate` requiere que el script
> correspondiente esté configurado en `package.json`.

## Validación antes de publicar

```bash
pnpm check
pnpm format:check
pnpm build
```

## Servidor local

http://localhost:4321/

## Git

| Comando                   | Función                          |
| ------------------------- | -------------------------------- |
| `git status`              | Consultar estado del repositorio |
| `git add .`               | Preparar cambios                 |
| `git commit -m "mensaje"` | Registrar cambios                |
| `git push`                | Subir cambios a GitHub           |
| `git pull`                | Descargar cambios                |
| `git log --oneline`       | Consultar historial de commits   |

## 🔄 Git — Actualizar una rama de trabajo desde main

Este procedimiento permite incorporar los últimos cambios de
la rama principal sin eliminar nuestra rama de trabajo ni
perder los commits realizados en ella.

### Comandos

| Comando                           | Función                                                     |
| --------------------------------- | ----------------------------------------------------------- |
| `git status`                      | Verificar que no existan cambios pendientes                 |
| `git switch main`                 | Cambiar a la rama principal                                 |
| `git pull --ff-only origin main`  | Actualizar main sin generar un merge commit durante el pull |
| `git switch docs/update-commands` | Regresar a nuestra rama de trabajo                          |
| `git merge main`                  | Incorporar los últimos cambios de main                      |
| `git status`                      | Verificar el estado de la integración                       |
| `git push`                        | Actualizar la rama remota en GitHub                         |

### Flujo de ejecución

```bash
git status
git switch main
git pull --ff-only origin main
git switch docs/update-commands
git merge main
git status
git push
```

### Buenas prácticas

- Guardar y registrar los cambios pendientes antes de actualizar.
- Mantener main actualizado.
- Actualizar periódicamente las ramas de trabajo.
- Resolver los conflictos antes de continuar desarrollando.
- No eliminar una rama que todavía está en uso.
- Verificar el estado del repositorio después de cada integración.

> Reemplazar `docs/update-commands` por el nombre de la rama
> de trabajo correspondiente.
>
> Si aparecen conflictos durante el merge, resolverlos antes
> de ejecutar git push.

## 🔄 Git — Actualizar una rama sin cambiar a main

Este procedimiento permite incorporar los últimos cambios de
la rama principal remota directamente en nuestra rama de trabajo,
sin necesidad de cambiar de rama.

### Comandos

| Comando                 | Función                                                       |
| ----------------------- | ------------------------------------------------------------- |
| `git fetch origin`      | Descargar las últimas referencias del repositorio remoto      |
| `git merge origin/main` | Incorporar los cambios de main remoto a la rama actual        |
| `git status`            | Verificar el estado del repositorio después de la integración |
| `git push`              | Subir los cambios de nuestra rama a GitHub                    |

### Flujo de ejecución

```bash
# Verificar la rama actual y los cambios pendientes
git status

# Actualizar las referencias remotas
git fetch origin

# Incorporar los cambios de main remoto
git merge origin/main

# Verificar el resultado de la integración
git status

# Actualizar nuestra rama remota
git push
```

### Ventajas

- No requiere cambiar de rama.
- Conserva los commits de nuestra rama de trabajo.
- Evita reescribir el historial.
- Permite sincronizar rápidamente los cambios.
- Facilita el desarrollo colaborativo.

### Buenas prácticas

- Verificar que estamos en la rama de trabajo correcta.
- Registrar los cambios pendientes antes de realizar el merge.
- Resolver posibles conflictos antes de ejecutar git push.
- Validar el funcionamiento del proyecto si se incorporaron cambios de código.

> **Importante:** Este procedimiento actualiza nuestra rama de
> trabajo, pero no actualiza la rama main local.
>
> El comando git push requiere que nuestra rama tenga configurada
> su correspondiente rama remota (upstream).
>
> Si aparecen conflictos, resolverlos antes de continuar.

````


## 🔍 Git — Revisión de cambios

| Comando                    | Función                                      |
| -------------------------- | -------------------------------------------- |
| `git status`               | Consultar el estado del repositorio          |
| `git diff`                 | Revisar cambios aún no preparados            |
| `git diff --stat`          | Resumen estadístico de cambios no preparados |
| `git diff --cached`        | Revisar cambios preparados para el commit    |
| `git diff --cached --stat` | Resumen de cambios preparados                |
| `git diff HEAD --stat`     | Comparar cambios respecto al último commit   |
| `git diff main --stat`     | Comparar el estado actual con la rama main   |

## 🔄 Git — Sincronización después de un Pull Request

Una vez fusionado el Pull Request en GitHub, debemos actualizar
nuestro repositorio local y eliminar las ramas que ya cumplieron
su propósito.

### Comandos

| Comando                               | Función                                                      |
| ------------------------------------- | ------------------------------------------------------------ |
| `git switch main`                     | Cambiar a la rama principal                                  |
| `git pull origin main`                | Descargar e integrar los cambios de la rama principal remota |
| `git branch -d feature/design-system` | Eliminar la rama local ya fusionada                          |
| `git fetch --prune`                   | Actualizar y limpiar referencias a ramas remotas eliminadas  |
| `git status`                          | Verificar el estado actual del repositorio                   |

### Flujo de ejecución

```bash
# Cambiar a la rama principal
git switch main

# Actualizar la rama principal
git pull origin main

# Eliminar la rama local fusionada
git branch -d feature/design-system

# Limpiar referencias remotas obsoletas
git fetch --prune

# Verificar el estado del repositorio
git status
````

### Resultado esperado

```text
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

### Iniciar una nueva funcionalidad

Después de sincronizar el repositorio, podemos crear una nueva
rama de desarrollo:

```bash
git switch -c feature/nombre-funcionalidad
```

### Buenas prácticas

- Verificar que no existan cambios locales pendientes antes de cambiar de rama.
- Confirmar que el Pull Request esté en estado `Merged`.
- Actualizar siempre `main` antes de crear una nueva rama.
- Eliminar las ramas que ya fueron fusionadas.
- Utilizar `git branch -d` en lugar de `git branch -D`.
- No desarrollar nuevas funcionalidades directamente sobre `main`.

> **Nota:** Reemplazar `feature/design-system` por el nombre
> de la rama que corresponda en cada Pull Request.
>
> `git fetch --prune` no elimina ramas en GitHub; únicamente
> limpia las referencias locales a ramas remotas que ya no existen.

## 🌿 Git — Convenciones de ramas

| Prefijo     | Propósito                                | Ejemplo                     |
| ----------- | ---------------------------------------- | --------------------------- |
| `feature/`  | Nuevas funcionalidades                   | `feature/global-layout`     |
| `fix/`      | Corrección de errores                    | `fix/mobile-navigation`     |
| `docs/`     | Actualización de documentación           | `docs/update-commands`      |
| `refactor/` | Reestructuración de código               | `refactor/button-component` |
| `chore/`    | Mantenimiento y configuración            | `chore/update-dependencies` |
| `style/`    | Cambios de formato sin alterar la lógica | `style/format-components`   |
| `test/`     | Creación o modificación de pruebas       | `test/ui-components`        |
| `perf/`     | Optimización de rendimiento              | `perf/optimize-images`      |

> Crear nuevas ramas desde main actualizado.
> Evitar desarrollar funcionalidades directamente sobre main.

| Comando                    | Función                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `git diff --cached --stat` | Mostrar un resumen de los cambios preparados en el Staging Area antes de realizar un commit. |
