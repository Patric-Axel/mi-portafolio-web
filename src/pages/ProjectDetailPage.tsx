import { motion } from 'motion/react';
import { TechnologyBadge } from '@/components/TechnologyBadge';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Code,
  Server,
  Database,
  Zap,
  Briefcase,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { RetroGridBackground, ParticlesBackground } from '@/components/backgrounds';

type Category = 'ai' | 'fullstack' | 'backend' | 'microservices';
type Status = 'completed' | 'in_progress' | 'prototype';

interface Project {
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
  demoUrl?: string;
}

const categoriesMeta: Record<Category, { label: string; icon: typeof Code }> = {
  ai: { label: 'IA', icon: Zap },
  fullstack: { label: 'Full Stack', icon: Briefcase },
  backend: { label: 'Backend', icon: Server },
  microservices: { label: 'Microservicios', icon: Database },
};

const statusMeta: Record<Status, { label: string; icon: typeof CheckCircle; className: string }> = {
  completed: {
    label: 'Completado',
    icon: CheckCircle,
    className: 'bg-green-500/15 text-green-500 border-green-500/30',
  },
  in_progress: {
    label: 'En desarrollo',
    icon: Clock,
    className: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/30',
  },
  prototype: {
    label: 'Prototipo',
    icon: AlertCircle,
    className: 'bg-secondary/15 text-secondary border-secondary/30',
  },
};

const mockProjects: Record<string, Project> = {
  alicia: {
    id: '1',
    slug: 'alicia',
    title: 'Alicia',
    summary:
      'Asistente inteligente con arquitectura basada en eventos y procesamiento de lenguaje natural para automatización de tareas.',
    category: 'ai',
    technologies: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'Docker', 'Redis', 'OpenAI API'],
    status: 'prototype',
    featured: true,
    architecture:
      'Arquitectura modular basada en eventos. El núcleo es un orquestador que coordina agentes especializados (planificación, ejecución, memoria). Cada agente es un servicio independiente que se comunica via message broker. Los datos se persisten en PostgreSQL con caché en Redis. La API expone endpoints REST y WebSocket para streaming de respuestas.',
    endpoints: [
      {
        method: 'POST',
        path: '/api/v1/chat',
        description: 'Iniciar conversación con el asistente',
      },
      {
        method: 'POST',
        path: '/api/v1/chat/{session_id}/message',
        description: 'Enviar mensaje en sesión existente',
      },
      {
        method: 'GET',
        path: '/api/v1/chat/{session_id}/history',
        description: 'Obtener historial de conversación',
      },
      {
        method: 'WS',
        path: '/api/v1/chat/{session_id}/stream',
        description: 'Streaming de respuestas en tiempo real',
      },
    ],
    challenges: [
      'Gestión de contexto largo en conversaciones multi-turno',
      'Latencia de modelos LLM en streaming',
      'Persistencia eficiente de embeddings vectoriales',
    ],
    decisions: [
      'FastAPI por rendimiento asíncrono nativo y validación automática',
      'LangChain para orquestación de agentes y cadenas de razonamiento',
      'PostgreSQL + pgvector para almacenamiento y búsqueda semántica',
      'Arquitectura basada en eventos para desacoplar agentes',
    ],
    testing: [
      'Pruebas unitarias con pytest (cobertura >85%)',
      'Pruebas de integración con Testcontainers',
      'Evaluación automática de calidad de respuestas (RAGAS)',
      'Pruebas de carga con Locust (100 usuarios concurrentes)',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/alicia',
    demoUrl: undefined,
  },
  minimarket: {
    id: '2',
    slug: 'minimarket',
    title: 'Minimarket',
    summary:
      'Sistema de gestión de inventario y punto de venta con autenticación JWT, roles y flujo de compras completo.',
    category: 'fullstack',
    technologies: [
      'Java 21',
      'Spring Boot 3',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'MySQL',
      'JWT',
      'Docker',
    ],
    status: 'in_progress',
    featured: true,
    architecture:
      'Arquitectura monolítica modular (Modulith) con separación clara por dominios: Auth, Catalog, Sales, Inventory, Users. Backend expone API REST documentada con OpenAPI. Frontend en React con React Router, TanStack Query para server state, y React Hook Form para formularios. Base de datos MySQL con Flyway para migraciones. Despliegue con Docker Compose en desarrollo y Kubernetes en producción.',
    endpoints: [
      {
        method: 'POST',
        path: '/api/v1/auth/login',
        description: 'Autenticación y obtención de JWT',
      },
      { method: 'POST', path: '/api/v1/auth/register', description: 'Registro de nuevo usuario' },
      {
        method: 'GET',
        path: '/api/v1/products',
        description: 'Listado paginado de productos con filtros',
      },
      { method: 'POST', path: '/api/v1/sales', description: 'Crear nueva venta (punto de venta)' },
      { method: 'GET', path: '/api/v1/inventory/stock', description: 'Consultar stock actual' },
      {
        method: 'PUT',
        path: '/api/v1/inventory/stock/{productId}',
        description: 'Ajustar stock (entrada/salida)',
      },
    ],
    challenges: [
      'Consistencia transaccional en ventas concurrentes',
      'Gestión de estado optimista en frontend',
      'Seguridad JWT con refresh tokens rotativos',
    ],
    decisions: [
      'Spring Boot 3 + Java 21 para rendimiento y virtual threads',
      'Modulith para mantener simplicidad operativa con modularidad',
      'TanStack Query para cacheo y sincronización de server state',
      'Tailwind CSS para diseño consistente y mantenimiento bajo',
    ],
    testing: [
      'Pruebas unitarias con JUnit 5 + Mockito (cobertura >80%)',
      'Pruebas de integración con @SpringBootTest + Testcontainers',
      'Pruebas de contrato con Pact (consumer-driven contracts)',
      'Pruebas E2E con Playwright (flujos críticos de venta)',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/minimarket',
    demoUrl: undefined,
  },
  'api-gateway': {
    id: '3',
    slug: 'api-gateway',
    title: 'API Gateway',
    summary:
      'Gateway de API con rate limiting, autenticación centralizada y enrutamiento dinámico para ecosistema de microservicios.',
    category: 'microservices',
    technologies: ['Java', 'Spring Cloud Gateway', 'Redis', 'OAuth2', 'Kubernetes', 'Resilience4j'],
    status: 'completed',
    featured: false,
    architecture:
      'Spring Cloud Gateway como edge service. Filtros globales para autenticación (validación JWT con JWKS), rate limiting distribuido con Redis (token bucket), circuit breaker con Resilience4j, y logging estructurado con correlation IDs. Configuración dinámica via Spring Cloud Config. Despliegue en Kubernetes con HPA basado en CPU/memoria y latencia P99.',
    endpoints: [
      { method: 'ANY', path: '/api/**', description: 'Proxy hacia microservicios internos' },
      { method: 'GET', path: '/actuator/health', description: 'Health check para Kubernetes' },
      { method: 'GET', path: '/actuator/gateway/routes', description: 'Listado de rutas activas' },
    ],
    challenges: [
      'Latencia añadida por el gateway (<10ms P99)',
      'Propagación de headers de trazabilidad (W3C Trace Context)',
      'Rate limiting consistente en cluster multi-instancia',
    ],
    decisions: [
      'Spring Cloud Gateway por integración nativa con ecosistema Spring',
      'Redis para rate limiting distribuido y session affinity',
      'Resilience4j para circuit breaker y retry policies',
      'OpenTelemetry para trazabilidad distribuida',
    ],
    testing: [
      'Pruebas de contrato con Spring Cloud Contract',
      'Pruebas de caos con Chaos Mesh (latencia, fallos)',
      'Pruebas de carga con k6 (10k RPS sostenidos)',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/api-gateway',
    demoUrl: undefined,
  },
  'user-service': {
    id: '4',
    slug: 'user-service',
    title: 'User Service',
    summary: 'Microservicio de gestión de usuarios con CQRS, Event Sourcing y pruebas de contrato.',
    category: 'microservices',
    technologies: ['Java', 'Spring Boot', 'Axon Framework', 'PostgreSQL', 'Kafka', 'Docker'],
    status: 'completed',
    featured: false,
    architecture:
      'CQRS completo con Axon Framework. Command side: agregados de usuario con validación de invariantes. Query side: proyecciones optimizadas para lectura (perfiles, listados). Event Store en PostgreSQL para auditoría completa. Eventos publicados a Kafka para sincronización con otros servicios (notificaciones, analytics). Snapshots periódicos para rendimiento de reconstrucción.',
    endpoints: [
      { method: 'POST', path: '/api/v1/users', description: 'Crear usuario (comando)' },
      { method: 'PUT', path: '/api/v1/users/{id}', description: 'Actualizar perfil (comando)' },
      { method: 'DELETE', path: '/api/v1/users/{id}', description: 'Desactivar usuario (comando)' },
      { method: 'GET', path: '/api/v1/users/{id}', description: 'Obtener perfil (query)' },
      { method: 'GET', path: '/api/v1/users', description: 'Listar usuarios con filtros (query)' },
    ],
    challenges: [
      'Consistencia eventual entre command y query side',
      'Gestión de snapshots y reconstrucción de agregados',
      'Idempotencia en comandos reintentados',
    ],
    decisions: [
      'Axon Framework para CQRS/Event Sourcing nativo',
      'Kafka como event bus duradero y ordenado',
      'Outbox pattern para publicación transaccional de eventos',
    ],
    testing: [
      'Pruebas de agregados con Axon Test Fixtures',
      'Pruebas de proyecciones con Testcontainers',
      'Pruebas de contrato con Pact',
      'Verificación de idempotencia automatizada',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/user-service',
    demoUrl: undefined,
  },
  'notification-service': {
    id: '5',
    slug: 'notification-service',
    title: 'Notification Service',
    summary:
      'Servicio de notificaciones multicanal (email, push, SMS) con plantillas y cola de prioridad.',
    category: 'backend',
    technologies: [
      'Java',
      'Spring Boot',
      'RabbitMQ',
      'Thymeleaf',
      'Twilio',
      'SendGrid',
      'Firebase',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Arquitectura orientada a eventos. Consume eventos de dominio via RabbitMQ. Procesadores por canal (email, SMS, push) con retry exponencial y dead letter queue. Plantillas con Thymeleaf (email) y variables dinámicas. Cola de prioridad para notificaciones críticas (alertas, OTP). Métricas de entrega y apertura expuestas via Micrometer/Prometheus.',
    endpoints: [
      { method: 'POST', path: '/api/v1/notifications', description: 'Enviar notificación (async)' },
      {
        method: 'GET',
        path: '/api/v1/notifications/{id}/status',
        description: 'Estado de entrega',
      },
      { method: 'GET', path: '/api/v1/templates', description: 'Listar plantillas disponibles' },
      { method: 'POST', path: '/api/v1/templates', description: 'Crear plantilla' },
    ],
    challenges: [
      'Entrega garantizada con reintentos y DLQ',
      'Gestión de proveedores múltiples con fallback',
      'Plantillas versionadas y testeables',
    ],
    decisions: [
      'RabbitMQ para mensajería confiable con TTL y DLX',
      'Thymeleaf para plantillas de email type-safe',
      'Patrón Strategy para proveedores de canal intercambiables',
    ],
    testing: [
      'Pruebas unitarias de procesadores con Mockito',
      'Pruebas de integración con RabbitMQ embebido',
      'Pruebas de plantillas con renderizado real',
      'Pruebas de carga de cola con 50k msg/min',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/notification-service',
    demoUrl: undefined,
  },
  'inventory-api': {
    id: '6',
    slug: 'inventory-api',
    title: 'Inventory API',
    summary:
      'API RESTful para gestión de inventario con validación robusta, paginación y documentación OpenAPI.',
    category: 'backend',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate Validator',
      'Swagger',
      'MapStruct',
      'Liquibase',
    ],
    status: 'completed',
    featured: false,
    architecture:
      'Arquitectura en capas (Controller → Service → Repository) con DTOs separados. Validación en capa de entrada con Bean Validation + validaciones personalizadas. MapStruct para mapeo entidad↔DTO. Liquibase para migraciones versionadas. OpenAPI 3 generado automáticamente con springdoc. Paginación cursor-based para listas grandes. Auditoría con Spring Data JPA Auditing.',
    endpoints: [
      { method: 'POST', path: '/api/v1/products', description: 'Crear producto' },
      {
        method: 'GET',
        path: '/api/v1/products',
        description: 'Listar productos (paginado, filtros)',
      },
      { method: 'GET', path: '/api/v1/products/{id}', description: 'Obtener producto' },
      { method: 'PUT', path: '/api/v1/products/{id}', description: 'Actualizar producto' },
      {
        method: 'DELETE',
        path: '/api/v1/products/{id}',
        description: 'Eliminar producto (soft delete)',
      },
      {
        method: 'POST',
        path: '/api/v1/stock/movements',
        description: 'Registrar movimiento de stock',
      },
      { method: 'GET', path: '/api/v1/stock/report', description: 'Reporte de stock bajo' },
    ],
    challenges: [
      'Validaciones de negocio cross-field (stock mínimo, unicidad SKU)',
      'Concurrencia optimista en movimientos de stock',
      'Documentación OpenAPI siempre sincronizada',
    ],
    decisions: [
      'MapStruct para mapeo type-safe y performante',
      'Liquibase para control de versiones de esquema',
      'springdoc-openapi para generación automática de spec',
    ],
    testing: [
      'Pruebas unitarias de servicios (cobertura >90%)',
      'Pruebas de repositorios con @DataJpaTest',
      'Pruebas de controladores con MockMvc',
      'Pruebas de validación con parámetros inválidos',
    ],
    repositoryUrl: 'https://github.com/patricgallegos/inventory-api',
    demoUrl: undefined,
  },
};

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? mockProjects[slug] : null;

  if (!project) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='flex min-h-[70vh] items-center justify-center pt-16'
      >
        <div className='px-4 text-center'>
          <AlertCircle
            className='text-muted-foreground/50 mx-auto mb-4 h-16 w-16'
            aria-hidden='true'
          />
          <h1 className='heading-lg mb-2'>Proyecto no encontrado</h1>
          <p className='text-body text-muted-foreground mb-6'>El proyecto solicitado no existe.</p>
          <Link to='/proyectos' className='btn-primary inline-flex'>
            <ArrowLeft className='mr-2 h-4 w-4' aria-hidden='true' />
            Volver a proyectos
          </Link>
        </div>
      </motion.div>
    );
  }

  const categoryMeta = categoriesMeta[project.category];
  const status = statusMeta[project.status];
  const CategoryIcon = categoryMeta.icon;
  const StatusIcon = status.icon;

  return (
    <div className='min-h-screen pt-16'>
      <RetroGridBackground
        angle={70}
        cellSize={80}
        opacity={0.25}
        lightLineColor='#3B82F6'
        darkLineColor='#8B5CF6'
      />
      <ParticlesBackground
        particleCount={80}
        particleSpread={15}
        speed={0.06}
        particleColors={['#3B82F6', '#8B5CF6', '#ffffff']}
        moveParticlesOnHover={true}
        particleHoverFactor={0.6}
        particleBaseSize={0.6}
        sizeRandomness={0.4}
        cameraDistance={30}
        disableRotation={true}
        shape='circle'
        glow={0.2}
        twinkle={0.15}
        connections={false}
        clickBurst={false}
        intro={true}
        opacity={0.4}
      />
      <section className='section-sm' aria-labelledby='project-title'>
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to='/proyectos'
              className='text-body text-muted-foreground mb-6 inline-flex items-center gap-2 hover:text-foreground'
            >
              <ArrowLeft className='h-4 w-4' aria-hidden='true' />
              Volver
            </Link>
            <div className='mb-4 flex items-center gap-3'>
              <CategoryIcon className='h-5 w-5 text-primary' aria-hidden='true' />
              <span className='tag-primary'>{categoryMeta.label}</span>
              <StatusIcon className='h-4 w-4' aria-hidden='true' />
              <span className={`tag ${status.className}`}>{status.label}</span>
            </div>
            <h1 id='project-title' className='heading-xl mb-4'>
              {project.title}
            </h1>
            <p className='text-body-lg text-muted-foreground max-w-3xl'>{project.summary}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className='mt-6 flex flex-wrap gap-4'
          >
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-outline group'
              >
                <Github className='mr-2 h-4 w-4' aria-hidden='true' />
                Repositorio
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-primary group'
              >
                Demo
                <ExternalLink className='ml-2 h-4 w-4' aria-hidden='true' />
              </a>
            )}
          </motion.div>
        </div>
      </section>

      <section className='section' aria-labelledby='tech-title'>
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id='tech-title' className='heading-lg mb-6'>
              Tecnologías
            </h2>
            <div className='flex flex-wrap gap-2'>
              {project.technologies.map((tech) => (
                <TechnologyBadge key={tech} name={tech} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {project.architecture && (
        <section className='section bg-muted/30' aria-labelledby='arch-title'>
          <div className='container-main'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 id='arch-title' className='heading-lg mb-6'>
                Arquitectura
              </h2>
              <div className='prose prose-invert max-w-none'>
                <p className='text-body text-muted-foreground whitespace-pre-wrap'>
                  {project.architecture}
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {project.endpoints && project.endpoints.length > 0 && (
        <section className='section' aria-labelledby='endpoints-title'>
          <div className='container-main'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 id='endpoints-title' className='heading-lg mb-6'>
                Endpoints principales
              </h2>
              <div className='overflow-x-auto'>
                <table className='w-full text-sm' role='table'>
                  <thead>
                    <tr className='border-b border-border'>
                      <th className='px-4 py-3 text-left font-medium text-foreground'>Método</th>
                      <th className='px-4 py-3 text-left font-medium text-foreground'>Ruta</th>
                      <th className='px-4 py-3 text-left font-medium text-foreground'>
                        Descripción
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.endpoints.map((ep, i) => (
                      <tr key={i} className='border-b border-border/50 hover:bg-muted/50'>
                        <td className='px-4 py-3 font-mono font-medium text-primary'>
                          <span
                            className={`inline-block rounded px-2 py-0.5 text-xs ${
                              ep.method === 'GET'
                                ? 'bg-blue-500/15 text-blue-500'
                                : ep.method === 'POST'
                                  ? 'bg-green-500/15 text-green-500'
                                  : ep.method === 'PUT'
                                    ? 'bg-yellow-500/15 text-yellow-500'
                                    : ep.method === 'DELETE'
                                      ? 'bg-red-500/15 text-red-500'
                                      : 'bg-purple-500/15 text-purple-500'
                            }`}
                          >
                            {ep.method}
                          </span>
                        </td>
                        <td className='px-4 py-3 font-mono text-foreground'>{ep.path}</td>
                        <td className='text-muted-foreground px-4 py-3'>{ep.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <div className='container-main'>
        <div className='grid gap-8 lg:grid-cols-3'>
          {project.challenges && project.challenges.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              aria-labelledby='challenges-title'
            >
              <h3 id='challenges-title' className='heading-md mb-4 flex items-center gap-2'>
                <AlertCircle className='h-5 w-5 text-yellow-500' aria-hidden='true' />
                Retos técnicos
              </h3>
              <ul className='space-y-3'>
                {project.challenges.map((challenge, i) => (
                  <li key={i} className='text-body text-muted-foreground flex gap-3'>
                    <span
                      className='mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-yellow-500'
                      aria-hidden='true'
                    />
                    {challenge}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {project.decisions && project.decisions.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              aria-labelledby='decisions-title'
            >
              <h3 id='decisions-title' className='heading-md mb-4 flex items-center gap-2'>
                <CheckCircle className='h-5 w-5 text-green-500' aria-hidden='true' />
                Decisiones de arquitectura
              </h3>
              <ul className='space-y-3'>
                {project.decisions.map((decision, i) => (
                  <li key={i} className='text-body text-muted-foreground flex gap-3'>
                    <span
                      className='mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-green-500'
                      aria-hidden='true'
                    />
                    {decision}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {project.testing && project.testing.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              aria-labelledby='testing-title'
            >
              <h3 id='testing-title' className='heading-md mb-4 flex items-center gap-2'>
                <Code className='h-5 w-5 text-blue-500' aria-hidden='true' />
                Pruebas y calidad
              </h3>
              <ul className='space-y-3'>
                {project.testing.map((test, i) => (
                  <li key={i} className='text-body text-muted-foreground flex gap-3'>
                    <span
                      className='mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500'
                      aria-hidden='true'
                    />
                    {test}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}
        </div>
      </div>
    </div>
  );
}
