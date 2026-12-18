export const profile = {
  name: 'Patric Gallegos Pérez',
  email: 'patricaxelgallegosperez@gmail.com',
  githubUrl: 'https://github.com/Patric-Axel',
  linkedinUrl: 'https://www.linkedin.com/in/axelad/',
  cv: {
    url: '/cv/CV_Patric_Gallegos_Optimizado.pdf',
    fileName: 'CV_Patric_Gallegos_Optimizado.pdf',
  },
  photos: {
    portrait: {
      src: '/images/profile/patric-gallegos-retrato.jpg',
      alt: 'Retrato profesional de Patric Gallegos Pérez',
    },
    event: {
      src: '/images/profile/patric-gallegos-stefanini.jpg',
      alt: 'Patric Gallegos en un evento de Stefanini Group',
    },
  },
} as const;

export const emailHref = `mailto:${profile.email}`;
