export type MembershipPlan = 'bronze' | 'prata' | 'ouro';

export interface MemberProfile {
  id: string;
  userId: string;
  companyName: string;
  ownerName: string;
  title: string;
  segment: string;
  description: string;
  logo?: string;
  photo?: string;
  website?: string;
  instagram?: string;
  whatsapp?: string;
  email?: string;
  linkedin?: string;
  services: string[];
  yearsInBusiness: number;
  employeeCount: string;
  plan: MembershipPlan;
  isNewMember: boolean;
  joinedAt: Date;
  onboardingCompleted: boolean;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  category: TrainingCategory;
  requiredPlan: MembershipPlan;
  videoUrl?: string;
  progress?: number;
}

export type TrainingCategory = 
  | 'vendas'
  | 'marketing'
  | 'financeiro'
  | 'lideranca'
  | 'networking'
  | 'ia_tecnologia';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  type: 'presencial' | 'online';
  location?: string;
  meetingUrl?: string;
  spots?: number;
  spotsRemaining?: number;
  requiredPlan: MembershipPlan;
  isVip?: boolean;
}

export interface Advertisement {
  id: string;
  memberId: string;
  memberName: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  isPremium: boolean;
  views: number;
  startDate: Date;
  endDate: Date;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'new-member';
  createdAt: Date;
  memberName?: string;
  memberPhoto?: string;
}

export const PLAN_FEATURES: Record<MembershipPlan, {
  name: string;
  color: string;
  bgClass: string;
  borderClass: string;
  features: string[];
}> = {
  bronze: {
    name: 'Bronze',
    color: 'text-amber-600',
    bgClass: 'bg-amber-900/20',
    borderClass: 'border-amber-700/50',
    features: [
      'Portfólio básico',
      'Visualizar portfólios',
      'Treinamentos limitados',
      '1 evento online/mês',
    ],
  },
  prata: {
    name: 'Prata',
    color: 'text-platinum',
    bgClass: 'bg-platinum/10',
    borderClass: 'border-platinum/50',
    features: [
      'Portfólio completo',
      'Todos os treinamentos',
      '2 eventos online/mês',
      'Anunciar na plataforma',
      'Matchmaking',
    ],
  },
  ouro: {
    name: 'Ouro',
    color: 'text-gold',
    bgClass: 'bg-gold/10',
    borderClass: 'border-gold/50',
    features: [
      'Portfólio premium',
      'Treinamentos VIP',
      'Eventos ilimitados',
      'Anúncios em destaque',
      'Matchmaking prioritário',
      'Badge verificado',
    ],
  },
};

export const SEGMENTS = [
  'Tecnologia',
  'Consultoria',
  'Marketing Digital',
  'Advocacia',
  'Contabilidade',
  'Arquitetura',
  'Saúde',
  'Educação',
  'Alimentação',
  'Varejo',
  'Indústria',
  'Serviços Financeiros',
  'Imobiliário',
  'Logística',
  'Outros',
];
