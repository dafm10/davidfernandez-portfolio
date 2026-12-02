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

## Git

| Comando                   | Función                          |
| ------------------------- | -------------------------------- |
| `git status`              | Consultar estado del repositorio |
| `git add .`               | Preparar cambios                 |
| `git commit -m "mensaje"` | Registrar cambios                |
| `git push`                | Subir cambios a GitHub           |
| `git pull`                | Descargar cambios                |
| `git log --oneline`       | Consultar historial de commits   |

## Verificación del entorno

| Comando                     | Función               |
| --------------------------- | --------------------- |
| `node -v`                   | Versión de Node.js    |
| `pnpm -v`                   | Versión de pnpm       |
| `pnpm exec tsc --version`   | Versión de TypeScript |
| `pnpm exec astro --version` | Versión de Astro      |

## Validación antes de publicar

```bash
pnpm check
pnpm format:check
pnpm build
```

## Servidor local

http://localhost:4321/
