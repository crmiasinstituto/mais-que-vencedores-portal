
-- Corrigir search_path em todas as funções para segurança
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.referral_code := 'NW-' || UPPER(SUBSTRING(MD5(NEW.id::text || NOW()::text) FROM 1 FOR 8));
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.create_referral_stats()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.referral_stats (profile_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_referral_stats_on_approval()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.status = 'approved' AND OLD.status = 'pending' THEN
    UPDATE public.referral_stats 
    SET 
      total_referrals = total_referrals + 1,
      bronze_referrals = bronze_referrals + CASE WHEN NEW.referred_plan = 'bronze' THEN 1 ELSE 0 END,
      prata_referrals = prata_referrals + CASE WHEN NEW.referred_plan = 'prata' THEN 1 ELSE 0 END,
      ouro_referrals = ouro_referrals + CASE WHEN NEW.referred_plan = 'ouro' THEN 1 ELSE 0 END,
      pending_referrals = GREATEST(pending_referrals - 1, 0),
      updated_at = NOW()
    WHERE profile_id = NEW.referrer_id;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.increment_pending_referrals()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.referral_stats 
  SET pending_referrals = pending_referrals + 1, updated_at = NOW()
  WHERE profile_id = NEW.referrer_id;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.check_auto_upgrade()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_plan public.membership_plan;
  bronze_count INTEGER;
  prata_count INTEGER;
BEGIN
  SELECT plan INTO current_plan FROM public.profiles WHERE id = NEW.profile_id;
  
  SELECT bronze_referrals, prata_referrals INTO bronze_count, prata_count
  FROM public.referral_stats WHERE profile_id = NEW.profile_id;
  
  -- Bronze -> Prata: 15 indicações bronze aprovadas
  IF current_plan = 'bronze' AND bronze_count >= 15 THEN
    UPDATE public.profiles SET plan = 'prata', updated_at = NOW() 
    WHERE id = NEW.profile_id;
  END IF;
  
  -- Prata -> Ouro: 10 indicações prata aprovadas
  IF current_plan = 'prata' AND prata_count >= 10 THEN
    UPDATE public.profiles SET plan = 'ouro', updated_at = NOW() 
    WHERE id = NEW.profile_id;
  END IF;
  
  RETURN NEW;
END;
$$;
