import React, { createContext, useContext, ReactNode } from 'react';
import { MembershipPlan } from '@/types/member';
import { useProfile } from '@/hooks/useProfile';

interface MembershipContextType {
  currentMember: ReturnType<typeof useProfile>['profile'];
  membershipPlan: MembershipPlan;
  isOnboardingComplete: boolean;
  setOnboardingComplete: (complete: boolean) => void;
  canAccess: (requiredPlan: MembershipPlan) => boolean;
  updateMember: ReturnType<typeof useProfile>['updateProfile'];
  isLoading: boolean;
  refetch: () => void;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

const planHierarchy: Record<MembershipPlan, number> = {
  bronze: 1,
  prata: 2,
  ouro: 3,
};

export function MembershipProvider({ children }: { children: ReactNode }) {
  const { profile, loading: isLoading, updateProfile, refetch } = useProfile();

  const membershipPlan: MembershipPlan = (profile?.plan as MembershipPlan) || 'bronze';
  const isOnboardingComplete = profile?.onboarding_completed ?? false;

  const canAccess = (requiredPlan: MembershipPlan): boolean => {
    return planHierarchy[membershipPlan] >= planHierarchy[requiredPlan];
  };

  const setOnboardingComplete = async (complete: boolean) => {
    await updateProfile({ onboarding_completed: complete });
  };

  return (
    <MembershipContext.Provider
      value={{
        currentMember: profile,
        membershipPlan,
        isOnboardingComplete,
        setOnboardingComplete,
        canAccess,
        updateMember: updateProfile,
        isLoading,
        refetch,
      }}
    >
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (context === undefined) {
    throw new Error('useMembership must be used within a MembershipProvider');
  }
  return context;
}
