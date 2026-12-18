# AGENTS.md — Portafolio Profesional Patric Gallegos Perez

> Configuración de agentes y reglas de desarrollo para este proyecto.
> Complementa (no duplica) las instrucciones de Gentle-AI en el system prompt.

---

## 1. Responsable principal

**Nemotron 3 Ultra** (proveedor NVIDIA en OpenCode) es el único agente que planifica, implementa y corrige código en este proyecto.

- Modelo: `nvidia/nemotron-3-ultra-550b-a55b`
- Configurado en `opencode.json`
- API key: variable de entorno `NVIDIA_API_KEY` (nunca en repositorio)

---

## 2. Agente auxiliar permitido

| Agente             | Archivo                                | Rol                                                                       | Restricciones                                                      |
| ------------------ | -------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `project-reviewer` | `.opencode/agents/project-reviewer.md` | Revisión de solo lectura: arquitectura, calidad, accesibilidad, seguridad | No edita archivos, no ejecuta acciones destructivas, no implementa |

**No se crean ni invocan otros agentes.** Las disciplinas de frontend, arquitectura, a11y y seguridad se cubren con Skills, MCP, herramientas y verificaciones automáticas.

---

## 3. Flujo de trabajo

```
Implementar → Probar (lint, typecheck, tests, build) → Revisar con project-reviewer
    → Aprobar recomendaciones → Corregir con Nemotron 3 Ultra → Repetir
```

- Cambios pequeños y verificables por etapa (specs sección 9)
- Cada etapa cierra con diff revisado, build exitoso y commit atómico
- **No commitear ni pushear sin autorización explícita del usuario**

---

## 4. Skills especializadas

Usar Skills instaladas cuando la tarea coincida con su trigger:

| Skill                  | Cuándo usar                                    |
| ---------------------- | ---------------------------------------------- |
| `cognitive-doc-design` | Escribir/actualizar docs, READMEs, guías, RFCs |
| `chained-pr`           | Cambios >400 líneas o PRs apilados             |
| `work-unit-commits`    | Planificar commits como unidades de revisión   |
| `skill-registry`       | Gestionar índice de skills disponibles         |
| `opencode`             | Consultar funcionamiento de OpenCode           |
| `judgment-day`         | Review adversarial formal (bajo demanda)       |

**Skills referenciadas en specs (pendientes de instalación tras SkillSpector):**

- `frontend-design` (Vercel)
- `vercel-react-best-practices`
- `web-design-guidelines`

---

## 5. Consultas técnicas — Context7

**Obligatorio llamar Context7 ANTES de:**

- Escribir código que use una librería/framework/SDK/API/CLI
- Afirmar hechos sobre APIs, opciones, defaults, límites, versiones

**No llamar Context7 para:**

- Cambios al código propio que usen APIs ya presentes
- Conceptos, patrones de diseño, sintaxis base del lenguaje
- Herramientas estándar de shell, git, o comandos de build/test del proyecto

---

## 6. Memoria persistente — Engram

- Usar `mem_save` proactivamente tras decisiones de arquitectura, fixes con causa raíz no obvia, convenciones establecidas, descubrimientos no triviales
- Usar `mem_search` / `mem_context` cuando el usuario pida recordar trabajo previo
- **Solo confiar en Engram si `mem_doctor` confirma operatividad** (actualmente degradado HTTP)
- No inventar `session_id` ni `project`; usar los resueltos por el protocolo de inicio

---

## 7. Datos y contenido del portafolio — Prohibido inventar

- **No inventar** resultados, métricas, endpoints, certificaciones, estados de despliegue
- **No publicar** demos inexistentes ni endpoints ficticios como reales
- Contenido real únicamente desde `docs/` y fuentes autorizadas por el usuario
- Validar URLs antes de incluirlas; ocultar CTA si recurso no existe (specs RF07, sección 5)

---

## 8. Estándares de calidad (non-negociables)

| Área            | Estándar                        | Verificación            |
| --------------- | ------------------------------- | ----------------------- |
| TypeScript      | `strict: true`                  | `npm run typecheck`     |
| Lint            | ESLint + reglas proyecto        | `npm run lint`          |
| Formato         | Prettier consistente            | `npm run format`        |
| Tests unitarios | Vitest, coverage objetivo       | `npm run test`          |
| Tests e2e       | Playwright smoke tests          | `npm run test:e2e`      |
| Build           | Vite production build           | `npm run build`         |
| Accesibilidad   | WCAG 2.2 AA, axe-core           | `npm run test:a11y`     |
| Rendimiento     | Lighthouse ≥90 en páginas clave | CI / local audit        |
| Seguridad       | Sin secretos, deps auditadas    | `npm audit`, truffleHog |

**Hooks locales (pre-commit / pre-push) y CI GitHub Actions** deben ejecutar estas verificaciones (specs sección 8).

---

## 9. Arquitectura y stack — Decisiones fijas

| Capa        | Tecnología                 | Versión/Config                             |
| ----------- | -------------------------- | ------------------------------------------ |
| Framework   | React 18 + TypeScript      | Strict mode                                |
| Build       | Vite                       | Config en `vite.config.ts`                 |
| Estilos     | Tailwind CSS               | Dark premium (#0B1120, #3B82F6, #8B5CF6)   |
| Animaciones | Motion (framer-motion)     | `prefers-reduced-motion` respetado         |
| Rutas       | React Router v6            | `/`, `/proyectos`, `/proyectos/:slug`, 404 |
| Iconos      | Lucide React               | Tree-shaking habilitado                    |
| Contenido   | TS/JSON tipados localmente | Sin CMS, sin backend MVP                   |
| Despliegue  | Vercel + GitHub            | Variables/secretos fuera del repo          |

**No modificar estas decisiones sin autorización explícita.**

---

## 10. Estructura de proyecto objetivo

```
mi-portafolio/
├── .opencode/
│   ├── agents/
│   │   └── project-reviewer.md
│   └── skills/
├── docs/
│   └── Especificaciones_Portafolio_Patric_V1.md
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── hooks/
│   ├── utils/
│   └── styles/
├── tests/
├── AGENTS.md                 ← este archivo
├── opencode.json             ← proveedor/modelo
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── .eslintrc.cjs
├── prettier.config.js
└── .github/workflows/ci.yml
```

---

## 11. Reglas operativas adicionales

1. **No instalar dependencias** sin confirmar con el usuario
2. **No modificar configuraciones globales** de OpenCode o Gentle-AI
3. **No almacenar credenciales, tokens, claves** en ningún archivo del repositorio
4. **No asumir herramientas instaladas** sin verificarlas (`node --version`, `npm --version`, `git --version`, etc.)
5. **Distinguir lo confirmado de lo recomendado** en informes y propuestas
6. **Priorizar**: accesibilidad → rendimiento → mantenibilidad → seguridad
7. **Ejecutar pruebas correspondientes** tras cada modificación de código
8. **Consultar specs** (`docs/Especificaciones_Portafolio_Patric_V1.md`) como fuente de verdad antes de implementar
9. **Credenciales de MCP vía `.env`**: viven en `.env` (local, gitignoreado) y se materializan en `.secrets/` con `npm run env:sync`. En `opencode.json` usar siempre rutas relativas (`{file:./.secrets/...}`), nunca rutas absolutas de máquina

---

## 12. Referencias

- Especificaciones: `docs/Especificaciones_Portafolio_Patric_V1.md`
- OpenCode Skills: https://open-code.ai/en/docs/skills
- OpenCode Agents: https://open-code.ai/en/docs/agents
- GitHub MCP: https://github.com/github/github-mcp-server
- NVIDIA SkillSpector: https://github.com/NVIDIA/SkillSpector
- Vercel Agent Skills: https://vercel.com/docs/agent-resources/skills

---

_Este AGENTS.md es vivo: actualizar cuando cambien convenciones, herramientas o decisiones de arquitectura acordadas con el usuario._
