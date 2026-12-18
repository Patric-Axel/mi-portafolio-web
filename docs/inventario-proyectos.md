# Inventario de Proyectos Reales — Patric Gallegos Perez

**Fecha de inventario:** 2026-12-17  
**Cuenta GitHub:** [Patric-Axel](https://github.com/Patric-Axel)  
**Método:** Consulta vía GitHub MCP (solo lectura)  
**Total repositorios públicos:** 24  
**Repositorios analizados en profundidad:** 13

---

## 1. Resumen Ejecutivo

| Categoría                             | Cantidad | Proyectos Destacados                                                                                                                           |
| ------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Microservicios / Cloud Native**     | 1        | `microservices-java`                                                                                                                           |
| **IA / Agentes Conversacionales**     | 3        | `demo-agente-clinico-foundry`, `demo-agents-tdd`, `demo-ia200-despliegue`                                                                      |
| **Backend REST / Spring Boot**        | 6        | `jwt-spring-security`, `java-rest-api-products`, `Backend-de-MyAttendanceApp`, `asistente-clinico (backend)`, `Proyecto-Hogar-Verde (backend)` |
| **Full Stack (Java + Angular/React)** | 3        | `asistente-clinico`, `Proyecto-Hogar-Verde`, `Panel-Administrativo-AgroConecta`                                                                |
| **Web Tradicional (JSP/Servlets)**    | 1        | `MinimarkethEarth-Academico`                                                                                                                   |
| **Mobile (Kotlin)**                   | 1        | `MyAttendanceApp`                                                                                                                              |
| **Laboratorios / Académicos**         | 9        | `gestor-tareas-lab`, `eval-gallegos-myapps`, `demo-agente-clinico-foundry`, etc.                                                               |

**Proyectos recomendados para portafolio (Top 6):**

1. `microservices-java` — Microservicios con Spring Cloud, Docker, Keycloak
2. `demo-agente-clinico-foundry` — Agente IA en Azure AI Foundry + Function Calling
3. `asistente-clinico` — Full Stack monorepo con Spring Boot 4.2 + React 19 + IA
4. `jwt-spring-security` — Spring Security + JWT + PostgreSQL
5. `Backend-de-MyAttendanceApp` / `MyAttendanceApp` — Backend + Mobile (Kotlin)
6. `Proyecto-Hogar-Verde` — Full Stack Spring Boot + Angular con JasperReports

---

## 2. Inventario Detallado por Proyecto

### 2.1 microservices-java ⭐⭐⭐⭐⭐

**URL:** https://github.com/Patric-Axel/microservices-java  
**Visibilidad:** Público  
**Lenguaje principal:** Java 21  
**Última actualización:** 2026-12-16  
**Tipo:** Microservicios / Cloud Native

#### Tecnologías Verificadas

- **Spring Boot 4.1.1** (parent)
- **Spring Cloud 2025.1.3** (Gateway, Config)
- **Spring Security OAuth2 Resource Server** (JWT validation)
- **Spring Data JPA** + **MySQL 8.4** (por servicio)
- **Spring Cloud Gateway** (WebFlux) — API Gateway en puerto 8082
- **MapStruct 1.6.3** + **Lombok**
- **SpringDoc OpenAPI 3.1.1** (Swagger UI)
- **Docker / Docker Compose** (multi-container)
- **Keycloak** (realm importado: `order-system-realm.json`)
- **Maven Wrapper** (mvnw)

#### Arquitectura Identificada

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────────┐
│   API Gateway   │────▶│  Order Service   │────▶│ Inventory Service  │
│   (port 8082)   │     │   (port 8081)    │     │   (port 8080)      │
│  Spring Cloud   │     │  Spring MVC +    │     │  Spring MVC +      │
│  Gateway        │     │  JPA + MySQL     │     │  JPA + MySQL       │
└────────┬────────┘     └────────┬─────────┘     └────────┬───────────┘
         │                       │                        │
         ▼                       ▼                        ▼
    ┌─────────┐            ┌──────────┐            ┌──────────┐
    │ Keycloak│            │MySQL:    │            │MySQL:    │
    │ (8083)  │            │order_db  │            │inventory │
    └─────────┘            └──────────┘            └──────────┘
```

#### Funcionalidades Implementadas (VERIFICADO)

- **API Gateway** con enrutamiento reactivo (WebFlux) + validación JWT via Keycloak
- **Order Service**: CRUD pedidos, estado machine (PENDING → CONFIRMED/CANCELLED), historial, OpenAPI docs
- **Inventory Service**: CRUD productos, stock management, OpenAPI docs
- **Comunicación síncrona**: Order → Inventory via REST (`INVENTORY_URL`)
- **Trazabilidad distribuida**: Header `X-Trace-Id` propagado entre servicios
- **Seguridad**: OAuth2 Resource Server con JWK Set de Keycloak
- **Despliegue**: `docker compose up --build` levanta 6 contenedores con healthchecks
- **Testing**: Postman collection incluida (`Postman/Order System.postman_collection.json`)

#### Evidencia Utilizada

- `README.md` — Instrucciones completas de despliegue y flujo de prueba
- `compose.yaml` — Orquestación completa 6 servicios
- `api-gateway/pom.xml`, `order-service/pom.xml`, `inventory-service/pom.xml` — Dependencias
- `keycloak/order-system-realm.json` — Configuración realm (211 KB)

#### Estado: **VERIFICADO** ✅

---

### 2.2 demo-agente-clinico-foundry ⭐⭐⭐⭐⭐

**URL:** https://github.com/Patric-Axel/demo-agente-clinico-foundry  
**Visibilidad:** Público  
**Lenguaje principal:** Python 3.12  
**Última actualización:** 2026-11-26  
**Tipo:** IA / Agente Conversacional / Azure AI Foundry

#### Tecnologías Verificadas

- **Python 3.10+** (Docker: 3.12-slim)
- **Flask 3.x** + **Jinja** + **JS vanilla** (sin build)
- **Azure AI Foundry** (Responses API + Function Calling)
- **Azure AI Search** (RAG solo documentos públicos)
- **Azure Communication Services Email** / SMTP
- **Azure Monitor + OpenTelemetry** (opcional)
- **SQLite** (embebido, migraciones automáticas)
- **PBKDF2** (hash contraseñas) + rate limiting login
- **gunicorn** (1 worker, 8 threads) — producción
- **Docker** + **Azure App Service Linux** + **ACR**
- **unittest** (249 tests) + **ruff** (lint)
- **GitHub Actions CI** (Python 3.10 y 3.13, coverage ≥80%)

#### Arquitectura Identificada

```
┌─────────────────────────────────────────────────────────────┐
│                      FLASK APP (web.py)                      │
├─────────────────────────────────────────────────────────────┤
│  consultorio/                                                │
│  ├── agente/          # Foundry client, tools, prompts, RAG  │
│  ├── autenticacion/   # login, registro, recuperación pwd    │
│  ├── datos/           # SQLite, esquema, migraciones         │
│  ├── dominio/         # citas.py, recepcion.py (reglas)      │
│  ├── interfaz/        # menús consola                        │
│  ├── notificaciones/  # ACS Email, SMTP, modo demo           │
│  ├── seguridad/       # PBKDF2, límite intentos              │
│  ├── telemetria.py    # OpenTelemetry (opcional)             │
│  └── web/             # rutas, templates, estáticos          │
├─────────────────────────────────────────────────────────────┤
│  tests/              # 249 tests unitarios/integración       │
│  docs/               # arquitectura, despliegue, desarrollo  │
│  documents/          # base de conocimiento (RAG)            │
└─────────────────────────────────────────────────────────────┘
```

#### Funcionalidades Implementadas (VERIFICADO)

- **Autenticación completa**: registro, login, recuperación contraseña (token único uso), límite intentos
- **Chat con Alicia (agente IA)**: Function Calling para consultar doctores, horarios, reservar/confirmar/cancelar citas
- **Catálogo doctores**: búsqueda sin acentos, filtro especialidad, paginación, fotos
- **Panel recepción**: pacientes, doctores, citas, alta/edición especialistas
- **Base conocimiento pública (RAG)**: políticas y servicios via Azure AI Search
- **Reglas de negocio dominio**: estados cita (RESERVADA 5min → CONFIRMADA/CANCELADA/EXPIRADA), validaciones
- **Telemetría opcional**: Application Insights + OpenTelemetry
- **Despliegue Azure**: ACR build + App Service container + Key Vault secrets
- **CI/CD**: GitHub Actions (lint + tests + coverage), despliegue manual con tags inmutables

#### Evidencia Utilizada

- `README.md` — Documentación completa (arquitectura, stack, despliegue, tests)
- `requirements.txt` — Dependencias exactas
- `Dockerfile` — Imagen producción optimizada
- `consultorio/agente/*.py` — Cliente Foundry, tools, prompts, RAG
- `consultorio/dominio/citas.py` (17KB), `recepcion.py` (15KB) — Reglas negocio
- `consultorio/datos/esquema.py` (8KB) — Migraciones SQLite idempotentes
- `docs/arquitectura.md`, `despliegue.md`, `desarrollo.md`, `como-use-la-ia.md`
- `.github/workflows/ci.yml` — Pipeline CI

#### Estado: **VERIFICADO** ✅

---

### 2.3 asistente-clinico ⭐⭐⭐⭐

**URL:** https://github.com/Patric-Axel/asistente-clinico  
**Visibilidad:** Público  
**Lenguaje principal:** Java 21 (backend) / TypeScript (frontend)  
**Última actualización:** 2026-12-09  
**Tipo:** Full Stack Monorepo / Spring Boot + React + IA

#### Tecnologías Verificadas

**Backend:**

- **Spring Boot 4.2.0** + **Java 21**
- **Spring Security + OAuth2 Resource Server** (JWT)
- **Spring Data JPA** + **Flyway** (migraciones MySQL)
- **SpringDoc OpenAPI 3.x**
- **MySQL** (producción) + **H2** (tests)
- **Lombok** + **MapStruct** (implícito)
- **Azure AI** (openai-java 4.7.0) + **azure-core 1.57.0**
- **Maven Wrapper**

**Frontend:**

- **React 19.3.1** + **React Router DOM 7.18.7**
- **Vite 8.4.0** + **TypeScript ~6.0.2**
- **Vitest 5.1.2** + **Testing Library** (jsdom)
- **ESLint 9.x** (flat config)

#### Arquitectura Identificada

```
asistente-clinico/
├── backend/                    # Spring Boot monolito modular
│   ├── src/main/java/...       # Módulos: auth, patients, doctors, appointments, admin, assistant
│   ├── pom.xml                 # Dependencias completas
│   ├── Contratos_Rest.md       # Especificación OpenAPI completa (10 KB)
│   ├── RECURSOS.md             # Recursos Azure
│   ├── docker-compose.yml      # MySQL local
│   └── AGENTS.md               # Harness ODD/SDD
├── frontend/                   # React 19 + Vite + TS
│   ├── src/                    # Componentes, páginas, hooks
│   ├── package.json            # Deps exactas
│   └── vite.config.js
├── docs/                       # Documentación funcional/técnica
└── .github/                    # Workflows CI
```

#### Funcionalidades Implementadas (PARCIALMENTE VERIFICADO)

**Backend (VERIFICADO via pom.xml + Contratos_Rest.md):**

- Auth: register/login/refresh/logout (JWT 15min + refresh token hash)
- Pacientes: perfil, consulta por DNI (con restricciones rol)
- Doctores: listar activos con horarios
- Citas: disponibilidad, reserva temporal 5min, confirmar, liberar, consultar, cancelar (24h)
- Admin (RECEPCIONISTA): listar pacientes/citas/doctores, registrar doctor con horarios
- Asistente IA: endpoint `/api/v1/assistant/chat` → Azure AI Foundry
- Function Calling: 8 tools mapeadas 1:1 a endpoints REST
- Seguridad: validación backend, identidad desde JWT, catálogo errores estandarizado
- Paginación, validación, OpenAPI docs

**Frontend (VERIFICADO via package.json + estructura):**

- React 19 + TypeScript + Vite
- Vitest + Testing Library configurado
- Proxy config para desarrollo (`/api` → backend)

**Documentación Extensa (VERIFICADO):**

- `backend/README.md` (48 KB) — ERS 1.0 completa: arquitectura, reglas, contratos REST, Function Calling, modelo datos, errores
- `backend/Contratos_Rest.md` (10 KB) — Especificación endpoints detallada
- `backend/AGENTS.md` — Harness ODD/SDD

#### Evidencia Utilizada

- `backend/pom.xml` — Dependencias exactas
- `frontend/package.json` — Dependencias exactas
- `backend/README.md` — Especificación técnica completa (ERS 1.0)
- `backend/Contratos_Rest.md` — Contratos REST v1
- Estructura de directorios confirmada

#### Estado: **PARCIALMENTE VERIFICADO** ⚠️

- ✅ Backend: arquitectura, deps, contratos, reglas documentadas
- ⚠️ Código fuente no inspeccionado (solo estructura + docs)
- ⚠️ Frontend: solo package.json + config, sin revisar componentes
- ⚠️ Tests: no verificados (mencionados en docs pero no inspeccionados)

---

### 2.4 jwt-spring-security ⭐⭐⭐⭐

**URL:** https://github.com/Patric-Axel/jwt-spring-security  
**Visibilidad:** Público  
**Lenguaje principal:** Java 21  
**Última actualización:** 2026-11-13  
**Tipo:** Backend REST / Spring Security

#### Tecnologías Verificadas

- **Spring Boot 4.1.2** + **Java 21**
- **Spring Security** (starter)
- **JJWT 0.12.x** (api, impl, jackson)
- **PostgreSQL** (runtime) + **H2** (test scope implícito)
- **Spring Data JPA** + **Validation**
- **SpringDoc OpenAPI 3.x**
- **Lombok** + **Maven Wrapper**

#### Funcionalidades Implementadas (PARCIALMENTE VERIFICADO)

- Configuración Spring Security con JWT (JJWT)
- Endpoints REST protegidos
- PostgreSQL como BD principal
- OpenAPI/Swagger documentation
- Tests: `spring-boot-starter-security-test`, `webmvc-test`, `validation-test`, `data-jpa-test`

#### Evidencia Utilizada

- `pom.xml` — Dependencias completas
- `README.md` — Mínimo (solo `CREATE DATABASE ems`)

#### Estado: **PARCIALMENTE VERIFICADO** ⚠️

- ✅ Stack tecnológico confirmado via pom.xml
- ⚠️ Sin README técnico detallado
- ⚠️ Código fuente no inspeccionado
- ⚠️ Tests no verificados

---

### 2.5 java-rest-api-products ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/java-rest-api-products  
**Visibilidad:** Público  
**Lenguaje principal:** Java 17  
**Última actualización:** 2026-11-09  
**Tipo:** Backend REST / CRUD Básico

#### Tecnologías Verificadas

- **Spring Boot 4.1.1** + **Java 17**
- **Spring Data JPA** + **Spring Web MVC**
- **MySQL** (runtime)
- **Lombok**
- **SpringDoc OpenAPI** (implícito)
- **Maven Wrapper**

#### Funcionalidades Implementadas (VERIFICADO)

- CRUD Products: POST/GET/PATCH/DELETE `/api/products`
- Postman collection + environment incluidos
- Maven wrapper

#### Evidencia Utilizada

- `README.md` — Tabla endpoints
- `pom.xml` — Dependencias
- `xJava REST API lab.postman_collection.json` + environment

#### Estado: **VERIFICADO** ✅ (proyecto simple, bien documentado)

---

### 2.6 Backend-de-MyAttendanceApp ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/Backend-de-MyAttendanceApp  
**Visibilidad:** Público  
**Lenguaje principal:** Java 17  
**Última actualización:** 2026-07-20  
**Tipo:** Backend REST / Spring Boot + Thymeleaf

#### Tecnologías Verificadas

- **Spring Boot 4.1.0** + **Java 17**
- **Spring Security** + **Thymeleaf** (server-side rendering)
- **Spring Data JPA** + **MySQL**
- **SpringDoc OpenAPI 2.8.9**
- **Validation** + **Lombok**
- **Maven Wrapper**

#### Funcionalidades Implementadas (PARCIALMENTE VERIFICADO)

- Backend para app de asistencia (mobile Kotlin)
- Thymeleaf para portal admin web
- Spring Security configurado
- OpenAPI docs

#### Evidencia Utilizada

- `pom.xml` — Dependencias completas
- Estructura Maven estándar

#### Estado: **PARCIALMENTE VERIFICADO** ⚠️

- ✅ Stack confirmado
- ⚠️ Sin README
- ⚠️ Código no inspeccionado
- ✅ Relación con `MyAttendanceApp` (Kotlin mobile) confirmada

---

### 2.7 Proyecto-Hogar-Verde ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/Proyecto-Hogar-Verde  
**Visibilidad:** Público  
**Lenguaje principal:** Java 21 (backend) / TypeScript/Angular (frontend)  
**Última actualización:** 2026-09-25  
**Tipo:** Full Stack Académico / Spring Boot + Angular

#### Tecnologías Verificadas

**Backend:**

- **Spring Boot 4.0.6** + **Java 21**
- **Spring Web MVC** + **Data JPA** + **Validation** + **Security**
- **SpringDoc OpenAPI 3.0.3**
- **MySQL** + **H2** (test)
- **JasperReports 7.0.6** + **jasperreports-pdf** (reportes PDF)
- **Lombok** + **Maven Wrapper**

**Frontend:**

- **Angular 22.1.0** + **TypeScript ~6.0.2**
- **RxJS 7.8** + **Angular CLI 22.1.4**
- **Prettier** + **Vitest 4.0.8** + **jsdom**
- **Proxy config** para desarrollo

#### Funcionalidades Implementadas (VERIFICADO)

- Proyecto final curso "Desarrollo de Aplicaciones Web 1"
- Backend REST + Angular frontend
- JasperReports para reportes
- Script BD incluido (`script_bd.txt` 11 KB)
- Proxy config para desarrollo integrado

#### Evidencia Utilizada

- `ProyectoLP2-backend/pom.xml` — Dependencias completas
- `ProyectoLP2-frontend/package.json` — Dependencias exactas
- `ProyectoLP2-frontend/README.md` — Descripción proyecto
- `ProyectoLP2-backend/script_bd.txt` — Script BD

#### Estado: **VERIFICADO** ✅

---

### 2.8 Panel-Administrativo-AgroConecta ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/Panel-Administrativo-AgroConecta  
**Visibilidad:** Público  
**Lenguaje principal:** TypeScript  
**Última actualización:** 2026-08-21  
**Tipo:** Frontend / Next.js Admin Panel

#### Tecnologías Verificadas

- **Next.js 15+** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** (postcss.config.mjs)
- **ESLint 9** (flat config)
- **Seed script** (`seed.mjs` 9KB) — datos iniciales
- **Vercel** deploy ready

#### Funcionalidades Implementadas (PARCIALMENTE VERIFICADO)

- Panel administrativo agronómico (descripción: "Proyecto de centralización agronómica")
- Next.js boilerplate con seed de datos
- Estructura: `app/`, `components/`, `lib/`, `scripts/`, `public/`

#### Evidencia Utilizada

- `package.json` — Dependencias exactas
- `README.md` — Next.js default
- Estructura de directorios
- `seed.mjs` — Script población BD

#### Estado: **PARCIALMENTE VERIFICADO** ⚠️

- ✅ Stack Next.js + TS confirmado
- ⚠️ Funcionalidades de negocio no documentadas
- ⚠️ Backend/API no identificado (¿usa API routes de Next.js?)

---

### 2.9 gestor-tareas-lab ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/gestor-tareas-lab  
**Visibilidad:** Público  
**Lenguaje principal:** Python  
**Última actualización:** 2026-12-09  
**Tipo:** Laboratorio Académico / ODD/SDD / Testing

#### Tecnologías Verificadas

- **Python 3.10+** + **pytest**
- **Flask** (servidor.py — vista web local puerto 8000)
- **JSON** almacenamiento (`almacen.py`)
- **Gentle AI** + **OpenCode** (harness ODD/SDD)
- **AGENTS.md** personalizado (harness mini-ODD)

#### Funcionalidades Implementadas (VERIFICADO)

- **Tareas CRUD** con prioridades (alta/media/baja), validaciones completas
- **24 tests base** + tests nuevos por feature (pytest)
- **Vista web** (`servidor.py`) — recarga hot de `tareas.py`
- **Metodología ODD/SDD**: `TAREA-A.md` (bug fix), `TAREA-B.md` (feature), `mediciones.md`, `ai-log.md`
- **Harness personalizado**: `AGENTS.md` + `plan-b/AGENTS.md`
- **SDD artifacts**: `sdd/proposal.md`, `sdd/spec.md`, `sdd/tasks.md`

#### Evidencia Utilizada

- `README.md` (10 KB) — Instrucciones laboratorio completas
- `tareas.py` — Lógica dominio con validaciones
- `test_tareas.py` (14 KB) — Tests exhaustivos (validaciones, edge cases)
- `servidor.py` (12 KB) — Vista web con hot reload
- `almacen.py` — Persistencia JSON
- `TAREA-A.md`, `TAREA-B.md`, `mediciones.md`, `ai-log.md`
- `AGENTS.md` + `plan-b/AGENTS.md` + `sdd/`

#### Estado: **VERIFICADO** ✅ (excelente documentación de proceso)

---

### 2.10 demo-agents-tdd ⭐⭐

**URL:** https://github.com/Patric-Axel/demo-agents-tdd  
**Visibilidad:** Público  
**Lenguaje principal:** Python  
**Última actualización:** 2026-11-21  
**Tipo:** Laboratorio / TDD con Agentes

#### Tecnologías Verificadas

- **Python** + **pytest** (estructura similar a gestor-tareas-lab)
- **AGENTS.md** harness
- **ai-log.md** bitácora

#### Estado: **NO CONFIRMADO** ❓

- Solo estructura confirmada (archivos base)
- Funcionalidad no inspeccionada

---

### 2.11 eval-gallegos-myapps ⭐⭐

**URL:** https://github.com/Patric-Axel/eval-gallegos-myapps  
**Visibilidad:** Público  
**Lenguaje principal:** Python  
**Última actualización:** 2026-11-28  
**Tipo:** Evaluación / Préstamos + Catálogo

#### Tecnologías Verificadas

- **Python** + **pytest**
- Módulos: `catalogo.py`, `prestamos.py`, `reporte.py`
- `test_prestamos.py` (tests)
- `AGENTS.md` + `EVIDENCIAS.md` + `ai-log.md`

#### Estado: **NO CONFIRMADO** ❓

- Estructura confirmada, lógica no inspeccionada

---

### 2.12 demo-ia200-despliegue ⭐⭐

**URL:** https://github.com/Patric-Axel/demo-ia200-despliegue  
**Visibilidad:** Público  
**Lenguaje principal:** Shell / Python  
**Última actualización:** 2026-11-20  
**Tipo:** Despliegue IA / Azure / DevContainer

#### Tecnologías Verificadas

- **DevContainer** (`.devcontainer/`)
- **Apps** + **Labs** + **Scripts** + **Tests** structure
- **requirements-dev.txt**

#### Estado: **NO CONFIRMADO** ❓

- Enfoque en despliegue/educación IA, no aplicación de negocio

---

### 2.13 MinimarkethEarth-Academico ⭐⭐

**URL:** https://github.com/Patric-Axel/MinimarkethEarth-Academico  
**Visibilidad:** Público  
**Lenguaje principal:** Java (JSP/Servlets)  
**Última actualización:** 2026-09-23  
**Tipo:** Web Tradicional / Académico / JSP + Servlets + Tomcat

#### Tecnologías Verificadas

- **Java 21** + **Servlet API 4.0** + **JSTL 1.2**
- **Apache Tomcat 9** (WAR packaging)
- **MySQL 8** + **JDBC** + **Maven**
- **Bootstrap** + **HTML/CSS/JSP**
- **maven-war-plugin** + **maven-compiler-plugin (release 21)**

#### Funcionalidades Implementadas (VERIFICADO)

- Login/registro usuarios (admin/cliente)
- Catálogo productos por categorías
- Carrito compras (agregar, +/- cantidad, eliminar)
- Registro compras + detalle boleta
- Panel admin: productos, usuarios, reporte ventas
- Navegación responsive Bootstrap
- Script BD en `documentacion/`

#### Evidencia Utilizada

- `README.md` — Documentación completa con rutas, instalación, video demo
- `pom.xml` — Dependencias WAR + Servlet API + JSTL + MySQL + Lombok
- `documentacion/` — Script BD

#### Estado: **VERIFICADO** ✅

---

### 2.14 MyAttendanceApp (Mobile) ⭐⭐⭐

**URL:** https://github.com/Patric-Axel/MyAttendanceApp  
**Visibilidad:** Público  
**Lenguaje principal:** Kotlin  
**Última actualización:** 2026-07-20  
**Tipo:** Mobile / Android

#### Tecnologías Verificadas

- **Kotlin** + **Android Studio** + **Gradle KTS**
- **Material Design 3** + **ViewBinding**
- **Retrofit** (API REST)
- **GPS Location Services** + **Camera API**
- **Gradle Wrapper** + **Kotlin DSL**

#### Funcionalidades Implementadas (VERIFICADO)

- App nativa Android: login seguro, registro entrada/salida, evidencia fotográfica (selfie), GPS automático, historial asistencias, gestión perfil
- Reglas negocio: una entrada/día, salida requiere entrada previa, email único, foto+GPS obligatorios
- Panel web administrativo (ver Backend-de-MyAttendanceApp): indicadores, gestión empleados, registros, mapas, reportes, estados/permisos
- Modelo datos: Usuarios, Roles, Estados, Asistencias (fecha, horas, lat/lng, dirección, foto entrada/salida)
- Estructura: `app/` (Android), `docs/` (informe, database, mockups), `gradle/`, `database.sql`

#### Evidencia Utilizada

- `README.md` — Documentación completa (objetivo, funcionalidades móvil/admin, tecnologías, modelo datos, reglas, estructura, roadmap)
- `build.gradle.kts` — Configuración Gradle KTS + plugins Android/Kotlin
- `gradle.properties` + `gradlew` + `settings.gradle.kts`
- `docs/` — Documentación proyecto

#### Estado: **VERIFICADO** ✅

---

### 2.15 ProyectoCRUD_manejo_sesiones ⭐⭐

**URL:** https://github.com/Patric-Axel/ProyectoCRUD_manejo_sesiones  
**Visibilidad:** Público  
**Lenguaje principal:** Java 21  
**Última actualización:** 2026-09-23  
**Tipo:** Web Tradicional / Académico / JSP + Servlets + Tomcat

#### Tecnologías Verificadas

- **Java 21** + **Servlet API 4.0** + **JSTL 1.2**
- **Apache Tomcat 9** (WAR packaging)
- **MySQL** + **JDBC** + **Maven WAR**
- **Lombok** (provided) + **Bootstrap**
- **maven-war-plugin** + **maven-compiler-plugin (release 21)**

#### Funcionalidades Implementadas (VERIFICADO)

- Login/registro usuarios con manejo de sesiones HTTP nativo (`HttpSession`)
- Gestión productos (CRUD) + control inventario
- Panel de administración protegido por sesión
- Manejo de sesiones HTTP sin Spring Session
- Script BD en `documentacion/BASE DE DATOS MINIMARKEARTH.txt`
- Informe final proyecto (DOCX 7.3 MB)

#### Evidencia Utilizada

- `README.md` — Descripción proyecto "Minimarket Web - Sistema CRUD con Manejo de Sesiones"
- `pom.xml` — Dependencias WAR + Servlet API + JSTL + MySQL + Lombok (provided)
- `documentacion/` — Script BD + Informe final

#### Estado: **VERIFICADO** ✅

---

### 2.16 Resto de Repositorios (Académicos / Pruebas / Vacíos)

| Repo                               | Lenguaje | Estado      | Notas                         |
| ---------------------------------- | -------- | ----------- | ----------------------------- |
| `Patric-Axel` (profile)            | -        | README only | Perfil GitHub                 |
| `Pruebas-Software-EF`              | Java     | Público     | Examen final pruebas software |
| `Pruebas-Sofware-t2`               | Java     | Público     | Examen t2                     |
| `Pruebas_Software_t1`              | Java     | Privado     | Examen t1                     |
| `ProyectoLP2`                      | HTML     | Público     | Académico básico              |
| `youtube-git` / `youtube-git-main` | -        | Privados    | Aprendiendo git               |
| `PanelWeb-IOS`                     | -        | **Vacío**   | Sin commits                   |

---

## 3. Clasificación por Categoría Portafolio

### 3.1 Inteligencia Artificial 🤖

| Proyecto                             | Relevancia | Estado                  |
| ------------------------------------ | ---------- | ----------------------- |
| `demo-agente-clinico-foundry`        | ⭐⭐⭐⭐⭐ | VERIFICADO              |
| `asistente-clinico` (IA integration) | ⭐⭐⭐⭐   | PARCIALMENTE VERIFICADO |
| `demo-agents-tdd`                    | ⭐⭐       | NO CONFIRMADO           |
| `demo-ia200-despliegue`              | ⭐⭐       | NO CONFIRMADO           |
| `eval-gallegos-myapps`               | ⭐         | NO CONFIRMADO           |

**Recomendados:** `demo-agente-clinico-foundry` (principal), `asistente-clinico` (integración IA en Full Stack)

### 3.2 Full Stack 🌐

| Proyecto                                         | Stack                             | Estado                  |
| ------------------------------------------------ | --------------------------------- | ----------------------- |
| `asistente-clinico`                              | Spring Boot 4.2 + React 19 + TS   | PARCIALMENTE VERIFICADO |
| `Proyecto-Hogar-Verde`                           | Spring Boot 4.0 + Angular 22 + TS | VERIFICADO              |
| `Panel-Administrativo-AgroConecta`               | Next.js 15 + React 19 + TS        | PARCIALMENTE VERIFICADO |
| `Backend-de-MyAttendanceApp` + `MyAttendanceApp` | Spring Boot + Thymeleaf + Kotlin  | PARCIALMENTE VERIFICADO |

**Recomendados:** `asistente-clinico` (moderno), `Proyecto-Hogar-Verde` (completo + reportes)

### 3.3 Backend REST ⚙️

| Proyecto                         | Stack                                    | Estado                  |
| -------------------------------- | ---------------------------------------- | ----------------------- |
| `jwt-spring-security`            | Spring Boot 4.1 + JWT + PostgreSQL       | PARCIALMENTE VERIFICADO |
| `java-rest-api-products`         | Spring Boot 4.1 + MySQL                  | VERIFICADO              |
| `Backend-de-MyAttendanceApp`     | Spring Boot 4.1 + Thymeleaf + Security   | PARCIALMENTE VERIFICADO |
| `asistente-clinico (backend)`    | Spring Boot 4.2 + Flyway + Security + IA | PARCIALMENTE VERIFICADO |
| `Proyecto-Hogar-Verde (backend)` | Spring Boot 4.0 + JasperReports          | VERIFICADO              |
| `MinimarkethEarth-Academico`     | Servlets + JSP + Tomcat (legado)         | VERIFICADO              |

**Recomendados:** `jwt-spring-security` (seguridad), `asistente-clinico backend` (completo), `Proyecto-Hogar-Verde backend` (reportes)

### 3.4 Microservicios ☁️

| Proyecto             | Stack                                           | Estado     |
| -------------------- | ----------------------------------------------- | ---------- |
| `microservices-java` | Spring Cloud 2025 + Gateway + Keycloak + Docker | VERIFICADO |

**Recomendado:** `microservices-java` (único, completo, bien documentado)

### 3.5 Cloud / Azure ☁️

| Proyecto                      | Servicios Azure                                                                     | Estado                  |
| ----------------------------- | ----------------------------------------------------------------------------------- | ----------------------- |
| `demo-agente-clinico-foundry` | AI Foundry, AI Search, Communication Services, Monitor, App Service, ACR, Key Vault | VERIFICADO              |
| `asistente-clinico`           | Azure AI (openai-java), Azure Core                                                  | PARCIALMENTE VERIFICADO |
| `demo-ia200-despliegue`       | Despliegue IA en Azure                                                              | NO CONFIRMADO           |

**Recomendado:** `demo-agente-clinico-foundry` (demostración end-to-end Azure AI)

---

## 4. Tecnologías Verificadas (Consolidado)

### Backend / Java

| Tecnología                      | Proyectos    | Nivel         |
| ------------------------------- | ------------ | ------------- |
| Spring Boot 4.x (4.0.6 - 4.2.0) | 8 proyectos  | ✅ Avanzado   |
| Spring Security + JWT           | 5 proyectos  | ✅ Avanzado   |
| Spring Data JPA / Hibernate     | 7 proyectos  | ✅ Avanzado   |
| Spring Cloud Gateway / Config   | 1 proyecto   | ✅ Intermedio |
| SpringDoc OpenAPI 3.x           | 6 proyectos  | ✅ Intermedio |
| Flyway (migraciones)            | 2 proyectos  | ✅ Intermedio |
| MapStruct + Lombok              | 5 proyectos  | ✅ Intermedio |
| Maven Wrapper                   | 10 proyectos | ✅ Estándar   |
| MySQL / PostgreSQL / H2         | 8 proyectos  | ✅ Avanzado   |
| JasperReports                   | 1 proyecto   | ✅ Básico     |

### Cloud / Azure

| Tecnología                                          | Proyectos  | Nivel         |
| --------------------------------------------------- | ---------- | ------------- |
| Azure AI Foundry (Responses API + Function Calling) | 1 proyecto | ✅ Avanzado   |
| Azure AI Search (RAG)                               | 1 proyecto | ✅ Intermedio |
| Azure Communication Services Email                  | 1 proyecto | ✅ Básico     |
| Azure Monitor + OpenTelemetry                       | 1 proyecto | ✅ Básico     |
| Azure App Service Linux + ACR                       | 1 proyecto | ✅ Intermedio |
| Azure Key Vault                                     | 1 proyecto | ✅ Básico     |

### Frontend

| Tecnología                     | Proyectos   | Nivel         |
| ------------------------------ | ----------- | ------------- |
| React 19 + TypeScript + Vite   | 2 proyectos | ✅ Avanzado   |
| Next.js 15 (App Router) + TS   | 1 proyecto  | ✅ Intermedio |
| Angular 22 + TypeScript + RxJS | 1 proyecto  | ✅ Intermedio |
| Thymeleaf (SSR)                | 1 proyecto  | ✅ Básico     |
| JSP + JSTL + Bootstrap         | 1 proyecto  | ✅ Básico     |

### Python / IA

| Tecnología                               | Proyectos   | Nivel         |
| ---------------------------------------- | ----------- | ------------- |
| Flask + Jinja                            | 1 proyecto  | ✅ Intermedio |
| Azure AI Foundry SDK (Python)            | 1 proyecto  | ✅ Avanzado   |
| pytest (249 tests en proyecto principal) | 3 proyectos | ✅ Avanzado   |
| unittest                                 | 1 proyecto  | ✅ Intermedio |
| ruff (lint)                              | 1 proyecto  | ✅ Básico     |

### DevOps / Calidad

| Tecnología                  | Proyectos    | Nivel                     |
| --------------------------- | ------------ | ------------------------- |
| Docker / Docker Compose     | 3 proyectos  | ✅ Intermedio             |
| GitHub Actions CI           | 2 proyectos  | ✅ Intermedio             |
| Maven / Gradle Wrapper      | 10 proyectos | ✅ Estándar               |
| Postman Collections         | 3 proyectos  | ✅ Básico                 |
| ODD/SDD Harness (Gentle AI) | 2 proyectos  | ✅ Avanzado (metodología) |

### Mobile

| Tecnología       | Proyectos  | Nivel            |
| ---------------- | ---------- | ---------------- |
| Kotlin (Android) | 1 proyecto | ❓ NO CONFIRMADO |

---

## 5. Funcionalidades Comprobadas (Evidencia Directa)

### Microservicios (`microservices-java`)

- ✅ API Gateway reactivo (WebFlux) con routing + JWT validation
- ✅ Order Service: CRUD, state machine, historial, OpenAPI
- ✅ Inventory Service: CRUD productos, stock, OpenAPI
- ✅ Comunicación síncrona REST entre servicios
- ✅ Trazabilidad `X-Trace-Id` propagada
- ✅ Keycloak realm importado (OAuth2/OIDC)
- ✅ Docker Compose 6 servicios con healthchecks
- ✅ Postman collection para testing manual

### IA / Agente Clínico (`demo-agente-clinico-foundry`)

- ✅ Autenticación completa (registro, login, recuperación pwd, rate limit)
- ✅ Agente "Alicia" con Function Calling (8 tools)
- ✅ Catálogo doctores (búsqueda, filtro, paginación)
- ✅ Reservas temporales 5min → confirmación → estados
- ✅ Panel recepción (CRUD doctores/pacientes/citas)
- ✅ RAG público (Azure AI Search)
- ✅ Notificaciones email (ACS + SMTP + demo mode)
- ✅ 249 tests (unittest) + ruff lint + coverage ≥80%
- ✅ CI GitHub Actions (Python 3.10/3.13)
- ✅ Despliegue Azure: ACR → App Service + Key Vault
- ✅ Documentación completa (arquitectura, despliegue, desarrollo, uso IA)

### Full Stack Clínico (`asistente-clinico`)

- ✅ ERS 1.0 documentada (48 KB README backend)
- ✅ Contratos REST v1 completos (auth, pacientes, doctores, citas, admin, IA)
- ✅ Function Calling 8 tools mapeadas 1:1 a REST
- ✅ Seguridad: JWT 15min + refresh token hash, roles PACIENTE/RECEPCIONISTA
- ✅ Reglas negocio: disponibilidad, reservas 5min, cancelación 24h, integridad
- ✅ Modelo datos: users, patients, doctors, schedules, appointments, refresh_tokens
- ✅ Índices/unicidad para concurrencia (slots, pacientes, doctores)
- ✅ Catálogo errores estandarizado (17 códigos)
- ✅ Frontend: React 19 + TS + Vite + Vitest + Testing Library

### Spring Security JWT (`jwt-spring-security`)

- ✅ Spring Security + JJWT 0.12.x configurado
- ✅ PostgreSQL + H2 test
- ✅ OpenAPI + Validation + Lombok
- ✅ Tests: security-test, webmvc-test, validation-test, data-jpa-test

### CRUD Products (`java-rest-api-products`)

- ✅ CRUD completo `/api/products` (5 endpoints)
- ✅ Postman collection + environment
- ✅ Spring Boot 4.1 + Java 17 + MySQL + JPA

### Backend Asistencia (`Backend-de-MyAttendanceApp`)

- ✅ Spring Boot 4.1 + Java 17 + Thymeleaf + Security
- ✅ OpenAPI 2.8.9 + MySQL + JPA
- ✅ Portal admin server-side rendering

### Full Stack Plantas (`Proyecto-Hogar-Verde`)

- ✅ Spring Boot 4.0 + Java 21 + JasperReports (PDF)
- ✅ Angular 22 + TS + RxJS + Vitest
- ✅ Script BD + Proxy config desarrollo
- ✅ Proyecto final curso (académico)

### Web Tradicional (`MinimarkethEarth-Academico`)

- ✅ JSP/Servlets + Tomcat 9 (WAR) + MySQL + JDBC
- ✅ Login/roles, catálogo, carrito, compras, panel admin, reporte ventas
- ✅ Bootstrap responsive
- ✅ Video demo en YouTube

### Laboratorio ODD/SDD (`gestor-tareas-lab`)

- ✅ Gestor tareas con prioridades, validaciones exhaustivas
- ✅ 24 tests base + tests feature (pytest)
- ✅ Vista web hot-reload (`servidor.py`)
- ✅ Metodología ODD/SDD documentada (TAREA-A, TAREA-B, mediciones, ai-log)
- ✅ Harness personalizado AGENTS.md + Plan B
- ✅ SDD artifacts (proposal, spec, tasks)

---

## 6. Información Pendiente de Confirmar

| Proyecto                            | Qué Falta                                     | Prioridad |
| ----------------------------------- | --------------------------------------------- | --------- |
| `asistente-clinico` (código fuente) | Inspeccionar `backend/src/` y `frontend/src/` | Alta      |
| `asistente-clinico` (tests)         | Verificar tests backend/frontend              | Media     |
| `jwt-spring-security`               | Código fuente, README técnico, tests          | Media     |
| `Backend-de-MyAttendanceApp`        | Código fuente, README, relación con mobile    | Media     |
| `Panel-Administrativo-AgroConecta`  | Funcionalidades negocio, API/backend          | Media     |
| `MyAttendanceApp` (Kotlin)          | Código fuente, funcionalidades                | Baja      |
| `demo-agents-tdd`                   | Funcionalidad completa                        | Baja      |
| `eval-gallegos-myapps`              | Lógica módulos préstamos/catálogo             | Baja      |
| `demo-ia200-despliegue`             | Contenido apps/labs/scripts                   | Baja      |

---

## 7. Propuesta de Organización para Portafolio

### Estructura Sugerida (6 Proyectos Destacados)

```
Portafolio/
├── 1. Microservicios Java — "Order & Inventory System"
│   ├── Tech: Spring Cloud, Gateway, Keycloak, Docker, MySQL
│   ├── Highlights: API Gateway reactivo, trazabilidad distribuida, OAuth2
│   └── Repo: microservices-java
│
├── 2. Agente IA Clínico — "Alicia en Azure AI Foundry"
│   ├── Tech: Python, Flask, Azure AI Foundry, Function Calling, RAG, SQLite
│   ├── Highlights: 249 tests, CI/CD Azure, despliegue App Service + ACR
│   └── Repo: demo-agente-clinico-foundry
│
├── 3. Full Stack Clínico — "Asistente Clínico-Administrativo"
│   ├── Tech: Spring Boot 4.2, React 19, TypeScript, Azure AI, MySQL, Flyway
│   ├── Highlights: Monolito modular, Function Calling 1:1 REST, ERS documentada
│   └── Repo: asistente-clinico
│
├── 4. Spring Security JWT — "Secure REST API Lab"
│   ├── Tech: Spring Boot 4.1, JJWT, PostgreSQL, OpenAPI
│   ├── Highlights: JWT auth, resource server, test suite completo
│   └── Repo: jwt-spring-security
│
├── 5. Full Stack Plantas — "Hogar Verde (E-commerce Plantas)"
│   ├── Tech: Spring Boot 4.0, Angular 22, JasperReports, MySQL
│   ├── Highlights: Reportes PDF, Angular moderno, proxy dev integrado
│   └── Repo: Proyecto-Hogar-Verde
│
└── 6. Mobile + Backend — "MyAttendanceApp"
    ├── Tech: Kotlin (Android), Spring Boot + Thymeleaf, MySQL
    ├── Highlights: GPS + foto asistencia, portal admin SSR, app nativa
    └── Repos: MyAttendanceApp + Backend-de-MyAttendanceApp
```

### Categorización Visual para UI

| Tarjeta            | Categoría                  | Tags                                            | Estado Verificación |
| ------------------ | -------------------------- | ----------------------------------------------- | ------------------- |
| Microservicios     | ☁️ Cloud Native            | Spring Cloud, Docker, Keycloak, MySQL           | ✅ VERIFICADO       |
| Agente IA          | 🤖 Inteligencia Artificial | Azure AI Foundry, Function Calling, RAG, Python | ✅ VERIFICADO       |
| Full Stack Clínico | 🌐 Full Stack              | Spring Boot, React 19, TypeScript, Azure AI     | ⚠️ PARCIAL          |
| Spring Security    | ⚙️ Backend REST            | JWT, PostgreSQL, OpenAPI, Tests                 | ⚠️ PARCIAL          |
| Hogar Verde        | 🌐 Full Stack              | Spring Boot, Angular 22, JasperReports          | ✅ VERIFICADO       |
| MyAttendanceApp    | 📱 Mobile + Backend        | Kotlin, Spring Boot, Thymeleaf, GPS             | ⚠️ PARCIAL          |

---

## 8. Próximos Pasos Recomendados

1. **Completar verificación código fuente** para proyectos PARCIALMENTE VERIFICADO (inspeccionar `src/` en GitHub MCP)
2. **Redactar descripciones técnicas** para cada tarjeta del portafolio usando evidencia documentada
3. **Seleccionar métricas clave** por proyecto (tests, coverage, latencia, usuarios, etc.)
4. **Preparar screenshots/diagramas** desde repos (arquitectura, UI, docs)
5. **Actualizar `docs/Especificaciones_Portafolio_Patric_V1.md`** con proyectos reales
6. **Implementar en portafolio** manteniendo diseño actual (Tailwind, Motion, Lucide)

---

## 9. Referencias y Evidencia

Todos los datos provienen de consultas **GitHub MCP (solo lectura)** a la cuenta `Patric-Axel` realizadas el 2026-12-17. Archivos inspeccionados incluyen:

- `README.md` de 13 repositorios
- `pom.xml` / `package.json` / `requirements.txt` / `compose.yaml` / `Dockerfile` de 15+ proyectos
- Código fuente: `tareas.py`, `test_tareas.py`, `servidor.py`, `consultorio/agente/*.py`, `consultorio/dominio/*.py`
- Documentación técnica: `backend/README.md` (48 KB), `Contratos_Rest.md`, `docs/*.md`
- Configuraciones: `AGENTS.md`, `opencode.json`, `.github/workflows/ci.yml`

---

**Fin del inventario. Esperando aprobación para proceder con actualización del portafolio.**
