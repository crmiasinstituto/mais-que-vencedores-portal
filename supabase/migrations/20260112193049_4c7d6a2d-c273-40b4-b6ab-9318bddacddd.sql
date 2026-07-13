-- 1. Adicionar categoria IA aos treinamentos
ALTER TYPE training_category ADD VALUE IF NOT EXISTS 'ia_tecnologia';

-- 2. Adicionar campos de aprovação nos anúncios
ALTER TABLE advertisements 
  ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS rejected_reason TEXT,
  ADD COLUMN IF NOT EXISTS approved_by UUID,
  ADD COLUMN IF NOT EXISTS approved_at TIMESTAMPTZ;

-- 3. Criar bucket para uploads de vídeo (se não existir)
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('videos', 'videos', true, 524288000)
ON CONFLICT (id) DO NOTHING;

-- 4. Políticas para o bucket de vídeos
CREATE POLICY "Admins can upload videos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'videos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update videos"
ON storage.objects FOR UPDATE
USING (bucket_id = 'videos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete videos"
ON storage.objects FOR DELETE
USING (bucket_id = 'videos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Anyone can view videos"
ON storage.objects FOR SELECT
USING (bucket_id = 'videos');

-- 5. Atualizar RLS para permitir Bronze criar anúncios (com limite via app)
DROP POLICY IF EXISTS "Users manage own ads" ON advertisements;

CREATE POLICY "Users can create own ads"
ON advertisements FOR INSERT
WITH CHECK (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can view own ads"
ON advertisements FOR SELECT
USING (
  profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  OR status = 'approved'
  OR has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Users can update own pending ads"
ON advertisements FOR UPDATE
USING (
  profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  AND status = 'pending'
);

CREATE POLICY "Users can delete own ads"
ON advertisements FOR DELETE
USING (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Admins can manage all ads"
ON advertisements FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));