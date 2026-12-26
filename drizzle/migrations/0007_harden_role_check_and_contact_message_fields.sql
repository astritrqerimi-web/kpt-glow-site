CREATE OR REPLACE FUNCTION private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
      -- Callers may only check their own role; trusted server code may check any.
      AND (_user_id = auth.uid() OR coalesce(auth.role(), 'service_role') = 'service_role')
  );
$function$;

CREATE OR REPLACE FUNCTION public.pin_contact_message_system_fields()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  -- Visitors and non-admin accounts cannot choose system-managed values.
  IF coalesce(auth.role(), '') IN ('anon', 'authenticated')
     AND NOT private.has_role(auth.uid(), 'admin') THEN
    NEW.created_at := now();
    NEW.is_read := false;
    NEW.internal_notes := NULL;
  END IF;
  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.pin_contact_message_system_fields() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER contact_messages_pin_system_fields
BEFORE INSERT ON public.contact_messages
FOR EACH ROW EXECUTE FUNCTION public.pin_contact_message_system_fields();