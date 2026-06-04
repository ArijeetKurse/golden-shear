
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- Tighten anon insert: require non-empty fields
DROP POLICY "Anyone can create appointment" ON public.appointments;
CREATE POLICY "Anyone can create appointment" ON public.appointments
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(customer_name) BETWEEN 1 AND 100
    AND length(phone) BETWEEN 5 AND 20
    AND status = 'pending'
  );
