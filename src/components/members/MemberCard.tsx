import { useState } from 'react';
import { MemberProfile, PLAN_FEATURES } from '@/types/member';
import { PlanBadge } from './PlanBadge';
import { cn } from '@/lib/utils';
import { 
  Mail, 
  Phone, 
  Globe, 
  Instagram, 
  Linkedin,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Button } from '@/components/ui/button';

interface MemberCardProps {
  member: MemberProfile;
}

export function MemberCard({ member }: MemberCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const planInfo = PLAN_FEATURES[member.plan];
  
  const displayImage = member.logo || member.photo;
  const initials = member.companyName.split(' ').map(w => w[0]).join('').slice(0, 2);

  return (
    <HoverCard open={isOpen} onOpenChange={setIsOpen}>
      <HoverCardTrigger asChild>
        <div 
          className={cn(
            'group relative cursor-pointer rounded-xl p-4 transition-all duration-300',
            'bg-card/50 backdrop-blur-sm border hover:border-gold/50',
            'hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]',
            'hover:scale-[1.02] hover:-translate-y-1',
            planInfo.borderClass
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* New Member Badge */}
          {member.isNewMember && (
            <div className="absolute -top-2 -right-2 z-10">
              <div className="flex items-center gap-1 bg-electric text-navy-deep text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                <Sparkles className="w-3 h-3" />
                NOVO
              </div>
            </div>
          )}

          {/* Card Content */}
          <div className="flex flex-col items-center text-center space-y-3">
            {/* Avatar */}
            <div className={cn(
              'w-20 h-20 rounded-full overflow-hidden border-2 transition-all duration-300',
              'group-hover:scale-110 group-hover:shadow-lg',
              member.plan === 'ouro' ? 'border-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]' :
              member.plan === 'prata' ? 'border-platinum' : 'border-amber-700'
            )}>
              {displayImage ? (
                <img 
                  src={displayImage} 
                  alt={member.companyName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-navy-light flex items-center justify-center text-gold text-xl font-bold">
                  {initials}
                </div>
              )}
            </div>

            {/* Company Name */}
            <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-1">
              {member.companyName}
            </h3>

            {/* Segment Badge */}
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {member.segment}
            </span>

            {/* Plan Badge */}
            <PlanBadge plan={member.plan} size="sm" />
          </div>
        </div>
      </HoverCardTrigger>

      <HoverCardContent 
        className={cn(
          'w-80 p-0 overflow-hidden',
          'bg-card/95 backdrop-blur-xl border',
          planInfo.borderClass
        )}
        side="right"
        align="start"
      >
        {/* Header with gradient based on plan */}
        <div className={cn(
          'p-4 text-center',
          member.plan === 'ouro' ? 'bg-gradient-to-r from-gold/20 via-gold-light/10 to-gold/20' :
          member.plan === 'prata' ? 'bg-gradient-to-r from-platinum/20 via-platinum/10 to-platinum/20' :
          'bg-gradient-to-r from-amber-900/20 via-amber-800/10 to-amber-900/20'
        )}>
          <div className="flex items-center justify-center gap-3">
            <div className={cn(
              'w-14 h-14 rounded-full overflow-hidden border-2',
              member.plan === 'ouro' ? 'border-gold' :
              member.plan === 'prata' ? 'border-platinum' : 'border-amber-700'
            )}>
              {displayImage ? (
                <img 
                  src={displayImage} 
                  alt={member.companyName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-navy-light flex items-center justify-center text-gold text-lg font-bold">
                  {initials}
                </div>
              )}
            </div>
            <div className="text-left">
              <h4 className="font-display text-lg font-bold text-foreground">
                {member.companyName}
              </h4>
              <p className="text-sm text-muted-foreground">{member.ownerName}</p>
              <p className="text-xs text-gold">{member.title}</p>
            </div>
          </div>
          <div className="mt-3">
            <PlanBadge plan={member.plan} size="sm" />
          </div>
        </div>

        {/* Description */}
        <div className="p-4 border-t border-border/50">
          <p className="text-sm text-muted-foreground leading-relaxed">
            "{member.description}"
          </p>
        </div>

        {/* Services */}
        {member.services.length > 0 && (
          <div className="px-4 pb-3">
            <p className="text-xs text-muted-foreground mb-2 font-semibold uppercase tracking-wider">
              Produtos/Serviços
            </p>
            <div className="flex flex-wrap gap-1.5">
              {member.services.slice(0, 4).map((service, idx) => (
                <span 
                  key={idx}
                  className="text-xs bg-gold/10 text-gold px-2 py-1 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact Links */}
        <div className="px-4 pb-4 flex flex-wrap gap-2">
          {member.whatsapp && (
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => window.open(`https://wa.me/55${member.whatsapp}`, '_blank')}
            >
              <Phone className="w-3 h-3 mr-1" />
              WhatsApp
            </Button>
          )}
          {member.email && (
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => window.open(`mailto:${member.email}`, '_blank')}
            >
              <Mail className="w-3 h-3 mr-1" />
              Email
            </Button>
          )}
          {member.linkedin && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0"
              onClick={() => window.open(`https://linkedin.com/in/${member.linkedin}`, '_blank')}
            >
              <Linkedin className="w-4 h-4" />
            </Button>
          )}
          {member.instagram && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0"
              onClick={() => window.open(`https://instagram.com/${member.instagram.replace('@', '')}`, '_blank')}
            >
              <Instagram className="w-4 h-4" />
            </Button>
          )}
          {member.website && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0"
              onClick={() => window.open(member.website, '_blank')}
            >
              <Globe className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* View Profile CTA */}
        <div className="p-3 border-t border-border/50 bg-muted/30">
          <Button 
            variant="gold" 
            size="sm" 
            className="w-full"
          >
            Ver Perfil Completo
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
