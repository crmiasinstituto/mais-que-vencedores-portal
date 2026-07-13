import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CheckCircle, XCircle, MoreHorizontal, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { MembershipPlan } from '@/types/member';

interface Member {
  id: string;
  user_id: string;
  company_name: string;
  owner_name: string;
  photo_url: string | null;
  segment: string | null;
  plan: MembershipPlan;
  is_approved: boolean;
  created_at: string;
  email: string | null;
}

export default function AdminMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterPlan, setFilterPlan] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error);
      toast.error('Erro ao carregar membros');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (profileId: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_approved: true, approved_at: new Date().toISOString() })
        .eq('id', profileId);

      if (error) throw error;
      toast.success('Membro aprovado!');
      fetchMembers();
    } catch (error) {
      toast.error('Erro ao aprovar membro');
    }
  };

  const handleChangePlan = async (profileId: string, newPlan: MembershipPlan) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ plan: newPlan })
        .eq('id', profileId);

      if (error) throw error;
      toast.success(`Plano alterado para ${newPlan.toUpperCase()}`);
      fetchMembers();
    } catch (error) {
      toast.error('Erro ao alterar plano');
    }
  };

  const handleDelete = async (profileId: string) => {
    if (!confirm('Tem certeza que deseja remover este membro?')) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', profileId);

      if (error) throw error;
      toast.success('Membro removido');
      fetchMembers();
    } catch (error) {
      toast.error('Erro ao remover membro');
    }
  };

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.company_name?.toLowerCase().includes(search.toLowerCase()) ||
      member.owner_name?.toLowerCase().includes(search.toLowerCase()) ||
      member.email?.toLowerCase().includes(search.toLowerCase());

    const matchesPlan = filterPlan === 'all' || member.plan === filterPlan;
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'approved' && member.is_approved) ||
      (filterStatus === 'pending' && !member.is_approved);

    return matchesSearch && matchesPlan && matchesStatus;
  });

  const planColors: Record<MembershipPlan, string> = {
    bronze: 'bg-amber-900/20 text-amber-600 border-amber-700/50',
    prata: 'bg-slate-300/20 text-slate-300 border-slate-400/50',
    ouro: 'bg-gold/20 text-gold border-gold/50'
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestão de Membros</h1>
        <p className="text-muted-foreground">Aprovar, editar e gerenciar membros</p>
      </div>

      {/* Filters */}
      <Card className="bg-card/50 border-gold/20">
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome, empresa ou email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterPlan} onValueChange={setFilterPlan}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Plano" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Planos</SelectItem>
                <SelectItem value="bronze">Bronze</SelectItem>
                <SelectItem value="prata">Prata</SelectItem>
                <SelectItem value="ouro">Ouro</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="approved">Aprovados</SelectItem>
                <SelectItem value="pending">Pendentes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Members Table */}
      <Card className="bg-card/50 border-gold/20">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-gold" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Membro</TableHead>
                  <TableHead>Segmento</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data Cadastro</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={member.photo_url || undefined} />
                          <AvatarFallback>
                            {member.owner_name?.charAt(0) || 'M'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.company_name || 'Sem empresa'}</p>
                          <p className="text-sm text-muted-foreground">{member.owner_name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{member.segment || '-'}</TableCell>
                    <TableCell>
                      <Badge className={planColors[member.plan]}>
                        {member.plan.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {member.is_approved ? (
                        <Badge variant="outline" className="text-green-500 border-green-500">
                          Aprovado
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-yellow-500 border-yellow-500">
                          Pendente
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(member.created_at).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {!member.is_approved && (
                            <DropdownMenuItem onClick={() => handleApprove(member.id)}>
                              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                              Aprovar
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleChangePlan(member.id, 'bronze')}>
                            Mover para Bronze
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangePlan(member.id, 'prata')}>
                            Mover para Prata
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangePlan(member.id, 'ouro')}>
                            Mover para Ouro
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(member.id)}
                            className="text-red-500"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Remover
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
