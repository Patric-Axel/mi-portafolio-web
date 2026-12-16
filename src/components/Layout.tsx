import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { BackgroundWrapper } from './backgrounds/BackgroundWrapper';

interface LayoutProps {
  children: ReactNode;
  background?: React.ReactNode;
}

export function Layout({ children, background }: LayoutProps) {
  return (
    <div className='relative flex min-h-screen flex-col'>
      <BackgroundWrapper>{background}</BackgroundWrapper>
      <Header />
      <main className='flex-1 pt-16'>{children}</main>
      <Footer />
    </div>
  );
}
