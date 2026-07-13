-- Adicionar campo de investimento nos profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS investment_amount DECIMAL(12,2) DEFAULT 0;

-- Criar tabela de ranking de vendas
CREATE TABLE public.sales_ranking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL UNIQUE,
  total_sales DECIMAL(12,2) DEFAULT 0,
  total_deals INTEGER DEFAULT 0,
  contribution_amount DECIMAL(12,2) DEFAULT 0,
  contribution_paid BOOLEAN DEFAULT false,
  eligible_for_spotlight BOOLEAN DEFAULT false,
  rank_position INTEGER,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.sales_ranking ENABLE ROW LEVEL SECURITY;

-- Policies para sales_ranking
CREATE POLICY "View all sales ranking" ON public.sales_ranking
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage sales ranking" ON public.sales_ranking
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Criar tabela de apresentações no spotlight
CREATE TABLE public.spotlight_presentations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL,
  event_date DATE NOT NULL,
  presentation_type TEXT DEFAULT 'weekly',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.spotlight_presentations ENABLE ROW LEVEL SECURITY;

-- Policies para spotlight_presentations
CREATE POLICY "View own presentations" ON public.spotlight_presentations
  FOR SELECT USING (
    profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
    OR has_role(auth.uid(), 'admin'::app_role)
  );

CREATE POLICY "Admins can manage presentations" ON public.spotlight_presentations
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Função para atualizar ranking de vendas
CREATE OR REPLACE FUNCTION public.update_sales_ranking()
RETURNS TRIGGER AS $$
DECLARE
  seller_id UUID;
  total DECIMAL;
  deal_count INTEGER;
  investment DECIMAL;
BEGIN
  seller_id := NEW.seller_profile_id;
  
  -- Calcular total de vendas
  SELECT COALESCE(SUM(amount), 0), COUNT(*) INTO total, deal_count
  FROM public.business_deals WHERE seller_profile_id = seller_id;
  
  -- Buscar investimento do perfil
  SELECT COALESCE(investment_amount, 0) INTO investment
  FROM public.profiles WHERE id = seller_id;
  
  -- Upsert no ranking
  INSERT INTO public.sales_ranking (profile_id, total_sales, total_deals, contribution_amount, eligible_for_spotlight)
  VALUES (
    seller_id, 
    total,
    deal_count,
    CASE WHEN total > investment THEN (total - investment) * 0.05 ELSE 0 END,
    total > investment
  )
  ON CONFLICT (profile_id) DO UPDATE SET
    total_sales = EXCLUDED.total_sales,
    total_deals = EXCLUDED.total_deals,
    contribution_amount = EXCLUDED.contribution_amount,
    eligible_for_spotlight = EXCLUDED.eligible_for_spotlight,
    updated_at = NOW();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger para atualizar ranking após inserção de venda
CREATE TRIGGER after_deal_insert
AFTER INSERT ON public.business_deals
FOR EACH ROW EXECUTE FUNCTION public.update_sales_ranking();

-- Trigger para atualizar ranking após update de venda
CREATE TRIGGER after_deal_update
AFTER UPDATE ON public.business_deals
FOR EACH ROW EXECUTE FUNCTION public.update_sales_ranking();

-- Função para definir investimento baseado no plano
CREATE OR REPLACE FUNCTION public.set_investment_on_plan_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.plan IS DISTINCT FROM OLD.plan OR OLD.investment_amount IS NULL OR OLD.investment_amount = 0 THEN
    NEW.investment_amount := CASE NEW.plan
      WHEN 'bronze' THEN 500.00
      WHEN 'prata' THEN 1500.00
      WHEN 'ouro' THEN 3000.00
      ELSE 500.00
    END;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger para definir investimento quando plano muda
CREATE TRIGGER set_investment_on_profile_update
BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.set_investment_on_plan_change();