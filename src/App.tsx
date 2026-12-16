import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { DebugGalaxyPage } from '@/pages/DebugGalaxyPage';

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/proyectos' element={<ProjectsPage />} />
        <Route path='/proyectos/:slug' element={<ProjectDetailPage />} />
        <Route path='/debug/galaxy' element={<DebugGalaxyPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
