export type TeamRole = 'Руководитель' | 'Фотограф' | 'Журналист' | 'Дизайнер' | 'Видеограф';

export type TeamMember = {
  name: string;
  role: TeamRole;
  bio: string;
  avatar: string;
  socials?: {
    telegram?: string;
    vk?: string;
  };
};

export const team: TeamMember[] = [
  {
    name: 'Максим Шварц',
    role: 'Руководитель',
    bio: 'Координирует работу пресс-центра, редакционные планы и визуальную систему проекта.',
    avatar: '/images/team-lead.svg',
    socials: { telegram: 'https://t.me/news212' }
  },
  {
    name: 'Анна',
    role: 'Фотограф',
    bio: 'Снимает репортажи, портреты и фотоистории для событий и школьных публикаций.',
    avatar: '/images/team-photo.svg'
  },
  {
    name: 'Илья',
    role: 'Журналист',
    bio: 'Пишет короткие заметки, анонсы и тексты, которые легко читать и приятно публиковать.',
    avatar: '/images/team-text.svg'
  },
  {
    name: 'София',
    role: 'Дизайнер',
    bio: 'Собирает карточки, афиши и визуальные элементы в единую стилистику сайта и соцсетей.',
    avatar: '/images/team-design.svg'
  },
  {
    name: 'Данил',
    role: 'Видеограф',
    bio: 'Снимает и монтирует короткие ролики, тизеры и событийные видеоформаты.',
    avatar: '/images/team-video.svg'
  }
];
