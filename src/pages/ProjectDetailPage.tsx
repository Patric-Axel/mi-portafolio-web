import { motion } from 'motion/react';
import { TechnologyBadge } from '@/components/TechnologyBadge';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, Code, CheckCircle, AlertCircle, Monitor } from 'lucide-react';
import { RetroGridBackground, ParticlesBackground } from '@/components/backgrounds';
import { getProjectBySlug, categoriesMeta, getStatusClass, getStatusLabel } from '@/data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : null;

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
  const statusClass = getStatusClass(project.status);
  const statusLabel = getStatusLabel(project.status);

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
              <Code className='h-5 w-5 text-primary' aria-hidden='true' />
              <span className='tag-primary'>{categoryMeta.label}</span>
              <AlertCircle className='h-4 w-4' aria-hidden='true' />
              <span className={`tag ${statusClass}`}>{statusLabel}</span>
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
            {project.deployedUrl && (
              <a
                href={project.deployedUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-primary group'
              >
                <Monitor className='mr-2 h-4 w-4' aria-hidden='true' />
                Ver Demo
              </a>
            )}
          </motion.div>
        </div>
      </section>

      {/* Preview Images Gallery */}
      {(project.previewImages?.main || project.previewImage) && (
        <section className='section' aria-labelledby='preview-title'>
          <div className='container-main'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 id='preview-title' className='heading-lg mb-6'>
                Vista previa
              </h2>
              <div className='grid gap-4 md:grid-cols-3'>
                {project.previewImages?.login && (
                  <figure className='relative aspect-video overflow-hidden rounded-lg border border-border'>
                    <img
                      src={project.previewImages.login}
                      alt='Pantalla de login'
                      className='h-full w-full object-cover'
                      loading='lazy'
                    />
                    <figcaption className='absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-sm text-white'>
                      Pantalla de login
                    </figcaption>
                  </figure>
                )}
                {project.previewImages?.reception && (
                  <figure className='relative aspect-video overflow-hidden rounded-lg border border-border'>
                    <img
                      src={project.previewImages.reception}
                      alt='Panel de recepción'
                      className='h-full w-full object-cover'
                      loading='lazy'
                    />
                    <figcaption className='absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-sm text-white'>
                      Panel de recepción
                    </figcaption>
                  </figure>
                )}
                {project.previewImages?.chat && (
                  <figure className='relative aspect-video overflow-hidden rounded-lg border border-border'>
                    <img
                      src={project.previewImages.chat}
                      alt='Chat del paciente con Alicia'
                      className='h-full w-full object-cover'
                      loading='lazy'
                    />
                    <figcaption className='absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-sm text-white'>
                      Chat del paciente (vista principal)
                    </figcaption>
                  </figure>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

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
                                    : ep.method === 'PATCH'
                                      ? 'bg-purple-500/15 text-purple-500'
                                      : ep.method === 'DELETE'
                                        ? 'bg-red-500/15 text-red-500'
                                        : ep.method === 'ANY'
                                          ? 'bg-gray-500/15 text-gray-500'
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
