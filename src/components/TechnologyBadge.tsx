const technologyMarks: Record<string, string> = {
  java: 'J',
  'spring boot': 'S',
  python: 'Py',
  fastapi: 'F',
  langchain: 'LC',
  postgresql: 'DB',
  mysql: 'DB',
  react: 'R',
  typescript: 'TS',
  docker: 'D',
  redis: 'R',
  oauth2: 'O',
  kubernetes: 'K',
  kafka: 'K',
  rabbitmq: 'MQ',
  'tailwind css': 'TW',
};

const technologyColors: Record<string, string> = {
  java: 'text-orange-300',
  'spring boot': 'text-emerald-300',
  python: 'text-sky-300',
  fastapi: 'text-cyan-300',
  langchain: 'text-lime-300',
  postgresql: 'text-sky-300',
  mysql: 'text-cyan-300',
  react: 'text-cyan-300',
  typescript: 'text-blue-300',
  docker: 'text-sky-300',
  redis: 'text-rose-300',
  oauth2: 'text-violet-300',
  kubernetes: 'text-blue-300',
  kafka: 'text-slate-200',
  rabbitmq: 'text-orange-300',
  'tailwind css': 'text-cyan-300',
};

export function TechnologyBadge({ name }: { name: string }) {
  const key = name.toLowerCase();
  const mark = technologyMarks[key] ?? name.slice(0, 2).toUpperCase();
  const color = technologyColors[key] ?? 'text-slate-200';

  return (
    <span className='tag gap-2 border-white/10 bg-slate-950/40 px-2.5 text-slate-200'>
      <span
        className={`grid h-5 min-w-5 place-items-center rounded bg-white/5 px-1 text-[9px] font-bold leading-none ${color}`}
        aria-hidden='true'
      >
        {mark}
      </span>
      {name}
    </span>
  );
}
