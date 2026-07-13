import { PLAN_FEATURES } from '@/types/member';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Crown, Award } from 'lucide-react';

interface UpgradeProgress {
  current: number;
  required: number;
  nextPlan: 'prata' | 'ouro';
  percentage: number;
}

interface ReferralProgressProps {
  progress: UpgradeProgress | null;
  currentPlan: 'bronze' | 'prata' | 'ouro';
}

export function ReferralProgress({ progress, currentPlan }: ReferralProgressProps) {
  if (!progress) {
    return (
      <div className="bg-card border border-gold/30 rounded-xl p-6 text-center">
        <Crown className="w-12 h-12 text-gold mx-auto mb-3" />
        <h3 className="font-display text-lg font-semibold text-gold">Plano Ouro</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Você já está no nível máximo! Continue indicando para subir no ranking.
        </p>
      </div>
    );
  }

  const nextPlanInfo = PLAN_FEATURES[progress.nextPlan];
  const currentPlanInfo = PLAN_FEATURES[currentPlan];

  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-gold" />
          <h3 className="font-display text-lg font-semibold">Progresso de Upgrade</h3>
        </div>
        <Award className={`w-5 h-5 ${nextPlanInfo.color}`} />
      </div>

      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${currentPlanInfo.bgClass} flex items-center justify-center`}>
          <span className={`text-sm font-bold ${currentPlanInfo.color}`}>
            {currentPlanInfo.name[0]}
          </span>
        </div>
        <div className="flex-1">
          <Progress value={progress.percentage} className="h-3" />
        </div>
        <div className={`w-10 h-10 rounded-full ${nextPlanInfo.bgClass} flex items-center justify-center`}>
          <span className={`text-sm font-bold ${nextPlanInfo.color}`}>
            {nextPlanInfo.name[0]}
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-2xl font-bold">
          {progress.current} / {progress.required}
        </p>
        <p className="text-sm text-muted-foreground">
          indicações {currentPlan === 'bronze' ? 'Bronze' : 'Prata'} para virar{' '}
          <span className={nextPlanInfo.color}>{nextPlanInfo.name}</span>
        </p>
      </div>

      {progress.percentage >= 80 && (
        <div className="bg-gold/10 border border-gold/30 rounded-lg p-3 text-center">
          <p className="text-sm text-gold font-medium">
            🔥 Você está quase lá! Faltam apenas {progress.required - progress.current} indicações!
          </p>
        </div>
      )}
    </div>
  );
}
