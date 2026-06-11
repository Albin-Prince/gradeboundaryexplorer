-- Add suspended_until column to profiles
-- NULL = not suspended, future date = suspended until, past date = auto-reactivated
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS suspended_until TIMESTAMPTZ;

GRANT SELECT(suspended_until) ON public.profiles TO authenticated;
GRANT UPDATE(suspended_until) ON public.profiles TO service_role;

-- Function to check if a user is currently suspended (for use in RLS if needed)
CREATE OR REPLACE FUNCTION public.is_suspended(user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id
      AND suspended_until IS NOT NULL
      AND suspended_until > now()
  );
$$;