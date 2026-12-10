export const site = {
  name: 'НОВОСТИ 212',
  shortName: 'Новости 212',
  description:
    'Современный пресс-центр школы №212: фото, видео, дизайн, тексты, проекты и команда.',
  domain: 'pressa21.2bd.net',
  city: 'Новосибирск',
  school: 'МАОУ СОШ №212',
  year: new Date().getFullYear(),
  social: {
    telegram: 'https://t.me/news212',
    vk: 'https://vk.com/maouschool212',
    youtube: 'https://youtube.com'
  },
  navigation: [
    { href: '/', label: 'Главная' },
    { href: '/about/', label: 'О пресс-центре' },
    { href: '/team/', label: 'Команда' },
    { href: '/directions/', label: 'Направления' },
    { href: '/projects/', label: 'Проекты' },
    { href: '/gallery/', label: 'Галерея' },
    { href: '/news/', label: 'Новости' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/join/', label: 'Вступить' },
    { href: '/contacts/', label: 'Контакты' }
  ]
} as const;

export type NavigationItem = (typeof site.navigation)[number];
