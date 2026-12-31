CREATE TABLE public.rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 25),
  guests integer NOT NULL CHECK (guests BETWEEN 1 AND 50),
  functions text[] NOT NULL CHECK (cardinality(functions) >= 1),
  message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.rsvps TO service_role;
REVOKE ALL ON public.rsvps FROM anon, authenticated;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
CREATE INDEX rsvps_created_at_idx ON public.rsvps (created_at DESC, id);

CREATE TABLE public.sign_in_attempts (
  key text PRIMARY KEY,
  attempts int NOT NULL,
  window_start timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.sign_in_attempts TO service_role;
REVOKE ALL ON public.sign_in_attempts FROM anon, authenticated;
ALTER TABLE public.sign_in_attempts ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.take_sign_in_attempt(_key text, _limit int, _window interval)
RETURNS boolean
LANGUAGE sql
SET search_path = ''
AS $$
  INSERT INTO public.sign_in_attempts AS a (key, attempts) VALUES (_key, 1)
  ON CONFLICT (key) DO UPDATE SET
    attempts = CASE WHEN a.window_start < now() - _window THEN 1 ELSE a.attempts + 1 END,
    window_start = CASE WHEN a.window_start < now() - _window THEN now() ELSE a.window_start END
  RETURNING a.attempts <= _limit;
$$;
REVOKE EXECUTE ON FUNCTION public.take_sign_in_attempt FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.take_sign_in_attempt TO service_role;

CREATE FUNCTION public.return_sign_in_attempt(_key text)
RETURNS void
LANGUAGE sql
SET search_path = ''
AS $$
  UPDATE public.sign_in_attempts SET attempts = greatest(attempts - 1, 0) WHERE key = _key;
$$;
REVOKE EXECUTE ON FUNCTION public.return_sign_in_attempt FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.return_sign_in_attempt TO service_role;