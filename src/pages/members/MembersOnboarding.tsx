import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMembership } from '@/contexts/MembershipContext';
import { SEGMENTS } from '@/types/member';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, ArrowLeft, Check, Building, User, Briefcase, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { icon: Sparkles, title: 'Boas-vindas', description: 'Conheça o + que Vencedores' },
  { icon: Building, title: 'Sua Empresa', description: 'Dados básicos' },
  { icon: User, title: 'Seu Portfólio', description: 'Como você aparece' },
  { icon: Briefcase, title: 'Serviços', description: 'O que você oferece' },
];

export default function MembersOnboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const { updateMember, currentMember } = useMembership();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    company_name: currentMember?.company_name || '',
    segment: currentMember?.segment || '',
    years_in_business: currentMember?.years_in_business?.toString() || '',
    owner_name: currentMember?.owner_name || '',
    title: currentMember?.title || '',
    description: currentMember?.description || '',
    services: currentMember?.services?.join(', ') || '',
    whatsapp: currentMember?.whatsapp || '',
    email: currentMember?.email || '',
  });

  const handleComplete = async () => {
    setIsSaving(true);
    try {
      await updateMember({
        company_name: formData.company_name,
        segment: formData.segment,
        years_in_business: parseInt(formData.years_in_business) || 0,
        owner_name: formData.owner_name,
        title: formData.title,
        description: formData.description,
        services: formData.services.split(',').map(s => s.trim()).filter(Boolean),
        whatsapp: formData.whatsapp,
        email: formData.email,
        onboarding_completed: true,
        is_new_member: false,
      });
      
      toast({
        title: 'Perfil salvo!',
        description: 'Seu perfil foi configurado com sucesso.',
      });
      
      navigate('/membros/dashboard');
    } catch (error) {
      toast({
        title: 'Erro ao salvar',
        description: 'Não foi possível salvar seu perfil. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar Progress */}
      <aside className="hidden lg:flex w-80 bg-card/50 border-r border-border/50 p-8 flex-col">
        <div className="flex items-center gap-2 mb-12">
          <span className="text-2xl">🤝</span>
          <span className="font-display text-xl font-bold text-gold">+ que Vencedores</span>
        </div>
        
        <div className="space-y-6">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all',
                idx < currentStep ? 'bg-gold border-gold text-navy-deep' :
                idx === currentStep ? 'border-gold text-gold' :
                'border-border text-muted-foreground'
              )}>
                {idx < currentStep ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
              </div>
              <div>
                <p className={cn('font-medium', idx <= currentStep ? 'text-foreground' : 'text-muted-foreground')}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 flex items-center justify-center">
        <div className="w-full max-w-xl space-y-8">
          {currentStep === 0 && (
            <div className="text-center space-y-6">
              <div className="w-24 h-24 mx-auto rounded-full bg-gold/20 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-gold" />
              </div>
              <h1 className="text-3xl font-display font-bold">Bem-vindo ao + que Vencedores!</h1>
              <p className="text-muted-foreground">Vamos configurar seu perfil para que outros membros possam conhecer você e seu negócio.</p>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold">Sobre sua Empresa</h2>
              <Input placeholder="Nome da Empresa" value={formData.company_name} onChange={e => setFormData({...formData, company_name: e.target.value})} />
              <Select value={formData.segment} onValueChange={v => setFormData({...formData, segment: v})}>
                <SelectTrigger><SelectValue placeholder="Segmento de Atuação" /></SelectTrigger>
                <SelectContent>{SEGMENTS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
              <Input placeholder="Anos de Mercado" type="number" value={formData.years_in_business} onChange={e => setFormData({...formData, years_in_business: e.target.value})} />
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold">Seu Portfólio</h2>
              <Input placeholder="Seu Nome Completo" value={formData.owner_name} onChange={e => setFormData({...formData, owner_name: e.target.value})} />
              <Input placeholder="Seu Título (ex: CEO & Founder)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              <Textarea placeholder="Descreva seu negócio em poucas palavras (pitch)" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} maxLength={140} />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold">Serviços & Contato</h2>
              <Input placeholder="Serviços (separados por vírgula)" value={formData.services} onChange={e => setFormData({...formData, services: e.target.value})} />
              <Input placeholder="WhatsApp" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
              <Input placeholder="Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={() => setCurrentStep(s => s - 1)} disabled={currentStep === 0}>
              <ArrowLeft className="w-4 h-4 mr-2" />Voltar
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button variant="gold" onClick={() => setCurrentStep(s => s + 1)}>
                Próximo<ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button variant="gold" onClick={handleComplete} disabled={isSaving}>
                {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Check className="w-4 h-4 mr-2" />}
                Concluir
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
