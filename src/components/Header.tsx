import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Briefcase, User, Mail } from 'lucide-react';
import { useState } from 'react';
import { emailHref } from '@/data/profile';

const navItems = [
  { href: '/', label: 'Inicio', icon: User },
  { href: '/proyectos', label: 'Proyectos', icon: Briefcase },
];

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className='glass-dark fixed left-0 right-0 top-0 z-50'>
      <nav className='container-main' aria-label='Navegación principal'>
        <div className='flex h-16 items-center justify-between'>
          <Link
            to='/'
            className='flex items-center gap-2 text-xl font-bold tracking-tight text-foreground'
            aria-label='Patric Gallegos Pérez - Inicio'
          >
            <span className='gradient-text'>P</span>
            <span className='hidden sm:inline'>Patric Gallegos</span>
          </Link>

          <div className='hidden md:flex md:items-center md:gap-8'>
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                to={href}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  location.pathname === href
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-current={location.pathname === href ? 'page' : undefined}
              >
                <Icon className='h-4 w-4' aria-hidden='true' />
                {label}
              </Link>
            ))}
          </div>

          <div className='flex items-center gap-4'>
            <a
              href={emailHref}
              className='text-muted-foreground hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground sm:flex'
              aria-label='Contactar por email'
            >
              <Mail className='h-4 w-4' aria-hidden='true' />
              Contacto
            </a>

            <button
              type='button'
              className='text-muted-foreground rounded-lg p-2 hover:bg-muted hover:text-foreground md:hidden'
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls='mobile-menu'
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id='mobile-menu'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className='overflow-hidden border-t border-border py-4 md:hidden'
            >
              <div className='flex flex-col gap-2'>
                {navItems.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    to={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      location.pathname === href
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                    aria-current={location.pathname === href ? 'page' : undefined}
                  >
                    <Icon className='h-5 w-5' aria-hidden='true' />
                    {label}
                  </Link>
                ))}
                <a
                  href={emailHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className='text-muted-foreground flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium hover:bg-muted hover:text-foreground'
                >
                  <Mail className='h-5 w-5' aria-hidden='true' />
                  Contacto
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
