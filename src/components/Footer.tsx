import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Code } from 'lucide-react';

const socialLinks = [
  { href: 'https://github.com/Patric-Axel', label: 'GitHub', icon: Github },
  { href: 'https://www.linkedin.com/in/axelad/', label: 'LinkedIn', icon: Linkedin },
  { href: 'mailto:patricaxelgallegosperez@gmail.com', label: 'Email', icon: Mail },
];

const footerNav = [
  { href: '/', label: 'Inicio' },
  { href: '/proyectos', label: 'Proyectos' },
];

export function Footer() {
  return (
    <footer className='border-t border-border bg-muted/50' role='contentinfo'>
      <div className='container-main py-12 lg:py-16'>
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-4'>
          <div className='lg:col-span-2'>
            <Link
              to='/'
              className='flex items-center gap-2 text-xl font-bold tracking-tight text-foreground'
              aria-label='Patric Gallegos Pérez - Inicio'
            >
              <span className='gradient-text'>P</span>
              <span>Patric Gallegos</span>
            </Link>
            <p className='text-body text-muted-foreground mt-4 max-w-xs'>
              Desarrollador full stack enfocado en soluciones con IA y desarrollo asistido por IA,
              con una base sólida en backend.
            </p>
            <div className='mt-6 flex flex-wrap gap-4'>
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-muted-foreground flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground'
                  aria-label={`${label} de Patric Gallegos`}
                >
                  <Icon className='h-4 w-4' aria-hidden='true' />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label='Navegación del pie de página'>
            <h3 className='font-semibold text-foreground'>Navegación</h3>
            <ul className='mt-4 space-y-3'>
              {footerNav.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className='text-body text-muted-foreground transition-colors hover:text-foreground'
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className='font-semibold text-foreground'>Especialidades</h3>
            <ul className='mt-4 space-y-2'>
              {[
                'Java & Spring Boot',
                'Microservicios',
                'SQL & Bases de datos',
                'Azure & Cloud',
              ].map((skill) => (
                <li key={skill} className='text-body text-muted-foreground flex items-center gap-2'>
                  <Code className='h-4 w-4 text-primary/70' aria-hidden='true' />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row'>
          <p className='text-body-sm text-muted-foreground text-center md:text-left'>
            © {new Date().getFullYear()} Patric Gallegos Pérez. Todos los derechos reservados.
          </p>
          <p className='text-body-sm text-muted-foreground text-center md:text-left'>
            Construido con React, TypeScript, Tailwind CSS y Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
