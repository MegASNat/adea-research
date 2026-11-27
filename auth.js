// Shared Supabase client for Adea's student pages.
// The publishable key is safe to ship in the browser; access is controlled by Supabase Auth.
window.ADEA_SB = supabase.createClient(
  'https://rrqbucerkqwxmyavvyfj.supabase.co',
  'sb_publishable_ASrlrY5WBjvCbmMpoDIZeQ_CgsV7GPq',
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } }
);

window.adeaName = function (user) {
  if (!user) return '';
  var m = user.user_metadata || {};
  var n = m.first_name || m.given_name || (m.full_name || m.name || '').split(' ')[0];
  if (!n) n = (user.email || '').split('@')[0].split(/[._0-9+-]/)[0];
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : 'there';
};
