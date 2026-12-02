-- MODUL 4: Der Server darf Notizen anlegen
-- Der Secret Key arbeitet mit der Rolle service_role. Sie umgeht RLS, braucht aber trotzdem einen GRANT.
-- Wir erlauben nur das Anlegen, denn mehr brauchen unsere Functions nicht.

grant insert on public.notes to service_role;
