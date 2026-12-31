(() => {

    'use strict';

    const $ = id => document.getElementById(id);

    const client = window.antClient;

    const page = document.body.dataset.page;

    const callback = new URL('ucet.html', location.href).href; // Canonical page on the current deployment.

    const message = (text, error = false) => {

        const el = $('message');
        el.textContent = text;
        el.hidden = !text;
        el.dataset.error = String(error);

    };

    const friendly = err => {

        const code = err?.code;

        if (code === '23505') return 'Tato přezdívka je již obsazená. Vyber jinou.';

        if (code === 'invalid_credentials') return 'E-mail nebo heslo není správné.';

        if (code === 'email_not_confirmed') return 'Nejdříve ověř svůj e-mail.';

        if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit' || err?.status === 429) return 'Příliš mnoho pokusů. Zkus to později.';

        if (code === 'weak_password') return 'Zvol silnější heslo.';

        if (code === 'email_address_not_authorized' || /email address not authorized/i.test(err?.message || '')) return 'Na tuto adresu zatím nelze odeslat ověřovací e-mail.';

        if (code === 'email_provider_disabled') return 'Přihlášení e-mailem není momentálně povolené.';
        if (code === 'user_banned') return 'Přístup k účtu je omezený. Kontaktuj podporu.';
        if (err?.name === 'AuthRetryableFetchError' || err?.name === 'TypeError' || err?.status === 0 || err?.status >= 502) return 'Přihlašovací služba neodpovídá. Zkontroluj připojení a zkus to později.';
        if (code === 'unexpected_failure' || /smtp|sending (?:recovery|confirmation) email/i.test(err?.message || '')) return 'Přihlašovací služba nedokončila požadavek. Pokud se to opakuje, kontaktuj podporu.';
        if (code === 'signup_disabled') return 'Registrace nyní není dostupná.';

        if (code === 'otp_expired') return 'Platnost odkazu vypršela. Vyžádej si nový.';

        return 'Akci se nepodařilo dokončit. Zkus to znovu.';

    };

    const doneLoading = () => {
        $('loading').hidden = true;
    };

    if (!client) {
        doneLoading();
        message('Přihlašovací službu se nepodařilo načíst. Obnov stránku.', true);
        if ($('auth-retry')) $('auth-retry').hidden = false;
        return;
    }

    if (page === 'auth') {

        let mode = 'login';
        let busy = false;
        let recovery = false;

        const initialHash = new URLSearchParams(location.hash.slice(1));

        const initialQuery = new URLSearchParams(location.search);

        const callbackError = window.antAuthCallback?.error || initialHash.get('error') || initialHash.get('error_code') || initialQuery.get('error') || initialQuery.get('error_code');

        recovery = !callbackError && Boolean(window.antAuthCallback?.recovery || (initialHash.get('type') === 'recovery' && initialHash.has('access_token') && initialHash.has('refresh_token')));
        // Keep recovery intent across refreshes until the password is changed or the user signs out.

        const recoveryKey = 'ant-recovery-v1';

        try {
            if (callbackError) sessionStorage.removeItem(recoveryKey);
            else if (!recovery) recovery = sessionStorage.getItem(recoveryKey) === '1';
        } catch (_) { }

        const buttonLabels = {
            login: 'Přihlásit se', register: 'Vytvořit účet',
            forgot: 'Odeslat odkaz', change: 'Uložit nové heslo'
        };

        function setMode(next) {

            mode = next;

            const reset = next === 'forgot', change = next === 'change', register = next === 'register';

            $('email-field').hidden = change;
            $('email').required = !change;
            $('email').disabled = change;

            $('password-field').hidden = reset;
            $('password').required = !reset;
            $('password').disabled = reset;

            $('password').minLength = register || change ? 8 : 1;

            $('password').autocomplete = register || change ? 'new-password' : 'current-password';

            $('password').value = '';
            $('confirm-password').value = '';

            $('confirm-field').hidden = !(register || change);
            $('confirm-password').required = register || change;
            $('confirm-password').disabled = !(register || change);

            $('register-note').hidden = !register;
            $('forgot-note').hidden = !reset;
            $('change-note').hidden = !change;
            $('password-label').textContent = change ? 'Nové heslo' : 'Heslo';
            $('password').type = 'password';
            $('confirm-password').type = 'password';
            $('show-password').checked = false;
            $('forgot').hidden = next !== 'login';

            $('back-login').hidden = !reset;
            $('tabs').hidden = reset || change;

            $('form-title').textContent = {
                login: 'Přihlášení',
                register: 'Registrace',
                forgot: 'Obnovení hesla',
                change: 'Nové heslo'
            }[next];

            $('submit-auth').textContent = buttonLabels[next];

            document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === next)));

            message('');

        }

        function goProfile() {
            location.replace('profil.html');
        }

        document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
            if (!busy) setMode(b.dataset.mode);
        }));

        $('forgot').addEventListener('click', () => {
            if (!busy) { setMode('forgot'); $('email').focus(); }
        });

        $('back-login').addEventListener('click', () => {
            if (!busy) { setMode('login'); $('email').focus(); }
        });

        $('show-password').addEventListener('change', () => {
            const type = $('show-password').checked ? 'text' : 'password';
            $('password').type = type;
            $('confirm-password').type = type;
        });

        $('auth-form').addEventListener('submit', async e => {

            e.preventDefault();
            if (busy) return;

            const email = $('email').value.trim(), password = $('password').value;

            if ((mode === 'register' || mode === 'change') && password !== $('confirm-password').value) {
                message('Hesla se neshodují.', true);
                return;
            }

            busy = true;
            $('submit-auth').disabled = true;
            $('auth-form').setAttribute('aria-busy', 'true');
            $('submit-auth').textContent = mode === 'forgot' ? 'Odesílám odkaz…' : 'Zpracovávám…';
            message(mode === 'forgot' ? 'Odesílám požadavek na obnovu hesla…' : 'Zpracovávám požadavek…');
            const slowTimer = setTimeout(() => {
                if (busy) message('Odpověď trvá déle než obvykle. Počkej prosím, požadavek stále zpracováváme.');
            }, 12000);

            try {

                let res;

                if (mode === 'register') {

                    res = await client.auth.signUp({
                        email,
                        password,
                        options: { emailRedirectTo: callback }
                    });

                    if (res.error) throw res.error;

                    if (res.data.session) goProfile();
                    else {
                        setMode('login');
                        message('Pokud lze účet vytvořit, přijde ti e-mail s odkazem pro ověření. Zkontroluj také spam.');
                    }

                } else if (mode === 'login') {

                    res = await client.auth.signInWithPassword({
                        email,
                        password
                    });
                    if (res.error) throw res.error;
                    if (!res.data?.session) throw new Error('Missing session');
                    goProfile();

                } else if (mode === 'forgot') {

                    res = await client.auth.resetPasswordForEmail(email, { redirectTo: callback });
                    if (res.error) throw res.error;

                    message('Požadavek byl přijat. Pokud účet existuje, přijde ti e-mail s odkazem pro nové heslo. Zkontroluj i spam a hromadnou poštu.');

                } else if (mode === 'change') {

                    res = await client.auth.updateUser({ password });
                    if (res.error) throw res.error;

                    recovery = false;
                    try {
                        sessionStorage.removeItem(recoveryKey);
                    } catch (_) { }
                    ;
                    goProfile();

                }

            } catch (err) {
                message(friendly(err), true);
            } finally {
                clearTimeout(slowTimer);
                busy = false;
                $('auth-form').setAttribute('aria-busy', 'false');
                $('submit-auth').disabled = false;
                $('submit-auth').textContent = buttonLabels[mode];
            }

        });
        // Callback remains synchronous so no other Auth methods run inside its lock.

        client.auth.onAuthStateChange((event, session) => {

            if (event === 'PASSWORD_RECOVERY' && session) {

                recovery = true;
                try {
                    sessionStorage.setItem(recoveryKey, '1');
                } catch (_) { }

                doneLoading();
                $('auth-content').hidden = false;
                setMode('change');

            } else if (event === 'SIGNED_OUT') {

                recovery = false;
                try {
                    sessionStorage.removeItem(recoveryKey);
                } catch (_) { }

            }

        });

        (async () => {

            try {

                const { data, error } = await client.auth.getSession();
                if (error) throw error;

                if (data.session && recovery && !callbackError) {
                    try { sessionStorage.setItem(recoveryKey, '1'); } catch (_) {}
                    setMode('change');
                    $('auth-content').hidden = false;
                }
                else if (data.session && !callbackError) {
                    goProfile();
                    return;
                }
                else {
                    recovery = false;
                    try {
                        sessionStorage.removeItem(recoveryKey);
                    } catch (_) { }
                    ;
                    setMode(callbackError ? 'forgot' : 'login');
                    $('auth-content').hidden = false;
                    if (callbackError) message('Ověřovací odkaz je neplatný nebo již vypršel. Vyžádej si nový odkaz nebo se vrať k přihlášení.', true);
                }

            } catch (err) {
                setMode('login');
                $('auth-content').hidden = false;
                message(friendly(err), true);
            } finally {
                doneLoading();
            }

        })();

    } else if (page === 'profile') {

        let user;

        function fail(text) {
            doneLoading();
            message(text, true);
            $('return-login').hidden = false;
        }

        client.auth.onAuthStateChange(event => {
            if (event === 'SIGNED_OUT') location.replace('ucet.html');
        });

        $('logout').addEventListener('click', async () => {

            $('logout').disabled = true;

            try {
                const { error } = await client.auth.signOut({ scope: 'local' });
                if (error) throw error;
                try {
                    sessionStorage.removeItem('ant-recovery-v1');
                } catch (_) { }
                location.replace('ucet.html');
            } catch (err) {
                message(friendly(err), true);
                $('logout').disabled = false;
            }

        });

        $('profile-form').addEventListener('submit', async e => {

            e.preventDefault();
            if (!user) return;
            const username = $('username').value.trim();

            if (username.length < 3 || username.length > 32) {
                message('Přezdívka musí mít 3 až 32 znaků.', true);
                return;
            }

            $('save-profile').disabled = true;
            message('');

            try {

                const { data, error } = await client.from('profiles').update({ username }).eq('id', user.id).select('username').single();

                if (error) throw error;
                $('profile-name').textContent = data.username;
                $('username').value = data.username;
                message('Přezdívka byla uložena.');

                if (window.antProgress) await window.antProgress.load(client);

            } catch (err) {
                message(friendly(err), true);
            } finally {
                $('save-profile').disabled = false;
            }

        });

        (async () => {

            try {

                const { data: sessionData, error: sessionError } = await client.auth.getSession();

                if (sessionError) throw sessionError;
                if (!sessionData.session) {
                    location.replace('ucet.html');
                    return;
                }

                try {
                    if (sessionStorage.getItem('ant-recovery-v1') === '1') {
                        location.replace('ucet.html');
                        return;
                    }
                } catch (_) { }

                const { data, error } = await client.auth.getUser();
                if (error) throw error;
                user = data.user;

                if (!user) {
                    location.replace('ucet.html');
                    return;
                }

                $('profile-email').textContent = user.email || '';

                const { data: profile, error: profileError } = await client.from('profiles').select('username').eq('id', user.id).maybeSingle();

                if (profileError || !profile) {
                    $('profile-content').hidden = false;
                    $('save-profile').disabled = true;
                    message('Účet je přihlášený, ale profil nelze načíst. Kontaktuj správce webu.', true);
                    return;
                }

                $('profile-name').textContent = profile.username || 'Můj profil';
                $('username').value = profile.username || '';
                $('profile-content').hidden = false;

                if (window.antAyru) await window.antAyru.loadProfile(client, user);

                if (window.antProgress) await window.antProgress.load(client);

            } catch (err) {
                fail('Účet se nepodařilo ověřit. Zkus se znovu přihlásit.');
            } finally {
                doneLoading();
            }

        })();

    }
})();
