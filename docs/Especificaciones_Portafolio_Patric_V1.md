# Especificacion del Portafolio Profesional

_Version 1.0 | Patric Gallegos Perez | Diciembre 2026_

## 1\. Vision y alcance

- Objetivo: posicionar a Patric como desarrollador backend Java, Spring Boot, microservicios, SQL y Azure mediante una experiencia web premium.
- Publico: reclutadores tecnicos, lideres de ingenieria y potenciales colaboradores.
- MVP: sitio estatico en React + TypeScript con paginas de proyectos; sin backend, autenticacion ni demos integrados.
- Fase posterior: enlazar demos aislados de Alicia (IA) y Minimarket (inicio de sesion), sujetos a despliegue seguro.

## 2\. Identidad visual

- Estilo dark premium, elegante e interactivo, con jerarquia editorial y animaciones discretas.
- Paleta inicial: fondo #0B1120, acento azul #3B82F6, violeta #8B5CF6, texto claro con contraste accesible.
- Tipografia: Inter como base provisional; evaluar una fuente de titulares distintiva sin comprometer legibilidad.
- Diseño responsive desde 320 px; navegación accesible por teclado y soporte prefers-reduced-motion.

## 3\. Arquitectura

- React + TypeScript + Vite; Tailwind CSS; Motion; React Router; Lucide React.
- Contenido tipado en archivos locales TS/JSON; sin CMS ni servidor en el MVP.
- Rutas: /, /proyectos, /proyectos/:slug y pagina 404.
- Componentes: Layout, Header, Hero, About, TechStack, ProjectGrid, ProjectCard, ProjectDetail, ArchitectureViewer, EndpointExplorer, Experience, Contact, Footer.
- Despliegue previsto en Vercel con repositorio GitHub; variables y secretos fuera del repositorio.

## 4\. Contenido y catalogo

- Inicio: nombre, titular Backend Developer, CTA Explorar proyectos y Descargar CV (solo si existe archivo real).
- Sobre mi: formacion tecnica en Cibertec, no exagerar experiencia.
- Tecnologias: distinguir experiencia comprobada, conocimientos y herramientas en aprendizaje.
- Alicia: ficha IA, arquitectura, capturas y futuro enlace demo; verificar stack y funcionalidades reales antes de publicar.
- Minimarket: ficha full stack, flujo de sesion y futuro demo con datos ficticios.
- APIs y microservicios: arquitectura, responsabilidades, endpoints reales, ejemplos request/response, evidencias Postman, pruebas y repositorio.
- No inventar resultados, metricas, endpoints, certificaciones ni estados de despliegue.

## 5\. Modelo de datos de proyecto

- Campos: id, slug, title, summary, category (ai|fullstack|backend|microservices), technologies\[], status (completed|in\_progress|prototype), featured, screenshots\[], repositoryUrl?, demoUrl?, postmanUrl?, architecture?, endpoints\[], challenges\[], decisions\[], testing\[].
- Endpoint: method, path, description, requestExample?, responseExample?, authRequired?.
- Enlaces opcionales: ocultar CTA cuando el recurso no exista; validar URL y mostrar estado del proyecto.

## 6\. Requisitos funcionales

- RF01: navegar entre secciones y fichas individuales sin enlaces rotos.
- RF02: filtrar proyectos por categoria y tecnologia, con estado vacio claro.
- RF03: mostrar detalles tecnicos, imagenes y enlaces validos.
- RF04: explorador de endpoints informativo, sin ejecutar llamadas contra APIs reales en MVP.
- RF05: diagramas de arquitectura accesibles con descripcion textual alternativa.
- RF06: contacto por enlaces externos; no recolectar datos mediante formulario en MVP.
- RF07: etiquetas explicitas Demo disponible / Proximamente / Documentacion.

## 7\. Requisitos no funcionales

- Accesibilidad: objetivo WCAG 2.2 AA; contraste, foco visible, semantica y navegación con teclado.
- Rendimiento: objetivo Lighthouse >=90 en Performance, Accessibility, Best Practices y SEO en paginas clave, medido en condiciones definidas.
- SEO: title y description por ruta, Open Graph, sitemap, robots.txt y URLs legibles.
- Calidad: TypeScript estricto, ESLint, formato consistente, pruebas de componentes y smoke tests end-to-end.
- Seguridad: sin credenciales, tokens ni datos reales en frontend, capturas o ejemplos; enlaces externos seguros; dependencias auditadas.

## 8\. Ecosistema OpenCode

- Skills: frontend-design; vercel-react-best-practices; web-design-guidelines. Revisar licencia y seguridad antes de instalar.
- Seguridad: NVIDIA SkillSpector para escanear Skills externas antes de su incorporacion.
- MCP inicial: GitHub oficial, permisos minimos y autorizacion antes de acciones de escritura; Playwright para verificacion en navegador.
- Unico agente auxiliar: project-reviewer, de solo lectura, para revisar arquitectura, calidad, accesibilidad y seguridad. Nemotron 3 Ultra realiza toda la implementacion y aplica correcciones aprobadas.
- Hooks/automatizacion: pre-commit con lint y formato; pre-push con pruebas y build; CI GitHub Actions con lint, typecheck, tests y build.
- Mantener configuracion de agentes y Skills versionada; nunca almacenar credenciales en archivos de configuracion.

## 9\. Flujo de trabajo con Nemotron 3 Ultra

- Etapa 0: confirmar proveedor/modelo disponible en OpenCode y configurar permisos.
- Etapa 1: crear proyecto, estructura, estilos base y componentes reutilizables.
- Etapa 2: construir landing, navegacion, secciones y fichas de proyectos.
- Etapa 3: implementar explorador informativo de APIs y visualizacion de arquitecturas.
- Etapa 4: completar contenido real y evidencias; validar enlaces y accesibilidad.
- Etapa 5: ejecutar pruebas automatizadas, revision de seguridad y despliegue.
- Cada etapa termina con diff revisado, build exitoso y cambios pequeños en Git.

## 10\. Criterios de aceptacion

- Todas las rutas funcionan en escritorio y movil; no hay overflow horizontal a 320 px.
- Filtros, navegacion, botones y enlaces cumplen su comportamiento documentado.
- Ningun proyecto presenta demos inexistentes ni endpoints inventados como reales.
- Build, lint, typecheck y pruebas automatizadas pasan en CI.
- No hay secretos ni datos personales de terceros publicados.
- La pagina de cada backend explica su arquitectura y ofrece evidencia verificable de pruebas.

## 11\. Pendientes de contenido

- Confirmar URL de GitHub, LinkedIn, correo publico y CV autorizado.
- Inventariar repositorios, tecnologias y estado real de Alicia, Minimarket y cada microservicio.
- Seleccionar capturas anonimizadas, diagramas y colecciones Postman publicables.
- Definir dominio y confirmar condiciones de despliegue antes de publicar.

## 12\. Referencias tecnicas

- OpenCode Skills: https://open-code.ai/en/docs/skills
- OpenCode Agents: https://open-code.ai/en/docs/agents
- GitHub MCP: https://github.com/github/github-mcp-server
- NVIDIA SkillSpector: https://github.com/NVIDIA/SkillSpector
- Vercel Agent Skills: https://vercel.com/docs/agent-resources/skills
- Frontend Design Skill: https://github.com/vercel-labs/open-agents/blob/main/.agents/skills/frontend-design/SKILL.md

## 13\. Politica de agentes (decision actualizada)

- Nemotron 3 Ultra es el responsable principal de planificar e implementar el sitio en OpenCode.
- Solo se configura un agente auxiliar: `project-reviewer`.
- `project-reviewer` revisa proyectos y entrega hallazgos sin editar archivos ni ejecutar acciones destructivas.
- No se crean agentes de frontend, arquitectura, accesibilidad ni seguridad por separado. Estas disciplinas se apoyan en Skills, MCP, herramientas y verificaciones automaticas.
- El flujo es implementar, probar, revisar con `project-reviewer`, aprobar recomendaciones y corregir con el modelo principal.

## 14\. Estructura simple

mi-portafolio/

├── .opencode/

- │ ├── agents/
- │ │ └── project-reviewer.md
- │ └── skills/
- │
- ├── docs/
- │ └── especificaciones.md
- │
- ├── public/
- ├── src/
- ├── tests/
- │
- ├── AGENTS.md
- ├── opencode.jsonc
- └── package.json
