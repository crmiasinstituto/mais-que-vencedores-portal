import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useProfile } from './useProfile';
import type { MembershipPlan } from '@/types/member';

export interface Referral {
  id: string;
  referrer_id: string;
  referred_id: string;
  referred_plan: MembershipPlan;
  status: 'pending' | 'approved' | 'rejected' | 'expired';
  created_at: string;
  approved_at: string | null;
  expires_at: string;
  referred_profile?: {
    company_name: string;
    owner_name: string;
    photo_url: string | null;
    plan: MembershipPlan;
  };
}

export interface ReferralStats {
  id: string;
  profile_id: string;
  total_referrals: number;
  bronze_referrals: number;
  prata_referrals: number;
  ouro_referrals: number;
  pending_referrals: number;
  rank_position: number | null;
}

export interface RankingEntry {
  profile_id: string;
  total_referrals: number;
  rank_position: number;
  profile: {
    company_name: string;
    owner_name: string;
    photo_url: string | null;
    plan: MembershipPlan;
  };
}

export function useReferrals() {
  const { profile } = useProfile();
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) {
      setLoading(false);
      return;
    }
    
    fetchData();
  }, [profile]);

  const fetchData = async () => {
    if (!profile) return;

    setLoading(true);

    // Fetch referrals
    const { data: referralsData } = await supabase
      .from('referrals')
      .select(`
        *,
        referred_profile:profiles!referrals_referred_id_fkey (
          company_name,
          owner_name,
          photo_url,
          plan
        )
      `)
      .eq('referrer_id', profile.id)
      .order('created_at', { ascending: false });

    if (referralsData) {
      setReferrals(referralsData as unknown as Referral[]);
    }

    // Fetch stats
    const { data: statsData } = await supabase
      .from('referral_stats')
      .select('*')
      .eq('profile_id', profile.id)
      .maybeSingle();

    if (statsData) {
      setStats(statsData as ReferralStats);
    }

    // Fetch ranking (top 10)
    const { data: rankingData } = await supabase
      .from('referral_stats')
      .select(`
        profile_id,
        total_referrals,
        rank_position,
        profile:profiles!referral_stats_profile_id_fkey (
          company_name,
          owner_name,
          photo_url,
          plan
        )
      `)
      .gt('total_referrals', 0)
      .order('total_referrals', { ascending: false })
      .limit(10);

    if (rankingData) {
      setRanking(rankingData as unknown as RankingEntry[]);
    }

    setLoading(false);
  };

  const getUpgradeProgress = () => {
    if (!profile || !stats) return null;

    if (profile.plan === 'bronze') {
      return {
        current: stats.bronze_referrals,
        required: 15,
        nextPlan: 'prata' as MembershipPlan,
        percentage: Math.min((stats.bronze_referrals / 15) * 100, 100),
      };
    }

    if (profile.plan === 'prata') {
      return {
        current: stats.prata_referrals,
        required: 10,
        nextPlan: 'ouro' as MembershipPlan,
        percentage: Math.min((stats.prata_referrals / 10) * 100, 100),
      };
    }

    return null; // Already gold
  };

  return { 
    referrals, 
    stats, 
    ranking, 
    loading, 
    refetch: fetchData,
    getUpgradeProgress,
  };
}
