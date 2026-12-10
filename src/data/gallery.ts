export type GalleryItem = {
  title: string;
  description: string;
  image: string;
};

export const gallery: GalleryItem[] = [
  {
    title: 'Школьные события',
    description: 'Подборки кадров с мероприятий, снятых в едином стиле.',
    image: '/gallery-1.svg'
  },
  {
    title: 'Редакционные фото',
    description: 'Портреты, репортажи и визуальные истории команды.',
    image: '/gallery-2.svg'
  },
  {
    title: 'Проектные материалы',
    description: 'Афиши, карточки и материалы для публикаций.',
    image: '/gallery-3.svg'
  }
];
