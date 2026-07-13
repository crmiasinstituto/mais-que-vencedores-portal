import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Member {
  id: string;
  userId: string;
  companyName: string;
  ownerName: string;
  title: string | null;
  segment: string | null;
  description: string | null;
  logoUrl: string | null;
  photoUrl: string | null;
  website: string | null;
  instagram: string | null;
  whatsapp: string | null;
  email: string | null;
  linkedin: string | null;
  services: string[];
  yearsInBusiness: number;
  employeeCount: string | null;
  plan: 'bronze' | 'prata' | 'ouro';
  isNewMember: boolean;
  createdAt: Date;
}

export function useMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const mapped: Member[] = (data || []).map((p) => ({
        id: p.id,
        userId: p.user_id,
        companyName: p.company_name,
        ownerName: p.owner_name,
        title: p.title,
        segment: p.segment,
        description: p.description,
        logoUrl: p.logo_url,
        photoUrl: p.photo_url,
        website: p.website,
        instagram: p.instagram,
        whatsapp: p.whatsapp,
        email: p.email,
        linkedin: p.linkedin,
        services: p.services || [],
        yearsInBusiness: p.years_in_business || 0,
        employeeCount: p.employee_count,
        plan: p.plan,
        isNewMember: p.is_new_member || false,
        createdAt: new Date(p.created_at || ''),
      }));

      setMembers(mapped);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return { members, loading, error, refetch: fetchMembers };
}
