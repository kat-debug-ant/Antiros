// Veřejné údaje pro prohlížeč. Nikdy sem nevkládat secret/service_role klíč.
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
