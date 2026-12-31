// Veřejné údaje pro prohlížeč. Nikdy sem nevkládat secret/service_role klíč.
// Capture callback metadata before the SDK removes the URL fragment. Never store tokens here.
(() => {
    const hash = new URLSearchParams(location.hash.slice(1));
    const query = new URLSearchParams(location.search);
    window.antAuthCallback = {
        recovery: hash.get('type') === 'recovery' && hash.has('access_token') && hash.has('refresh_token'),
        error: Boolean(hash.get('error') || hash.get('error_code') || query.get('error') || query.get('error_code'))
    };
})();
window.antClient = window.supabase?.createClient(
    'https://ltxaiegbdixcirnffmpv.supabase.co',
    'sb_publishable_tSmIqfonKfQe9IRNLCBf_w_SFWiDo-1',
    {        
auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            flowType: 'implicit',
            storageKey: 'ant-accounts-auth-v1'
        }    
}
);
