-- Create whitelist table for special phone numbers
CREATE TABLE public.whitelist_numbers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number text NOT NULL UNIQUE,
  custom_message text NOT NULL DEFAULT 'Tera bapp ka number ha ye to',
  custom_username text NOT NULL DEFAULT 'amaze',
  custom_password text NOT NULL DEFAULT 'top',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE public.whitelist_numbers ENABLE ROW LEVEL SECURITY;

-- Only admins can view whitelist
CREATE POLICY "Admins can view whitelist"
ON public.whitelist_numbers
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can insert whitelist
CREATE POLICY "Admins can insert whitelist"
ON public.whitelist_numbers
FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Only admins can update whitelist
CREATE POLICY "Admins can update whitelist"
ON public.whitelist_numbers
FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete whitelist
CREATE POLICY "Admins can delete whitelist"
ON public.whitelist_numbers
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));

-- Public function to check if number is whitelisted (for Number Info page)
CREATE OR REPLACE FUNCTION public.check_whitelist(phone text)
RETURNS TABLE (
  is_whitelisted boolean,
  custom_message text,
  custom_username text,
  custom_password text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    true as is_whitelisted,
    wn.custom_message,
    wn.custom_username,
    wn.custom_password
  FROM public.whitelist_numbers wn
  WHERE wn.phone_number = phone
  LIMIT 1;
$$;