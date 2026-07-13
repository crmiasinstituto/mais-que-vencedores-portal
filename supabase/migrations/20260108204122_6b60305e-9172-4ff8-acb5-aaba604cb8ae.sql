-- Tabela para rastrear negócios/vendas feitas na plataforma
CREATE TABLE public.business_deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  buyer_name TEXT,
  title TEXT NOT NULL,
  description TEXT,
  amount DECIMAL(12,2) NOT NULL,
  deal_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.business_deals ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view own deals" ON public.business_deals
  FOR SELECT USING (
    seller_profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
    OR buyer_profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can create own deals" ON public.business_deals
  FOR INSERT WITH CHECK (
    seller_profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can update own deals" ON public.business_deals
  FOR UPDATE USING (
    seller_profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can delete own deals" ON public.business_deals
  FOR DELETE USING (
    seller_profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admins can manage all deals" ON public.business_deals
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Storage bucket para uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES ('uploads', 'uploads', true);

-- Políticas de storage
CREATE POLICY "Users can upload own files" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'uploads' AND auth.uid() IS NOT NULL);

CREATE POLICY "Anyone can view uploads" ON storage.objects
  FOR SELECT USING (bucket_id = 'uploads');

CREATE POLICY "Users can update own files" ON storage.objects
  FOR UPDATE USING (bucket_id = 'uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own files" ON storage.objects
  FOR DELETE USING (bucket_id = 'uploads' AND auth.uid()::text = (storage.foldername(name))[1]);