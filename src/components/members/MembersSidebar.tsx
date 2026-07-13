import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Calendar, 
  Megaphone,
  User,
  LogOut,
  ChevronLeft,
  Menu,
  Gift,
  Settings,
  Shield,
  TrendingUp
} from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';
import { PlanBadge } from './PlanBadge';
import { useMembership } from '@/contexts/MembershipContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/membros/dashboard' },
  { icon: Users, label: 'Portfólios', path: '/membros/portfolio' },
  { icon: Gift, label: 'Indicações', path: '/membros/indicacoes' },
  { icon: TrendingUp, label: 'Vendas', path: '/membros/vendas' },
  { icon: GraduationCap, label: 'Treinamentos', path: '/membros/treinamentos' },
  { icon: Calendar, label: 'Eventos', path: '/membros/eventos' },
  { icon: Megaphone, label: 'Publicidade', path: '/membros/publicidade', requiredPlan: 'prata' as const },
  { icon: User, label: 'Meu Perfil', path: '/membros/perfil' },
  { icon: Settings, label: 'Configurações', path: '/membros/configuracoes' },
];

export function MembersSidebar() {
  const { membershipPlan, currentMember, canAccess } = useMembership();
  const { signOut } = useAuth();
  const { isAdmin } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <aside className={cn(
      'h-screen sticky top-0 flex flex-col bg-card/50 backdrop-blur-xl border-r border-border/50 transition-all duration-300',
      isCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">🤝</span>
              <span className="font-display text-xl font-bold bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                + que Vencedores
              </span>
            </div>
          )}
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <Menu className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* User Info */}
      {!isCollapsed && currentMember && (
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gold font-bold">
              {(currentMember.owner_name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {currentMember.owner_name || 'Usuário'}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {currentMember.company_name || 'Empresa'}
              </p>
            </div>
          </div>
          <div className="mt-3">
            <PlanBadge plan={membershipPlan} size="sm" />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const hasAccess = !item.requiredPlan || canAccess(item.requiredPlan);
          
          return (
            <NavLink
              key={item.path}
              to={hasAccess ? item.path : '#'}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                isActive 
                  ? 'bg-gold/20 text-gold border border-gold/30' 
                  : hasAccess 
                    ? 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    : 'text-muted-foreground/50 cursor-not-allowed',
                isCollapsed && 'justify-center px-2'
              )}
              onClick={(e) => !hasAccess && e.preventDefault()}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-gold')} />
              {!isCollapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {!hasAccess && (
                    <span className="text-[10px] bg-gold/20 text-gold px-1.5 py-0.5 rounded">
                      PRATA+
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Admin Link */}
      {isAdmin && (
        <div className="p-2 border-t border-border/50">
          <NavLink
            to="/admin"
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-gold hover:bg-gold/10 transition-all duration-200 w-full',
              isCollapsed && 'justify-center px-2'
            )}
          >
            <Shield className="w-5 h-5" />
            {!isCollapsed && <span>Painel Admin</span>}
          </NavLink>
        </div>
      )}

      {/* Footer */}
      <div className="p-2 border-t border-border/50">
        <button
          onClick={handleSignOut}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200 w-full',
            isCollapsed && 'justify-center px-2'
          )}
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span>Sair</span>}
        </button>
      </div>
    </aside>
  );
}
