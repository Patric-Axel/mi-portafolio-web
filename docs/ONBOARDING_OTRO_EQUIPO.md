# Onboarding en otro equipo

Guía para clonar el portafolio en una computadora nueva y continuar el desarrollo sin editar
configuraciones del repositorio ni rutas de máquina.

## 1. Requisitos previos

- Git
- Node.js ≥ 20 (el CI usa Node 20; se recomienda Node 20 LTS)
- npm ≥ 10
- OpenCode instalado
- En Windows: Git Bash (lo incluye Git for Windows) para que funcionen los hooks de Husky

## 2. Clonar e instalar

```bash
git clone https://github.com/Patric-Axel/mi-portafolio-web.git
cd mi-portafolio-web
npm ci
```

`npm ci` instala las dependencias exactas de `package-lock.json` y ejecuta `prepare` (Husky). Si los
hooks no quedaron instalados, corré:

```bash
npm run prepare
```

## 3. Configurar `.env` y `.secrets/` (credenciales de OpenCode)

Las credenciales de los MCPs y del proveedor NVIDIA **no se commitean**. `opencode.json` las
referencia con rutas relativas al repositorio:

- `{file:./.secrets/github-pat}`
- `{file:./.secrets/nvidia-api-key}`

OpenCode no lee `.env` directamente, por eso se usan dos piezas:

| Archivo / carpeta | Rol                                                                            | ¿Se versiona? |
| ----------------- | ------------------------------------------------------------------------------ | ------------- |
| `.env`            | Fuente local editable con los valores reales                                   | No            |
| `.secrets/`       | Derivado generado por `npm run env:sync`; lo que OpenCode lee con `{file:...}` | No            |

Ambos están en `.gitignore`. Nunca los agregues al repo ni los compartas por Git.

### 3.1 Crear `.env`

Linux / macOS:

```bash
cp .env.example .env
```

PowerShell (Windows):

```powershell
Copy-Item .env.example .env
```

### 3.2 Completar los valores

Editá `.env` con estos valores (sin comillas y sin saltos de línea dentro del valor):

```dotenv
GITHUB_PERSONAL_ACCESS_TOKEN=<tu fine-grained PAT de solo lectura>
NVIDIA_API_KEY=<tu clave del proveedor NVIDIA>
```

- `GITHUB_PERSONAL_ACCESS_TOKEN`: fine-grained PAT con permisos de solo lectura a **Contents** y
  **Metadata** del repositorio. Hoy no se necesita permiso de escritura ni de secrets.
- `NVIDIA_API_KEY`: clave del proveedor NVIDIA usada por el modelo configurado en `opencode.json`.

Obtenerlos en la máquina original desde `.env` o desde tu gestor de secretos. No los pegues en chats,
issues, capturas ni commits.

### 3.3 Generar `.secrets/`

```bash
npm run env:sync
```

El script `scripts/sync-env.mjs`:

1. Busca `.env` en la raíz del repo.
2. Verifica que `GITHUB_PERSONAL_ACCESS_TOKEN` y `NVIDIA_API_KEY` tengan valor.
3. Crea (si no existe) la carpeta `.secrets/`.
4. Escribe `.secrets/github-pat` y `.secrets/nvidia-api-key` **sin salto de línea final**.

Lo anterior importa: un `\n` al final del token hace que el header `Authorization` llegue mal y el
servidor MCP responda `400`.

Salida esperada:

```text
wrote .secrets/github-pat (N chars)
wrote .secrets/nvidia-api-key (M chars)
Done. OpenCode reloads config on save; use /reload if a server stays down.
```

Si cambiás un token en `.env`, volvé a correr `npm run env:sync`. Si un MCP ya estaba en error,
guardá `opencode.json` o usá `/reload` dentro de OpenCode.

### 3.4 Verificar los MCPs

Dentro de OpenCode podés ejecutar `/mcps` o desde una terminal:

```bash
opencode mcp list
```

Resultado esperado:

```text
✓ github      connected
✓ playwright  connected
```

`vercel` (`https://mcp.vercel.com`) usa **OAuth**, no `.env` ni `.secrets/`. Cada máquina hace
sign-in una sola vez:

- Dentro de OpenCode: `/mcps` → `vercel`, o
- En una terminal interactiva: `opencode mcp auth vercel`

Las credenciales de Vercel se guardan fuera del repositorio.

## 4. Comandos útiles

| Comando                | Descripción                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo en `http://localhost:3000` |
| `npm run build`        | Build de producción (typecheck + Vite)            |
| `npm run preview`      | Previsualizar el build                            |
| `npm run lint`         | ESLint                                            |
| `npm run format:check` | Verificar formato Prettier                        |
| `npm run typecheck`    | TypeScript estricto                               |
| `npm run test`         | Tests unitarios (Vitest)                          |
| `npm run test:e2e`     | Tests E2E (Playwright)                            |
| `npm run env:sync`     | Regenerar `.secrets/` desde `.env`                |

Para E2E, la primera vez en cada máquina instalá los navegadores:

```bash
npx playwright install
```

## 5. Flujo de trabajo y despliegue

- El CI de GitHub Actions (`.github/workflows/ci.yml`) corre lint, formato, typecheck, tests,
  E2E, build y auditoría de seguridad. No ejecuta deploys.
- Vercel está conectado por Git integration: los previews y el deploy de producción los crea Vercel
  automáticamente. No hace falta Vercel CLI ni secrets `VERCEL_*` en el repo.
- Un push a `main` dispara el deploy de producción. Los pull request generan previews.
- Mantené commits convencionales y no pushees sin autorización.

## 6. Troubleshooting

| Síntoma                                            | Causa probable y solución                                                                                      |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `.env not found. Copy .env.example to .env...`     | Falta `.env` en la raíz. Copiá `.env.example` a `.env` y completá los valores.                                 |
| `Missing or empty values in .env: ...`             | Alguna variable está vacía. Revisá `.env` y corré `npm run env:sync`.                                          |
| GitHub MCP responde `400` o `401`                  | Token inválido, con comillas o con salto de línea. Dejalo plano en `.env`, corré `npm run env:sync` y recargá. |
| `vercel` aparece desconectado                      | Es OAuth por máquina: ejecutá `opencode mcp auth vercel` o `/mcps` → `vercel`.                                 |
| Los hooks fallan en Windows con `sh` no reconocido | Usá Git Bash o la terminal integrada de Git for Windows.                                                       |
| Playwright no encuentra navegadores                | Corré `npx playwright install` (o `npx playwright install chromium` para solo Chromium).                       |
| `npm ci` falla por versión de Node                 | Instalá Node ≥ 20 (recomendado Node 20 LTS) y volvé a correr `npm ci`.                                         |
