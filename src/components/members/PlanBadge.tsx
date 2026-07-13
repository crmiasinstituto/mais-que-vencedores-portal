import { Crown, Star, Zap } from 'lucide-react';
import { MembershipPlan, PLAN_FEATURES } from '@/types/member';
import { cn } from '@/lib/utils';

interface PlanBadgeProps {
  plan: MembershipPlan;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const icons = {
  bronze: Zap,
  prata: Star,
  ouro: Crown,
};

export function PlanBadge({ plan, size = 'md', showLabel = true }: PlanBadgeProps) {
  const Icon = icons[plan];
  const planInfo = PLAN_FEATURES[plan];
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-3 py-1 gap-1.5',
    lg: 'text-base px-4 py-1.5 gap-2',
  };
  
  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center font-semibold rounded-full',
        planInfo.bgClass,
        planInfo.borderClass,
        'border',
        sizeClasses[size]
      )}
    >
      <Icon className={cn(iconSizes[size], planInfo.color)} />
      {showLabel && (
        <span className={planInfo.color}>{planInfo.name}</span>
      )}
    </div>
  );
}
