export interface StatItem {
  value: string;
  label: string;
}

export interface EducationItem {
  title: string;
  period: string;
  institution: string;
  description?: string;
  highlighted?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
  deliverables: string[];
}

export interface WorkItem {
  id: string;
  kicker: string;
  title: string;
  image: string;
  alt: string;
  aspect: '4:5' | '1:1' | '5:4' | '9:19' | '9:16' | '16:9';
  fit: 'cover' | 'contain';
  highlighted?: boolean;
  client: string;
  period: string;
  metrics: { label: string; value: string }[];
  summary: string;
  highlights: string[];
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  channelUrl: string;
  url: string;
  highlighted?: boolean;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyValue?: string;
}

export const WHATSAPP_URL = 'https://wa.me/258833844852';

export const PROFILE_IMAGE =
  'https://yt3.googleusercontent.com/7bmBgTjJ2r8NeLEmUFwRYP4TPa6t3eTmdX6SoDzNEgQT8P9bngvE3esztDa7V76ug8nqUqglIA=s600-c-k-c0x00ffffff-no-rj';

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre Mim' },
  { href: '#formacao', label: 'Formação' },
  { href: '#atuacao', label: 'Atuação' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#contactos', label: 'Contactos' },
] as const;

export const HERO_STATS: StatItem[] = [
  { value: '+150 377', label: 'VISUALIZAÇÕES NO YOUTUBE (DECIFRA PET)' },
  { value: '+30 000', label: 'SEGUIDORES NO INSTAGRAM (ANA LUISA FERNANDES)' },
  { value: '+245 623', label: 'VISUALIZAÇÕES NO @ANALUSAF.OFICIAL' },
  { value: '2026', label: 'ESTÁGIO BS INVESTIMENTOS' },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    title: 'Gestão e Administração Hospitalar',
    period: '2024 – 2027',
    institution: 'Universidade Católica de Moçambique (UCM) · 3.º Ano',
  },
  {
    title: 'Curso de Marketing Digital',
    period: '2024',
    institution: 'Formação Integral (Brasil)',
    description:
      'Copywriting persuasivo, tráfego pago, crescimento orgânico no Instagram e modelagem de conteúdo.',
  },
  {
    title: 'Curso de Vibe Coding',
    period: '2025',
    institution: 'Criação de Websites · Curso Integral',
    description:
      'Desenvolvimento ágil de websites modernos e páginas de conversão através de Vibe Coding.',
  },
  {
    title: 'Estágio na BS Investimentos',
    period: '2026',
    institution: 'Criação de Conteúdo e Redes Sociais',
    description:
      'Experiência prática na produção de conteúdo corporativo e no uso estratégico das redes sociais para captação de clientes.',
    highlighted: true,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'social-media',
    title: 'Social Media',
    description:
      'Gestão de perfis, roteiros com ganchos fortes e posicionamento estratégico para atrair clientes.',
    accent: 'primary',
    deliverables: [
      'Calendário editorial semanal',
      'Roteiros com ganchos nos primeiros 3 segundos',
      'Gestão de publicações e relatórios',
    ],
  },
  {
    id: 'editor-video',
    title: 'Editor de Vídeo',
    description:
      'Edição dinâmica para Reels, TikTok e YouTube focada em retenção, ritmo e storytelling.',
    accent: 'secondary',
    deliverables: [
      'Cortes dinâmicos de alta retenção',
      'Legendagem e ritmo sonoro',
      'Adaptação vertical 9:16 e YouTube',
    ],
  },
  {
    id: 'trafego-pago',
    title: 'Gestor de Tráfego Pago',
    description:
      'Campanhas de anúncios segmentadas para levar a sua oferta diretamente ao público certo.',
    accent: 'primary',
    deliverables: [
      'Estruturação de campanhas Meta Ads',
      'Segmentação regional em Moçambique',
      'Otimização semanal por custo de contacto',
    ],
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding',
    description:
      'Criação de websites modernos, rápidos e responsivos para fortalecer a presença da sua marca.',
    accent: 'secondary',
    deliverables: [
      'Páginas orientadas à conversão',
      'Integração direta com WhatsApp',
      'Design responsivo para telemóvel e computador',
    ],
  },
];

const WORK_IMAGE_ENTRIES: {
  id: string;
  image: string;
  aspect: '4:5' | '1:1' | '5:4' | '9:19' | '9:16' | '16:9';
  dimensions: string;
  fit: 'cover' | 'contain';
  categoryLabel: string;
}[] = [
  {
    id: 'trabalho-01',
    image: 'https://i.ibb.co/TqDzyz9m/3.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-02',
    image: 'https://i.ibb.co/SDJrXh3X/1.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-03',
    image: 'https://i.ibb.co/nNX9z2mD/4.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-04',
    image: 'https://i.ibb.co/qM5GXn5T/5.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-05',
    image: 'https://i.ibb.co/gLGGK6hB/6.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-06',
    image: 'https://i.ibb.co/4R9dpmzp/7.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-07',
    image: 'https://i.ibb.co/2Gq7N0k/8.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-08',
    image: 'https://i.ibb.co/hx5FX1KG/1.png',
    aspect: '1:1',
    dimensions: '1080 × 1080',
    fit: 'contain',
    categoryLabel: 'PUBLICAÇÃO 1:1',
  },
  {
    id: 'trabalho-09',
    image: 'https://i.ibb.co/fYGQPM10/2.png',
    aspect: '1:1',
    dimensions: '1080 × 1080',
    fit: 'contain',
    categoryLabel: 'PUBLICAÇÃO 1:1',
  },
  {
    id: 'trabalho-10',
    image: 'https://i.ibb.co/3mYHtFzp/2.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-11',
    image: 'https://i.ibb.co/wrK9D6Sm/3.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-12',
    image: 'https://i.ibb.co/TxzX0NfX/1.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-13',
    image: 'https://i.ibb.co/whPh2dX5/imagem-2026-12-26-184838227.png',
    aspect: '16:9',
    dimensions: '1366 × 768',
    fit: 'contain',
    categoryLabel: 'RESULTADO / MÉTRICAS',
  },
  {
    id: 'trabalho-14',
    image: 'https://i.ibb.co/N2ZBKfH2/Whats-App-Image-2026-12-04-at-08-13-22.jpg',
    aspect: '9:19',
    dimensions: '592 × 1280',
    fit: 'contain',
    categoryLabel: 'FORMATO VERTICAL',
  },
  {
    id: 'trabalho-15',
    image: 'https://i.ibb.co/wZZktyLz/Whats-App-Image-2026-12-04-at-08-13-23.jpg',
    aspect: '4:5',
    dimensions: '1076 × 1280',
    fit: 'contain',
    categoryLabel: 'SOCIAL MEDIA',
  },
  {
    id: 'trabalho-16',
    image: 'https://i.ibb.co/PGxHMFTp/A-felicidade-vem-4.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-17',
    image: 'https://i.ibb.co/h1n7Km9H/A-felicidade-vem.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-18',
    image: 'https://i.ibb.co/sLvrzKq/restaurantealialfenas-pindown-io-1798287690.jpg',
    aspect: '9:16',
    dimensions: '1080 × 1920',
    fit: 'contain',
    categoryLabel: 'FORMATO VERTICAL',
  },
  {
    id: 'trabalho-19',
    image: 'https://i.ibb.co/VXXK9Gf/1.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-20',
    image: 'https://i.ibb.co/YF9jhRyX/2.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-21',
    image: 'https://i.ibb.co/7tqR0bHf/3.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-22',
    image: 'https://i.ibb.co/MyxZxhvM/5.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
  {
    id: 'trabalho-23',
    image: 'https://i.ibb.co/rKSv8pfN/6.png',
    aspect: '4:5',
    dimensions: '1080 × 1350',
    fit: 'cover',
    categoryLabel: 'CARROSSEL / FLYER',
  },
];

const TOTAL_WORKS = WORK_IMAGE_ENTRIES.length;

export const WORKS_LIST: WorkItem[] = WORK_IMAGE_ENTRIES.map((entry, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: entry.id,
    kicker: `PROJETO ${num} · ${entry.categoryLabel}`,
    title: `Design & Social Media ${num}`,
    image: entry.image,
    alt: `Trabalho de Social Media e Design ${num} de Leandro Real`,
    aspect: entry.aspect,
    fit: entry.fit,
    highlighted: idx === 1,
    client: 'Portfólio Leandro Real',
    period: '2025 – 2026',
    metrics: [
      { label: 'Formato', value: entry.dimensions },
      { label: 'Peça', value: `${num} / ${TOTAL_WORKS}` },
      { label: 'Área', value: 'Social Media' },
    ],
    summary:
      'Peça visual criada para posicionamento de marca, comunicação clara nas redes sociais e atração de potenciais clientes.',
    highlights: [
      'Hierarquia visual pensada para leitura rápida no telemóvel.',
      'Composição alinhada à identidade da marca e chamada para ação.',
      'Formato otimizado para publicação orgânica e campanhas pagas.',
    ],
  };
});

export const VIDEOS_LIST: VideoItem[] = [
  {
    id: 'video-01',
    youtubeId: '7qTajMDIyU8',
    title: 'Ter muitos seguidores não quer dizer que tens muitos clientes',
    channel: 'Leandro Real',
    channelUrl: 'https://www.youtube.com/@leandromgreal',
    url: 'https://youtube.com/shorts/7qTajMDIyU8',
  },
  {
    id: 'video-02',
    youtubeId: 'n6b_eZDtFxM',
    title: 'Vou fazer 100 mil no próximo ano',
    channel: 'Leandro Real',
    channelUrl: 'https://www.youtube.com/@leandromgreal',
    url: 'https://youtube.com/shorts/n6b_eZDtFxM',
    highlighted: true,
  },
  {
    id: 'video-03',
    youtubeId: 'Su8c-rWVJ9U',
    title: 'As 3 coisas que um cliente olha no teu perfil',
    channel: 'Leandro Real',
    channelUrl: 'https://www.youtube.com/@leandromgreal',
    url: 'https://youtube.com/shorts/Su8c-rWVJ9U',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01 · ESTRATÉGIA',
    title: 'Planeamento e Roteiro',
    description:
      'Definição de linha editorial, ganchos nos primeiros segundos e roteiros pensados para atrair clientes.',
    accent: 'primary',
  },
  {
    index: '02 · PRODUÇÃO',
    title: 'Gravação, Edição e Flyers',
    description:
      'Captação, edição dinâmica para retenção e criação de flyers alinhados à identidade da tua marca.',
    accent: 'secondary',
  },
  {
    index: '03 · CRESCIMENTO',
    title: 'Publicação e Relatórios',
    description:
      'Gestão das publicações com o teu acompanhamento e envio de relatórios semanais e mensais.',
    accent: 'primary',
  },
];

export const MARQUEE_SUMMARY_TEXT =
  'SOCIAL MEDIA · ROTEIRO · GRAVAÇÃO · EDIÇÃO · FLYERS · TRÁFEGO PAGO · VIBE CODING · YOUTUBE (DECIFRA PET) · INSTAGRAM (ANA LUISA FERNANDES · @ANALUSAF.OFICIAL) · RELATÓRIOS SEMANAIS E MENSAIS · CLIQUE PARA WHATSAPP (833 844 852)';

export const SOCIAL_HANDLE = '@leandromgreal';

export const DIRECT_CONTACTS: ContactLink[] = [
  {
    id: 'whatsapp',
    label: 'WHATSAPP DIRETO',
    value: '833 844 852 / 877 811 469',
    href: 'https://wa.me/258833844852',
    external: true,
    copyValue: '+258 833 844 852',
  },
  {
    id: 'email',
    label: 'E-MAIL',
    value: 'realleandro18@gmail.com',
    href: 'mailto:realleandro18@gmail.com',
    external: false,
    copyValue: 'realleandro18@gmail.com',
  },
];

export const SOCIAL_LINKS: ContactLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@leandromgreal',
    href: 'https://www.instagram.com/leandromgreal',
    external: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    value: '@leandromgreal',
    href: 'https://www.tiktok.com/@leandromgreal',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: '@leandromgreal',
    href: 'https://www.facebook.com/profile.php?id=61596056083111',
    external: true,
  },
  {
    id: 'threads',
    label: 'Threads',
    value: '@leandromgreal',
    href: 'https://www.threads.net/@leandromgreal',
    external: true,
  },
];
