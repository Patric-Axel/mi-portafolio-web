# Portafolio Profesional — Patric Gallegos Pérez

> Backend Developer especializado en Java, Spring Boot, microservicios, SQL y Azure.

## 🚀 Stack Tecnológico

- **Framework**: React 18 + TypeScript (strict mode)
- **Build**: Vite 6
- **Estilos**: Tailwind CSS 3.4 (Dark premium theme)
- **Animaciones**: Motion (framer-motion)
- **Routing**: React Router v6
- **Iconos**: Lucide React
- **Testing**: Vitest + Playwright
- **Calidad**: ESLint + Prettier + Husky
- **CI/CD**: GitHub Actions → Vercel

## 📋 Requisitos Previos

- Node.js ≥ 20
- npm ≥ 10

## 🛠️ Instalación

```bash
# Clonar repositorio
git clone <url>
cd mi-portafolio

# Instalar dependencias
npm ci

# Configurar hooks de git
npm run prepare
```

## 🔐 Entorno y MCPs (OpenCode)

Las credenciales de los MCPs no viven en `opencode.json`. Se leen de `.env` y se materializan en `.secrets/`:

```bash
# 1. Crear el archivo local (git-ignored, nunca se commitea)
cp .env.example .env

# 2. Completar los valores
#    GITHUB_PERSONAL_ACCESS_TOKEN -> fine-grained PAT de solo lectura
#    NVIDIA_API_KEY               -> clave del provider NVIDIA

# 3. Generar .secrets/ y verificar la conexión
npm run env:sync
opencode mcp list
```

- `.secrets/` es **derivado**: si cambiás un token en `.env`, volvé a correr `npm run env:sync`.
- `opencode.json` referencia `{file:./.secrets/...}`, rutas relativas al repo. Nunca rutas absolutas de máquina.
- Los valores se escriben **sin salto de línea final**: un `\n` rompe el header `Authorization` y el servidor remoto responde `400`.
- Si ya tenés la key de NVIDIA en `~/.config/nvidia/agent.env`, copiá solo el valor a `.env`.
- Si un MCP ya estaba en error cuando corriste el sync, guardá `opencode.json` o usá `/reload`: `{file:}` se resuelve al conectar, no al escribir el archivo.
- `vercel` (`https://mcp.vercel.com`) usa **OAuth**, no `.env` ni token. Cada máquina hace sign-in una vez con `/mcps` → `vercel` (o `opencode mcp auth vercel` en una terminal interactiva). Las credenciales se guardan fuera del repo.

Resultado esperado:

```text
✓ github      connected
✓ playwright  connected
```

## 📜 Scripts Disponibles

| Comando                | Descripción                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo (puerto 3000)         |
| `npm run build`        | Build de producción (typecheck + Vite build) |
| `npm run preview`      | Preview del build de producción              |
| `npm run lint`         | Ejecutar ESLint                              |
| `npm run lint:fix`     | Auto-fix ESLint                              |
| `npm run format`       | Formatear con Prettier                       |
| `npm run format:check` | Verificar formato Prettier                   |
| `npm run typecheck`    | TypeScript strict check (sin emitir)         |
| `npm run test`         | Tests unitarios (Vitest)                     |
| `npm run test:watch`   | Tests en modo watch                          |
| `npm run test:e2e`     | Tests E2E (Playwright)                       |
| `npm run test:a11y`    | Tests de accesibilidad                       |
| `npm run env:sync`     | Sincronizar `.secrets/` desde `.env`         |

## 🏗️ Estructura del Proyecto

```
mi-portafolio/
├── .github/workflows/       # CI/CD GitHub Actions
├── .husky/                  # Git hooks (pre-commit, pre-push)
├── .opencode/skills/        # Skills de OpenCode (agent harness)
├── public/                  # Assets estáticos
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/              # Componentes base (Button, etc.)
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── pages/               # Páginas (rutas)
│   │   ├── HomePage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── data/                # Datos tipados (TS/JSON)
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilidades
│   ├── styles/              # Estilos globales + Tailwind
│   └── tests/               # Tests (setup, e2e)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
├── prettier.config.js
├── vitest.config.ts
├── playwright.config.ts
└── AGENTS.md                # Reglas de desarrollo para agentes
```

## 🎨 Tema de Colores (Dark Premium)

| Color      | Hex       | Uso                           |
| ---------- | --------- | ----------------------------- |
| Background | `#0B1120` | Fondo principal               |
| Primary    | `#3B82F6` | Acciones primarias, enlaces   |
| Secondary  | `#8B5CF6` | Acciones secundarias, acentos |
| Foreground | `#F8FAFC` | Texto principal               |
| Muted      | `#1E293B` | Superficies, cards            |
| Border     | `#334155` | Bordes, divisores             |

## ♿ Accesibilidad

- Objetivo: **WCAG 2.2 AA**
- Semántica HTML correcta
- Navegación por teclado completa
- `prefers-reduced-motion` respetado
- Contraste verificado
- ARIA labels en elementos interactivos

## 🧪 Testing

### Unitarios (Vitest)

```bash
npm run test           # Ejecutar una vez
npm run test:watch     # Modo watch
```

### E2E (Playwright)

```bash
npm run test:e2e       # Chromium, Firefox, WebKit, Mobile
```

### Cobertura objetivo

- Statements: 80%
- Branches: 70%
- Functions: 70%
- Lines: 80%

## 🔧 Calidad de Código

### Pre-commit (Husky + lint-staged)

- ESLint --fix en archivos modificados
- Prettier --write en archivos modificados

### Pre-push

- TypeScript typecheck
- Tests unitarios
- Build de producción

### CI (GitHub Actions)

- Lint + Format
- TypeCheck
- Unit Tests + Coverage
- E2E Tests (multi-browser)
- Build production
- Security audit (npm audit + TruffleHog)
- Deploy preview (PRs) / production (main)

## 🚀 Despliegue

- **Plataforma**: Vercel
- **Preview**: Automático en PRs
- **Producción**: Automático en push a `main`
- **Variables de entorno**: Configuradas en Vercel Dashboard

## 📖 Agent Harness (OpenCode)

Skills instaladas en `.opencode/skills/`:

- `frontend-design` — Crear UI distintiva y production-grade
- `vercel-react-best-practices` — 58 reglas de performance React/Next.js
- `web-design-guidelines` — 100+ reglas de a11y, UX, performance

Ver `AGENTS.md` para reglas completas de desarrollo.

## 📄 Licencia

MIT — Patric Gallegos Pérez 2026
