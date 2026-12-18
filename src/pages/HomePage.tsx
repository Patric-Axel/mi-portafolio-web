import { motion } from 'motion/react';
import { ArrowRight, Download, Code, Server, Database, Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GalaxyBackground, DarkVeilBackground, AuroraBackground } from '@/components/backgrounds';
import { TechnologyBadge } from '@/components/TechnologyBadge';
import {
  getFeaturedProjects,
  categoriesMeta,
  getProjectCardTone,
  getStatusClass,
  getStatusLabel,
} from '@/data/projects';

const techStack = [
  { name: 'Java', icon: Code, color: 'text-orange-500' },
  { name: 'Spring Boot', icon: Code, color: 'text-green-600' },
  { name: 'Microservicios', icon: Server, color: 'text-blue-500' },
  { name: 'SQL', icon: Database, color: 'text-blue-600' },
  { name: 'Azure', icon: Cloud, color: 'text-blue-700' },
];

export function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className='min-h-screen'>
      <section className='relative flex min-h-[90vh] items-center' aria-labelledby='hero-title'>
        <div className='absolute inset-0' aria-hidden='true'>
          <GalaxyBackground
            starColors={['#3B82F6', '#8B5CF6', '#ffffff', '#60A5FA']}
            density={1.2}
            starSpeed={0.4}
            glowIntensity={0.4}
            layers={5}
            mouseRepulsion={true}
            repulsionStrength={1.5}
            clickWarp={true}
            intro={true}
            opacity={0.8}
          />
        </div>
        <div className='container-main relative z-10'>
          <div className='max-w-3xl'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className='mb-4 font-medium tracking-wide text-cyan-300'>
                Full Stack Developer <span className='text-slate-500'>·</span>{' '}
                <span className='text-emerald-300'>AI Solutions</span>
              </p>
              <h1 id='hero-title' className='heading-xl mb-6 text-balance text-foreground'>
                Construyo sistemas <span className='gradient-text'>escalables y mantenibles</span>{' '}
                con Java y la nube
              </h1>
              <p className='text-body-lg text-muted-foreground mb-8 max-w-xl'>
                Desarrollo soluciones full stack y con inteligencia artificial, apoyándome en
                herramientas de IA durante el proceso y validando cada resultado con criterio
                técnico.
              </p>
              <div className='flex flex-wrap gap-4'>
                <Link to='/proyectos' className='btn-primary group'>
                  Explorar proyectos
                  <ArrowRight
                    className='h-4 w-4 transition-transform group-hover:translate-x-1'
                    aria-hidden='true'
                  />
                </Link>
                <a
                  href='/cv/CV_Patric_Gallegos_Optimizado.pdf'
                  className='btn-outline group'
                  download
                  aria-label='Descargar CV'
                >
                  <Download className='mr-2 h-4 w-4' aria-hidden='true' />
                  Descargar CV
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className='mt-16 flex flex-wrap items-center gap-3'
              role='list'
              aria-label='Tecnologías principales'
            >
              {techStack.map(({ name, icon: Icon, color }, index) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 + index * 0.05 }}
                  className='flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm font-medium'
                  role='listitem'
                >
                  <Icon className={`h-4 w-4 ${color}`} aria-hidden='true' />
                  {name}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className='section' aria-labelledby='about-title'>
        <DarkVeilBackground
          color='#3B82F6'
          speed={0.4}
          scale={1.2}
          flow={0.8}
          warp={0.3}
          glow={0.3}
          grain={0.02}
          quality={0.4}
          mouseInteraction={true}
          mouseStrength={0.8}
          intro={true}
          opacity={0.6}
        />
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id='about-title' className='heading-lg mb-12 text-center'>
              Sobre mí
            </h2>
            <div className='mx-auto max-w-3xl text-center'>
              <p className='text-body-lg text-muted-foreground mb-6'>
                Formación técnica en Cibertec con experiencia en soporte TI y transición activa
                hacia desarrollo backend. Apasionado por la arquitectura de software, las buenas
                prácticas de ingeniería y el aprendizaje continuo.
              </p>
              <p className='text-body text-muted-foreground mb-6'>
                Experiencia en{' '}
                <strong className='text-foreground'>
                  integración de IA en desarrollo de software
                </strong>
                : diseño e implementación de agentes inteligentes con modelos LLM según necesidad
                del proyecto, uso de{' '}
                <strong className='text-foreground'>Microsoft Azure AI Foundry</strong> y servicios
                de IA (Azure OpenAI, Prompt Flow, <strong className='text-foreground'>RAG</strong>)
                para orquestación, evaluación y despliegue de soluciones basadas en modelos
                generativos.
              </p>
              <p className='text-body text-muted-foreground'>
                Conocimiento consolidado en <strong className='text-foreground'>Spring Boot</strong>
                , arquitectura de microservicios, bases de datos relacionales y servicios en la nube
                de Azure. Busco oportunidades para aportar valor en equipos de ingeniería que
                valoren la calidad del código, la automatización y la entrega continua.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className='section bg-muted/30' aria-labelledby='projects-preview-title'>
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className='mb-12 flex items-center justify-between'>
              <h2 id='projects-preview-title' className='heading-lg'>
                Proyectos destacados
              </h2>
              <Link to='/proyectos' className='link group'>
                Ver todos
                <ArrowRight
                  className='inline h-4 w-4 transition-transform group-hover:translate-x-1'
                  aria-hidden='true'
                />
              </Link>
            </div>
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {featuredProjects.map((project, index) => {
                const categoryMeta = categoriesMeta[project.category];
                const statusClass = getStatusClass(project.status);
                const statusLabel = getStatusLabel(project.status);
                const cardTone = getProjectCardTone(project.category);

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                    className={`card-interactive group ${cardTone}`}
                  >
                    {project.previewImage && (
                      <Link
                        to={`/proyectos/${project.slug}`}
                        className='relative mb-4 block aspect-video overflow-hidden rounded-lg'
                      >
                        <img
                          src={project.previewImage}
                          alt={`Preview de ${project.title}`}
                          className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                          loading='lazy'
                        />
                      </Link>
                    )}
                    <div className='mb-3 flex items-center gap-2'>
                      <span className='tag-primary'>{categoryMeta.label}</span>
                      <span className={`tag ${statusClass}`}>{statusLabel}</span>
                    </div>
                    <Link to={`/proyectos/${project.slug}`} className='block'>
                      <h3 className='heading-sm mb-2 transition-colors group-hover:text-primary'>
                        {project.title}
                      </h3>
                      <p className='text-body text-muted-foreground mb-4'>{project.summary}</p>
                    </Link>
                    <div className='flex flex-wrap gap-2'>
                      {project.technologies.slice(0, 4).map((tech) => (
                        <TechnologyBadge key={tech} name={tech} />
                      ))}
                      {project.technologies.length > 4 && (
                        <span className='tag text-muted-foreground'>
                          +{project.technologies.length - 4} más
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className='section' aria-labelledby='contact-title'>
        <AuroraBackground
          colorStops={['#3B82F6', '#8B5CF6', '#3B82F6']}
          amplitude={0.8}
          blend={0.4}
          speed={0.8}
          height={0.5}
          scale={1.2}
          glow={0.5}
          brightness={1}
          layers={2}
          direction='bottom'
          mouseInteraction={true}
          intro={true}
          opacity={0.7}
        />
        <div className='container-main'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className='mx-auto max-w-xl text-center'
          >
            <h2 id='contact-title' className='heading-lg mb-4'>
              ¿Hablamos?
            </h2>
            <p className='text-body text-muted-foreground mb-8'>
              Estoy abierto a oportunidades de colaboración, charlas técnicas o simplemente a
              conectar con otros desarrolladores.
            </p>
            <div className='flex flex-col items-center justify-center gap-4 sm:flex-row'>
              <a
                href='mailto:patricaxelgallegosperez@gmail.com'
                className='btn-primary w-full sm:w-auto'
              >
                Enviar email
                <ArrowRight className='h-4 w-4' aria-hidden='true' />
              </a>
              <a
                href='https://www.linkedin.com/in/axelad/'
                target='_blank'
                rel='noopener noreferrer'
                className='btn-outline w-full sm:w-auto'
              >
                LinkedIn
              </a>
              <a
                href='https://github.com/Patric-Axel'
                target='_blank'
                rel='noopener noreferrer'
                className='btn-outline w-full sm:w-auto'
              >
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
