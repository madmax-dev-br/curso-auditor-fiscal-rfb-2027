/* ==========================================================================
   Login e sincronização opcionais — Portal AFRFB 2027 (Firebase Auth + Firestore)
   - O portal funciona inteiro sem login e sem internet; este arquivo só acrescenta a conta.
   - O SDK só é baixado quando a pessoa clica em "Entrar" ou já tinha entrado neste aparelho.
   - A apiKey abaixo identifica o projeto e é pública por natureza: quem protege os dados são
     as regras em firestore.rules (cada conta só acessa o próprio progresso).
   ========================================================================== */
(function () {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBHomhN7bFW3dqXL4Q-Ftls2expaLXN3c0',
    authDomain: 'curso-afrfb-2027.firebaseapp.com',
    projectId: 'curso-afrfb-2027',
    appId: '1:445434703470:web:90d423b890f3c8da58007f',
  };
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.1';
  const FLAG_KEY = 'AFRFB2027_CONTA_ATIVA';
  const BASE_KEY = 'AFRFB2027_SYNC_BASE_V1'; // { uid, state }: último estado comum entre aparelho e nuvem
  const MAX_BYTES = 940000;
  const LOCAL_ONLY = ['theme']; // preferências que não viajam entre aparelhos

  // =========================================================================
  // Fusão de três vias: base (última sincronização) x aparelho x nuvem
  // =========================================================================
  const same = (a, b) => canon(a) === canon(b);
  function canon(v) {
    if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`;
    if (v && typeof v === 'object') {
      return `{${Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`;
    }
    return JSON.stringify(v === undefined ? null : v);
  }
  const isMap = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);

  function stamp(v) {
    if (typeof v === 'string') return v;
    if (!isMap(v)) return '';
    return v.updatedAt || v.lastAt || v.lastReview || v.addedAt || '';
  }

  // Os dois lados mudaram o mesmo item: vale o mais recente
  function newest(local, remote) {
    if (local === undefined) return remote;
    if (remote === undefined) return local;
    const a = stamp(local);
    const b = stamp(remote);
    if (a !== b) return a > b ? local : remote;
    // Mesmo dia no SM-2: fica com o que teve mais revisões
    if (isMap(local) && isMap(remote) && (remote.totalReviews || 0) > (local.totalReviews || 0)) return remote;
    if (isMap(local) && isMap(remote) && remote.resolved && !local.resolved) return remote;
    return local;
  }

  function mergeMap(base = {}, local = {}, remote = {}) {
    const out = {};
    for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
      const b = base[k];
      const l = local[k];
      const r = remote[k];
      let v;
      if (same(l, r)) v = l;
      else if (same(b, l)) v = r; // só a nuvem mudou (inclusive exclusão)
      else if (same(b, r)) v = l; // só o aparelho mudou (inclusive exclusão)
      else v = newest(l, r);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }

  function mergeState(base, local, remote) {
    const b = base || {};
    const out = {};
    for (const k of new Set([...Object.keys(remote || {}), ...Object.keys(local || {})])) {
      if (LOCAL_ONLY.includes(k)) continue;
      const l = local[k];
      const r = remote ? remote[k] : undefined;
      if (r === undefined) out[k] = l;
      else if (l === undefined) out[k] = r;
      else if (k === 'simuladoHistory') {
        const seen = new Map();
        for (const s of [...l, ...r]) if (s && s.id && !seen.has(s.id)) seen.set(s.id, s);
        out[k] = [...seen.values()].sort((x, y) => String(y.date).localeCompare(String(x.date))).slice(0, 20);
      } else if (k === 'pomodoro') {
        const bp = b.pomodoro || {};
        // Soma o que cada lado fez desde a última sincronização
        const add = (f, from) => Math.max(from, (l[f] || 0) + (r[f] || 0) - from);
        const day = l.todayDate > r.todayDate ? l.todayDate : r.todayDate;
        const on = (p) => (p && p.todayDate === day ? p.todaySessions || 0 : 0);
        out[k] = {
          ...r,
          ...l,
          totalSessions: add('totalSessions', bp.totalSessions || 0),
          todayDate: day,
          todaySessions: Math.max(on(bp), on(l) + on(r) - on(bp)),
        };
      } else if (isMap(l) && isMap(r)) out[k] = mergeMap(b[k], l, r);
      else out[k] = same(b[k], l) ? r : l;
    }
    return out;
  }

  const strip = (state) => {
    const s = JSON.parse(JSON.stringify(state));
    for (const k of LOCAL_ONLY) delete s[k];
    return s;
  };

  // Permite testar a fusão fora do navegador
  if (typeof document === 'undefined') {
    globalThis.AFRFB_SYNC_TEST = { mergeState, canon };
    return;
  }

  // =========================================================================
  // Estado da conta
  // =========================================================================
  const portal = window.AFRFB_PORTAL;
  if (!portal) return;

  let fb = null; // módulos do SDK
  let loading = null;
  let user = null;
  let status = 'fora'; // 'fora' | 'conectando' | 'sincronizando' | 'ok' | 'offline' | 'erro'
  let lastSync = null;
  let timer = null;
  let running = null;
  let dirty = false;
  let paused = false; // aguardando a pessoa escolher o que fazer com o progresso local

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (_) { /* nada a fazer */ } },
  };
  const getBase = () => { try { return JSON.parse(store.get(BASE_KEY) || 'null'); } catch (_) { return null; } };

  function loadSdk() {
    if (fb) return Promise.resolve(fb);
    if (!loading) {
      loading = Promise.all([
        import(`${SDK}/firebase-app.js`),
        import(`${SDK}/firebase-auth.js`),
        import(`${SDK}/firebase-firestore-lite.js`),
      ]).then(([app, auth, store_]) => {
        const instance = app.initializeApp(FIREBASE_CONFIG);
        const a = auth.getAuth(instance);
        a.languageCode = 'pt-BR';
        fb = { auth: a, db: store_.getFirestore(instance), A: auth, F: store_ };
        auth.onAuthStateChanged(a, onUser);
        return fb;
      }).catch((err) => { loading = null; throw err; });
    }
    return loading;
  }

  // =========================================================================
  // Sincronização
  // =========================================================================
  const progressDoc = (uid) => fb.F.doc(fb.db, 'users', uid, 'progresso', 'portal');

  function hasProgress(s) {
    return ['completedDays', 'completedBlocks', 'completedLessons', 'feynmanNotes', 'sm2', 'answers', 'errorBook', 'discursivaDrafts']
      .some((k) => Object.keys(s[k] || {}).length > 0) || (s.simuladoHistory || []).length > 0;
  }

  async function syncNow() {
    if (!user || paused) return;
    if (running) { dirty = true; return running; }
    clearTimeout(timer);
    dirty = false;
    running = (async () => {
      const uid = user.uid;
      setStatus('sincronizando');
      try {
        const saved = getBase();
        const base = saved && saved.uid === uid ? saved.state : null;
        const ref = progressDoc(uid);
        const local = strip(portal.getState());
        const merged = await fb.F.runTransaction(fb.db, async (tx) => {
          const snap = await tx.get(ref);
          const remote = snap.exists() ? JSON.parse(snap.data().estado) : null;
          const out = mergeState(base, local, remote);
          if (!remote || !same(out, remote)) {
            const estado = JSON.stringify(out);
            if (new Blob([estado]).size > MAX_BYTES) throw Object.assign(new Error('grande'), { code: 'app/muito-grande' });
            tx.set(ref, { estado, versao: 1, atualizadoEm: fb.F.serverTimestamp() });
          }
          return out;
        });
        if (!user || user.uid !== uid) return;
        // Algo pode ter mudado no aparelho durante a transação: refaz a fusão sobre o estado atual
        const now = strip(portal.getState());
        const next = same(now, local) ? merged : mergeState(local, now, merged);
        if (!same(next, now)) portal.applyRemoteState(next);
        if (!same(next, merged)) dirty = true;
        store.set(BASE_KEY, JSON.stringify({ uid, state: merged }));
        lastSync = new Date();
        setStatus('ok');
      } catch (err) {
        const code = (err && err.code) || '';
        if (code === 'app/muito-grande') {
          setStatus('erro', 'Seu progresso passou do limite de tamanho da nuvem. Ele segue salvo neste aparelho; faça um Backup.');
        } else if (!navigator.onLine || /unavailable|network|failed-precondition|deadline/.test(code)) {
          setStatus('offline');
        } else {
          console.error('[sync]', err);
          setStatus('erro', 'Não foi possível sincronizar agora. Seu progresso segue salvo neste aparelho.');
        }
      }
    })();
    try { await running; } finally { running = null; }
    if (dirty && status === 'ok') schedule();
  }

  function schedule(delay = 4000) {
    if (!user) return;
    clearTimeout(timer);
    timer = setTimeout(syncNow, delay);
  }

  // Reaberta também ao clicar em Conta, se a pessoa fechar sem escolher
  function askOwner() {
    portal.openModal({
      title: 'Este aparelho tem progresso de outra conta',
      bodyHtml: '<p>O que fazer com o progresso que está salvo aqui?</p>',
      buttons: [
        { label: 'Usar só o da minha conta', variant: 'primary', onClick: () => { portal.applyRemoteState(portal.defaultState()); store.del(BASE_KEY); paused = false; syncNow(); } },
        { label: 'Juntar os dois', variant: 'ghost', onClick: () => { store.del(BASE_KEY); paused = false; syncNow(); } },
        { label: 'Sair da conta', variant: 'ghost', onClick: () => signOut(false) },
      ],
    });
  }

  function onUser(u) {
    user = u;
    paused = false;
    if (!u) {
      store.del(FLAG_KEY);
      clearTimeout(timer);
      setStatus('fora');
      return;
    }
    store.set(FLAG_KEY, '1');
    const saved = getBase();
    if (saved && saved.uid !== u.uid && hasProgress(portal.getState())) {
      // O progresso deste aparelho veio de outra conta: não mistura sem perguntar
      paused = true;
      setStatus('ok');
      askOwner();
      return;
    }
    syncNow();
  }

  // =========================================================================
  // Interface
  // =========================================================================
  const STATUS_TXT = {
    fora: 'Entrar',
    conectando: 'Conectando…',
    sincronizando: 'Sincronizando…',
    ok: 'Sincronizado',
    offline: 'Sem internet',
    erro: 'Erro ao sincronizar',
  };

  function setStatus(s, message) {
    status = s;
    document.querySelectorAll('[data-account]').forEach((btn) => {
      btn.dataset.status = s;
      const label = btn.querySelector('.account-label');
      if (label) label.textContent = user && s === 'fora' ? 'Conta' : STATUS_TXT[s];
      btn.title = user
        ? `${user.email || 'Conta'} • ${STATUS_TXT[s]}${lastSync ? ` às ${lastSync.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : ''}`
        : 'Entrar para sincronizar o progresso entre aparelhos';
    });
    if (message) portal.showToast(message, 'error');
  }

  const ERRORS = {
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'E-mail ou senha incorretos.',
    'auth/invalid-email': 'Esse e-mail não parece válido.',
    'auth/missing-password': 'Digite a senha.',
    'auth/missing-email': 'Digite o e-mail.',
    'auth/email-already-in-use': 'Já existe uma conta com esse e-mail. Use "Entrar".',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/password-does-not-meet-requirements': 'A senha não atende aos requisitos mínimos.',
    'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos e tente de novo.',
    'auth/network-request-failed': 'Sem conexão com a internet.',
    'auth/popup-blocked': 'O navegador bloqueou a janela do Google. Libere pop-ups para este site.',
    'auth/unauthorized-domain': 'O login não está liberado neste endereço.',
    'auth/requires-recent-login': 'Por segurança, saia, entre de novo e repita a exclusão.',
    'auth/user-disabled': 'Esta conta foi desativada.',
  };
  const errorText = (err) => ERRORS[err && err.code] || (navigator.onLine ? 'Não deu certo. Tente de novo em instantes.' : 'Sem conexão com a internet.');

  function openLogin(mode = 'entrar') {
    if (location.protocol === 'file:') {
      portal.openModal({
        title: 'Login indisponível no arquivo local',
        bodyHtml: '<p>Você abriu o portal direto do disco. O login só funciona pelo endereço do site. Aqui o progresso continua salvo neste navegador, e você pode levá-lo com <strong>Backup</strong> e <strong>Restaurar</strong>.</p>',
        buttons: [{ label: 'Entendi', variant: 'primary' }],
      });
      return;
    }
    const creating = mode === 'criar';
    portal.openModal({
      title: creating ? 'Criar conta' : 'Entrar',
      bodyHtml: `
        <p class="text-sm muted" style="margin-top:0;">O login é opcional e serve para levar o progresso de um aparelho para outro.</p>
        <button type="button" class="btn ghost account-google" id="accGoogle">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-2 3.2-4.8 3.2-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.6l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1V17A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>
          Continuar com o Google
        </button>
        <div class="account-or"><span>ou com e-mail</span></div>
        <form id="accForm" class="account-form">
          <label>E-mail<input class="input" type="email" id="accEmail" autocomplete="email" required></label>
          <label>Senha<input class="input" type="password" id="accPass" autocomplete="${creating ? 'new-password' : 'current-password'}" minlength="6" required></label>
          <p class="account-error" id="accError" role="alert"></p>
          <button class="btn primary" type="submit" id="accSubmit">${creating ? 'Criar conta' : 'Entrar'}</button>
        </form>
        <div class="account-links">
          <button type="button" id="accSwitch">${creating ? 'Já tenho conta' : 'Criar conta'}</button>
          ${creating ? '' : '<button type="button" id="accReset">Esqueci a senha</button>'}
        </div>`,
      buttons: [],
    });

    const $ = (id) => document.getElementById(id);
    const err = (t) => { if ($('accError')) $('accError').textContent = t || ''; };
    const busy = (b) => ['accSubmit', 'accGoogle'].forEach((id) => { if ($(id)) $(id).disabled = b; });
    // Carrega já o SDK: assim a janela do Google abre no próprio clique e não é bloqueada
    loadSdk().catch(() => err('Não foi possível carregar o login. Verifique a internet.'));

    const run = async (fn) => {
      err('');
      busy(true);
      try {
        if (!fb) await loadSdk();
        await fn();
        // O login pode já ter aberto a pergunta sobre progresso de outra conta: não fechar
        if ($('accForm')) portal.closeModal();
        if (!paused) portal.showToast('Você entrou. Sincronizando seu progresso…', 'success');
      } catch (e) {
        if (!/popup-closed|cancelled-popup/.test((e && e.code) || '')) err(errorText(e));
      } finally {
        busy(false);
      }
    };

    $('accGoogle').addEventListener('click', () => run(() => fb.A.signInWithPopup(fb.auth, new fb.A.GoogleAuthProvider())));
    $('accForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('accEmail').value.trim();
      const pass = $('accPass').value;
      run(() => (creating
        ? fb.A.createUserWithEmailAndPassword(fb.auth, email, pass)
        : fb.A.signInWithEmailAndPassword(fb.auth, email, pass)));
    });
    $('accSwitch').addEventListener('click', () => openLogin(creating ? 'entrar' : 'criar'));
    $('accReset')?.addEventListener('click', async () => {
      const email = $('accEmail').value.trim();
      if (!email) { err('Digite o e-mail acima e clique de novo.'); return; }
      try {
        if (!fb) await loadSdk();
        await fb.A.sendPasswordResetEmail(fb.auth, email);
        err('');
        portal.showToast('Se houver conta com esse e-mail, você receberá um link para trocar a senha.', 'info');
      } catch (e) { err(errorText(e)); }
    });
    $('accEmail').focus();
  }

  async function signOut(wipe) {
    if (!wipe && user && !paused) await syncNow();
    if (wipe) await syncNow();
    if (wipe && status !== 'ok') {
      portal.showToast('Não saí: há progresso que ainda não foi para a nuvem. Tente de novo com internet.', 'error');
      return;
    }
    await fb.A.signOut(fb.auth);
    if (wipe) {
      store.del(BASE_KEY);
      portal.applyRemoteState(portal.defaultState());
    }
    portal.showToast(wipe ? 'Você saiu e o progresso foi apagado deste aparelho.' : 'Você saiu. O progresso continua neste aparelho.', 'info');
  }

  async function deleteAccount() {
    const u = user;
    paused = true;
    clearTimeout(timer);
    try {
      if (running) await running;
      // Exclusão exige login recente: confere antes de apagar os dados
      const token = await u.getIdTokenResult();
      if (Date.now() - new Date(token.authTime).getTime() > 4 * 60 * 1000) {
        throw Object.assign(new Error('recente'), { code: 'auth/requires-recent-login' });
      }
      await fb.F.deleteDoc(progressDoc(u.uid));
      await fb.A.deleteUser(u);
      store.del(BASE_KEY);
      portal.showToast('Conta e dados da nuvem excluídos. O progresso local foi mantido.', 'info');
    } catch (e) {
      paused = false;
      portal.showToast(errorText(e), 'error');
    }
  }

  function openAccount() {
    if (paused) { askOwner(); return; }
    const when = lastSync ? lastSync.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : 'ainda não';
    portal.openModal({
      title: 'Sua conta',
      bodyHtml: `
        <p style="margin-top:0;"><strong>${portal.escHtml(user.email || user.displayName || 'Conta')}</strong></p>
        <p class="text-sm muted">Situação: ${STATUS_TXT[status]} • Última sincronização: ${when}</p>
        <div class="account-links">
          <button type="button" id="accWipe">Sair e apagar deste aparelho</button>
          <button type="button" id="accDelete" class="danger">Excluir conta e dados</button>
        </div>`,
      buttons: [
        { label: 'Sair', variant: 'ghost', onClick: () => signOut(false) },
        { label: 'Sincronizar agora', variant: 'primary', onClick: () => syncNow() },
      ],
    });
    document.getElementById('accWipe').addEventListener('click', () => { portal.closeModal(); signOut(true); });
    document.getElementById('accDelete').addEventListener('click', () => portal.openModal({
      title: 'Excluir conta?',
      bodyHtml: '<p>Isso apaga sua conta e o progresso salvo na nuvem, sem volta. O que está neste aparelho continua aqui.</p>',
      buttons: [
        { label: 'Cancelar', variant: 'ghost' },
        { label: 'Excluir definitivamente', variant: 'danger', onClick: deleteAccount },
      ],
    }));
  }

  // =========================================================================
  // Ligações
  // =========================================================================
  document.querySelectorAll('[data-account]').forEach((btn) => btn.addEventListener('click', () => (user ? openAccount() : openLogin())));
  window.addEventListener('afrfb:saved', () => schedule());
  window.addEventListener('online', () => (user ? syncNow() : resume()));
  document.addEventListener('visibilitychange', () => { if (user) syncNow(); });

  function resume() {
    if (store.get(FLAG_KEY) !== '1' || location.protocol === 'file:') return;
    setStatus('conectando');
    loadSdk().catch(() => setStatus('offline'));
  }

  setStatus('fora');
  resume();
})();
