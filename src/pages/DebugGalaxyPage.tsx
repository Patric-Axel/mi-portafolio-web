import { GalaxyBackground } from '@/components/backgrounds';

export function DebugGalaxyPage() {
  return (
    <div className='flex min-h-screen w-full'>
      <div className='relative h-[90vh] w-full'>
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
        <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
          <div className='max-w-md rounded-xl bg-black/50 p-8 text-center'>
            <h1 className='mb-4 text-3xl font-bold text-white'>Debug Galaxy</h1>
            <p className='mb-4 text-gray-300'>
              Si ves estrellas moviéndose arriba, Galaxy funciona.
            </p>
            <p className='text-sm text-gray-400'>
              Si ves solo fondo negro, hay un problema de renderizado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
