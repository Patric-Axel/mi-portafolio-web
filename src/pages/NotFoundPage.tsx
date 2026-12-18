import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home, Search, FileQuestion } from 'lucide-react';
import { emailHref } from '@/data/profile';

export function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className='flex min-h-[70vh] items-center justify-center px-4 pt-16'
    >
      <div className='max-w-md text-center'>
        <motion.div
          animate={{ rotate: [0, -2, 2, -2, 2, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
          className='mb-6'
        >
          <FileQuestion className='text-muted-foreground/50 mx-auto h-24 w-24' aria-hidden='true' />
        </motion.div>

        <h1 className='heading-xl mb-4'>404</h1>
        <h2 className='heading-lg mb-4'>Página no encontrada</h2>
        <p className='text-body text-muted-foreground mb-8'>
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>

        <div className='flex flex-col items-center justify-center gap-4 sm:flex-row'>
          <Link to='/' className='btn-primary group w-full sm:w-auto'>
            <Home className='mr-2 h-4 w-4' aria-hidden='true' />
            Ir al inicio
          </Link>
          <Link to='/proyectos' className='btn-outline group w-full sm:w-auto'>
            <Search className='mr-2 h-4 w-4' aria-hidden='true' />
            Ver proyectos
          </Link>
        </div>

        <p className='text-body-sm text-muted-foreground mt-8'>
          ¿Crees que esto es un error?{' '}
          <a href={emailHref} className='link'>
            Contáctame
          </a>
        </p>
      </div>
    </motion.div>
  );
}
