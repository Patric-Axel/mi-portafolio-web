// import { TechnologyBadge } from '@/components/TechnologyBadge'; // unused in this file, exported for consumers

type Category = 'ai' | 'fullstack' | 'backend' | 'microservices' | 'mobile' | 'legacy';
type Status = 'completed' | 'in_progress' | 'prototype';

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: Category;
  technologies: string[];
  status: Status;
  featured: boolean;
  architecture?: string;
  endpoints?: { method: string; path: string; description: string }[];
  challenges?: string[];
  decisions?: string[];
  testing?: string[];
  repositoryUrl?: string;
  deployedUrl?: string;
  previewImage?: string;
  previewImages?: {
    login?: string;
    reception?: string;
    chat?: string;
    main?: string;
  };
}

const categoriesMeta: Record<Category, { label: string; icon: string }> = {
  ai: { label: 'IA', icon: 'Zap' },
  fullstack: { label: 'Full Stack', icon: 'Briefcase' },
  backend: { label: 'Backend', icon: 'Server' },
  microservices: { label: 'Microservicios', icon: 'Database' },
  mobile: { label: 'Mobile', icon: 'Smartphone' },
  legacy: { label: 'Legacy / Académico', icon: 'GraduationCap' },
};

const statusMeta: Record<Status, { label: string; className: string }> = {
  completed: {
    label: 'Completado',
    className: 'bg-green-500/15 text-green-500 border-green-500/30',
  },
  in_progress: {
    label: 'En desarrollo',
    className: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/30',
  },
  prototype: {
    label: 'Prototipo',
    className: 'bg-secondary/15 text-secondary border-secondary/30',
  },
};

const projectCardTones: Record<Category, string> = {
  ai: 'project-card-ai',
  fullstack: 'project-card-fullstack',
  backend: 'project-card-backend',
  microservices: 'project-card-microservices',
  mobile: 'project-card-mobile',
  legacy: 'project-card-legacy',
};

export const projects: Project[] = [
  // ========== DESTACADOS (Featured) ==========
  {
    id: '1',
    slug: 'alicia-clinico-foundry',
    title: 'Alicia — Agente Clínico IA (Azure AI Foundry)',
    summary:
      'Agente conversacional para consultorio psicológico con Function Calling, RAG público, reservas temporales 5min y panel de recepción. 249 tests, CI/CD Azure, despliegue App Service + ACR + Key Vault.',
    category: 'ai',
    technologies: [
      'Python 3.12',
      'Flask',
      'Azure AI Foundry',
      'Function Calling',
      'Azure AI Search (RAG)',
      'Azure Communication Services',
      'SQLite',
      'Docker',
      'gunicorn',
      'OpenTelemetry',
      'GitHub Actions',
    ],
    status: 'completed',
    featured: true,
    architecture:
      'Arquitectura modular Flask (web.py) con paquete consultorio/ organizado por dominios: agente/ (Foundry client, tools, prompts, RAG), autenticacion/ (login, registro, recuperación pwd PBKDF2 + rate limit), datos/ (SQLite + migraciones automáticas idempotentes), dominio/ (citas.py 17KB reglas estado RESERVADA 5min→CONFIRMADA/CANCELADA/EXPIRADA, recepcion.py 15KB CRUD doctores/pacientes/citas), notificaciones/ (ACS Email + SMTP + modo demo), web/ (rutas, templates Jinja, JS vanilla). Despliegue: Docker → Azure Container Registry → App Service Linux (gunicorn 1 worker/8 threads) + Key Vault secrets. RAG solo documentos públicos en Azure AI Search. Telemetría opcional OpenTelemetry + Application Insights.',
    endpoints: [
      { method: 'GET', path: '/', description: 'Landing / login paciente' },
      { method: 'POST', path: '/auth/login', description: 'Iniciar sesión paciente' },
      { method: 'POST', path: '/auth/register', description: 'Registrar paciente' },
      {
        method: 'POST',
        path: '/auth/recuperar',
        description: 'Recuperar contraseña (token único uso)',
      },
      { method: 'GET', path: '/chat', description: 'Interfaz chat con Alicia' },
      { method: 'POST', path: '/api/chat', description: 'Function Calling → Azure AI Foundry' },
      {
        method: 'GET',
        path: '/recepcion/*',
        description: 'Panel recepción (doctores, pacientes, citas)',
      },
      { method: 'GET', path: '/health', description: 'Health check para App Service' },
    ],
    challenges: [
      'Integración Function Calling 1:1 con reglas de negocio del backend (validación dual)',
      'Gestión de estado de citas: reserva temporal 5min → confirmación explícita → transición atómica',
      'RAG seguro: solo documentos públicos indexados, datos pacientes nunca expuestos al modelo',
      'Recuperación contraseña: token único uso con expiración, sin exponer información en logs',
      'Despliegue Azure: contenedor rootless, SQLite en almacenamiento persistente /home/data',
      'CI/CD: 249 tests (unittest) + ruff lint + coverage ≥80% en Python 3.10 y 3.13',
    ],
    decisions: [
      'Flask + Jinja + JS vanilla (sin build) para simplicidad y despliegue ligero',
      'SQLite embebido con migraciones automáticas (esquema.py) para zero-config local/dev',
      'PBKDF2 + rate limiting login para seguridad sin dependencias externas',
      'Function Calling tools mapeadas 1:1 a operaciones de dominio (citas.py, recepcion.py)',
      'gunicorn 1 worker + 8 threads: límite intentos login y journal SQLite en proceso',
      'Tags inmutables para despliegue (consultorio-v7) → ACR → App Service restart',
    ],
    testing: [
      '249 tests unitarios/integración (unittest) con SQLite temporal en memoria',
      'Cobertura mínima 80% enforceada en CI (Python 3.10 y 3.13)',
      'Tests cubren: reglas citas, autenticación, recuperación pwd, recepción, rutas web, catálogo, agente con cliente falso, RAG, correo, telemetría, /health',
      'Ruff lint en CI',
      'Despliegue manual con tags inmutables (no auto-deploy en CI)',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/demo-agente-clinico-foundry',
    deployedUrl: 'https://clinica-app-179622153931331.azurewebsites.net',
    previewImage: '/projects/alicia-clinico-foundry/chat.png',
    previewImages: {
      login: '/projects/alicia-clinico-foundry/login.png',
      reception: '/projects/alicia-clinico-foundry/recepcion.png',
      chat: '/projects/alicia-clinico-foundry/chat.png',
      main: '/projects/alicia-clinico-foundry/chat.png',
    },
  },
  {
    id: '2',
    slug: 'hogar-verde',
    title: 'Hogar Verde — Full Stack Plantas (Spring Boot + Angular)',
    summary:
      'E-commerce de plantas con reportes PDF (JasperReports), Angular 22 + TypeScript + RxJS, Spring Boot 4.0 + Java 21, MySQL. Proxy config para desarrollo integrado, script BD incluido. Proyecto final curso.',
    category: 'fullstack',
    technologies: [
      'Java 21',
      'Spring Boot 4.0',
      'Angular 22',
      'TypeScript',
      'RxJS',
      'JasperReports 7',
      'MySQL',
      'H2',
      'Maven',
      'Vitest',
      'Prettier',
    ],
    status: 'completed',
    featured: true,
    architecture:
      'Monorepo con dos submódulos Maven/Gradle: ProyectoLP2-backend (Spring Boot 4.0.6, Java 21) y ProyectoLP2-frontend (Angular 22, TypeScript ~6.0.2, RxJS 7.8). Backend: Spring Web MVC + Data JPA + Validation + Security + SpringDoc OpenAPI 3.0.3 + JasperReports 7.0.6 (jasperreports-pdf) para reportes PDF. Frontend: Angular CLI 22.1.4, proxy.conf.json para desarrollo integrado (/api → backend), Vitest 4.0.8 + jsdom para testing, Prettier para formato. BD: script_bd.txt (11 KB) incluido. Despliegue: Maven WAR/JAR + Angular build.',
    endpoints: [
      {
        method: 'GET',
        path: '/api/**',
        description: 'Endpoints REST del backend (documentados en OpenAPI)',
      },
      { method: 'GET', path: '/', description: 'Frontend Angular servido estáticamente' },
    ],
    challenges: [
      'Integración JasperReports en Spring Boot 4.x para generación de reportes PDF',
      'Configuración proxy Angular → Spring Boot para desarrollo sin CORS',
      'Migración de esquema BD versionada (script_bd.txt) compatible MySQL/H2',
      'Reportes PDF con parámetros dinámicos y sub-reportes',
    ],
    decisions: [
      'Spring Boot 4.0 (no 3.x) para Java 21 nativo y virtual threads',
      'Angular 22 (standalone components) + RxJS para reactividad',
      'JasperReports 7 para reportes PDF empresariales (alternativa a iText)',
      'Maven multi-módulo para separación clara backend/frontend',
      'H2 en tests para aislamiento y velocidad',
    ],
    testing: [
      'Vitest + jsdom para testing frontend (unitario)',
      'Spring Boot test starters: webmvc-test, data-jpa-test, validation-test',
      'Script BD para setup determinista en entornos',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/Proyecto-Hogar-Verde',
  },
  {
    id: '3',
    slug: 'myattendanceapp',
    title: 'MyAttendanceApp — Mobile + Backend (Kotlin + Spring Boot)',
    summary:
      'Control de asistencia remota con GPS + foto, app nativa Android (Kotlin, Material 3, Retrofit) + backend Spring Boot 4.1 + Thymeleaf (portal admin SSR) + MySQL. Reglas: una entrada/día, salida requiere entrada, evidencia fotográfica + geolocalización.',
    category: 'mobile',
    technologies: [
      'Kotlin',
      'Android Studio',
      'Material Design 3',
      'ViewBinding',
      'Retrofit',
      'GPS Location Services',
      'Camera API',
      'Java 17',
      'Spring Boot 4.1',
      'Thymeleaf',
      'Spring Security',
      'MySQL',
      'Maven',
    ],
    status: 'in_progress',
    featured: true,
    architecture:
      'Arquitectura cliente-servidor: App Android nativa (Kotlin, Gradle KTS, Material 3, ViewBinding, Retrofit para API REST, GPS Location Services, Camera API) + Backend Spring Boot 4.1.0 (Java 17) con Thymeleaf para portal administrativo server-side rendering + Spring Security + Spring Data JPA + MySQL + SpringDoc OpenAPI 2.8.9. Modelo relacional: Usuarios, Roles, Estados, Asistencias (fecha, hora entrada/salida, horas trabajadas, lat/lng, dirección GPS, foto entrada/salida). Reglas negocio: una entrada/día, salida requiere entrada previa, email único, evidencia foto+GPS obligatoria. Panel admin: indicadores, gestión empleados, registros, mapas, reportes, estados/permisos.',
    endpoints: [
      { method: 'POST', path: '/api/auth/login', description: 'Login móvil → JWT' },
      {
        method: 'POST',
        path: '/api/asistencias/entrada',
        description: 'Registrar entrada (GPS + foto)',
      },
      {
        method: 'POST',
        path: '/api/asistencias/salida',
        description: 'Registrar salida (GPS + foto)',
      },
      {
        method: 'GET',
        path: '/api/asistencias/historial',
        description: 'Historial asistencias usuario',
      },
      { method: 'GET', path: '/admin/**', description: 'Portal admin Thymeleaf (SSR)' },
    ],
    challenges: [
      'Sincronización offline-first: app debe funcionar sin conexión y sincronizar al reconectar',
      'Captura foto + GPS atómica: ambos requeridos para validez de asistencia',
      'Seguridad: JWT en móvil + Thymeleaf SSR en admin, mismo backend',
      'Batería: GPS eficiente, no drenar batería en segundo plano',
      'Permisos Android: runtime permissions para cámara y ubicación precisa',
    ],
    decisions: [
      'Kotlin + Android Studio (estándar moderno Android)',
      'Material Design 3 + ViewBinding para UI type-safe',
      'Retrofit para API REST type-safe con Kotlin coroutines',
      'Spring Boot + Thymeleaf para admin SSR (evita SPA separado)',
      'MySQL relacional con FKs para integridad referencial',
      'Gradle KTS (Kotlin DSL) para build type-safe',
    ],
    testing: [
      'Tests unitarios Kotlin (JUnit 5 + Mockito/Kotlin)',
      'Tests integración Spring Boot (@SpringBootTest + Testcontainers MySQL)',
      'Tests UI Android (Espresso/Compose testing)',
      'Pruebas GPS/foto en dispositivo real',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/MyAttendanceApp',
    deployedUrl: undefined,
  },

  // ========== MICROSERVICIOS ==========
  {
    id: '4',
    slug: 'microservices-java',
    title: 'Order & Inventory — Microservicios Spring Cloud',
    summary:
      '3 microservicios (API Gateway WebFlux, Order Service MVC, Inventory Service MVC) + Keycloak OAuth2 + MySQL por servicio + Docker Compose 6 contenedores. Trazabilidad X-Trace-Id, estado máquina pedidos (PENDING→CONFIRMED/CANCELLED), Postman collection.',
    category: 'microservices',
    technologies: [
      'Java 21',
      'Spring Boot 4.1',
      'Spring Cloud 2025',
      'Spring Cloud Gateway (WebFlux)',
      'Spring Security OAuth2',
      'Spring Data JPA',
      'MySQL 8.4',
      'Keycloak',
      'MapStruct',
      'Lombok',
      'SpringDoc OpenAPI',
      'Docker Compose',
      'Maven',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Arquitectura microservicios con Spring Cloud: API Gateway (Spring Cloud Gateway WebFlux, puerto 8082) → Order Service (Spring MVC + JPA + MySQL, puerto 8081) → Inventory Service (Spring MVC + JPA + MySQL, puerto 8080). Keycloak (puerto 8083) con realm importado (order-system-realm.json, 211 KB) para OAuth2/OIDC. Comunicación síncrona Order→Inventory via REST (INVENTORY_URL). Trazabilidad distribuida: header X-Trace-Id propagado por todos los servicios. Docker Compose orquesta 6 contenedores con healthchecks MySQL. Cada servicio tiene su BD aislada (order_db, inventory_db). Postman collection para testing manual.',
    endpoints: [
      {
        method: 'ANY',
        path: '/api/**',
        description: 'API Gateway → enrutamiento a Order/Inventory',
      },
      { method: 'POST', path: '/api/products', description: 'Crear producto (Inventory)' },
      { method: 'GET', path: '/api/products', description: 'Listar productos (Inventory)' },
      { method: 'GET', path: '/api/products/{id}', description: 'Producto por ID (Inventory)' },
      { method: 'POST', path: '/api/orders', description: 'Registrar pedido (Order)' },
      { method: 'GET', path: '/api/orders', description: 'Listar pedidos (Order)' },
      { method: 'GET', path: '/api/orders/{id}', description: 'Pedido por ID + historial (Order)' },
      { method: 'PATCH', path: '/api/orders/{id}/cancel', description: 'Cancelar pedido (Order)' },
      { method: 'GET', path: '/actuator/health', description: 'Health checks por servicio' },
    ],
    challenges: [
      'Configuración Keycloak realm importado y JWK Set para validación JWT en Gateway',
      'Trazabilidad X-Trace-Id propagada: Gateway → Order → Inventory',
      'Healthchecks MySQL → servicio dependiente (condition: service_healthy)',
      'Comunicación síncrona con timeouts y circuit breaker implícito',
      'Estados pedido: PENDING → CONFIRMED (stock OK) / CANCELLED (sin stock) + historial',
    ],
    decisions: [
      'Spring Cloud Gateway WebFlux (reactivo) para edge service ligero',
      'Spring MVC (no WebFlux) en servicios de negocio para simplicidad transaccional',
      'MySQL por servicio (Database per Service pattern) para aislamiento',
      'Keycloak realm JSON versionado en repo para IaC',
      'MapStruct + Lombok para mapeo y boilerplate reduction',
      'Maven Wrapper para build reproducible sin Maven instalado',
    ],
    testing: [
      'Postman collection completa (Order System.postman_collection.json)',
      'Tests unitarios por servicio (JUnit 5 + Mockito)',
      'Pruebas manuales via Postman: flujo crear producto → listar → pedido → historial → cancelar',
      'Verificación logs: docker compose logs api-gateway/order-service/inventory-service',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/microservices-java',
  },

  // ========== FULL STACK ==========
  {
    id: '5',
    slug: 'asistente-clinico',
    title: 'Asistente Clínico-Administrativo (Monorepo Spring Boot + React)',
    summary:
      'Monolito modular: autenticación JWT 15min + refresh, roles PACIENTE/RECEPCIONISTA, citas con reservas 5min y cancelación 24h, Function Calling 8 tools mapeadas 1:1 a REST, Azure AI Foundry integration. ERS 1.0 documentada (48 KB), React 19 + TS + Vite + Vitest.',
    category: 'fullstack',
    technologies: [
      'Java 21',
      'Spring Boot 4.2',
      'Spring Security',
      'JWT',
      'Flyway',
      'Spring Data JPA',
      'MySQL',
      'Azure AI (openai-java)',
      'React 19',
      'TypeScript',
      'Vite',
      'React Router 7',
      'Vitest',
      'Testing Library',
      'Maven',
    ],
    status: 'in_progress',
    featured: false,
    architecture:
      'Monorepo: backend/ (Spring Boot 4.2 monolito modular) + frontend/ (React 19 + TS + Vite) + docs/. Backend: Spring Security + OAuth2 Resource Server (JWT 15min access + refresh token hash), Flyway migraciones MySQL, SpringDoc OpenAPI, Azure AI Foundry (openai-java 4.7.0). Módulos: auth, patients, doctors, appointments, admin, assistant. Function Calling 8 tools (registrar_paciente, buscar_paciente_por_dni, listar_doctores, consultar_disponibilidad, reservar_horario, registrar_cita, cancelar_reserva, cancelar_cita, consultar_cita_por_id) mapeadas 1:1 a endpoints REST. Reglas: disponibilidad validada en backend, reserva 5min (expires_at), confirmación explícita, cancelación 24h. Modelo: users, patients, doctors, doctor_schedules, appointments, refresh_tokens. Índices unicidad: slots doctor/fecha, paciente/fecha. Frontend: React 19.3, React Router 7.18, Vitest 5.1 + Testing Library + jsdom, ESLint 9 flat config. Proxy /api → backend en dev.',
    endpoints: [
      {
        method: 'POST',
        path: '/api/v1/auth/register',
        description: 'Registrar paciente (público)',
      },
      {
        method: 'POST',
        path: '/api/v1/auth/login',
        description: 'Login → access_token (15min) + refresh_token',
      },
      { method: 'POST', path: '/api/v1/auth/refresh', description: 'Renovar access_token' },
      { method: 'POST', path: '/api/v1/auth/logout', description: 'Revoke refresh_token' },
      { method: 'POST', path: '/api/v1/patients', description: 'Perfil paciente (PACIENTE)' },
      {
        method: 'GET',
        path: '/api/v1/patients/dni/{dni}',
        description: 'Consultar por DNI (restricciones rol)',
      },
      { method: 'GET', path: '/api/v1/doctors', description: 'Listar doctores activos + horarios' },
      {
        method: 'GET',
        path: '/api/v1/appointments/availability',
        description: 'Slots libres (doctor_id, date)',
      },
      {
        method: 'POST',
        path: '/api/v1/appointments/reservations',
        description: 'Reservar horario (5min RESERVADA)',
      },
      {
        method: 'POST',
        path: '/api/v1/appointments/reservations/{id}/confirm',
        description: 'Confirmar reserva → CONFIRMADA',
      },
      {
        method: 'DELETE',
        path: '/api/v1/appointments/reservations/{id}',
        description: 'Liberar reserva no confirmada',
      },
      { method: 'GET', path: '/api/v1/appointments/{id}', description: 'Consultar cita propia' },
      {
        method: 'PATCH',
        path: '/api/v1/appointments/{id}/cancel',
        description: 'Cancelar cita (24h antelación)',
      },
      {
        method: 'GET',
        path: '/api/v1/admin/patients',
        description: 'Listar pacientes (RECEPCIONISTA, paginado)',
      },
      {
        method: 'GET',
        path: '/api/v1/admin/appointments',
        description: 'Listar citas con filtros (RECEPCIONISTA)',
      },
      {
        method: 'GET',
        path: '/api/v1/admin/doctors',
        description: 'Listar doctores (RECEPCIONISTA)',
      },
      {
        method: 'POST',
        path: '/api/v1/admin/doctors',
        description: 'Registrar doctor + horarios (RECEPCIONISTA)',
      },
      { method: 'POST', path: '/api/v1/assistant/chat', description: 'Chat IA → Azure AI Foundry' },
    ],
    challenges: [
      'Function Calling 1:1 con REST: misma lógica negocio, validación dual (modelo + backend)',
      'Reserva temporal 5min con expires_at y limpieza programada + validación en consulta',
      'Identidad paciente SIEMPRE desde JWT (nunca del modelo/body)',
      'Catálogo 17 códigos error estandarizado (VALIDATION_ERROR, SLOT_UNAVAILABLE, PATIENT_SLOT_CONFLICT, etc.)',
      'Paginación consistente (page desde 0, size default 20 max 100)',
    ],
    decisions: [
      'Monolito modular (no microservicios) para simplicidad operativa y transacciones ACID',
      'JWT 15min + refresh token hash (no credenciales en claro en BD)',
      'Flyway para migraciones versionadas MySQL',
      'Function Calling tools = endpoints REST (reutilización total lógica)',
      'React 19 + Vite + Vitest para frontend moderno y testing rápido',
      'Zona horaria America/Lima en persistencia, ISO-8601 con offset en API',
    ],
    testing: [
      'Backend: spring-boot-starter-*-test (security, webmvc, validation, data-jpa, flyway)',
      'Frontend: Vitest 5.1 + @testing-library/react + jsdom',
      'CI: GitHub Actions (configurado en .github/workflows/)',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/asistente-clinico',
  },
  {
    id: '6',
    slug: 'agroconecta-admin',
    title: 'AgroConecta — Panel Administrativo Agronómico (Next.js)',
    summary:
      'Panel admin Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS. Seed script para datos iniciales, estructura: app/, components/, lib/, scripts/. Despliegue listo para Vercel. Centralización agronómica.',
    category: 'fullstack',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'ESLint 9', 'Vercel'],
    status: 'prototype',
    featured: false,
    architecture:
      'Next.js 15 App Router con React 19 + TypeScript. Estructura: app/ (rutas), components/ (UI reutilizable), lib/ (utilidades), scripts/ (seed.mjs 9KB para población BD inicial), public/ (estáticos). Tailwind CSS + PostCSS. ESLint 9 flat config. Despliegue nativo Vercel. Panel administrativo para centralización agronómica (detalle funcionalidades de negocio pendiente de inspección en código fuente).',
    endpoints: [
      { method: 'GET', path: '/', description: 'Dashboard principal' },
      { method: 'GET', path: '/api/**', description: 'API Routes Next.js (si aplica)' },
    ],
    challenges: [
      'Arquitectura App Router vs Pages Router migración',
      'Seed de datos idempotente para entornos',
      'TypeScript estricto en componentes Server/Client',
    ],
    decisions: [
      'Next.js 15 App Router (React Server Components por defecto)',
      'Tailwind CSS para diseño system consistente',
      'Vercel para deploy zero-config',
      'seed.mjs para datos iniciales reproducibles',
    ],
    testing: ['Vitest configurado (package.json scripts.test)', 'ESLint 9 flat config'],
    repositoryUrl: 'https://github.com/Patric-Axel/Panel-Administrativo-AgroConecta',
  },

  // ========== BACKEND REST ==========
  {
    id: '7',
    slug: 'jwt-spring-security',
    title: 'Spring Security JWT Lab (PostgreSQL)',
    summary:
      'Spring Boot 4.1 + Spring Security + JJWT 0.12.x + PostgreSQL. OpenAPI/Swagger, validación Bean Validation, Lombok, MapStruct implícito. Tests: security-test, webmvc-test, validation-test, data-jpa-test.',
    category: 'backend',
    technologies: [
      'Java 21',
      'Spring Boot 4.1',
      'Spring Security',
      'JJWT 0.12',
      'PostgreSQL',
      'SpringDoc OpenAPI',
      'Lombok',
      'Maven',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Spring Boot 4.1.2 + Java 21. Spring Security configurado con JJWT (jjwt-api 0.12.3, jjwt-impl 0.12.6, jjwt-jackson 0.12.5) para emisión/validación JWT. PostgreSQL runtime + H2 test. Spring Data JPA + Validation. SpringDoc OpenAPI para docs automáticas. Lombok + Maven Compiler Plugin con annotationProcessorPaths para Lombok. Tests: spring-boot-starter-security-test, webmvc-test, validation-test, data-jpa-test. Maven Wrapper incluido.',
    endpoints: [
      { method: 'POST', path: '/api/auth/login', description: 'Autenticación → JWT' },
      { method: 'POST', path: '/api/auth/register', description: 'Registro usuario' },
      { method: 'GET', path: '/api/**', description: 'Endpoints protegidos (JWT required)' },
      { method: 'GET', path: '/swagger-ui.html', description: 'OpenAPI/Swagger UI' },
    ],
    challenges: [
      'Configuración JJWT 0.12.x (api/impl/jackson separados) vs versiones antiguas',
      'PostgreSQL en runtime vs H2 en tests (perfil test)',
      'Annotation processors Lombok + Maven Compiler Plugin configuración',
    ],
    decisions: [
      'JJWT 0.12.x modular (api/impl/jackson) para compatibilidad Java 21+',
      'PostgreSQL producción, H2 tests (perfil spring.profiles.active=test)',
      'SpringDoc OpenAPI para docs siempre sincronizadas',
      'Maven Wrapper para build reproducible',
    ],
    testing: [
      'spring-boot-starter-security-test',
      'spring-boot-starter-webmvc-test',
      'spring-boot-starter-validation-test',
      'spring-boot-starter-data-jpa-test',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/jwt-spring-security',
  },
  {
    id: '8',
    slug: 'java-rest-api-products',
    title: 'Products REST API (CRUD Completo)',
    summary:
      'Spring Boot 4.1 + Java 17 + MySQL + JPA. CRUD Products: POST/GET/PATCH/DELETE /api/products. Postman collection + environment incluidos. Maven Wrapper.',
    category: 'backend',
    technologies: [
      'Java 17',
      'Spring Boot 4.1',
      'Spring Data JPA',
      'Spring Web MVC',
      'MySQL',
      'Lombok',
      'Maven',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Spring Boot 4.1.1 + Java 17. Arquitectura en capas: Controller → Service → Repository. Spring Data JPA + MySQL (mysql-connector-j runtime). Lombok para boilerplate. Maven Wrapper. Postman collection (xJava REST API lab.postman_collection.json) + environment (xjava-rest-api-lab.postman_environment.json) para testing manual. 5 endpoints REST completos.',
    endpoints: [
      { method: 'POST', path: '/api/products', description: 'Crear producto' },
      { method: 'GET', path: '/api/products', description: 'Listar todos los productos' },
      { method: 'GET', path: '/api/products/{id}', description: 'Obtener producto por ID' },
      {
        method: 'PATCH',
        path: '/api/products/{id}',
        description: 'Actualizar parcialmente producto',
      },
      { method: 'DELETE', path: '/api/products/{id}', description: 'Eliminar producto' },
    ],
    challenges: [
      'CRUD limpio con validación Bean Validation',
      'Postman collection versionada en repo para testing colaborativo',
    ],
    decisions: [
      'Java 17 LTS (compatible Spring Boot 4.1)',
      'PATCH para actualización parcial (REST best practice)',
      'Postman collection en repo para onboarding rápido',
    ],
    testing: [
      'Postman collection para testing manual',
      'Maven test (JUnit 5 + Spring Boot test starters implícitos)',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/java-rest-api-products',
  },
  {
    id: '9',
    slug: 'backend-myattendance',
    title: 'Backend MyAttendanceApp (Spring Boot + Thymeleaf)',
    summary:
      'Spring Boot 4.1 + Java 17 + Thymeleaf (portal admin SSR) + Spring Security + MySQL + OpenAPI 2.8.9. Backend para app móvil Kotlin de control asistencia.',
    category: 'backend',
    technologies: [
      'Java 17',
      'Spring Boot 4.1',
      'Thymeleaf',
      'Spring Security',
      'Spring Data JPA',
      'MySQL',
      'SpringDoc OpenAPI',
      'Lombok',
      'Maven',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Spring Boot 4.1.0 + Java 17. Thymeleaf para portal administrativo server-side rendering (SSR). Spring Security configurado. Spring Data JPA + MySQL (mysql-connector-j runtime). SpringDoc OpenAPI 2.8.9 para documentación. Lombok + Maven Compiler Plugin annotation processors. Validación Bean Validation. DevTools para hot reload. Backend complementario de MyAttendanceApp (Kotlin mobile).',
    endpoints: [
      { method: 'GET', path: '/admin/**', description: 'Portal admin Thymeleaf (SSR)' },
      { method: 'POST', path: '/api/asistencias/**', description: 'API REST para app móvil' },
      { method: 'GET', path: '/swagger-ui.html', description: 'OpenAPI/Swagger UI' },
    ],
    challenges: [
      'Thymeleaf SSR + Spring Security + API REST coexistiendo',
      'Mismo modelo datos compartido con app móvil Kotlin',
    ],
    decisions: [
      'Thymeleaf para admin SSR (evita SPA separado, SEO-friendly, simplicidad)',
      'Spring Security unificado para web + API',
      'OpenAPI 2.8.9 (springdoc-openapi-starter-webmvc-ui)',
    ],
    testing: ['spring-boot-starter-*-test (webmvc, thymeleaf, security, data-jpa)'],
    repositoryUrl: 'https://github.com/Patric-Axel/Backend-de-MyAttendanceApp',
  },
  {
    id: '10',
    slug: 'proyecto-crud-sesiones',
    title: 'Minimarket Web — CRUD + Sesiones (JSP/Servlets)',
    summary:
      'Java 21 + JSP/Servlets (Servlet API 4.0) + JSTL + MySQL + Tomcat 9 (WAR). Login/registro, gestión productos, control inventario, manejo sesiones HTTP, panel admin. Maven WAR + Lombok.',
    category: 'legacy',
    technologies: [
      'Java 21',
      'JSP',
      'Servlets 4.0',
      'JSTL 1.2',
      'MySQL',
      'Tomcat 9',
      'Maven WAR',
      'Lombok',
      'Bootstrap',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Aplicación web tradicional Java EE: JSP + Servlets (Servlet API 4.0) + JSTL 1.2. Empaquetado WAR para Tomcat 9. Maven WAR Plugin + Maven Compiler Plugin (release 21). Dependencias: mysql-connector-j 8.3.0, JSTL 1.2, Servlet API 4.0.1 (provided), Lombok 1.18.30/32 (provided). Manejo de sesiones HTTP nativo (HttpSession). Script BD en documentacion/. Bootstrap para UI responsive. Proyecto académico: "manejo de sesiones, control de usuarios".',
    endpoints: [
      { method: 'GET', path: '/login.jsp', description: 'Login' },
      { method: 'POST', path: '/LoginServlet', description: 'Procesar login → HttpSession' },
      { method: 'GET', path: '/ProductoServlet', description: 'CRUD productos' },
      { method: 'GET', path: '/admin/**', description: 'Panel administración (session required)' },
    ],
    challenges: [
      'Manejo sesiones HttpSession nativo (sin Spring Session)',
      'WAR deployment en Tomcat 9 (servlet container standalone)',
      'JSP + JSTL para vistas server-side',
    ],
    decisions: [
      'Servlet API 4.0 (Tomcat 9) + JSTL 1.2 estándar',
      'Maven WAR packaging para Tomcat deployment',
      'Lombok provided scope (procesado en compile, no en runtime)',
      'HttpSession nativo para autenticación simple',
    ],
    testing: ['Despliegue manual en Tomcat 9 + MySQL', 'Pruebas funcionales via navegador'],
    repositoryUrl: 'https://github.com/Patric-Axel/ProyectoCRUD_manejo_sesiones',
  },
  {
    id: '11',
    slug: 'minimarket-earth',
    title: 'Minimarket Earth — JSP/Servlets Académico',
    summary:
      'Aplicación web académica: login/roles admin-cliente, catálogo por categorías, carrito compras, registro compras + boleta, panel admin (productos, usuarios, reporte ventas), Bootstrap responsive. Video demo en YouTube. Tomcat 9 WAR.',
    category: 'legacy',
    technologies: [
      'Java 21',
      'JSP',
      'Servlets 4.0',
      'JSTL',
      'MySQL 8',
      'JDBC',
      'Maven',
      'Tomcat 9',
      'Bootstrap',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Arquitectura por capas básica: Servlet (Controller) → DAO → MySQL. Empaquetado WAR (maven-war-plugin). Dependencias: mysql-connector-j 8.3.0, JSTL 1.2, Servlet API 4.0.1 (provided), Lombok 1.18.32 (provided). Java 21 (maven-compiler-plugin release 21). Funcionalidades: login/registro, roles admin/cliente, catálogo categorías (abarrotes, bebidas, licores, limpieza), carrito (agregar, +/-, eliminar), compras + boleta, panel admin (productos, usuarios, reporte ventas), Bootstrap responsive. Script BD en documentacion/BASE DE DATOS MINIMARKEARTH.txt. Video demo: https://youtu.be/MlaJaFk2pY4',
    endpoints: [
      { method: 'GET', path: '/login.jsp', description: 'Login' },
      { method: 'GET', path: '/ClientePaginaPrincipal.jsp', description: 'Home cliente' },
      { method: 'GET', path: '/Productos.jsp', description: 'Categorías productos' },
      { method: 'GET', path: '/listprod', description: 'Admin listado productos' },
      { method: 'GET', path: '/listusu', description: 'Admin listado usuarios' },
      { method: 'GET', path: '/reporteVentas', description: 'Reporte ventas admin' },
    ],
    challenges: [
      'Arquitectura Servlet-DAO-MySQL sin framework moderno',
      'Manejo carrito en HttpSession',
      'JSP + JSTL para renderizado server-side',
      'WAR deployment Tomcat 9',
    ],
    decisions: [
      'JSP/Servlets + JDBC puro para aprendizaje fundamentos Java EE',
      'Maven WAR + Tomcat 9 (estándar académico)',
      'Bootstrap para UI responsive sin framework JS',
      'DAO pattern para abstracción BD',
    ],
    testing: [
      'Video demo funcional en YouTube',
      'Script BD para setup reproducibile',
      'Despliegue manual Eclipse/STS + Tomcat 9',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/MinimarkethEarth-Academico',
    deployedUrl: 'https://youtu.be/MlaJaFk2pY4',
  },

  // ========== PYTHON / IA / LABS ==========
  {
    id: '12',
    slug: 'gestor-tareas-lab',
    title: 'Gestor Tareas Lab — ODD/SDD + Testing (Python)',
    summary:
      'Laboratorio académico con metodología ODD/SDD (Gentle AI + OpenCode). Gestor tareas con prioridades, validaciones exhaustivas, 24 tests base + tests feature (pytest). Vista web hot-reload. Harness personalizado AGENTS.md + Plan B. Artefactos SDD: proposal, spec, tasks.',
    category: 'backend',
    technologies: [
      'Python 3.10+',
      'pytest',
      'Flask',
      'JSON storage',
      'Gentle AI',
      'OpenCode',
      'ODD/SDD',
      'hot-reload',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Módulo único tareas.py con funciones puras (agregar, completar, eliminar, editar, cambiar_prioridad, ordenar_por_prioridad, filtrar_por_prioridad, limpiar_hechas) + validaciones exhaustivas (_validar_titulo, _validar_prioridad, _buscar). Almacenamiento JSON (almacen.py). Vista web Flask (servidor.py) con hot-reload de tareas.py (importlib.reload). 24 tests base + tests feature en test_tareas.py (pytest). Metodología ODD/SDD: TAREA-A.md (bug fix), TAREA-B.md (feature prioridad), mediciones.md, ai-log.md. Harness: AGENTS.md (ODD completo) + plan-b/AGENTS.md (mini-ODD) + sdd/ (proposal, spec, tasks). Gentle AI v5.1.0 + OpenCode 2.4.2.',
    endpoints: [
      { method: 'GET', path: '/', description: 'Vista web lista tareas' },
      { method: 'POST', path: '/agregar', description: 'Agregar tarea' },
      { method: 'POST', path: '/completar', description: 'Completar tarea' },
      { method: 'POST', path: '/eliminar', description: 'Eliminar tarea' },
      { method: 'POST', path: '/editar', description: 'Editar tarea' },
      { method: 'POST', path: '/limpiar', description: 'Limpiar hechas' },
    ],
    challenges: [
      'Metodología ODD: clasificar trabajo pequeño/sustancial, test-first, commit por unidad',
      'SDD: especificar antes de implementar (proposal → spec → tasks)',
      'Hot-reload vista web: importlib.reload(tareas) en cada request',
      'Harness personalizado AGENTS.md para guiar agente IA',
    ],
    decisions: [
      'Funciones puras + lista mutable pasada por referencia (Pythonic)',
      'Validación centralizada (_validar_titulo, _validar_prioridad)',
      'pytest para testing (estándar Python)',
      'Flask minimalista para vista web (sin templates engine complejo)',
      'Gentle AI + OpenCode como harness de agente',
    ],
    testing: [
      '24 tests base cubriendo todas las reglas de docstrings',
      'Tests feature para prioridad (agregar, cambiar, ordenar, filtrar)',
      'Tests almacenamiento JSON (cargar con/sin prioridad → default media)',
      'Ejecución: python -m pytest',
    ],
    repositoryUrl: 'https://github.com/Patric-Axel/gestor-tareas-lab',
  },
  {
    id: '13',
    slug: 'demo-agents-tdd',
    title: 'Demo Agents TDD (Python + Agentes)',
    summary:
      'Demostración de agentes con TDD. Estructura similar a gestor-tareas-lab: AGENTS.md harness, ai-log.md bitácora, tests pytest. Enfoque en desarrollo guiado por tests con agentes.',
    category: 'ai',
    technologies: ['Python', 'pytest', 'AGENTS.md', 'TDD', 'Agentes'],
    status: 'prototype',
    featured: false,
    architecture:
      'Estructura espejo de gestor-tareas-lab: tareas.py, test_tareas.py, servidor.py, almacen.py, AGENTS.md harness, ai-log.md bitácora. Enfoque TDD con agentes: test-first guiado por agente IA. Pendiente inspección código fuente para detalle funcionalidades.',
    endpoints: [],
    challenges: [
      'TDD con agente IA: test primero, implementación después',
      'Harness AGENTS.md para guiar flujo agente',
    ],
    decisions: [
      'Estructura base reutilizable de gestor-tareas-lab',
      'AGENTS.md como contrato agente-humano',
    ],
    testing: ['pytest (tests en test_tareas.py)'],
    repositoryUrl: 'https://github.com/Patric-Axel/demo-agents-tdd',
  },
  {
    id: '14',
    slug: 'eval-gallegos-myapps',
    title: 'Eval Gallegos MyApps (Préstamos + Catálogo)',
    summary:
      'Módulos Python: catalogo.py, prestamos.py, reporte.py + test_prestamos.py. AGENTS.md harness, EVIDENCIAS.md, ai-log.md. Evaluación académica con agentes.',
    category: 'backend',
    technologies: ['Python', 'pytest', 'AGENTS.md', 'Agentes'],
    status: 'prototype',
    featured: false,
    architecture:
      'Módulos funcionales: catalogo.py (1.2KB), prestamos.py (5.4KB), reporte.py (2.8KB) + test_prestamos.py (6.3KB). AGENTS.md harness, EVIDENCIAS.md, ai-log.md (7.7KB). Evaluación académica con desarrollo guiado por agentes. Pendiente inspección lógica de negocio.',
    endpoints: [],
    challenges: [
      'Integración agente IA en flujo evaluación académica',
      'Evidencias documentadas en EVIDENCIAS.md',
    ],
    decisions: ['AGENTS.md harness para control agente', 'ai-log.md para trazabilidad decisiones'],
    testing: ['test_prestamos.py (pytest)'],
    repositoryUrl: 'https://github.com/Patric-Axel/eval-gallegos-myapps',
  },
  {
    id: '15',
    slug: 'demo-ia200-despliegue',
    title: 'Demo IA200 Despliegue (Azure + DevContainer)',
    summary:
      'Entorno de despliegue IA en Azure: DevContainer, apps/, labs/, scripts/, tests/, requirements-dev.txt. Enfoque educativo en despliegue de modelos IA.',
    category: 'ai',
    technologies: ['DevContainer', 'Azure', 'Python', 'Shell', 'IA Deployment'],
    status: 'prototype',
    featured: false,
    architecture:
      'DevContainer (.devcontainer/) para entorno reproducibile. Estructura: apps/ (aplicaciones), labs/ (laboratorios), scripts/ (automatización), tests/ (validación), requirements-dev.txt. Variables en .env.sh.example. Enfoque en despliegue y operación de modelos IA en Azure (AKS, App Service, Container Apps, etc.). Pendiente inspección contenido apps/labs/scripts.',
    endpoints: [],
    challenges: [
      'Entorno DevContainer consistente cross-platform',
      'Despliegue IA en Azure: opciones y trade-offs',
    ],
    decisions: [
      'DevContainer para onboarding cero-config',
      'Estructura apps/labs/scripts para separación concerns',
    ],
    testing: ['tests/ directorio para validaciones'],
    repositoryUrl: 'https://github.com/Patric-Axel/demo-ia200-despliegue',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: Category): Project[] {
  return projects.filter((p) => p.category === category);
}

export function getCategories(): { value: Category; label: string }[] {
  return (Object.keys(categoriesMeta) as Category[]).map((key) => ({
    value: key,
    label: categoriesMeta[key].label,
  }));
}

export function getProjectCardTone(category: Category): string {
  return projectCardTones[category];
}

export function getStatusLabel(status: Status): string {
  return statusMeta[status].label;
}

export function getStatusClass(status: Status): string {
  return statusMeta[status].className;
}

export { categoriesMeta, statusMeta, projectCardTones };
export type { Category, Status };
