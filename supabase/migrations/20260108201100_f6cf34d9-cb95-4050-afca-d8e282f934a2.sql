
-- Fase 1: ENUMs
CREATE TYPE public.membership_plan AS ENUM ('bronze', 'prata', 'ouro');
CREATE TYPE public.referral_status AS ENUM ('pending', 'approved', 'rejected', 'expired');
CREATE TYPE public.training_category AS ENUM ('vendas', 'marketing', 'financeiro', 'lideranca', 'networking');
CREATE TYPE public.event_type AS ENUM ('presencial', 'online');
CREATE TYPE public.announcement_type AS ENUM ('info', 'warning', 'success', 'new_member');
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Fase 2: Tabela de Roles (Segurança)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Função para verificar roles (Security Definer - evita recursão)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Fase 3: Tabela de Perfis
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name TEXT NOT NULL DEFAULT '',
  owner_name TEXT NOT NULL DEFAULT '',
  title TEXT,
  segment TEXT,
  description TEXT,
  logo_url TEXT,
  photo_url TEXT,
  website TEXT,
  instagram TEXT,
  whatsapp TEXT,
  email TEXT,
  linkedin TEXT,
  services TEXT[] DEFAULT '{}',
  years_in_business INTEGER DEFAULT 0,
  employee_count TEXT,
  plan public.membership_plan NOT NULL DEFAULT 'bronze',
  is_new_member BOOLEAN DEFAULT true,
  onboarding_completed BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES auth.users(id),
  referral_code TEXT UNIQUE,
  referred_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Adicionar FK após criação (auto-referência)
ALTER TABLE public.profiles 
ADD CONSTRAINT profiles_referred_by_fkey 
FOREIGN KEY (referred_by) REFERENCES public.profiles(id) ON DELETE SET NULL;

-- Fase 4: Tabela de Indicações
CREATE TABLE public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  referred_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  referred_plan public.membership_plan NOT NULL,
  status public.referral_status NOT NULL DEFAULT 'pending',
  counted_for_upgrade BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
  UNIQUE(referrer_id, referred_id)
);

ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

-- Fase 5: Estatísticas de Ranking
CREATE TABLE public.referral_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  total_referrals INTEGER DEFAULT 0,
  bronze_referrals INTEGER DEFAULT 0,
  prata_referrals INTEGER DEFAULT 0,
  ouro_referrals INTEGER DEFAULT 0,
  pending_referrals INTEGER DEFAULT 0,
  rank_position INTEGER,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.referral_stats ENABLE ROW LEVEL SECURITY;

-- Fase 6: Treinamentos
CREATE TABLE public.trainings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  video_url TEXT,
  duration TEXT,
  category public.training_category NOT NULL,
  required_plan public.membership_plan NOT NULL DEFAULT 'bronze',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.trainings ENABLE ROW LEVEL SECURITY;

-- Progresso dos Treinamentos
CREATE TABLE public.training_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  training_id UUID REFERENCES public.trainings(id) ON DELETE CASCADE NOT NULL,
  progress INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, training_id)
);

ALTER TABLE public.training_progress ENABLE ROW LEVEL SECURITY;

-- Fase 7: Eventos
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  event_time TEXT,
  event_type public.event_type NOT NULL,
  location TEXT,
  meeting_url TEXT,
  total_spots INTEGER,
  spots_remaining INTEGER,
  required_plan public.membership_plan NOT NULL DEFAULT 'bronze',
  is_vip BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Inscrições em Eventos
CREATE TABLE public.event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  attended BOOLEAN DEFAULT false,
  UNIQUE(profile_id, event_id)
);

ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

-- Fase 8: Anúncios/Publicidade
CREATE TABLE public.advertisements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  link_url TEXT,
  is_premium BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.advertisements ENABLE ROW LEVEL SECURITY;

-- Fase 9: Avisos/Anúncios do Sistema
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT,
  announcement_type public.announcement_type NOT NULL DEFAULT 'info',
  target_profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- ============================================
-- FUNÇÕES E TRIGGERS
-- ============================================

-- Função: Gerar código de indicação único
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
  NEW.referral_code := 'NW-' || UPPER(SUBSTRING(MD5(NEW.id::text || NOW()::text) FROM 1 FOR 8));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_referral_code
BEFORE INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.generate_referral_code();

-- Função: Criar stats quando perfil é criado
CREATE OR REPLACE FUNCTION public.create_referral_stats()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.referral_stats (profile_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_create_referral_stats
AFTER INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.create_referral_stats();

-- Função: Atualizar timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at();

-- Função: Atualizar estatísticas quando indicação é aprovada
CREATE OR REPLACE FUNCTION public.update_referral_stats_on_approval()
RETURNS TRIGGER AS $$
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
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_referral_stats
AFTER UPDATE ON public.referrals
FOR EACH ROW
EXECUTE FUNCTION public.update_referral_stats_on_approval();

-- Função: Incrementar pending quando nova indicação
CREATE OR REPLACE FUNCTION public.increment_pending_referrals()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.referral_stats 
  SET pending_referrals = pending_referrals + 1, updated_at = NOW()
  WHERE profile_id = NEW.referrer_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_pending
AFTER INSERT ON public.referrals
FOR EACH ROW
EXECUTE FUNCTION public.increment_pending_referrals();

-- Função: Verificar e aplicar upgrade automático
CREATE OR REPLACE FUNCTION public.check_auto_upgrade()
RETURNS TRIGGER AS $$
DECLARE
  current_plan public.membership_plan;
  bronze_count INTEGER;
  prata_count INTEGER;
BEGIN
  SELECT plan INTO current_plan FROM public.profiles WHERE id = NEW.referrer_id;
  
  SELECT bronze_referrals, prata_referrals INTO bronze_count, prata_count
  FROM public.referral_stats WHERE profile_id = NEW.referrer_id;
  
  -- Bronze -> Prata: 15 indicações bronze aprovadas
  IF current_plan = 'bronze' AND bronze_count >= 15 THEN
    UPDATE public.profiles SET plan = 'prata', updated_at = NOW() 
    WHERE id = NEW.referrer_id;
  END IF;
  
  -- Prata -> Ouro: 10 indicações prata aprovadas
  IF current_plan = 'prata' AND prata_count >= 10 THEN
    UPDATE public.profiles SET plan = 'ouro', updated_at = NOW() 
    WHERE id = NEW.referrer_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_check_auto_upgrade
AFTER UPDATE ON public.referral_stats
FOR EACH ROW
EXECUTE FUNCTION public.check_auto_upgrade();

-- ============================================
-- POLÍTICAS RLS
-- ============================================

-- User Roles: Apenas admins podem ver, sistema gerencia
CREATE POLICY "Users can view own roles" ON public.user_roles
FOR SELECT TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Admins can manage roles" ON public.user_roles
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Profiles: Todos autenticados podem ver perfis aprovados
CREATE POLICY "View approved profiles" ON public.profiles
FOR SELECT TO authenticated
USING (is_approved = true OR user_id = auth.uid());

CREATE POLICY "Users can update own profile" ON public.profiles
FOR UPDATE TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can insert own profile" ON public.profiles
FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all profiles" ON public.profiles
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Referrals: Ver próprias indicações
CREATE POLICY "View own referrals" ON public.referrals
FOR SELECT TO authenticated
USING (
  referrer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
  OR referred_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
);

CREATE POLICY "Create referrals for referred" ON public.referrals
FOR INSERT TO authenticated
WITH CHECK (
  referred_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
);

CREATE POLICY "Admins can manage referrals" ON public.referrals
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Referral Stats: Público para ranking
CREATE POLICY "View all stats for ranking" ON public.referral_stats
FOR SELECT TO authenticated
USING (true);

-- Trainings: Ver baseado no plano
CREATE POLICY "View trainings by plan" ON public.trainings
FOR SELECT TO authenticated
USING (
  is_active = true 
  AND (
    required_plan = 'bronze'
    OR (required_plan = 'prata' AND EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE user_id = auth.uid() AND plan IN ('prata', 'ouro')
    ))
    OR (required_plan = 'ouro' AND EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE user_id = auth.uid() AND plan = 'ouro'
    ))
  )
);

CREATE POLICY "Admins can manage trainings" ON public.trainings
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Training Progress: Próprio progresso
CREATE POLICY "View own progress" ON public.training_progress
FOR SELECT TO authenticated
USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Manage own progress" ON public.training_progress
FOR ALL TO authenticated
USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()))
WITH CHECK (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Events: Ver baseado no plano
CREATE POLICY "View events by plan" ON public.events
FOR SELECT TO authenticated
USING (
  is_active = true 
  AND (
    required_plan = 'bronze'
    OR (required_plan = 'prata' AND EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE user_id = auth.uid() AND plan IN ('prata', 'ouro')
    ))
    OR (required_plan = 'ouro' AND EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE user_id = auth.uid() AND plan = 'ouro'
    ))
  )
);

CREATE POLICY "Admins can manage events" ON public.events
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Event Registrations
CREATE POLICY "View own registrations" ON public.event_registrations
FOR SELECT TO authenticated
USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Manage own registrations" ON public.event_registrations
FOR ALL TO authenticated
USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()))
WITH CHECK (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Advertisements
CREATE POLICY "View active ads" ON public.advertisements
FOR SELECT TO authenticated
USING (is_active = true AND CURRENT_DATE BETWEEN start_date AND end_date);

CREATE POLICY "Users manage own ads" ON public.advertisements
FOR ALL TO authenticated
USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()))
WITH CHECK (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Admins can manage ads" ON public.advertisements
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Announcements
CREATE POLICY "View announcements" ON public.announcements
FOR SELECT TO authenticated
USING (
  is_active = true 
  AND (
    target_profile_id IS NULL 
    OR target_profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
  )
);

CREATE POLICY "Admins can manage announcements" ON public.announcements
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- ============================================
-- ÍNDICES PARA PERFORMANCE
-- ============================================
CREATE INDEX idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX idx_profiles_referral_code ON public.profiles(referral_code);
CREATE INDEX idx_profiles_referred_by ON public.profiles(referred_by);
CREATE INDEX idx_profiles_plan ON public.profiles(plan);
CREATE INDEX idx_profiles_is_approved ON public.profiles(is_approved);
CREATE INDEX idx_referrals_referrer_id ON public.referrals(referrer_id);
CREATE INDEX idx_referrals_status ON public.referrals(status);
CREATE INDEX idx_referral_stats_total ON public.referral_stats(total_referrals DESC);
CREATE INDEX idx_trainings_category ON public.trainings(category);
CREATE INDEX idx_events_date ON public.events(event_date);
