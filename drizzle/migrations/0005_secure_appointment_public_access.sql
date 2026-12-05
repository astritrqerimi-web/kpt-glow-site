DROP POLICY IF EXISTS "Anyone can submit" ON public.contact_messages;

CREATE POLICY "Anyone can submit"
ON public.contact_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) >= 1 AND char_length(name) <= 100
  AND char_length(email) >= 3 AND char_length(email) <= 255
  AND char_length(message) >= 1 AND char_length(message) <= 5000
  AND phone IS NOT NULL
  AND char_length(btrim(phone)) >= 6
  AND char_length(btrim(phone)) <= 30
  AND status = 'new'
);

CREATE OR REPLACE FUNCTION public.get_booked_slots(_date date)
RETURNS SETOF text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT private.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'not_authorized';
  END IF;

  RETURN QUERY
    SELECT appointment_time
    FROM public.contact_messages
    WHERE appointment_date = _date
      AND status IN ('new', 'confirmed')
      AND appointment_time IS NOT NULL;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_booked_slots(date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_booked_slots(date) TO authenticated, service_role;