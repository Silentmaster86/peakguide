select c.relrowsecurity as rls,
  (select array_agg(policyname order by policyname) from pg_policies
   where schemaname='public' and tablename='personal_summits') as policies,
  has_table_privilege('authenticated', c.oid, 'select') as signed_in_read,
  has_table_privilege('authenticated', c.oid, 'insert') as signed_in_mark,
  has_table_privilege('authenticated', c.oid, 'delete') as signed_in_unmark,
  has_table_privilege('authenticated', c.oid, 'update,truncate') as signed_in_modify_all,
  has_table_privilege('anon', c.oid, 'select,insert,update,delete,truncate') as anonymous_access
from pg_class c where c.oid=to_regclass('public.personal_summits');
