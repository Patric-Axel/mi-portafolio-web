import { motion } from 'motion/react';
import { Filter, ChevronDown, Briefcase, Server, Database, Zap } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedGridBackground, ParticlesBackground } from '@/components/backgrounds';
import { TechnologyBadge } from '@/components/TechnologyBadge';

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
}

const categories: { value: Category; label: string; icon: typeof Zap }[] = [
  { value: 'ai', label: 'IA', icon: Zap },
  { value: 'fullstack', label: 'Full Stack', icon: Briefcase },
  { value: 'backend', label: 'Backend', icon: Server },
  { value: 'microservices', label: 'Microservicios', icon: Database },
];

const statusLabels: Record<Status, { label: string; className: string }> = {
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
};

const mockProjects: Project[] = [
  {
    id: '1',
    slug: 'alicia',
    title: 'Alicia',
    summary:
      'Asistente inteligente con arquitectura basada en eventos y procesamiento de lenguaje natural.',
    category: 'ai',
    technologies: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'Docker'],
    status: 'prototype',
    featured: true,
  },
  {
    id: '2',
    slug: 'minimarket',
    title: 'Minimarket',
    summary:
      'Sistema de gestión de inventario y punto de venta con autenticación JWT y flujo de compras completo.',
    category: 'fullstack',
    technologies: ['Java', 'Spring Boot', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
    status: 'in_progress',
    featured: true,
  },
  {
    id: '3',
    slug: 'api-gateway',
    title: 'API Gateway',
    summary:
      'Gateway de API con rate limiting, autenticación centralizada y enrutamiento dinámico.',
    category: 'microservices',
    technologies: ['Java', 'Spring Cloud Gateway', 'Redis', 'OAuth2', 'Kubernetes'],
    status: 'completed',
    featured: false,
  },
  {
    id: '4',
    slug: 'user-service',
    title: 'User Service',
    summary: 'Microservicio de gestión de usuarios con CQRS, Event Sourcing y pruebas de contrato.',
    category: 'microservices',
    technologies: ['Java', 'Spring Boot', 'Axon Framework', 'PostgreSQL', 'Kafka'],
    status: 'completed',
    featured: false,
  },
  {
    id: '5',
    slug: 'notification-service',
    title: 'Notification Service',
    summary:
      'Servicio de notificaciones multicanal (email, push, SMS) con plantillas y cola de prioridad.',
    category: 'backend',
    technologies: ['Java', 'Spring Boot', 'RabbitMQ', 'Thymeleaf', 'Twilio', 'SendGrid'],
    status: 'completed',
    featured: false,
  },
  {
    id: '6',
    slug: 'inventory-api',
    title: 'Inventory API',
    summary:
      'API RESTful para gestión de inventario con validación robusta, paginación y documentación OpenAPI.',
    category: 'backend',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate Validator', 'Swagger'],
    status: 'completed',
    featured: false,
  },
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const otherProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <div className='min-h-screen pt-16'>
      <AnimatedGridBackground
        width={60}
        height={60}
        numSquares={80}
        maxOpacity={0.15}
        duration={6}
        repeatDelay={1}
        strokeDasharray={2}
      />
      <ParticlesBackground
        particleCount={150}
        particleSpread={12}
        speed={0.08}
        particleColors={['#3B82F6', '#8B5CF6', '#ffffff', '#60A5FA']}
        moveParticlesOnHover={true}
        particleHoverFactor={0.8}
        particleBaseSize={0.8}
        sizeRandomness={0.5}
        cameraDistance={25}
        disableRotation={false}
        shape='circle'
        glow={0.3}
        twinkle={0.2}
        connections={false}
        clickBurst={true}
        intro={true}
        opacity={0.6}
      />
      <section className='section-sm' aria-labelledby='projects-title'>
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 id='projects-title' className='heading-xl mb-4'>
              Proyectos
            </h1>
            <p className='text-body-lg text-muted-foreground max-w-2xl'>
              Catálogo de proyectos que demuestran experiencia en backend, microservicios,
              arquitectura de software y desarrollo full stack.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className='mt-8'
          >
            <div className='flex flex-col gap-4 sm:flex-row'>
              <div className='relative flex-1'>
                <Filter
                  className='text-muted-foreground absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2'
                  aria-hidden='true'
                />
                <input
                  type='search'
                  placeholder='Buscar por título, descripción o tecnología...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='input pl-12'
                  aria-label='Filtrar proyectos'
                />
              </div>
              <div className='relative'>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as Category | 'all')}
                  className='input cursor-pointer appearance-none pr-10'
                  aria-label='Filtrar por categoría'
                >
                  <option value='all'>Todas las categorías</option>
                  {categories.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className='text-muted-foreground pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2'
                  aria-hidden='true'
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className='section' aria-labelledby='featured-projects-title'>
        <div className='container-main'>
          {featuredProjects.length > 0 && (
            <>
              <h2 id='featured-projects-title' className='heading-lg mb-8'>
                Destacados
              </h2>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='grid gap-6 sm:grid-cols-2 lg:grid-cols-2'
              >
                {featuredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </motion.div>
            </>
          )}

          <h2 id='all-projects-title' className='heading-lg mb-8 mt-12'>
            {selectedCategory !== 'all'
              ? categories.find((c) => c.value === selectedCategory)?.label
              : 'Todos los proyectos'}
            {filteredProjects.length === 0 && ' — Sin resultados'}
          </h2>

          {otherProjects.length === 0 && filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='py-16 text-center'
            >
              <Filter
                className='text-muted-foreground/50 mx-auto mb-4 h-12 w-12'
                aria-hidden='true'
              />
              <h3 className='heading-md mb-2'>No se encontraron proyectos</h3>
              <p className='text-body text-muted-foreground'>
                Intenta ajustar los filtros o la búsqueda.
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
            >
              {otherProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const status = statusLabels[project.status];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      className={`card-interactive group ${projectCardTones[project.category]}`}
    >
      <div className='mb-3 flex items-center gap-2'>
        <span className='tag-primary'>
          {categories.find((c) => c.value === project.category)?.label}
        </span>
        <span className={`tag ${status.className}`}>{status.label}</span>
      </div>
      <Link to={`/proyectos/${project.slug}`} className='block'>
        <h3 className='heading-sm mb-2 transition-colors group-hover:text-primary'>
          {project.title}
        </h3>
        <p className='text-body text-muted-foreground mb-4 line-clamp-2'>{project.summary}</p>
      </Link>
      <div className='flex flex-wrap gap-2'>
        {project.technologies.slice(0, 5).map((tech) => (
          <TechnologyBadge key={tech} name={tech} />
        ))}
        {project.technologies.length > 5 && (
          <span className='tag text-muted-foreground'>+{project.technologies.length - 5} más</span>
        )}
      </div>
    </motion.article>
  );
}
