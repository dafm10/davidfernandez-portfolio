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
```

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
