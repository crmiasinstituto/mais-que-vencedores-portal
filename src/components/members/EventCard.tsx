import { Event } from '@/types/member';
import { useMembership } from '@/contexts/MembershipContext';
import { cn } from '@/lib/utils';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Video, 
  Users, 
  Lock,
  Crown,
  ExternalLink
} from 'lucide-react';
import { PlanBadge } from './PlanBadge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const { canAccess } = useMembership();
  const hasAccess = canAccess(event.requiredPlan);
  const isPast = new Date(event.date) < new Date();

  const formattedDate = format(new Date(event.date), "d 'de' MMMM", { locale: ptBR });
  const dayOfWeek = format(new Date(event.date), 'EEEE', { locale: ptBR });

  return (
    <div className={cn(
      'group relative rounded-xl overflow-hidden bg-card/50 border transition-all duration-300',
      hasAccess && !isPast
        ? 'border-border/50 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]' 
        : 'border-border/30',
      isPast && 'opacity-60'
    )}>
      {/* VIP Badge */}
      {event.isVip && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-gold text-navy-deep text-xs font-bold px-2 py-1 rounded-full">
          <Crown className="w-3 h-3" />
          VIP
        </div>
      )}

      <div className="p-5">
        {/* Date Block */}
        <div className="flex gap-4">
          <div className={cn(
            'flex-shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center',
            event.isVip ? 'bg-gold/20 text-gold' : 'bg-muted text-foreground'
          )}>
            <span className="text-2xl font-bold leading-none">
              {format(new Date(event.date), 'd')}
            </span>
            <span className="text-xs uppercase mt-1">
              {format(new Date(event.date), 'MMM', { locale: ptBR })}
            </span>
          </div>

          {/* Event Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-2">
              {event.title}
            </h3>
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {dayOfWeek}, {formattedDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {event.time}
              </span>
            </div>

            <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
              {event.type === 'presencial' ? (
                <>
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="truncate">{event.location}</span>
                </>
              ) : (
                <>
                  <Video className="w-3.5 h-3.5" />
                  <span>Evento Online</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
          {event.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            {/* Spots remaining */}
            {event.spots && (
              <span className={cn(
                'flex items-center gap-1 text-xs',
                event.spotsRemaining && event.spotsRemaining <= 10 
                  ? 'text-destructive' 
                  : 'text-muted-foreground'
              )}>
                <Users className="w-3.5 h-3.5" />
                {event.spotsRemaining} vagas restantes
              </span>
            )}

            {/* Required Plan */}
            {event.requiredPlan !== 'bronze' && (
              <PlanBadge plan={event.requiredPlan} size="sm" />
            )}
          </div>

          {/* Action Button */}
          {isPast ? (
            <span className="text-xs text-muted-foreground">Evento encerrado</span>
          ) : hasAccess ? (
            <Button variant="gold" size="sm">
              {event.type === 'presencial' ? 'Garantir Vaga' : 'Participar'}
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled className="gap-1">
              <Lock className="w-3 h-3" />
              {event.requiredPlan === 'ouro' ? 'Ouro' : 'Prata+'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
