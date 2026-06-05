// Вставь сюда свои данные из Supabase, когда будешь подключать облачную базу.
// Пока файл оставлен безопасным: CRM работает локально через localStorage.
const SUPABASE_URL = '';
const SUPABASE_ANON_KEY = '';

if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
  window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  console.log('Supabase подключен:', window.supabaseClient);
} else {
  console.log('Supabase пока не подключен. CRM работает локально.');
}
