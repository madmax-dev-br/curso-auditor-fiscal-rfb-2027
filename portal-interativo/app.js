/* ==========================================================================
   Portal Interativo de Estudos — AFRFB 2027 (Edital nº 1/2026-RFB • FGV)
   100% Offline • Zero Dependências Externas • LocalStorage + SM-2 + Simulador
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'AFRFB2027_PORTAL_STATE_V1';
  const EXAM_DATE_ISO = '2027-03-21T08:00:00-03:00';

  // Fallback seguro caso course-data.js ainda esteja vazio ou ausente
  const DATA = window.COURSE_DATA || {
    meta: {
      courseTitle: 'Curso Completo 60 Dias — Auditor-Fiscal da Receita Federal (AFRFB 2027)',
      edital: 'Edital nº 1/2026-RFB • Banca FGV',
      examDate: '2027-03-21',
      stats: { totalLessons: 0, totalWords: 0, totalLines: 0, totalQuestions: 0, totalFlashcards: 0, totalDays: 0, simulados: [], byDisciplina: {} },
      disciplinasOficiais: [],
    },
    modules: [],
    lessons: [],
    cronograma: [],
    questoes: [],
    flashcards: [],
    discursivaCases: [],
  };

  const OFFICIAL_DISCIPLINES = DATA.meta.disciplinasOficiais || [];
  const LESSON_MAP = new Map((DATA.lessons || []).map((l) => [l.path, l]));
  const QUESTION_MAP = new Map((DATA.questoes || []).map((q) => [q.id, q]));

  // =========================================================================
  // Estado Persistente (localStorage) + Estado Efêmero de UI
  // =========================================================================
  function todayYMD() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDaysYMD(ymd, days) {
    const [y, m, d] = ymd.split('-').map(Number);
    const dt = new Date(y, m - 1, d + days);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function daysBetweenISO(isoStr) {
    if (!isoStr) return 0;
    const past = new Date(isoStr);
    const now = new Date();
    const diff = now.getTime() - past.getTime();
    return Math.floor(diff / 86400000);
  }

  function defaultState() {
    return {
      theme: 'light',
      track: '6h',
      completedDays: {},      // { [dia]: ISOString }
      completedBlocks: {},    // { ["d1-b0"]: true }
      completedLessons: {},   // { [path]: ISOString }
      feynmanNotes: {},       // { [path]: { text, updatedAt } }
      sm2: {},                // { [cardId]: { repetitions, interval, easeFactor, nextReview, lastReview, lapses, totalReviews, goodCount } }
      answers: {},            // { [qId]: { chosen, correct, attempts, wrongCount, lastAt } }
      errorBook: {},          // { [qId]: { addedAt, resolved } }
      simuladoHistory: [],    // Array de boletins
      discursivaDrafts: {},   // { [caseId]: { text, updatedAt, selfScore, checkedCriterios } }
      pomodoro: {
        totalSessions: 0,
        todayDate: todayYMD(),
        todaySessions: 0,
        soundEnabled: true,
      },
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = {
        ...base,
        ...parsed,
        pomodoro: { ...base.pomodoro, ...(parsed.pomodoro || {}) },
      };
      if (merged.pomodoro.todayDate !== todayYMD()) {
        merged.pomodoro.todayDate = todayYMD();
        merged.pomodoro.todaySessions = 0;
      }
      return merged;
    } catch (_) {
      return defaultState();
    }
  }

  let STATE = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
    } catch (err) {
      showToast('Aviso: não foi possível salvar no localStorage.', 'error');
    }
    updateSidebarBadges();
  }

  // Estado de UI efêmero
  const UI = {
    activeView: 'dashboard',
    // Cronograma
    cronoFase: 'ALL',
    cronoSemana: 'ALL',
    cronoStatus: 'ALL',
    cronoSearch: '',
    // Biblioteca
    currentLessonPath: (DATA.lessons[0] && DATA.lessons[0].path) || '',
    librarySearch: '',
    // Flashcards
    fcModulo: 'ALL',
    fcDisciplina: 'ALL',
    fcPrioridade: 'ALL',
    fcDueOnly: true,
    fcSearch: '',
    fcMode: 'study', // 'study' | 'browse'
    fcFlipped: false,
    fcSessionRequeue: [],
    fcCurrentId: null,
    fcLastRatedId: null,
    // Questões
    qSubtab: 'treino', // 'treino' | 'simulado'
    qModulo: 'ALL',
    qDisciplina: 'ALL',
    qDificuldade: 'ALL',
    qStatus: 'ALL', // 'ALL' | 'UNANSWERED' | 'ERRORS' | 'ANSWERED'
    qOrigem: 'ALL',
    qSearch: '',
    qIndex: 0,
    qSelectedChoice: null,
    qEliminated: {}, // { [qId]: { A: true } }
    qRevealed: {},   // { [qId]: true } (para refazer/ver na sessão atual)
    // Simulado ativo ou boletim
    simActive: null, // { id, nome, questions, answers, flagged, eliminated, currentIndex, remainingSec, totalSec, paused, startedAt }
    simTimerHandle: null,
    simReport: null,
    simReportExpanded: false,
    // Discursiva
    discMode: 'cases', // 'cases' | 'manual'
    discCaseId: (DATA.discursivaCases && DATA.discursivaCases[0] && DATA.discursivaCases[0].id) || '',
    discRevealed: {},
    discTimerSec: 35 * 60,
    discTimerRunning: false,
    discTimerHandle: null,
    // Pomodoro
    pomoMode: 'focus50', // 'focus50' | 'break10' | 'sprint25'
    pomoTotalSec: 50 * 60,
    pomoRemainingSec: 50 * 60,
    pomoRunning: false,
    pomoHandle: null,
  };

  // =========================================================================
  // Utilitários HTML, Markdown & Formatação
  // =========================================================================
  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'sec';
  }

  function stripMdInline(str) {
    return String(str || '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/_([^_]+)_/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .trim();
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatHHMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function highlightCode(code, lang) {
    const src = String(code ?? '');
    const l = String(lang || '').toLowerCase();
    let tokenRegex = null;

    if (l === 'sql') {
      tokenRegex = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*')|\b(GROUP\s+BY|ORDER\s+BY|PARTITION\s+BY|INNER\s+JOIN|LEFT\s+(?:OUTER\s+)?JOIN|RIGHT\s+(?:OUTER\s+)?JOIN|FULL\s+(?:OUTER\s+)?JOIN|CROSS\s+JOIN|PRIMARY\s+KEY|FOREIGN\s+KEY|SELECT|FROM|WHERE|HAVING|JOIN|ON|AS|WITH|OVER|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|SUM|COUNT|AVG|MIN|MAX|CASE|WHEN|THEN|ELSE|END|AND|OR|NOT|IN|IS|NULL|COALESCE|NULLIF|DISTINCT|LIMIT|OFFSET|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|VIEW|BETWEEN|LIKE|ILIKE|EXISTS|DESC|ASC|CAST|FILTER|RECURSIVE)\b|\b(\d+(?:\.\d+)?)\b/gi;
    } else if (l === 'python' || l === 'py' || l === 'r') {
      tokenRegex = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(def|class|return|import|from|as|if|elif|else|for|while|in|not|and|or|True|False|None|TRUE|FALSE|NULL|NA|with|lambda|try|except|finally|yield|pass|break|continue|print|len|range|function|library|async|await|raise|assert)\b|\b(\d+(?:\.\d+)?)\b/g;
    } else {
      return escHtml(src);
    }

    let out = '';
    let lastIdx = 0;
    let m;
    while ((m = tokenRegex.exec(src)) !== null) {
      if (m.index > lastIdx) {
        out += escHtml(src.slice(lastIdx, m.index));
      }
      const cls = m[1] ? 'tok-com' : m[2] ? 'tok-str' : m[3] ? 'tok-kw' : 'tok-num';
      out += `<span class="${cls}">${escHtml(m[0])}</span>`;
      lastIdx = tokenRegex.lastIndex;
    }
    if (lastIdx < src.length) {
      out += escHtml(src.slice(lastIdx));
    }
    return out;
  }

  function bindSearchWithFocus(rootEl, inputId, onValueChange) {
    const inp = rootEl.querySelector(`#${inputId}`);
    if (!inp) return;
    inp.addEventListener('input', (e) => {
      const val = e.target.value;
      const selStart = e.target.selectionStart;
      const selEnd = e.target.selectionEnd;
      onValueChange(val);
      const refocused = document.getElementById(inputId);
      if (refocused) {
        refocused.focus();
        try { refocused.setSelectionRange(selStart, selEnd); } catch (_) {}
      }
    });
  }

  function renderInlineMd(rawText) {
    let s = escHtml(rawText);
    const codeSlots = [];
    s = s.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeSlots.length;
      codeSlots.push(`<code>${code}</code>`);
      return `\u0001${idx}\u0001`;
    });

    // Links seguros [label](url)
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const trimmed = url.trim();
      if (/^(https?:\/\/|#|mailto:)/i.test(trimmed)) {
        const external = /^https?:\/\//i.test(trimmed) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${trimmed}"${external}>${label}</a>`;
      }
      return label;
    });

    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
    s = s.replace(/\u0001(\d+)\u0001/g, (_, idx) => codeSlots[Number(idx)]);
    return s;
  }

  function renderMarkdown(md) {
    if (!md) return '';
    const lines = String(md).replace(/\r\n/g, '\n').split('\n');
    const out = [];
    const usedIds = new Map();
    let i = 0;

    function nextHeadingId(text) {
      const base = slugify(stripMdInline(text));
      const c = usedIds.get(base) || 0;
      usedIds.set(base, c + 1);
      return c === 0 ? base : `${base}-${c}`;
    }

    while (i < lines.length) {
      const line = lines[i];

      // Linha em branco
      if (!line.trim()) {
        i++;
        continue;
      }

      // Bloco de código cercado ```
      const fenceMatch = line.match(/^\s*```([\w+-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'texto';
        const codeLines = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // fecha fence
        const rawCode = codeLines.join('\n');
        const highlighted = highlightCode(rawCode, lang);
        out.push(
          `<div class="md-code-block">` +
            `<div class="md-code-head"><span>${escHtml(lang)}</span><button type="button" class="md-code-copy" data-copy-code="${escHtml(encodeURIComponent(rawCode))}">Copiar</button></div>` +
            `<pre><code>${highlighted}</code></pre>` +
          `</div>`
        );
        continue;
      }

      // Linha horizontal --- ou ***
      if (/^\s*(?:[-*_]\s*){3,}$/.test(line)) {
        out.push('<hr>');
        i++;
        continue;
      }

      // Cabeçalho # a ######
      const hMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
      if (hMatch) {
        const lvl = hMatch[1].length;
        const text = hMatch[2];
        const idAttr = (lvl === 2 || lvl === 3) ? ` id="${nextHeadingId(text)}"` : '';
        out.push(`<h${lvl}${idAttr}>${renderInlineMd(text)}</h${lvl}>`);
        i++;
        continue;
      }

      // Blockquote / Callout Radar FGV
      if (/^\s*>\s?/.test(line)) {
        const qLines = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          qLines.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        const firstLine = (qLines[0] || '').trim();
        const combined = qLines.join('\n').trim();

        // Detecta Callouts especiais (Radar FGV, GitHub Alerts, Pegadinhas, Feynman)
        let calloutType = null;
        let calloutTitle = null;
        let bodyLines = qLines.slice();

        const ghAlert = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
        if (ghAlert) {
          const kind = ghAlert[1].toUpperCase();
          if (kind === 'WARNING' || kind === 'CAUTION') { calloutType = 'danger'; calloutTitle = '⚠️ Atenção / Alerta FGV'; }
          else if (kind === 'IMPORTANT') { calloutType = 'radar'; calloutTitle = '🎯 Ponto Crítico FGV'; }
          else if (kind === 'TIP') { calloutType = 'tip'; calloutTitle = '💡 Dica Estratégica'; }
          else { calloutType = 'info'; calloutTitle = '📌 Nota Técnica'; }
          bodyLines = ghAlert[2] ? [ghAlert[2], ...qLines.slice(1)] : qLines.slice(1);
        } else if (/radar\s+(?:de\s+pegadinhas\s+)?fgv|pegadinha|armadilha|aten[cç][aã]o\s+fgv|alerta\s+fgv/i.test(firstLine)) {
          calloutType = 'radar';
          calloutTitle = '🎯 Radar de Pegadinhas FGV';
        } else if (/feynman|resumo\s+r[aá]pido|em\s+1\s+minuto|dica\s+de\s+ouro|mnem[oô]nico/i.test(firstLine)) {
          calloutType = 'tip';
          calloutTitle = '💡 Síntese & Fixação';
        } else if (/erro\s+fatal|cuidado\s+m[aá]ximo|n[aã]o\s+confunda/i.test(firstLine)) {
          calloutType = 'danger';
          calloutTitle = '⚠️ Não Confunda na Prova';
        }

        const innerHtml = bodyLines
          .join('\n')
          .split(/\n{2,}/)
          .map((p) => `<p>${p.split('\n').map(renderInlineMd).join('<br>')}</p>`)
          .join('');

        if (calloutType) {
          out.push(
            `<div class="md-callout ${calloutType}">` +
              `<div class="md-callout-title">${calloutTitle}</div>` +
              `<div>${innerHtml}</div>` +
            `</div>`
          );
        } else {
          out.push(`<blockquote>${innerHtml || `<p>${renderInlineMd(combined)}</p>`}</blockquote>`);
        }
        continue;
      }

      // Tabela Markdown
      if (
        line.includes('|') &&
        i + 1 < lines.length &&
        /^\s*\|?\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])
      ) {
        const parseRow = (rowStr) => {
          let r = rowStr.trim();
          if (r.startsWith('|')) r = r.slice(1);
          if (r.endsWith('|')) r = r.slice(0, -1);
          return r.split('|').map((c) => c.trim());
        };
        const headers = parseRow(line);
        i += 2; // pula header e separador
        const bodyRows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
          bodyRows.push(parseRow(lines[i]));
          i++;
        }
        const ths = headers.map((h) => `<th>${renderInlineMd(h)}</th>`).join('');
        const trs = bodyRows
          .map((row) => `<tr>${headers.map((_, idx) => `<td>${renderInlineMd(row[idx] || '')}</td>`).join('')}</tr>`)
          .join('');
        out.push(`<div class="md-table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
        continue;
      }

      // Lista não ordenada
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          let itemText = lines[i].replace(/^\s*[-*+]\s+/, '');
          const taskMatch = itemText.match(/^\[( |x|X)\]\s+(.*)$/);
          if (taskMatch) {
            const checked = taskMatch[1].toLowerCase() === 'x' ? 'checked' : '';
            items.push(`<li style="list-style:none;margin-left:-1.1em;"><input type="checkbox" disabled ${checked}> ${renderInlineMd(taskMatch[2])}</li>`);
          } else {
            items.push(`<li>${renderInlineMd(itemText)}</li>`);
          }
          i++;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Lista ordenada
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const itemText = lines[i].replace(/^\s*\d+\.\s+/, '');
          items.push(`<li>${renderInlineMd(itemText)}</li>`);
          i++;
        }
        out.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      // Parágrafo normal (agrupa linhas consecutivas de texto)
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^\s*```/.test(lines[i]) &&
        !/^#{1,6}\s+/.test(lines[i]) &&
        !/^\s*>\s?/.test(lines[i]) &&
        !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^\s*(?:[-*_]\s*){3,}$/.test(lines[i]) &&
        !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*\|/.test(lines[i + 1]))
      ) {
        pLines.push(lines[i]);
        i++;
      }
      out.push(`<p>${pLines.map(renderInlineMd).join('<br>')}</p>`);
    }

    return out.join('\n');
  }

  // =========================================================================
  // Toast & Modal Helpers
  // =========================================================================
  function showToast(message, type = 'info') {
    const host = document.getElementById('toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function openModal({ title, bodyHtml, buttons }) {
    const backdrop = document.getElementById('modalBackdrop');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    const footer = document.getElementById('modalFooter');
    footer.innerHTML = '';
    for (const b of buttons) {
      const btn = document.createElement('button');
      btn.className = `btn-sm ${b.variant || 'ghost'}`;
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        closeModal();
        if (b.onClick) b.onClick();
      });
      footer.appendChild(btn);
    }
    backdrop.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  // =========================================================================
  // Web Audio Chime & Pomodoro Engine (50/10)
  // =========================================================================
  function playSoftChime() {
    if (!STATE.pomodoro.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 suave
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.14;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.7);
      });
    } catch (_) {
      // Silencioso se ambiente bloquear áudio
    }
  }

  function setPomodoroMode(mode) {
    stopPomodoroInterval();
    UI.pomoMode = mode;
    if (mode === 'focus50') UI.pomoTotalSec = 50 * 60;
    else if (mode === 'break10') UI.pomoTotalSec = 10 * 60;
    else UI.pomoTotalSec = 25 * 60;
    UI.pomoRemainingSec = UI.pomoTotalSec;
    UI.pomoRunning = false;
    syncPomodoroUI();
    if (UI.activeView === 'dashboard') renderDashboard();
  }

  function stopPomodoroInterval() {
    if (UI.pomoHandle) {
      clearInterval(UI.pomoHandle);
      UI.pomoHandle = null;
    }
  }

  function togglePomodoro() {
    if (UI.pomoRunning) {
      stopPomodoroInterval();
      UI.pomoRunning = false;
      syncPomodoroUI();
      return;
    }
    UI.pomoRunning = true;
    UI.pomoHandle = setInterval(() => {
      UI.pomoRemainingSec -= 1;
      if (UI.pomoRemainingSec <= 0) {
        stopPomodoroInterval();
        UI.pomoRunning = false;
        playSoftChime();
        if (UI.pomoMode === 'focus50' || UI.pomoMode === 'sprint25') {
          STATE.pomodoro.totalSessions += 1;
          if (STATE.pomodoro.todayDate !== todayYMD()) {
            STATE.pomodoro.todayDate = todayYMD();
            STATE.pomodoro.todaySessions = 0;
          }
          STATE.pomodoro.todaySessions += 1;
          saveState();
          showToast('Bloco de foco concluído! Inicie sua pausa de 10 minutos.', 'success');
          setPomodoroMode('break10');
        } else {
          showToast('Pausa encerrada! Hora de retornar ao próximo ciclo 50/10.', 'info');
          setPomodoroMode('focus50');
        }
        return;
      }
      syncPomodoroUI();
    }, 1000);
    syncPomodoroUI();
  }

  function resetPomodoro() {
    stopPomodoroInterval();
    UI.pomoRunning = false;
    UI.pomoRemainingSec = UI.pomoTotalSec;
    syncPomodoroUI();
  }

  function syncPomodoroUI() {
    const labelMap = { focus50: 'Foco 50m', break10: 'Pausa 10m', sprint25: 'Sprint 25m' };
    const formatted = formatMMSS(UI.pomoRemainingSec);

    // Mini widget na sidebar
    const miniTime = document.getElementById('miniPomoTime');
    const miniMode = document.getElementById('miniPomoMode');
    const miniToggle = document.getElementById('miniPomoToggle');
    const miniDot = document.getElementById('miniPomoDot');
    if (miniTime) miniTime.textContent = formatted;
    if (miniMode) miniMode.textContent = labelMap[UI.pomoMode] || 'Pomodoro';
    if (miniToggle) miniToggle.textContent = UI.pomoRunning ? 'Pausar' : 'Iniciar';
    if (miniDot) {
      miniDot.className = 'mini-pomo-dot' + (UI.pomoRunning ? (UI.pomoMode === 'break10' ? ' break' : ' running') : '');
    }

    // Widget principal no Dashboard (atualização leve sem re-render)
    const dashClock = document.getElementById('dashPomoClock');
    const dashState = document.getElementById('dashPomoState');
    const dashToggle = document.getElementById('dashPomoToggle');
    const dashRing = document.getElementById('dashPomoRing');
    if (dashClock) dashClock.textContent = formatted;
    if (dashState) dashState.textContent = UI.pomoRunning ? (UI.pomoMode === 'break10' ? 'Em pausa' : 'Em foco') : 'Pronto';
    if (dashToggle) dashToggle.textContent = UI.pomoRunning ? '⏸ Pausar' : '▶ Iniciar';
    if (dashRing) {
      const C = 2 * Math.PI * 76;
      const frac = UI.pomoTotalSec > 0 ? UI.pomoRemainingSec / UI.pomoTotalSec : 1;
      dashRing.style.strokeDasharray = String(C);
      dashRing.style.strokeDashoffset = String(C * (1 - frac));
      dashRing.classList.toggle('break', UI.pomoMode === 'break10');
    }
  }

  // =========================================================================
  // Algoritmo SM-2 Real (Flashcards Anki)
  // =========================================================================
  function getSm2Record(cardId) {
    return STATE.sm2[cardId] || {
      repetitions: 0,
      interval: 0,
      easeFactor: 2.5,
      nextReview: null,
      lastReview: null,
      lapses: 0,
      totalReviews: 0,
      goodCount: 0,
    };
  }

  function isCardDueToday(cardId) {
    const rec = STATE.sm2[cardId];
    if (!rec || !rec.nextReview) return true;
    return rec.nextReview <= todayYMD();
  }

  function simulateSm2(rec, rating) {
    // rating: 1 (Errei), 2 (Difícil), 3 (Bom), 4 (Fácil)
    let { repetitions, interval, easeFactor } = rec;
    let nextRep = repetitions;
    let nextInterval = interval;
    let nextEf = easeFactor || 2.5;

    if (rating === 1) {
      nextRep = 0;
      nextInterval = 1;
      nextEf = Math.max(1.3, +(nextEf - 0.2).toFixed(2));
    } else if (rating === 2) {
      nextRep = Math.max(1, repetitions);
      nextInterval = repetitions === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      nextEf = Math.max(1.3, +(nextEf - 0.15).toFixed(2));
    } else if (rating === 3) {
      nextRep = repetitions + 1;
      if (repetitions === 0) nextInterval = 1;
      else if (repetitions === 1) nextInterval = 6;
      else nextInterval = Math.max(1, Math.round(interval * nextEf));
      // SM-2 quality 4 mantém EF estável (+0.0)
      nextEf = Math.max(1.3, +nextEf.toFixed(2));
    } else {
      nextRep = repetitions + 1;
      if (repetitions === 0) nextInterval = 4;
      else if (repetitions === 1) nextInterval = 10;
      else nextInterval = Math.max(2, Math.round(interval * nextEf * 1.3));
      nextEf = Math.min(3.0, +(nextEf + 0.15).toFixed(2));
    }

    return {
      repetitions: nextRep,
      interval: nextInterval,
      easeFactor: nextEf,
      nextReview: addDaysYMD(todayYMD(), nextInterval),
    };
  }

  function applySm2Rating(cardId, rating) {
    const prev = getSm2Record(cardId);
    const next = simulateSm2(prev, rating);
    STATE.sm2[cardId] = {
      ...prev,
      ...next,
      lastReview: todayYMD(),
      lapses: prev.lapses + (rating === 1 ? 1 : 0),
      totalReviews: prev.totalReviews + 1,
      goodCount: prev.goodCount + (rating >= 3 ? 1 : 0),
    };
    UI.fcSessionRequeue = UI.fcSessionRequeue.filter((id) => id !== cardId);
    if (rating === 1) {
      // Re-enfileira no final da fila desta sessão para reforço sem loop imediato
      UI.fcSessionRequeue.push(cardId);
    }
    UI.fcLastRatedId = cardId;
    UI.fcFlipped = false;
    UI.fcCurrentId = null;
    saveState();
    renderFlashcards();
  }

  // Exportação Anki TSV 100% client-side (funciona offline em file://)
  function formatAnkiHtml(raw) {
    let s = escHtml(String(raw ?? '').trim());
    s = s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\t+/g, ' ')
      .replace(/\r?\n/g, '<br>');
    return s;
  }

  function sanitizeAnkiTag(tag) {
    return String(tag || '')
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '_')
      .replace(/[^a-zA-Z0-9_:\-]/g, '')
      .replace(/^_+|_+$/g, '');
  }

  function downloadAnkiTsv(cards, filename) {
    if (!cards || cards.length === 0) {
      showToast('Nenhum flashcard selecionado para exportar.', 'error');
      return;
    }
    const lines = ['#separator:tab', '#html:true', '#tags column:3'];
    for (const fc of cards) {
      const front =
        `<div class="afrfb-front"><div class="afrfb-meta" style="font-size:12px;color:#64748b;margin-bottom:8px;">` +
        `<strong>${formatAnkiHtml(fc.disciplina)}</strong>${fc.topico ? ` &bull; ${formatAnkiHtml(fc.topico)}` : ''} &bull; Prioridade: ${formatAnkiHtml(fc.prioridade)}` +
        `</div><div class="afrfb-pergunta" style="font-size:18px;line-height:1.45;">${formatAnkiHtml(fc.frente)}</div></div>`;
      const back =
        `<div class="afrfb-back"><div class="afrfb-resposta" style="font-size:16px;line-height:1.5;">${formatAnkiHtml(fc.verso)}</div>` +
        `<hr style="margin:12px 0;border:none;border-top:1px solid #cbd5e1;">` +
        `<div class="afrfb-dica" style="font-size:14px;background:#fef3c7;color:#78350f;padding:10px 12px;border-radius:6px;">` +
        `<strong>Radar FGV:</strong> ${formatAnkiHtml(fc.dica_fgv)}</div></div>`;
      const tagSet = new Set(['AFRFB2027']);
      const dt = sanitizeAnkiTag(fc.disciplina);
      if (dt) tagSet.add(`AFRFB2027::${dt}`);
      const pt = sanitizeAnkiTag(fc.prioridade);
      if (pt) tagSet.add(`Prioridade::${pt}`);
      if (Array.isArray(fc.tags)) {
        for (const t of fc.tags) {
          const ct = sanitizeAnkiTag(t);
          if (ct) tagSet.add(ct);
        }
      }
      lines.push(`${front.replace(/[\t\r\n]/g, ' ')}\t${back.replace(/[\t\r\n]/g, ' ')}\t${Array.from(tagSet).join(' ')}`);
    }
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/tab-separated-values;charset=utf-8' });
    triggerDownload(blob, filename);
    showToast(`Exportado ${cards.length} flashcards para ${filename}!`, 'success');
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 100);
  }

  // =========================================================================
  // Métricas Globais & Alertas 1-7-15-30
  // =========================================================================
  function computeMetrics() {
    const totalDays = DATA.cronograma.length || 60;
    const doneDays = Object.keys(STATE.completedDays).length;

    const totalLessons = DATA.lessons.length;
    const doneLessons = DATA.lessons.filter((l) => STATE.completedLessons[l.path]).length;

    const totalQuestions = DATA.questoes.length;
    const answeredList = Object.entries(STATE.answers).filter(([id]) => QUESTION_MAP.has(id));
    const answeredCount = answeredList.length;
    const correctCount = answeredList.filter(([, a]) => a.correct).length;
    const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

    const activeErrors = Object.entries(STATE.errorBook).filter(([id, e]) => QUESTION_MAP.has(id) && !e.resolved).length;

    const totalCards = DATA.flashcards.length;
    const dueCards = DATA.flashcards.filter((fc) => isCardDueToday(fc.id)).length;
    const reviewedToday = Object.values(STATE.sm2).filter((r) => r.lastReview === todayYMD()).length;

    // Progresso global ponderado (40% cronograma, 25% aulas, 25% questões, 10% flashcards revisados)
    const pDays = totalDays > 0 ? Math.min(1, doneDays / totalDays) : 0;
    const pLessons = totalLessons > 0 ? Math.min(1, doneLessons / totalLessons) : 0;
    const pQuestions = totalQuestions > 0 ? Math.min(1, answeredCount / totalQuestions) : 0;
    const seenCards = Object.keys(STATE.sm2).length;
    const pCards = totalCards > 0 ? Math.min(1, seenCards / totalCards) : 0;
    const globalPct = Math.round((pDays * 0.4 + pLessons * 0.25 + pQuestions * 0.25 + pCards * 0.1) * 100);

    // Estatísticas por disciplina
    const byDisc = {};
    for (const d of OFFICIAL_DISCIPLINES) {
      byDisc[d.name] = {
        meta: d,
        qTotal: 0,
        qAnswered: 0,
        qCorrect: 0,
        fcTotal: 0,
        fcDue: 0,
        lessonDone: Boolean(STATE.completedLessons[d.lessonPath]),
      };
    }
    for (const q of DATA.questoes) {
      const slot = byDisc[q.disciplina];
      if (!slot) continue;
      slot.qTotal += 1;
      const ans = STATE.answers[q.id];
      if (ans) {
        slot.qAnswered += 1;
        if (ans.correct) slot.qCorrect += 1;
      }
    }
    for (const fc of DATA.flashcards) {
      const slot = byDisc[fc.disciplina];
      if (!slot) continue;
      slot.fcTotal += 1;
      if (isCardDueToday(fc.id)) slot.fcDue += 1;
    }

    // Alertas de Revisão Espaçada (ciclo 1 - 7 - 15 - 30 dias)
    const spacedAlerts = [];
    const intervals = [1, 7, 15, 30];
    for (const [dayStr, iso] of Object.entries(STATE.completedDays)) {
      const age = daysBetweenISO(iso);
      const hit = intervals.find((iv) => age === iv || (age > iv && age <= iv + 1));
      if (hit) {
        const dayObj = DATA.cronograma.find((d) => String(d.dia) === String(dayStr));
        spacedAlerts.push({
          kind: `D+${hit}`,
          title: `Revisar Dia ${dayStr}${dayObj ? `: ${dayObj.titulo}` : ''}`,
          sub: `Concluído há ${age} dia(s) • Ciclo científico 1-7-15-30`,
          action: () => {
            UI.cronoSearch = dayObj ? dayObj.titulo.slice(0, 14) : '';
            navigateTo('cronograma');
          },
          btnLabel: 'Abrir Dia',
        });
      }
    }
    for (const [lessonPath, iso] of Object.entries(STATE.completedLessons)) {
      const age = daysBetweenISO(iso);
      const hit = intervals.find((iv) => age === iv);
      if (hit) {
        const lesson = LESSON_MAP.get(lessonPath);
        if (lesson) {
          spacedAlerts.push({
            kind: `D+${hit}`,
            title: `Revisão ativa: ${lesson.title}`,
            sub: `Aula concluída há ${age} dia(s) • Releia suas notas Feynman`,
            action: () => openLesson(lesson.path),
            btnLabel: 'Revisar Aula',
          });
        }
      }
    }

    return {
      totalDays, doneDays,
      totalLessons, doneLessons,
      totalQuestions, answeredCount, correctCount, accuracyPct, activeErrors,
      totalCards, dueCards, reviewedToday,
      globalPct, byDisc, spacedAlerts,
    };
  }

  function getCountdownParts() {
    const target = new Date(EXAM_DATE_ISO).getTime();
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    return { days, hours, minutes, isPast: diff === 0 };
  }

  function updateCountdownDisplay() {
    const c = getCountdownParts();
    const topEl = document.getElementById('topbarDaysLeft');
    if (topEl) topEl.textContent = c.isPast ? 'Hoje!' : `${c.days}d ${c.hours}h`;
    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    if (dEl) dEl.textContent = String(c.days);
    if (hEl) hEl.textContent = String(c.hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(c.minutes).padStart(2, '0');
  }

  function updateSidebarBadges() {
    const m = computeMetrics();
    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setText('badgeDash', `${m.globalPct}%`);
    setText('badgeCrono', `${m.doneDays}/${m.totalDays}`);
    setText('badgeAulas', `${m.doneLessons}/${m.totalLessons}`);
    setText('badgeCards', String(m.dueCards));
    setText('badgeQuestoes', m.activeErrors > 0 ? `${m.activeErrors} err` : String(m.totalQuestions));
    setText('badgeDisc', String((DATA.discursivaCases || []).length || 8));
  }

  // =========================================================================
  // Navegação & Deep Links
  // =========================================================================
  const VIEW_META = {
    dashboard: { title: 'Dashboard & Progresso 60 Dias', sub: 'Visão tática do Edital nº 1/2026-RFB • Pesos 1 e 2 • Timer Pomodoro 50/10' },
    cronograma: { title: 'Cronograma Interativo de 60 Dias', sub: '4 Fases Táticas • Trilhas adaptáveis 4h / 6h / 8h+ • Links diretos para aulas e treino' },
    biblioteca: { title: 'Biblioteca & Leitor de Aulas', sub: 'Manuais completos em Markdown • Busca full-text instantânea • Anotações Feynman' },
    flashcards: { title: 'Flashcards SM-2 (Anki no Navegador)', sub: 'Repetição espaçada real • Atalhos Espaço e 1–4 • Exportação direta para Anki (.tsv)' },
    questoes: { title: 'Banco de Questões & Simulador FGV', sub: 'Modo Treino + Caderno de Erros + Simulador Cronometrado com Boletim Oficial FGV' },
    discursiva: { title: 'Oficina Discursiva & Espelho FGV', sub: 'Estudos de Caso (Direito Tributário & Aduaneiro) • Folha 20–30 linhas • Autoavaliação 30 pts' },
  };

  function navigateTo(viewName) {
    UI.activeView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach((btn) => {
      const isAct = btn.dataset.view === viewName;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const meta = VIEW_META[viewName] || VIEW_META.dashboard;
    document.getElementById('topbarTitle').textContent = meta.title;
    document.getElementById('topbarSub').textContent = meta.sub;

    closeMobileSidebar();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openLesson(lessonPath) {
    if (LESSON_MAP.has(lessonPath)) {
      UI.currentLessonPath = lessonPath;
    } else if (DATA.lessons.length > 0) {
      UI.currentLessonPath = DATA.lessons[0].path;
      showToast(`Aula '${lessonPath}' ainda não disponível no bundle.`, 'info');
    }
    navigateTo('biblioteca');
  }

  function openQuestionsFor(disciplina, status = 'ALL') {
    UI.qSubtab = 'treino';
    UI.qModulo = 'ALL';
    UI.qDisciplina = disciplina || 'ALL';
    UI.qDificuldade = 'ALL';
    UI.qStatus = status;
    if (status === 'ERRORS') UI.qRevealed = {};
    UI.qOrigem = 'ALL';
    UI.qSearch = '';
    UI.qIndex = 0;
    UI.qSelectedChoice = null;
    navigateTo('questoes');
  }

  function openFlashcardsFor(disciplina, dueOnly = false) {
    UI.fcModulo = 'ALL';
    UI.fcDisciplina = disciplina || 'ALL';
    UI.fcPrioridade = 'ALL';
    UI.fcDueOnly = dueOnly;
    UI.fcSearch = '';
    UI.fcMode = 'study';
    UI.fcFlipped = false;
    UI.fcCurrentId = null;
    navigateTo('flashcards');
  }

  function renderActiveView() {
    switch (UI.activeView) {
      case 'dashboard': renderDashboard(); break;
      case 'cronograma': renderCronograma(); break;
      case 'biblioteca': renderBiblioteca(); break;
      case 'flashcards': renderFlashcards(); break;
      case 'questoes': renderQuestoes(); break;
      case 'discursiva': renderDiscursiva(); break;
    }
  }

  // =========================================================================
  // VISÃO 1 — DASHBOARD & PROGRESSO 60 DIAS
  // =========================================================================
  function renderDashboard() {
    const el = document.getElementById('view-dashboard');
    const m = computeMetrics();
    const cd = getCountdownParts();
    const C = 2 * Math.PI * 76;
    const frac = UI.pomoTotalSec > 0 ? UI.pomoRemainingSec / UI.pomoTotalSec : 1;

    const m1Discs = OFFICIAL_DISCIPLINES.filter((d) => d.peso === 1);
    const m2Discs = OFFICIAL_DISCIPLINES.filter((d) => d.peso === 2);

    const renderDiscCard = (d) => {
      const s = m.byDisc[d.name];
      const acc = s.qAnswered > 0 ? Math.round((s.qCorrect / s.qAnswered) * 100) : null;
      const barClass = acc === null ? '' : acc < 50 ? 'red' : acc < 75 ? 'gold' : 'green';
      const pctEdital = ((d.pontosEdital / 220) * 100).toFixed(1);
      return `
        <div class="disc-card">
          <div class="disc-card-top">
            <div>
              <div class="disc-name">${escHtml(d.name)}</div>
              <div class="text-xs muted">${d.questoesEdital}q • Peso ${d.peso} • ${d.pontosEdital} pts (${pctEdital}% obj.)${d.temDiscursiva ? ' + Discursiva 30 pts' : ''}</div>
            </div>
            <span class="pill ${s.lessonDone ? 'green' : d.peso === 2 ? 'gold' : 'blue'}">
              ${s.lessonDone ? '✔ Lida' : `P${d.peso}`}
            </span>
          </div>
          <div class="disc-stats-row">
            <span>Questões: <strong class="mono">${s.qAnswered}/${s.qTotal}</strong></span>
            <span>Acerto: <strong class="mono">${acc === null ? '—' : `${acc}%`}</strong></span>
            <span>Cards: <strong class="mono">${s.fcDue} pend.</strong></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${barClass}" style="width: ${acc === null ? (s.lessonDone ? 25 : 0) : acc}%"></div>
          </div>
          <div class="disc-actions">
            <button class="btn-xs ghost" data-dash-lesson="${escHtml(d.lessonPath)}">📖 Aula</button>
            <button class="btn-xs ghost" data-dash-q="${escHtml(d.name)}">📝 Questões</button>
            <button class="btn-xs ghost" data-dash-fc="${escHtml(d.name)}">🗂 Cards</button>
          </div>
        </div>
      `;
    };

    const alertsHtml = [];
    if (m.dueCards > 0) {
      alertsHtml.push(`
        <div class="alert-item urgent">
          <div>
            <strong>${m.dueCards} flashcards SM-2 pendentes hoje</strong>
            <div class="text-xs muted">Revisão ativa mantém retenção acima de 85% nos 60 dias.</div>
          </div>
          <button class="btn-xs primary" id="alertGoCards">Revisar</button>
        </div>
      `);
    }
    if (m.activeErrors > 0) {
      alertsHtml.push(`
        <div class="alert-item danger">
          <div>
            <strong>${m.activeErrors} questões no Caderno de Erros FGV</strong>
            <div class="text-xs muted">Refaça suas questões erradas antes de avançar de fase.</div>
          </div>
          <button class="btn-xs danger" id="alertGoErrors">Refazer</button>
        </div>
      `);
    }
    for (const al of m.spacedAlerts.slice(0, 5)) {
      alertsHtml.push(`
        <div class="alert-item urgent">
          <div>
            <span class="pill gold">${escHtml(al.kind)}</span> <strong>${escHtml(al.title)}</strong>
            <div class="text-xs muted">${escHtml(al.sub)}</div>
          </div>
          <button class="btn-xs ghost" data-spaced-idx="${m.spacedAlerts.indexOf(al)}">${escHtml(al.btnLabel)}</button>
        </div>
      `);
    }
    if (alertsHtml.length === 0) {
      alertsHtml.push(`
        <div class="alert-item ok">
          <div>
            <strong>Ciclo de Revisão 1-7-15-30 em dia!</strong>
            <div class="text-xs muted">Marque dias no Cronograma 60D e aulas concluídas para gerar alertas automáticos de revisão espaçada.</div>
          </div>
        </div>
      `);
    }

    const lastSimsHtml = STATE.simuladoHistory.length === 0
      ? `<p class="text-sm muted" style="margin:0;">Nenhum simulado cronometrado concluído ainda. Faça o Simulado 01 no Dia 30 ou monte um Simulado Personalizado!</p>`
      : STATE.simuladoHistory.slice(0, 3).map((s, idx) => `
          <div class="alert-item ${s.approved ? 'ok' : 'danger'}">
            <div>
              <strong>${escHtml(s.nome)}</strong>
              <div class="text-xs muted">${new Date(s.date).toLocaleDateString('pt-BR')} • ${s.totalPoints}/${s.totalMax} pts (${s.totalPct}%) • ${s.approved ? 'APROVADO NO CORTE' : 'FORA DO CORTE FGV'}</div>
            </div>
            <button class="btn-xs ghost" data-view-sim-hist="${idx}">Ver Boletim</button>
          </div>
        `).join('');

    el.innerHTML = `
      <div class="stack-20">
        <!-- Hero Banner + Contagem Regressiva -->
        <div class="hero-banner">
          <div>
            <div class="hero-eyebrow">🎯 Edital nº 1/2026-RFB • Banca FGV • 280 Pontos Totais</div>
            <h2>Rumo à Nomeação como Auditor-Fiscal da Receita Federal</h2>
            <p>Protocolo integrado de 60 dias: 60q Básicas (Peso 1) + 80q Específicas (Peso 2) + 2 Discursivas (60 pts). Regra de corte: ≥ 50% em cada módulo e zero disciplinas zeradas.</p>
            <div class="hero-progress-label">
              <span>Progresso Global do Curso 60 Dias</span>
              <span class="mono">${m.globalPct}% concluído</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${m.globalPct}%"></div>
            </div>
          </div>
          <div>
            <div class="text-xs" style="text-transform:uppercase;letter-spacing:0.06em;opacity:0.8;margin-bottom:8px;text-align:center;">
              Contagem Regressiva • Prova 21/03/2027
            </div>
            <div class="countdown-grid">
              <div class="countdown-cell"><span class="countdown-num mono" id="cdDays">${cd.days}</span><span class="countdown-unit">Dias</span></div>
              <div class="countdown-cell"><span class="countdown-num mono" id="cdHours">${String(cd.hours).padStart(2, '0')}</span><span class="countdown-unit">Horas</span></div>
              <div class="countdown-cell"><span class="countdown-num mono" id="cdMins">${String(cd.minutes).padStart(2, '0')}</span><span class="countdown-unit">Min</span></div>
            </div>
            <div class="flex-row" style="justify-content:center;margin-top:14px;">
              <button class="btn-sm" style="background:#fff;color:#0f294a;" id="heroGoCrono">📅 Abrir Cronograma</button>
              <button class="btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.28);" id="heroGoSim">⏱ Rodar Simulado FGV</button>
            </div>
          </div>
        </div>

        <!-- KPIs -->
        <div class="grid-4">
          <div class="kpi-card">
            <span class="kpi-label">Cronograma 60 Dias</span>
            <span class="kpi-value mono">${m.doneDays} <span class="text-sm muted">/ ${m.totalDays}</span></span>
            <span class="kpi-sub">Trilha ativa: <strong>${STATE.track}/dia</strong></span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Aulas Completas</span>
            <span class="kpi-value mono">${m.doneLessons} <span class="text-sm muted">/ ${m.totalLessons}</span></span>
            <span class="kpi-sub">${(DATA.meta.stats.totalWords || 0).toLocaleString('pt-BR')} palavras de conteúdo</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Questões &amp; Desempenho</span>
            <span class="kpi-value mono">${m.answeredCount > 0 ? `${m.accuracyPct}%` : '—'}</span>
            <span class="kpi-sub">${m.correctCount}/${m.answeredCount} acertos (${m.totalQuestions} no banco)</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Flashcards SM-2 Hoje</span>
            <span class="kpi-value mono">${m.dueCards}</span>
            <span class="kpi-sub">${m.reviewedToday} revisados hoje • ${m.totalCards} no total</span>
          </div>
        </div>

        <!-- Linha Principal: Pomodoro + Revisão Espaçada -->
        <div class="grid-2">
          <!-- Timer Pomodoro 50/10 -->
          <div class="card pomo-card">
            <div class="card-header" style="width:100%;margin-bottom:4px;">
              <div style="text-align:left;">
                <h3 class="card-title">Timer Pomodoro 50 / 10</h3>
                <p class="card-sub">Sessões hoje: <strong class="mono">${STATE.pomodoro.todaySessions}</strong> • Total acumulado: <strong class="mono">${STATE.pomodoro.totalSessions}</strong></p>
              </div>
              <button class="btn-xs ghost" id="dashPomoSound" title="Ativar ou silenciar som ao finalizar">
                ${STATE.pomodoro.soundEnabled ? '🔔 Som ON' : '🔕 Som OFF'}
              </button>
            </div>

            <div class="pomo-mode-tabs">
              <button class="pomo-mode-btn ${UI.pomoMode === 'focus50' ? 'active' : ''}" data-pomo-mode="focus50">Foco 50m</button>
              <button class="pomo-mode-btn ${UI.pomoMode === 'break10' ? 'active' : ''}" data-pomo-mode="break10">Pausa 10m</button>
              <button class="pomo-mode-btn ${UI.pomoMode === 'sprint25' ? 'active' : ''}" data-pomo-mode="sprint25">Sprint 25m</button>
            </div>

            <div class="pomo-ring-wrap">
              <svg class="pomo-ring-svg" viewBox="0 0 176 176">
                <circle class="pomo-ring-bg" cx="88" cy="88" r="76"></circle>
                <circle class="pomo-ring-fg ${UI.pomoMode === 'break10' ? 'break' : ''}" id="dashPomoRing" cx="88" cy="88" r="76"
                  style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - frac)};"></circle>
              </svg>
              <div class="pomo-center">
                <span class="pomo-clock mono" id="dashPomoClock">${formatMMSS(UI.pomoRemainingSec)}</span>
                <span class="pomo-state-lbl" id="dashPomoState">${UI.pomoRunning ? (UI.pomoMode === 'break10' ? 'Em pausa' : 'Em foco') : 'Pronto'}</span>
              </div>
            </div>

            <div class="flex-row" style="justify-content:center;">
              <button class="btn primary" id="dashPomoToggle">${UI.pomoRunning ? '⏸ Pausar' : '▶ Iniciar'}</button>
              <button class="btn ghost" id="dashPomoReset">↺ Reiniciar</button>
              <button class="btn ghost" id="dashPomoTestSound" title="Testar campainha suave">🔊</button>
            </div>
          </div>

          <!-- Alertas 1-7-15-30 + Simulados -->
          <div class="stack-16">
            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Alertas de Revisão Espaçada (1-7-15-30d)</h3>
                  <p class="card-sub">Revisão ativa + SM-2 + Caderno de Erros</p>
                </div>
              </div>
              <div class="stack-16" style="gap:9px;">
                ${alertsHtml.join('')}
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Histórico de Simulados FGV</h3>
                  <p class="card-sub">Corte oficial: ≥ 50% M1, ≥ 50% M2 e 0 zeradas</p>
                </div>
                <button class="btn-xs soft" id="dashGoSimTab">Ir para Simulador →</button>
              </div>
              <div class="stack-16" style="gap:8px;">
                ${lastSimsHtml}
              </div>
            </div>
          </div>
        </div>

        <!-- Cobertura por Disciplina: Módulo II (Peso 2 - Prioridade Máxima) -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Módulo II — Conhecimentos Específicos (Peso 2 • 80q = 160 pts • 72,7% da Objetiva)</h3>
              <p class="card-sub">Corte mínimo obrigatório: 80 pontos (50%) e nenhuma disciplina zerada</p>
            </div>
            <span class="pill gold">PRIORIDADE MÁXIMA</span>
          </div>
          <div class="disc-grid">${m2Discs.map(renderDiscCard).join('')}</div>
        </div>

        <!-- Cobertura por Disciplina: Módulo I (Peso 1) -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Módulo I — Conhecimentos Básicos (Peso 1 • 60q = 60 pts • 27,3% da Objetiva)</h3>
              <p class="card-sub">Corte mínimo obrigatório: 30 pontos (50%) e nenhuma disciplina zerada</p>
            </div>
            <span class="pill blue">CONHECIMENTOS BÁSICOS</span>
          </div>
          <div class="disc-grid">${m1Discs.map(renderDiscCard).join('')}</div>
        </div>

        <!-- Prova Discursiva -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Prova Discursiva — 2 Estudos de Caso (60 pts • 20 a 30 linhas cada)</h3>
              <p class="card-sub">Direito Tributário (30 pts) + Legislação Aduaneira (30 pts) • Aplicada junto com o Módulo I pela manhã</p>
            </div>
            <button class="btn-sm navy" id="dashGoDiscursiva">✍ Abrir Oficina Discursiva (${(DATA.discursivaCases || []).length} casos)</button>
          </div>
          <div class="grid-2">
            <div class="disc-card">
              <div class="disc-card-top">
                <div class="disc-name">Discursiva — Direito Tributário (30 pts)</div>
                <span class="pill violet">CTN • LC 225 • CBS</span>
              </div>
              <div class="text-xs muted">Rascunhos salvos: <strong>${Object.keys(STATE.discursivaDrafts).filter((k) => { const c = (DATA.discursivaCases || []).find((x) => x.id === k); return c && c.disciplina.includes('Tributário') && STATE.discursivaDrafts[k].text; }).length}</strong></div>
            </div>
            <div class="disc-card">
              <div class="disc-card-top">
                <div class="disc-name">Discursiva — Legislação Aduaneira (30 pts)</div>
                <span class="pill violet">RA • AVA/GATT • Regimes</span>
              </div>
              <div class="text-xs muted">Rascunhos salvos: <strong>${Object.keys(STATE.discursivaDrafts).filter((k) => { const c = (DATA.discursivaCases || []).find((x) => x.id === k); return c && c.disciplina.includes('Aduaneira') && STATE.discursivaDrafts[k].text; }).length}</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind events Dashboard
    el.querySelector('#heroGoCrono')?.addEventListener('click', () => navigateTo('cronograma'));
    el.querySelector('#heroGoSim')?.addEventListener('click', () => { UI.qSubtab = 'simulado'; navigateTo('questoes'); });
    el.querySelector('#dashGoSimTab')?.addEventListener('click', () => { UI.qSubtab = 'simulado'; navigateTo('questoes'); });
    el.querySelector('#dashGoDiscursiva')?.addEventListener('click', () => navigateTo('discursiva'));
    el.querySelector('#alertGoCards')?.addEventListener('click', () => openFlashcardsFor('ALL', true));
    el.querySelector('#alertGoErrors')?.addEventListener('click', () => openQuestionsFor('ALL', 'ERRORS'));

    el.querySelector('#dashPomoToggle')?.addEventListener('click', togglePomodoro);
    el.querySelector('#dashPomoReset')?.addEventListener('click', resetPomodoro);
    el.querySelector('#dashPomoTestSound')?.addEventListener('click', playSoftChime);
    el.querySelector('#dashPomoSound')?.addEventListener('click', () => {
      STATE.pomodoro.soundEnabled = !STATE.pomodoro.soundEnabled;
      saveState();
      renderDashboard();
    });
    el.querySelectorAll('[data-pomo-mode]').forEach((b) => {
      b.addEventListener('click', () => setPomodoroMode(b.dataset.pomoMode));
    });

    el.querySelectorAll('[data-dash-lesson]').forEach((b) => {
      b.addEventListener('click', () => openLesson(b.dataset.dashLesson));
    });
    el.querySelectorAll('[data-dash-q]').forEach((b) => {
      b.addEventListener('click', () => openQuestionsFor(b.dataset.dashQ));
    });
    el.querySelectorAll('[data-dash-fc]').forEach((b) => {
      b.addEventListener('click', () => openFlashcardsFor(b.dataset.dashFc, false));
    });
    el.querySelectorAll('[data-spaced-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = m.spacedAlerts[Number(b.dataset.spacedIdx)];
        if (item && item.action) item.action();
      });
    });
    el.querySelectorAll('[data-view-sim-hist]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.simReport = STATE.simuladoHistory[Number(b.dataset.viewSimHist)];
        UI.qSubtab = 'simulado';
        navigateTo('questoes');
      });
    });
  }

  // =========================================================================
  // VISÃO 2 — CRONOGRAMA INTERATIVO DE 60 DIAS
  // =========================================================================
  const TRACK_CONFIG = {
    '4h': { label: '4h/dia (Trabalha)', scale: 0.72, qScale: 0.75, fcScale: 0.8, targetMin: 240 },
    '6h': { label: '6h/dia (Padrão)', scale: 1.0, qScale: 1.0, fcScale: 1.0, targetMin: 360 },
    '8h': { label: '8h+/dia (Exclusiva)', scale: 1.32, qScale: 1.35, fcScale: 1.3, targetMin: 480 },
  };

  function tipoBadgeClass(tipo) {
    const t = String(tipo || '').toLowerCase();
    if (t.includes('simulado')) return 'red';
    if (t.includes('discursiva')) return 'violet';
    if (t.includes('quest')) return 'gold';
    if (t.includes('revis') || t.includes('flash')) return 'green';
    return 'blue';
  }

  function renderCronograma() {
    const el = document.getElementById('view-cronograma');
    const days = DATA.cronograma || [];

    if (days.length === 0) {
      el.innerHTML = `<div class="empty-state"><h3>Cronograma de 60 Dias ainda não compilado</h3><p>Execute <code>node portal-interativo/build-bundle.mjs</code> após a entrega de <code>00-plano-60-dias-e-metodologia/cronograma.json</code>.</p></div>`;
      return;
    }

    const track = TRACK_CONFIG[STATE.track] || TRACK_CONFIG['6h'];
    const fases = Array.from(new Set(days.map((d) => d.fase)));
    const semanas = Array.from(new Set(days.map((d) => d.semana))).sort((a, b) => a - b);

    const q = UI.cronoSearch.trim().toLowerCase();
    const filtered = days.filter((d) => {
      if (UI.cronoFase !== 'ALL' && d.fase !== UI.cronoFase) return false;
      if (UI.cronoSemana !== 'ALL' && String(d.semana) !== String(UI.cronoSemana)) return false;
      const isDone = Boolean(STATE.completedDays[d.dia]);
      if (UI.cronoStatus === 'DONE' && !isDone) return false;
      if (UI.cronoStatus === 'PENDING' && isDone) return false;
      if (q) {
        const hay = `${d.dia} ${d.titulo} ${d.fase} ${d.tecnicaDoDia || ''} ${(d.blocos || []).map((b) => `${b.disciplina} ${b.atividade}`).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const doneCount = Object.keys(STATE.completedDays).length;
    const pct = Math.round((doneCount / days.length) * 100);

    el.innerHTML = `
      <div class="stack-16">
        <!-- Barra de Trilha e Filtros -->
        <div class="filter-bar">
          <div>
            <div class="text-xs muted" style="font-weight:700;margin-bottom:4px;">TRILHA DIÁRIA</div>
            <div class="track-switcher" role="group" aria-label="Seletor de Trilha Diária">
              ${['4h', '6h', '8h'].map((k) => `
                <button class="track-btn ${STATE.track === k ? 'active' : ''}" data-track="${k}">${TRACK_CONFIG[k].label}</button>
              `).join('')}
            </div>
          </div>

          <select class="select" id="cronoFaseSel" aria-label="Filtrar por Fase">
            <option value="ALL">Todas as Fases (Dias 1–60)</option>
            ${fases.map((f) => `<option value="${escHtml(f)}" ${UI.cronoFase === f ? 'selected' : ''}>${escHtml(f)}</option>`).join('')}
          </select>

          <select class="select" id="cronoSemSel" aria-label="Filtrar por Semana">
            <option value="ALL">Todas as Semanas</option>
            ${semanas.map((s) => `<option value="${s}" ${String(UI.cronoSemana) === String(s) ? 'selected' : ''}>Semana ${s}</option>`).join('')}
          </select>

          <select class="select" id="cronoStatusSel" aria-label="Filtrar por Status">
            <option value="ALL" ${UI.cronoStatus === 'ALL' ? 'selected' : ''}>Todos (${days.length})</option>
            <option value="PENDING" ${UI.cronoStatus === 'PENDING' ? 'selected' : ''}>Pendentes (${days.length - doneCount})</option>
            <option value="DONE" ${UI.cronoStatus === 'DONE' ? 'selected' : ''}>Concluídos (${doneCount})</option>
          </select>

          <input type="search" class="input" id="cronoSearchInput" placeholder="Buscar disciplina ou tema..." value="${escHtml(UI.cronoSearch)}" style="min-width:210px;flex:1;">
        </div>

        <!-- Barra de Progresso do Cronograma -->
        <div class="card" style="padding:14px 18px;">
          <div class="flex-row" style="justify-content:space-between;margin-bottom:8px;">
            <span class="text-sm"><strong>${doneCount} de ${days.length} dias concluídos</strong> (${pct}%) • Exibindo ${filtered.length} dia(s)</span>
            <span class="text-xs muted">Tempos ajustados automaticamente para a trilha <strong>${track.label}</strong></span>
          </div>
          <div class="progress-track"><div class="progress-fill green" style="width:${pct}%"></div></div>
        </div>

        <!-- Grid de Dias -->
        <div class="day-grid">
          ${filtered.map((d) => {
            const isDone = Boolean(STATE.completedDays[d.dia]);
            const blocos = d.blocos || [];
            const totalMinScaled = blocos.reduce((acc, b) => acc + Math.max(15, Math.round((b.duracaoMin || 60) * track.scale / 5) * 5), 0);
            const hStr = `${Math.floor(totalMinScaled / 60)}h${String(totalMinScaled % 60).padStart(2, '0')}`;
            const metaQ = Math.max(5, Math.round((d.metaQuestoes || 30) * track.qScale));
            const metaFc = Math.max(10, Math.round((d.metaFlashcards || 25) * track.fcScale));

            return `
              <article class="day-card ${isDone ? 'done' : ''}">
                <div class="day-card-head">
                  <input type="checkbox" class="day-check" data-toggle-day="${d.dia}" ${isDone ? 'checked' : ''} aria-label="Marcar Dia ${d.dia} como concluído">
                  <span class="day-num-badge">DIA ${String(d.dia).padStart(2, '0')}</span>
                  <div style="flex:1;min-width:0;">
                    <h3 class="day-title">${escHtml(d.titulo)}</h3>
                    <div class="day-meta">Sem ${d.semana} • ${escHtml(d.fase)} • <strong class="mono">${hStr}</strong></div>
                  </div>
                </div>

                <div class="bloco-list">
                  ${blocos.map((b, bi) => {
                    const bKey = `d${d.dia}-b${bi}`;
                    const bDone = Boolean(STATE.completedBlocks[bKey]);
                    const mins = Math.max(15, Math.round((b.duracaoMin || 60) * track.scale / 5) * 5);
                    const hasLesson = LESSON_MAP.has(b.moduloPath);
                    const isOfficialDisc = OFFICIAL_DISCIPLINES.some((od) => od.name === b.disciplina);
                    const isSim = String(b.tipo || '').toLowerCase() === 'simulado';
                    const isDisc = String(b.tipo || '').toLowerCase() === 'discursiva';

                    return `
                      <div class="bloco-item ${bDone ? 'bloco-done' : ''}">
                        <div class="bloco-top">
                          <input type="checkbox" data-toggle-block="${bKey}" ${bDone ? 'checked' : ''} aria-label="Concluir bloco">
                          <span class="bloco-disc">${escHtml(b.disciplina)}</span>
                          <span class="pill ${tipoBadgeClass(b.tipo)}">${escHtml(b.tipo || 'estudo')}</span>
                          <span class="text-xs mono muted">${mins}m</span>
                        </div>
                        <div class="bloco-act">${escHtml(b.atividade)}</div>
                        <div class="bloco-links">
                          ${hasLesson ? `<button class="btn-xs ghost" data-crono-lesson="${escHtml(b.moduloPath)}">📖 Abrir Aula</button>` : ''}
                          ${isSim
                            ? `<button class="btn-xs soft" data-crono-sim="1">⏱ Abrir Simulador</button>`
                            : isDisc
                              ? `<button class="btn-xs soft" data-crono-disc="1">✍ Oficina Discursiva</button>`
                              : isOfficialDisc
                                ? `<button class="btn-xs ghost" data-crono-q="${escHtml(b.disciplina)}">📝 Questões</button>
                                   <button class="btn-xs ghost" data-crono-fc="${escHtml(b.disciplina)}">🗂 Flashcards</button>`
                                : ''
                          }
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>

                <div class="day-footer">
                  <div class="flex-row" style="justify-content:space-between;">
                    <span>🎯 Meta: <strong class="mono">${metaQ}</strong> questões • <strong class="mono">${metaFc}</strong> cards</span>
                    ${isDone ? `<span class="pill green">✔ Concluído</span>` : ''}
                  </div>
                  ${d.tecnicaDoDia ? `<div>🧠 <strong>Técnica:</strong> ${escHtml(d.tecnicaDoDia)}</div>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Bind events Cronograma
    el.querySelectorAll('[data-track]').forEach((b) => {
      b.addEventListener('click', () => {
        STATE.track = b.dataset.track;
        saveState();
        renderCronograma();
      });
    });
    el.querySelector('#cronoFaseSel')?.addEventListener('change', (e) => { UI.cronoFase = e.target.value; renderCronograma(); });
    el.querySelector('#cronoSemSel')?.addEventListener('change', (e) => { UI.cronoSemana = e.target.value; renderCronograma(); });
    el.querySelector('#cronoStatusSel')?.addEventListener('change', (e) => { UI.cronoStatus = e.target.value; renderCronograma(); });
    bindSearchWithFocus(el, 'cronoSearchInput', (val) => { UI.cronoSearch = val; renderCronograma(); });

    el.querySelectorAll('[data-toggle-day]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const dia = chk.dataset.toggleDay;
        if (chk.checked) {
          STATE.completedDays[dia] = new Date().toISOString();
          showToast(`Dia ${dia} concluído! Revisões 1-7-15-30 agendadas.`, 'success');
        } else {
          delete STATE.completedDays[dia];
        }
        saveState();
        renderCronograma();
      });
    });

    el.querySelectorAll('[data-toggle-block]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const k = chk.dataset.toggleBlock;
        if (chk.checked) STATE.completedBlocks[k] = true;
        else delete STATE.completedBlocks[k];
        saveState();
        renderCronograma();
      });
    });

    el.querySelectorAll('[data-crono-lesson]').forEach((b) => b.addEventListener('click', () => openLesson(b.dataset.cronoLesson)));
    el.querySelectorAll('[data-crono-q]').forEach((b) => b.addEventListener('click', () => openQuestionsFor(b.dataset.cronoQ)));
    el.querySelectorAll('[data-crono-fc]').forEach((b) => b.addEventListener('click', () => openFlashcardsFor(b.dataset.cronoFc, false)));
    el.querySelectorAll('[data-crono-sim]').forEach((b) => b.addEventListener('click', () => { UI.qSubtab = 'simulado'; navigateTo('questoes'); }));
    el.querySelectorAll('[data-crono-disc]').forEach((b) => b.addEventListener('click', () => navigateTo('discursiva')));
  }

  // =========================================================================
  // VISÃO 3 — BIBLIOTECA & LEITOR DE AULAS COMPLETAS
  // =========================================================================
  function searchLessonsFullText(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (const lesson of DATA.lessons) {
      const titleIdx = lesson.title.toLowerCase().indexOf(q);
      const bodyLower = lesson.content.toLowerCase();
      let count = 0;
      let pos = 0;
      let firstPos = -1;
      while ((pos = bodyLower.indexOf(q, pos)) !== -1) {
        if (firstPos === -1) firstPos = pos;
        count++;
        pos += q.length;
        if (count >= 99) break;
      }
      if (titleIdx !== -1 || count > 0) {
        let snippet = '';
        if (firstPos !== -1) {
          const start = Math.max(0, firstPos - 55);
          const end = Math.min(lesson.content.length, firstPos + q.length + 85);
          const rawSnip = lesson.content.slice(start, end).replace(/\s+/g, ' ');
          const safeSnip = escHtml(rawSnip);
          const re = new RegExp(`(${escHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
          snippet = (start > 0 ? '…' : '') + safeSnip.replace(re, '<mark>$1</mark>') + (end < lesson.content.length ? '…' : '');
        }
        results.push({ lesson, count: count + (titleIdx !== -1 ? 5 : 0), rawMatches: count, snippet });
      }
    }
    return results.sort((a, b) => b.count - a.count);
  }

  function renderBiblioteca() {
    const el = document.getElementById('view-biblioteca');
    if (DATA.lessons.length === 0) {
      el.innerHTML = `<div class="empty-state"><h3>Nenhuma aula carregada ainda</h3><p>Rode <code>node portal-interativo/build-bundle.mjs</code> para compilar os módulos Markdown.</p></div>`;
      return;
    }

    if (!LESSON_MAP.has(UI.currentLessonPath)) {
      UI.currentLessonPath = DATA.lessons[0].path;
    }
    const lesson = LESSON_MAP.get(UI.currentLessonPath);
    const lessonIdx = DATA.lessons.findIndex((l) => l.path === lesson.path);
    const prevLesson = lessonIdx > 0 ? DATA.lessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < DATA.lessons.length - 1 ? DATA.lessons[lessonIdx + 1] : null;
    const isDone = Boolean(STATE.completedLessons[lesson.path]);
    const feynman = STATE.feynmanNotes[lesson.path] || { text: '', updatedAt: null };

    // Agrupa aulas por módulo
    const grouped = new Map();
    for (const l of DATA.lessons) {
      if (!grouped.has(l.folder)) grouped.set(l.folder, { title: l.folderTitle, items: [] });
      grouped.get(l.folder).items.push(l);
    }

    const searchHits = UI.librarySearch.trim().length >= 2 ? searchLessonsFullText(UI.librarySearch) : null;

    const sidebarListHtml = searchHits !== null
      ? `
        <div class="text-xs muted">${searchHits.length} aula(s) encontradas para "<strong>${escHtml(UI.librarySearch)}</strong>"</div>
        <div class="search-results-list">
          ${searchHits.length === 0
            ? `<div class="text-sm muted" style="padding:12px 0;">Nenhum trecho encontrado.</div>`
            : searchHits.map((h) => `
                <button class="search-hit" data-open-lesson="${escHtml(h.lesson.path)}">
                  <div style="font-weight:700;font-size:13px;">${escHtml(h.lesson.title)}</div>
                  <div class="text-xs muted" style="margin:2px 0 4px;">${escHtml(h.lesson.folderTitle)} • ${h.rawMatches} ocorrência(s)</div>
                  ${h.snippet ? `<div class="text-xs" style="line-height:1.45;">${h.snippet}</div>` : ''}
                </button>
              `).join('')
          }
        </div>
      `
      : `
        <div class="library-tree">
          ${Array.from(grouped.entries()).map(([, grp]) => `
            <div>
              <div class="tree-group-title">${escHtml(grp.title)}</div>
              ${grp.items.map((item) => {
                const active = item.path === lesson.path;
                const done = Boolean(STATE.completedLessons[item.path]);
                return `
                  <button class="tree-lesson-btn ${active ? 'active' : ''}" data-open-lesson="${escHtml(item.path)}">
                    <span style="flex-shrink:0;">${done ? '✅' : '📄'}</span>
                    <span style="flex:1;min-width:0;">
                      <div>${escHtml(item.title)}</div>
                      <div class="text-xs muted">${item.readMinutes} min • ${item.words.toLocaleString('pt-BR')} pal.</div>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>
      `;

    const isOfficialDisc = OFFICIAL_DISCIPLINES.some((d) => d.name === lesson.disciplina);
    const tocHtml = (lesson.headings || []).length > 0
      ? lesson.headings.map((h) => `<a class="toc-link lvl-${h.level}" href="#${escHtml(h.id)}">${escHtml(h.text)}</a>`).join('')
      : `<div class="text-xs muted">Sem subseções indexadas.</div>`;

    el.innerHTML = `
      <div class="reader-layout">
        <!-- Painel Esquerdo: Busca Full-Text + Árvore -->
        <aside class="library-pane">
          <input type="search" class="input" id="libSearchInput" placeholder="Buscar em todas as aulas..." value="${escHtml(UI.librarySearch)}" aria-label="Busca full-text nas aulas">
          ${sidebarListHtml}
        </aside>

        <!-- Painel Central: Leitor Markdown -->
        <article class="reader-main">
          <div class="reader-header">
            <div class="flex-row">
              <span class="pill blue">${escHtml(lesson.folderTitle)}</span>
              ${lesson.peso ? `<span class="pill ${lesson.peso === 2 ? 'gold' : 'blue'}">Peso ${lesson.peso}</span>` : ''}
              <span class="pill">${lesson.lines.toLocaleString('pt-BR')} linhas • ${lesson.readMinutes} min de leitura</span>
            </div>
            <h2>${escHtml(lesson.title)}</h2>
            <div class="flex-row">
              <button class="btn-sm ${isDone ? 'success' : 'primary'}" id="btnToggleLessonDone">
                ${isDone ? '✔ Aula Concluída (clique p/ desfazer)' : '✓ Marcar aula como concluída'}
              </button>
              ${isOfficialDisc ? `
                <button class="btn-sm ghost" id="btnLessonQuestions">📝 Questões de ${escHtml(lesson.disciplina)}</button>
                <button class="btn-sm ghost" id="btnLessonFlashcards">🗂 Flashcards</button>
              ` : ''}
            </div>
          </div>

          <div class="md-body" id="lessonMdBody">
            ${renderMarkdown(lesson.content)}
          </div>

          <!-- Painel de Anotações Feynman Pessoais -->
          <div class="feynman-panel">
            <div class="flex-row" style="justify-content:space-between;">
              <div>
                <strong>🧠 Anotações Feynman Pessoais</strong>
                <div class="text-xs muted">Explique os conceitos desta aula com suas próprias palavras (sem consultar). Salvo automaticamente no navegador.</div>
              </div>
              <span class="text-xs mono muted" id="feynmanStatus">${feynman.updatedAt ? `Salvo às ${new Date(feynman.updatedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : 'Rascunho livre'}</span>
            </div>
            <textarea class="textarea" id="feynmanInput" placeholder="Ex.: Em poucas linhas, qual é a regra-matriz, as 3 exceções que a FGV ama e o erro que eu não posso cometer aqui?">${escHtml(feynman.text)}</textarea>
          </div>

          <!-- Navegação Aula Anterior / Próxima -->
          <div class="flex-row" style="justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid var(--border);">
            ${prevLesson ? `<button class="btn-sm ghost" data-open-lesson="${escHtml(prevLesson.path)}">← ${escHtml(prevLesson.title.slice(0, 38))}</button>` : '<span></span>'}
            ${nextLesson ? `<button class="btn-sm ghost" data-open-lesson="${escHtml(nextLesson.path)}">${escHtml(nextLesson.title.slice(0, 38))} →</button>` : '<span></span>'}
          </div>
        </article>

        <!-- Painel Direito: Sumário TOC -->
        <aside class="toc-pane" aria-label="Sumário da Aula">
          <h4 class="toc-title">Sumário (TOC)</h4>
          ${tocHtml}
        </aside>
      </div>
    `;

    // Bind events Biblioteca
    const searchInput = el.querySelector('#libSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        const selStart = e.target.selectionStart;
        UI.librarySearch = val;
        renderBiblioteca();
        const refocused = document.getElementById('libSearchInput');
        if (refocused) {
          refocused.focus();
          try { refocused.setSelectionRange(selStart, selStart); } catch (_) {}
        }
      });
    }

    el.querySelectorAll('[data-open-lesson]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.currentLessonPath = b.dataset.openLesson;
        renderBiblioteca();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    el.querySelector('#btnToggleLessonDone')?.addEventListener('click', () => {
      if (STATE.completedLessons[lesson.path]) {
        delete STATE.completedLessons[lesson.path];
        showToast('Aula desmarcada.', 'info');
      } else {
        STATE.completedLessons[lesson.path] = new Date().toISOString();
        showToast('Aula marcada como concluída! Revisão 1-7-15-30 ativada.', 'success');
      }
      saveState();
      renderBiblioteca();
    });

    el.querySelector('#btnLessonQuestions')?.addEventListener('click', () => openQuestionsFor(lesson.disciplina));
    el.querySelector('#btnLessonFlashcards')?.addEventListener('click', () => openFlashcardsFor(lesson.disciplina, false));

    // Copiar blocos de código
    el.querySelectorAll('[data-copy-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const txt = decodeURIComponent(btn.dataset.copyCode);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => showToast('Código copiado!', 'success')).catch(() => {});
        }
      });
    });

    // Auto-save Anotações Feynman
    const feynmanInput = el.querySelector('#feynmanInput');
    let feynTimer = null;
    feynmanInput?.addEventListener('input', () => {
      clearTimeout(feynTimer);
      feynTimer = setTimeout(() => {
        const nowIso = new Date().toISOString();
        STATE.feynmanNotes[lesson.path] = { text: feynmanInput.value, updatedAt: nowIso };
        saveState();
        const st = document.getElementById('feynmanStatus');
        if (st) st.textContent = `Salvo às ${new Date(nowIso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
      }, 300);
    });
  }

  // =========================================================================
  // VISÃO 4 — FLASHCARDS SM-2 (ANKI NO NAVEGADOR)
  // =========================================================================
  function getFilteredFlashcards() {
    const q = UI.fcSearch.trim().toLowerCase();
    return DATA.flashcards.filter((fc) => {
      if (UI.fcModulo !== 'ALL' && fc.modulo !== UI.fcModulo) return false;
      if (UI.fcDisciplina !== 'ALL' && fc.disciplina !== UI.fcDisciplina) return false;
      if (UI.fcPrioridade !== 'ALL' && fc.prioridade !== UI.fcPrioridade) return false;
      if (UI.fcDueOnly && !isCardDueToday(fc.id) && !UI.fcSessionRequeue.includes(fc.id)) return false;
      if (q) {
        const hay = `${fc.frente} ${fc.verso} ${fc.dica_fgv} ${fc.topico} ${(fc.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderFlashcards() {
    const el = document.getElementById('view-flashcards');
    if (DATA.flashcards.length === 0) {
      el.innerHTML = `<div class="empty-state"><h3>Nenhum flashcard carregado ainda</h3><p>Rode <code>node portal-interativo/build-bundle.mjs</code> quando os pacotes de conteúdo forem concluídos.</p></div>`;
      return;
    }

    const modulos = Array.from(new Set(DATA.flashcards.map((f) => f.modulo)));
    const disciplinas = Array.from(new Set(DATA.flashcards.map((f) => f.disciplina)));
    const filtered = getFilteredFlashcards();

    // Estatísticas SM-2
    const records = Object.values(STATE.sm2);
    const totalReviews = records.reduce((acc, r) => acc + (r.totalReviews || 0), 0);
    const goodReviews = records.reduce((acc, r) => acc + (r.goodCount || 0), 0);
    const retentionPct = totalReviews > 0 ? Math.round((goodReviews / totalReviews) * 100) : 100;
    const avgEf = records.length > 0 ? (records.reduce((acc, r) => acc + (r.easeFactor || 2.5), 0) / records.length).toFixed(2) : '2.50';
    const reviewedToday = records.filter((r) => r.lastReview === todayYMD()).length;

    // Seleciona carta atual (prioriza re-enfileiradas por "Errei", senão primeira do filtro)
    let activeCard = null;
    if (UI.fcCurrentId && filtered.some((f) => f.id === UI.fcCurrentId)) {
      activeCard = filtered.find((f) => f.id === UI.fcCurrentId);
    } else if (filtered.length > 0) {
      // Ordena: (1) pendentes vencidos não re-enfileirados, (2) novos por prioridade,
      // (3) re-enfileirados por "Errei" (em ordem FIFO), mantendo o recém-avaliado por último
      const prioRank = { 'Crítica': 0, 'Alta': 1, 'Média': 2 };
      const sorted = filtered.slice().sort((a, b) => {
        if (filtered.length > 1) {
          if (a.id === UI.fcLastRatedId) return 1;
          if (b.id === UI.fcLastRatedId) return -1;
        }
        const reqA = UI.fcSessionRequeue.indexOf(a.id);
        const reqB = UI.fcSessionRequeue.indexOf(b.id);
        const inReqA = reqA !== -1;
        const inReqB = reqB !== -1;
        if (inReqA !== inReqB) return inReqA ? 1 : -1;
        if (inReqA && inReqB) return reqA - reqB;
        const ra = STATE.sm2[a.id];
        const rb = STATE.sm2[b.id];
        if (ra && !rb) return -1;
        if (!ra && rb) return 1;
        return (prioRank[a.prioridade] ?? 2) - (prioRank[b.prioridade] ?? 2);
      });
      activeCard = sorted[0];
      UI.fcCurrentId = activeCard.id;
    }

    let bodyHtml = '';
    if (UI.fcMode === 'browse') {
      bodyHtml = `
        <div class="stack-16">
          ${filtered.length === 0
            ? `<div class="empty-state"><h3>Nenhum card neste filtro</h3><p>Desmarque "Apenas pendentes hoje" ou limpe os filtros.</p></div>`
            : filtered.slice(0, 80).map((fc) => {
                const rec = STATE.sm2[fc.id];
                return `
                  <div class="card" style="padding:16px;">
                    <div class="flex-row" style="justify-content:space-between;margin-bottom:8px;">
                      <div class="flex-row">
                        <span class="pill blue">${escHtml(fc.disciplina)}</span>
                        <span class="pill ${fc.prioridade === 'Crítica' ? 'red' : fc.prioridade === 'Alta' ? 'gold' : ''}">${escHtml(fc.prioridade)}</span>
                        ${fc.topico ? `<span class="text-xs muted">${escHtml(fc.topico)}</span>` : ''}
                      </div>
                      <span class="text-xs mono muted">${rec ? `Próx: ${rec.nextReview} (EF ${rec.easeFactor})` : 'Novo'}</span>
                    </div>
                    <div style="font-weight:700;margin-bottom:8px;">${renderInlineMd(fc.frente)}</div>
                    <div class="text-sm" style="margin-bottom:8px;color:var(--ink-2);">${renderInlineMd(fc.verso)}</div>
                    <div class="fc-dica-fgv" style="padding:8px 12px;font-size:13px;"><strong>🎯 Radar FGV:</strong> ${renderInlineMd(fc.dica_fgv)}</div>
                  </div>
                `;
              }).join('')
          }
          ${filtered.length > 80 ? `<p class="text-sm muted" style="text-align:center;">Exibindo 80 de ${filtered.length} cards — refine o filtro ou use a busca para localizar cards específicos.</p>` : ''}
        </div>
      `;
    } else if (!activeCard) {
      bodyHtml = `
        <div class="empty-state">
          <h3>🎉 Revisão concluída para este filtro!</h3>
          <p>Todos os flashcards pendentes de hoje foram revisados pelo algoritmo SM-2.</p>
          <div class="flex-row" style="justify-content:center;margin-top:14px;">
            <button class="btn-sm primary" id="btnShowAllCards">Estudar Todos (inclusive já revisados)</button>
            <button class="btn-sm ghost" id="btnResetFcFilters">Limpar Filtros</button>
          </div>
        </div>
      `;
    } else {
      const rec = getSm2Record(activeCard.id);
      const p1 = simulateSm2(rec, 1);
      const p2 = simulateSm2(rec, 2);
      const p3 = simulateSm2(rec, 3);
      const p4 = simulateSm2(rec, 4);

      bodyHtml = `
        <div class="fc-stage">
          <div class="flex-row" style="justify-content:space-between;">
            <span class="text-sm muted">Restantes na fila: <strong class="mono">${filtered.length}</strong> • ID: <span class="mono">${escHtml(activeCard.id)}</span></span>
            <span class="text-xs muted">Atalhos: <code>Espaço</code> virar • <code>1</code> Errei • <code>2</code> Difícil • <code>3</code> Bom • <code>4</code> Fácil</span>
          </div>

          <div class="fc-card ${UI.fcFlipped ? 'flipped' : ''}" id="fcCardSurface" tabindex="0" role="button" aria-label="Cartão de flashcard">
            <div class="flex-row" style="justify-content:space-between;">
              <div class="flex-row">
                <span class="pill blue">${escHtml(activeCard.disciplina)}</span>
                <span class="pill ${activeCard.prioridade === 'Crítica' ? 'red' : activeCard.prioridade === 'Alta' ? 'gold' : ''}">${escHtml(activeCard.prioridade)}</span>
                ${activeCard.topico ? `<span class="pill">${escHtml(activeCard.topico)}</span>` : ''}
              </div>
              <span class="text-xs mono muted">EF ${rec.easeFactor.toFixed(2)} • Rep ${rec.repetitions}</span>
            </div>

            <div>
              <div class="text-xs muted" style="text-transform:uppercase;letter-spacing:0.05em;font-weight:700;">Pergunta / Active Recall</div>
              <div class="fc-front-text">${renderInlineMd(activeCard.frente)}</div>
            </div>

            ${UI.fcFlipped
              ? `
                <div class="fc-answer-box">
                  <div class="text-xs muted" style="text-transform:uppercase;letter-spacing:0.05em;font-weight:700;">Resposta Oficial</div>
                  <div class="fc-back-text">${renderInlineMd(activeCard.verso)}</div>
                  <div class="fc-dica-fgv"><strong>🎯 Radar FGV:</strong> ${renderInlineMd(activeCard.dica_fgv)}</div>
                  ${(activeCard.tags || []).length > 0 ? `<div class="flex-row">${activeCard.tags.map((t) => `<span class="pill">#${escHtml(t)}</span>`).join('')}</div>` : ''}
                </div>
              `
              : `
                <div style="text-align:center;padding-top:12px;">
                  <button class="btn primary" id="btnFlipCard">Revelar Resposta (Espaço)</button>
                </div>
              `
            }
          </div>

          ${UI.fcFlipped ? `
            <div class="sm2-buttons">
              <button class="sm2-btn q1" data-sm2-rate="1"><strong>1 • Errei</strong><span>rever agora (+1d)</span></button>
              <button class="sm2-btn q2" data-sm2-rate="2"><strong>2 • Difícil</strong><span>${p2.interval} dia(s)</span></button>
              <button class="sm2-btn q3" data-sm2-rate="3"><strong>3 • Bom</strong><span>${p3.interval} dia(s)</span></button>
              <button class="sm2-btn q4" data-sm2-rate="4"><strong>4 • Fácil</strong><span>${p4.interval} dia(s)</span></button>
            </div>
          ` : ''}
        </div>
      `;
    }

    el.innerHTML = `
      <div class="stack-16">
        <!-- KPIs SM-2 + Exportação Anki -->
        <div class="grid-4">
          <div class="kpi-card"><span class="kpi-label">No Filtro Atual</span><span class="kpi-value mono">${filtered.length}</span><span class="kpi-sub">de ${DATA.flashcards.length} totais</span></div>
          <div class="kpi-card"><span class="kpi-label">Revisados Hoje</span><span class="kpi-value mono">${reviewedToday}</span><span class="kpi-sub">${totalReviews} revisões acumuladas</span></div>
          <div class="kpi-card"><span class="kpi-label">Retenção SM-2</span><span class="kpi-value mono">${retentionPct}%</span><span class="kpi-sub">Fator de facilidade médio: ${avgEf}</span></div>
          <div class="kpi-card" style="justify-content:center;gap:8px;">
            <button class="btn-sm primary" id="btnExportAnkiAll">⬇ Baixar Anki Completo (.tsv)</button>
            <button class="btn-sm ghost" id="btnExportAnkiFiltered">⬇ Baixar Filtro Atual (${filtered.length})</button>
          </div>
        </div>

        <!-- Filtros -->
        <div class="filter-bar">
          <select class="select" id="fcModSel" aria-label="Filtrar por Módulo">
            <option value="ALL">Todos os Módulos</option>
            ${modulos.map((mod) => `<option value="${escHtml(mod)}" ${UI.fcModulo === mod ? 'selected' : ''}>${escHtml(mod)}</option>`).join('')}
          </select>

          <select class="select" id="fcDiscSel" aria-label="Filtrar por Disciplina">
            <option value="ALL">Todas as Disciplinas</option>
            ${disciplinas.map((d) => `<option value="${escHtml(d)}" ${UI.fcDisciplina === d ? 'selected' : ''}>${escHtml(d)}</option>`).join('')}
          </select>

          <select class="select" id="fcPrioSel" aria-label="Filtrar por Prioridade">
            <option value="ALL">Todas Prioridades</option>
            <option value="Crítica" ${UI.fcPrioridade === 'Crítica' ? 'selected' : ''}>Crítica</option>
            <option value="Alta" ${UI.fcPrioridade === 'Alta' ? 'selected' : ''}>Alta</option>
            <option value="Média" ${UI.fcPrioridade === 'Média' ? 'selected' : ''}>Média</option>
          </select>

          <label class="flex-row text-sm" style="gap:6px;cursor:pointer;">
            <input type="checkbox" id="fcDueChk" ${UI.fcDueOnly ? 'checked' : ''}>
            <span>Apenas pendentes hoje</span>
          </label>

          <input type="search" class="input" id="fcSearchInput" placeholder="Buscar nos flashcards..." value="${escHtml(UI.fcSearch)}" style="min-width:170px;flex:1;">

          <div class="subtabs">
            <button class="subtab-btn ${UI.fcMode === 'study' ? 'active' : ''}" data-fc-mode="study">Estudar SM-2</button>
            <button class="subtab-btn ${UI.fcMode === 'browse' ? 'active' : ''}" data-fc-mode="browse">Lista</button>
          </div>
        </div>

        ${bodyHtml}
      </div>
    `;

    // Bind events Flashcards
    el.querySelector('#fcModSel')?.addEventListener('change', (e) => { UI.fcModulo = e.target.value; UI.fcCurrentId = null; UI.fcFlipped = false; renderFlashcards(); });
    el.querySelector('#fcDiscSel')?.addEventListener('change', (e) => { UI.fcDisciplina = e.target.value; UI.fcCurrentId = null; UI.fcFlipped = false; renderFlashcards(); });
    el.querySelector('#fcPrioSel')?.addEventListener('change', (e) => { UI.fcPrioridade = e.target.value; UI.fcCurrentId = null; UI.fcFlipped = false; renderFlashcards(); });
    el.querySelector('#fcDueChk')?.addEventListener('change', (e) => { UI.fcDueOnly = e.target.checked; UI.fcCurrentId = null; UI.fcFlipped = false; renderFlashcards(); });
    bindSearchWithFocus(el, 'fcSearchInput', (val) => { UI.fcSearch = val; UI.fcCurrentId = null; UI.fcFlipped = false; renderFlashcards(); });
    el.querySelectorAll('[data-fc-mode]').forEach((b) => b.addEventListener('click', () => { UI.fcMode = b.dataset.fcMode; renderFlashcards(); }));

    el.querySelector('#btnExportAnkiAll')?.addEventListener('click', () => downloadAnkiTsv(DATA.flashcards, 'anki-completo-afrfb-2027.tsv'));
    el.querySelector('#btnExportAnkiFiltered')?.addEventListener('click', () => {
      const slug = UI.fcDisciplina === 'ALL' ? 'filtrado' : slugify(UI.fcDisciplina);
      downloadAnkiTsv(filtered, `anki-afrfb-2027-${slug}.tsv`);
    });

    el.querySelector('#btnShowAllCards')?.addEventListener('click', () => { UI.fcDueOnly = false; UI.fcCurrentId = null; renderFlashcards(); });
    el.querySelector('#btnResetFcFilters')?.addEventListener('click', () => {
      UI.fcModulo = 'ALL'; UI.fcDisciplina = 'ALL'; UI.fcPrioridade = 'ALL'; UI.fcDueOnly = false; UI.fcSearch = ''; UI.fcCurrentId = null;
      renderFlashcards();
    });

    const cardSurface = el.querySelector('#fcCardSurface');
    if (cardSurface && !UI.fcFlipped) {
      cardSurface.addEventListener('click', () => {
        UI.fcFlipped = true;
        renderFlashcards();
      });
    }
    el.querySelectorAll('[data-sm2-rate]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeCard) applySm2Rating(activeCard.id, Number(b.dataset.sm2Rate));
      });
    });
  }

  // =========================================================================
  // VISÃO 5 — BANCO DE QUESTÕES & SIMULADOR CRONOMETRADO FGV
  // =========================================================================
  function getFilteredQuestions() {
    const qStr = UI.qSearch.trim().toLowerCase();
    return DATA.questoes.filter((q) => {
      if (UI.qModulo !== 'ALL' && q.modulo !== UI.qModulo) return false;
      if (UI.qDisciplina !== 'ALL' && q.disciplina !== UI.qDisciplina) return false;
      if (UI.qDificuldade !== 'ALL' && q.dificuldade !== UI.qDificuldade) return false;
      if (UI.qOrigem !== 'ALL') {
        if (UI.qOrigem === 'NO_SIM' && q.simulado) return false;
        if (UI.qOrigem !== 'NO_SIM' && q.simulado !== UI.qOrigem) return false;
      }
      const ans = STATE.answers[q.id];
      const inErr = STATE.errorBook[q.id] && !STATE.errorBook[q.id].resolved;
      if (UI.qStatus === 'UNANSWERED' && ans) return false;
      if (UI.qStatus === 'ERRORS' && !inErr) return false;
      if (UI.qStatus === 'ANSWERED' && !ans) return false;
      if (qStr) {
        const hay = `${q.id} ${q.topico} ${q.disciplina} ${q.enunciado} ${q.comentario}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
  }

  function renderQuestoes() {
    const el = document.getElementById('view-questoes');
    const activeErrors = Object.entries(STATE.errorBook).filter(([id, e]) => QUESTION_MAP.has(id) && !e.resolved).length;

    const topTabs = `
      <div class="flex-row" style="justify-content:space-between;">
        <div class="subtabs">
          <button class="subtab-btn ${UI.qSubtab === 'treino' ? 'active' : ''}" data-q-subtab="treino">📝 Modo Treino Inteligente</button>
          <button class="subtab-btn ${UI.qSubtab === 'simulado' ? 'active' : ''}" data-q-subtab="simulado">⏱ Simulador Cronometrado FGV</button>
        </div>
        <div class="flex-row">
          <button class="btn-sm ${UI.qStatus === 'ERRORS' && UI.qSubtab === 'treino' ? 'danger' : 'ghost'}" id="btnQuickErrorBook">
            📕 Caderno de Erros (${activeErrors})
          </button>
        </div>
      </div>
    `;

    const contentHtml = UI.qSubtab === 'treino' ? buildTreinoHtml() : buildSimuladoHtml();
    el.innerHTML = `<div class="stack-16">${topTabs}${contentHtml}</div>`;

    el.querySelectorAll('[data-q-subtab]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.qSubtab = b.dataset.qSubtab;
        renderQuestoes();
      });
    });
    el.querySelector('#btnQuickErrorBook')?.addEventListener('click', () => {
      UI.qSubtab = 'treino';
      UI.qStatus = UI.qStatus === 'ERRORS' ? 'ALL' : 'ERRORS';
      UI.qIndex = 0;
      UI.qSelectedChoice = null;
      if (UI.qStatus === 'ERRORS') UI.qRevealed = {};
      renderQuestoes();
    });

    if (UI.qSubtab === 'treino') bindTreinoEvents(el);
    else bindSimuladoEvents(el);
  }

  function buildTreinoHtml() {
    if (DATA.questoes.length === 0) {
      return `<div class="empty-state"><h3>Banco de questões ainda vazio</h3><p>Rode <code>node portal-interativo/build-bundle.mjs</code> quando os JSONs de questões estiverem prontos.</p></div>`;
    }

    const filtered = getFilteredQuestions();
    if (UI.qIndex >= filtered.length) UI.qIndex = Math.max(0, filtered.length - 1);
    const q = filtered[UI.qIndex];

    const simulados = Array.from(new Set(DATA.questoes.map((x) => x.simulado).filter(Boolean)));
    const diffs = Array.from(new Set(DATA.questoes.map((x) => x.dificuldade).filter(Boolean)));

    const filtersBar = `
      <div class="filter-bar">
        <select class="select" id="qModSel" aria-label="Módulo">
          <option value="ALL">Todos os Módulos</option>
          <option value="Módulo I - Conhecimentos Básicos" ${UI.qModulo === 'Módulo I - Conhecimentos Básicos' ? 'selected' : ''}>Módulo I — Básicos (Peso 1)</option>
          <option value="Módulo II - Conhecimentos Específicos" ${UI.qModulo === 'Módulo II - Conhecimentos Específicos' ? 'selected' : ''}>Módulo II — Específicos (Peso 2)</option>
        </select>

        <select class="select" id="qDiscSel" aria-label="Disciplina">
          <option value="ALL">Todas as 15 Disciplinas</option>
          ${OFFICIAL_DISCIPLINES.map((d) => `<option value="${escHtml(d.name)}" ${UI.qDisciplina === d.name ? 'selected' : ''}>${escHtml(d.name)} (P${d.peso})</option>`).join('')}
        </select>

        <select class="select" id="qDiffSel" aria-label="Dificuldade">
          <option value="ALL">Qualquer Dificuldade</option>
          ${diffs.map((d) => `<option value="${escHtml(d)}" ${UI.qDificuldade === d ? 'selected' : ''}>${escHtml(d)}</option>`).join('')}
        </select>

        <select class="select" id="qOrigSel" aria-label="Origem">
          <option value="ALL">Banco + Simulados</option>
          <option value="NO_SIM" ${UI.qOrigem === 'NO_SIM' ? 'selected' : ''}>Apenas Questões de Aulas</option>
          ${simulados.map((s) => `<option value="${escHtml(s)}" ${UI.qOrigem === s ? 'selected' : ''}>${escHtml(s)}</option>`).join('')}
        </select>

        <select class="select" id="qStatSel" aria-label="Status">
          <option value="ALL" ${UI.qStatus === 'ALL' ? 'selected' : ''}>Todas</option>
          <option value="UNANSWERED" ${UI.qStatus === 'UNANSWERED' ? 'selected' : ''}>Não resolvidas</option>
          <option value="ERRORS" ${UI.qStatus === 'ERRORS' ? 'selected' : ''}>📕 Caderno de Erros</option>
          <option value="ANSWERED" ${UI.qStatus === 'ANSWERED' ? 'selected' : ''}>Já resolvidas</option>
        </select>

        <input type="search" class="input" id="qSearchInput" placeholder="Buscar tema, artigo, SQL..." value="${escHtml(UI.qSearch)}" style="min-width:170px;flex:1;">
      </div>
    `;

    if (!q) {
      return `
        ${filtersBar}
        <div class="empty-state">
          <h3>Nenhuma questão encontrada neste filtro</h3>
          <p>${UI.qStatus === 'ERRORS' ? 'Excelente! Seu Caderno de Erros está limpo para este recorte.' : 'Ajuste os filtros acima para explorar o banco completo.'}</p>
          <button class="btn-sm primary" id="btnResetQFilters" style="margin-top:10px;">Limpar Filtros</button>
        </div>
      `;
    }

    const savedAns = STATE.answers[q.id];
    const showResult = Boolean(UI.qRevealed[q.id] || (savedAns && UI.qStatus !== 'ERRORS'));
    const chosen = UI.qSelectedChoice || (showResult && savedAns ? savedAns.chosen : null);
    const isCorrect = showResult && chosen === q.gabarito;
    const inErrorBook = STATE.errorBook[q.id] && !STATE.errorBook[q.id].resolved;
    const elimMap = UI.qEliminated[q.id] || {};

    return `
      ${filtersBar}

      <div class="flex-row" style="justify-content:space-between;">
        <div class="flex-row">
          <span class="text-sm">Questão <strong class="mono">${UI.qIndex + 1}</strong> de <strong class="mono">${filtered.length}</strong></span>
          <select class="select" id="qJumpSel" style="padding:4px 8px;font-size:12.5px;" aria-label="Ir para questão">
            ${filtered.map((item, idx) => {
              const a = STATE.answers[item.id];
              const mark = !a ? '○' : a.correct ? '✔' : '✖';
              return `<option value="${idx}" ${idx === UI.qIndex ? 'selected' : ''}>#${idx + 1} [${mark}] ${item.id} — ${item.disciplina}</option>`;
            }).join('')}
          </select>
        </div>
        <div class="flex-row">
          <button class="btn-sm ghost" id="btnPrevQ" ${UI.qIndex === 0 ? 'disabled' : ''}>← Anterior</button>
          <button class="btn-sm ghost" id="btnNextQ" ${UI.qIndex >= filtered.length - 1 ? 'disabled' : ''}>Próxima →</button>
        </div>
      </div>

      <article class="question-card">
        <div class="flex-row" style="justify-content:space-between;">
          <div class="flex-row">
            <span class="pill blue mono">${escHtml(q.id)}</span>
            <span class="pill ${q.peso === 2 ? 'gold' : 'blue'}">Peso ${q.peso} • ${escHtml(q.disciplina)}</span>
            <span class="pill">${escHtml(q.dificuldade || 'Média')}</span>
            ${q.topico ? `<span class="pill">${escHtml(q.topico)}</span>` : ''}
            ${q.simulado ? `<span class="pill violet">${escHtml(q.simulado)}</span>` : ''}
            ${inErrorBook ? `<span class="pill red">📕 Caderno de Erros</span>` : ''}
          </div>
          <span class="text-xs muted">${escHtml(q.origem || '')}</span>
        </div>

        <div class="md-body" style="font-size:15px;">${renderMarkdown(q.enunciado)}</div>

        <div class="alt-list">
          ${['A', 'B', 'C', 'D', 'E'].map((letter) => {
            const text = q.alternativas[letter] || '';
            let cls = 'alt-btn';
            if (showResult) {
              if (letter === q.gabarito) cls += ' correct';
              else if (letter === chosen) cls += ' wrong';
            } else {
              if (letter === chosen) cls += ' selected';
              if (elimMap[letter]) cls += ' eliminated';
            }
            return `
              <div class="alt-row">
                <button class="${cls}" data-pick-alt="${letter}" ${showResult ? 'disabled' : ''}>
                  <span class="alt-letter">${letter}</span>
                  <span>${renderInlineMd(text)}</span>
                </button>
                ${!showResult ? `<button class="alt-strike-btn" data-strike-alt="${letter}" title="Riscar alternativa">✕</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex-row" style="justify-content:space-between;">
          ${!showResult
            ? `<button class="btn primary" id="btnConfirmAnswer" ${!chosen ? 'disabled' : ''}>Responder Questão</button>`
            : `<div class="flex-row">
                 <span class="pill ${isCorrect ? 'green' : 'red'}" style="font-size:13px;padding:6px 12px;">
                   ${isCorrect ? `✔ Acertou! Gabarito ${q.gabarito}` : `✖ Errou (marcou ${chosen || '—'} • Gabarito: ${q.gabarito})`}
                 </span>
                 <button class="btn-sm ghost" id="btnRetryQ">Refazer Questão</button>
                 ${inErrorBook && isCorrect ? `<button class="btn-sm success" id="btnResolveError">✔ Dominada (Remover do Caderno de Erros)</button>` : ''}
               </div>`
          }
          <button class="btn-sm ghost" id="btnNextQBottom" ${UI.qIndex >= filtered.length - 1 ? 'disabled' : ''}>Próxima Questão →</button>
        </div>

        ${showResult ? `
          <div class="comment-box ${isCorrect ? '' : 'is-wrong'}">
            <div style="font-weight:800;margin-bottom:8px;">Comentário Técnico FGV (Gabarito: ${q.gabarito})</div>
            <div class="md-body" style="font-size:14px;">${renderMarkdown(q.comentario)}</div>
          </div>
        ` : ''}
      </article>
    `;
  }

  function bindTreinoEvents(el) {
    const filtered = getFilteredQuestions();
    const q = filtered[UI.qIndex];

    const resetPage = () => { UI.qIndex = 0; UI.qSelectedChoice = null; renderQuestoes(); };
    el.querySelector('#qModSel')?.addEventListener('change', (e) => { UI.qModulo = e.target.value; resetPage(); });
    el.querySelector('#qDiscSel')?.addEventListener('change', (e) => { UI.qDisciplina = e.target.value; resetPage(); });
    el.querySelector('#qDiffSel')?.addEventListener('change', (e) => { UI.qDificuldade = e.target.value; resetPage(); });
    el.querySelector('#qOrigSel')?.addEventListener('change', (e) => { UI.qOrigem = e.target.value; resetPage(); });
    el.querySelector('#qStatSel')?.addEventListener('change', (e) => {
      UI.qStatus = e.target.value;
      if (UI.qStatus === 'ERRORS') UI.qRevealed = {};
      resetPage();
    });
    bindSearchWithFocus(el, 'qSearchInput', (val) => { UI.qSearch = val; resetPage(); });

    el.querySelector('#btnResetQFilters')?.addEventListener('click', () => {
      UI.qModulo = 'ALL'; UI.qDisciplina = 'ALL'; UI.qDificuldade = 'ALL'; UI.qOrigem = 'ALL'; UI.qStatus = 'ALL'; UI.qSearch = '';
      resetPage();
    });

    el.querySelector('#qJumpSel')?.addEventListener('change', (e) => {
      UI.qIndex = Number(e.target.value);
      UI.qSelectedChoice = null;
      renderQuestoes();
    });

    const goPrev = () => { if (UI.qIndex > 0) { UI.qIndex--; UI.qSelectedChoice = null; renderQuestoes(); } };
    const goNext = () => { if (UI.qIndex < filtered.length - 1) { UI.qIndex++; UI.qSelectedChoice = null; renderQuestoes(); } };
    el.querySelector('#btnPrevQ')?.addEventListener('click', goPrev);
    el.querySelector('#btnNextQ')?.addEventListener('click', goNext);
    el.querySelector('#btnNextQBottom')?.addEventListener('click', goNext);

    if (!q) return;

    el.querySelectorAll('[data-pick-alt]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.qSelectedChoice = b.dataset.pickAlt;
        renderQuestoes();
      });
    });

    el.querySelectorAll('[data-strike-alt]').forEach((b) => {
      b.addEventListener('click', () => {
        const l = b.dataset.strikeAlt;
        if (!UI.qEliminated[q.id]) UI.qEliminated[q.id] = {};
        UI.qEliminated[q.id][l] = !UI.qEliminated[q.id][l];
        renderQuestoes();
      });
    });

    el.querySelector('#btnConfirmAnswer')?.addEventListener('click', () => {
      if (!UI.qSelectedChoice) return;
      const correct = UI.qSelectedChoice === q.gabarito;
      const prev = STATE.answers[q.id] || { attempts: 0, wrongCount: 0 };
      STATE.answers[q.id] = {
        chosen: UI.qSelectedChoice,
        correct,
        attempts: prev.attempts + 1,
        wrongCount: prev.wrongCount + (correct ? 0 : 1),
        lastAt: new Date().toISOString(),
      };
      if (!correct) {
        STATE.errorBook[q.id] = { addedAt: new Date().toISOString(), resolved: false };
        showToast('Questão adicionada automaticamente ao Caderno de Erros!', 'info');
      } else {
        showToast('Resposta correta!', 'success');
      }
      UI.qRevealed[q.id] = true;
      saveState();
      renderQuestoes();
    });

    el.querySelector('#btnRetryQ')?.addEventListener('click', () => {
      delete UI.qRevealed[q.id];
      delete STATE.answers[q.id];
      UI.qSelectedChoice = null;
      saveState();
      renderQuestoes();
    });

    el.querySelector('#btnResolveError')?.addEventListener('click', () => {
      if (STATE.errorBook[q.id]) {
        STATE.errorBook[q.id].resolved = true;
        saveState();
        showToast('Questão marcada como dominada e removida do Caderno de Erros!', 'success');
        renderQuestoes();
      }
    });
  }

  // ---------- Simulador Cronometrado FGV ----------
  function stopSimTimer() {
    if (UI.simTimerHandle) {
      clearInterval(UI.simTimerHandle);
      UI.simTimerHandle = null;
    }
  }

  function startSimulado(nome, questions, durationMin) {
    if (!questions || questions.length === 0) {
      showToast('Não há questões suficientes para iniciar este simulado.', 'error');
      return;
    }
    stopSimTimer();
    // Ordena: Módulo I primeiro, Módulo II depois
    const ordered = questions.slice().sort((a, b) => a.peso - b.peso);
    UI.simReport = null;
    UI.simActive = {
      id: `sim-${Date.now()}`,
      nome,
      questions: ordered,
      answers: {},
      flagged: {},
      eliminated: {},
      currentIndex: 0,
      totalSec: durationMin * 60,
      remainingSec: durationMin * 60,
      paused: false,
      startedAt: new Date().toISOString(),
    };
    UI.simTimerHandle = setInterval(() => {
      if (!UI.simActive || UI.simActive.paused) return;
      UI.simActive.remainingSec -= 1;
      const clockEl = document.getElementById('simClockDisplay');
      if (clockEl) clockEl.textContent = formatHHMMSS(UI.simActive.remainingSec);
      if (UI.simActive.remainingSec <= 0) {
        finishSimulado(true);
      }
    }, 1000);
    renderQuestoes();
  }

  function finishSimulado(byTimeout = false) {
    if (!UI.simActive) return;
    stopSimTimer();
    const sim = UI.simActive;
    const elapsedSec = Math.max(1, sim.totalSec - sim.remainingSec);

    let m1Correct = 0, m1Total = 0, m1Points = 0, m1Max = 0;
    let m2Correct = 0, m2Total = 0, m2Points = 0, m2Max = 0;
    const byDisc = {};
    const items = [];

    for (const q of sim.questions) {
      const chosen = sim.answers[q.id] || null;
      const isCorrect = chosen === q.gabarito;
      const pts = isCorrect ? q.peso : 0;

      if (q.peso === 1) {
        m1Total += 1;
        m1Max += 1;
        if (isCorrect) { m1Correct += 1; m1Points += 1; }
      } else {
        m2Total += 1;
        m2Max += 2;
        if (isCorrect) { m2Correct += 1; m2Points += 2; }
      }

      if (!byDisc[q.disciplina]) {
        byDisc[q.disciplina] = { disciplina: q.disciplina, peso: q.peso, correct: 0, total: 0, points: 0, maxPoints: 0 };
      }
      byDisc[q.disciplina].total += 1;
      byDisc[q.disciplina].maxPoints += q.peso;
      if (isCorrect) {
        byDisc[q.disciplina].correct += 1;
        byDisc[q.disciplina].points += q.peso;
      }

      // Atualiza histórico global e Caderno de Erros
      const prev = STATE.answers[q.id] || { attempts: 0, wrongCount: 0 };
      if (chosen) {
        STATE.answers[q.id] = {
          chosen,
          correct: isCorrect,
          attempts: prev.attempts + 1,
          wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
          lastAt: new Date().toISOString(),
        };
      }
      if (!isCorrect) {
        STATE.errorBook[q.id] = { addedAt: new Date().toISOString(), resolved: false };
      }

      items.push({ id: q.id, chosen, gabarito: q.gabarito, isCorrect, disciplina: q.disciplina, peso: q.peso });
    }

    const m1Pct = m1Max > 0 ? Math.round((m1Points / m1Max) * 1000) / 10 : 100;
    const m2Pct = m2Max > 0 ? Math.round((m2Points / m2Max) * 1000) / 10 : 100;
    const totalPoints = m1Points + m2Points;
    const totalMax = m1Max + m2Max;
    const totalPct = totalMax > 0 ? Math.round((totalPoints / totalMax) * 1000) / 10 : 0;

    const discList = Object.values(byDisc).map((d) => ({
      ...d,
      pct: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
    }));
    const zeroedDisciplines = discList.filter((d) => d.correct === 0).map((d) => d.disciplina);

    const m1Pass = m1Max === 0 || m1Pct >= 50;
    const m2Pass = m2Max === 0 || m2Pct >= 50;
    const approved = m1Pass && m2Pass && zeroedDisciplines.length === 0;

    const report = {
      id: sim.id,
      nome: sim.nome,
      date: new Date().toISOString(),
      durationSec: elapsedSec,
      m1Correct, m1Total, m1Points, m1Max, m1Pct, m1Pass,
      m2Correct, m2Total, m2Points, m2Max, m2Pct, m2Pass,
      totalPoints, totalMax, totalPct,
      zeroedDisciplines,
      approved,
      byDisciplina: discList.sort((a, b) => a.pct - b.pct),
      items,
    };

    STATE.simuladoHistory.unshift(report);
    if (STATE.simuladoHistory.length > 20) STATE.simuladoHistory.pop();
    UI.simActive = null;
    UI.simReport = report;
    UI.simReportExpanded = false;
    saveState();
    showToast(byTimeout ? 'Tempo esgotado! Simulado corrigido automaticamente.' : 'Simulado corrigido! Confira seu Boletim Oficial FGV.', approved ? 'success' : 'info');
    renderQuestoes();
  }

  function buildCustomSimuladoQuestions(count, scope) {
    let pool = DATA.questoes.slice();
    if (scope === 'M1') pool = pool.filter((q) => q.peso === 1);
    else if (scope === 'M2') pool = pool.filter((q) => q.peso === 2);
    else if (scope !== 'ALL') pool = pool.filter((q) => q.disciplina === scope);

    // Shuffle Fisher-Yates
    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    if (scope === 'ALL' && count >= 15) {
      // Seleção proporcional às 15 disciplinas do Edital!
      const picked = [];
      const used = new Set();
      for (const d of OFFICIAL_DISCIPLINES) {
        const target = Math.max(1, Math.round((d.questoesEdital / 140) * count));
        const dPool = shuffle(pool.filter((q) => q.disciplina === d.name));
        for (const q of dPool.slice(0, target)) {
          picked.push(q);
          used.add(q.id);
        }
      }
      if (picked.length < count) {
        const rest = shuffle(pool.filter((q) => !used.has(q.id)));
        picked.push(...rest.slice(0, count - picked.length));
      }
      return picked.slice(0, count);
    }

    return shuffle(pool).slice(0, Math.min(count, pool.length));
  }

  function buildSimuladoHtml() {
    // Caso 1: Simulado em andamento
    if (UI.simActive) {
      const sim = UI.simActive;
      const q = sim.questions[sim.currentIndex];
      const answeredCount = Object.keys(sim.answers).length;
      const chosen = sim.answers[q.id] || null;
      const elimMap = sim.eliminated[q.id] || {};
      const isFlagged = Boolean(sim.flagged[q.id]);

      return `
        <div class="sim-layout">
          <div class="stack-16">
            <div class="card" style="padding:14px 18px;">
              <div class="flex-row" style="justify-content:space-between;">
                <div>
                  <strong>${escHtml(sim.nome)}</strong>
                  <div class="text-xs muted">Questão ${sim.currentIndex + 1} de ${sim.questions.length} • Gabarito bloqueado até finalizar</div>
                </div>
                <div class="flex-row">
                  <span class="pill ${sim.remainingSec < 300 ? 'red' : 'blue'} mono" style="font-size:15px;padding:6px 12px;" id="simClockDisplay">${formatHHMMSS(sim.remainingSec)}</span>
                  <button class="btn-sm ghost" id="btnSimPause">${sim.paused ? '▶ Retomar' : '⏸ Pausar'}</button>
                  <button class="btn-sm danger" id="btnSimFinish">Finalizar &amp; Corrigir</button>
                </div>
              </div>
            </div>

            <article class="question-card">
              <div class="flex-row" style="justify-content:space-between;">
                <div class="flex-row">
                  <span class="pill ${q.peso === 2 ? 'gold' : 'blue'}">Peso ${q.peso} • ${escHtml(q.disciplina)}</span>
                  <span class="pill">${escHtml(q.modulo)}</span>
                </div>
                <button class="btn-xs ${isFlagged ? 'warning' : 'ghost'}" id="btnSimFlag">${isFlagged ? '🚩 Marcada p/ revisão' : '🏳 Marcar p/ revisão'}</button>
              </div>

              <div class="md-body" style="font-size:15px;">${renderMarkdown(q.enunciado)}</div>

              <div class="alt-list">
                ${['A', 'B', 'C', 'D', 'E'].map((letter) => `
                  <div class="alt-row">
                    <button class="alt-btn ${chosen === letter ? 'selected' : ''} ${elimMap[letter] ? 'eliminated' : ''}" data-sim-pick="${letter}">
                      <span class="alt-letter">${letter}</span>
                      <span>${renderInlineMd(q.alternativas[letter] || '')}</span>
                    </button>
                    <button class="alt-strike-btn" data-sim-strike="${letter}" title="Riscar alternativa">✕</button>
                  </div>
                `).join('')}
              </div>

              <div class="flex-row" style="justify-content:space-between;">
                <button class="btn-sm ghost" id="btnSimPrev" ${sim.currentIndex === 0 ? 'disabled' : ''}>← Anterior</button>
                <button class="btn-sm primary" id="btnSimNext" ${sim.currentIndex >= sim.questions.length - 1 ? 'disabled' : ''}>Próxima →</button>
              </div>
            </article>
          </div>

          <!-- Navegador Lateral de Questões -->
          <aside class="sim-nav-panel">
            <div>
              <strong>Cartão-Resposta</strong>
              <div class="text-xs muted">${answeredCount}/${sim.questions.length} respondidas</div>
            </div>
            <div class="sim-q-grid">
              ${sim.questions.map((item, idx) => {
                const cls = [
                  'sim-q-dot',
                  idx === sim.currentIndex ? 'current' : '',
                  sim.answers[item.id] ? 'answered' : '',
                  sim.flagged[item.id] ? 'flagged' : '',
                ].filter(Boolean).join(' ');
                return `<button class="${cls}" data-sim-jump="${idx}" title="Q${idx + 1} (${escHtml(item.disciplina)})">${idx + 1}</button>`;
              }).join('')}
            </div>
            <div class="text-xs muted">
              Azul = respondida • Ponto laranja = marcada para revisão
            </div>
            <button class="btn-sm ghost" id="btnSimAbort">Cancelar Simulado</button>
          </aside>
        </div>
      `;
    }

    // Caso 2: Boletim Oficial FGV de um simulado finalizado
    if (UI.simReport) {
      const r = UI.simReport;
      const reasons = [];
      if (!r.m1Pass) reasons.push(`Módulo I abaixo de 50% (${r.m1Pct}%)`);
      if (!r.m2Pass) reasons.push(`Módulo II abaixo de 50% (${r.m2Pct}%)`);
      if (r.zeroedDisciplines.length > 0) reasons.push(`Disciplina(s) zerada(s): ${r.zeroedDisciplines.join(', ')}`);

      return `
        <div class="stack-20">
          <div class="boletim-banner ${r.approved ? 'pass' : 'fail'}">
            <div>
              <div class="text-xs" style="text-transform:uppercase;letter-spacing:0.06em;opacity:0.85;">Boletim Oficial Estilo FGV • ${escHtml(r.nome)}</div>
              <h2 style="margin:4px 0;">${r.approved ? '✔ CLASSIFICADO NOS CRITÉRIOS DE CORTE FGV' : '✖ ELIMINADO PELAS REGRAS DO EDITAL'}</h2>
              <p style="margin:0;opacity:0.9;font-size:14px;">
                ${r.approved ? 'Você cumpriu ≥ 50% em ambos os módulos e não zerou nenhuma disciplina!' : `Motivo(s): ${escHtml(reasons.join(' • '))}`}
              </p>
            </div>
            <div style="text-align:right;">
              <div class="mono" style="font-size:32px;font-weight:800;">${r.totalPoints} / ${r.totalMax} pts</div>
              <div class="text-sm" style="opacity:0.9;">${r.totalPct}% de aproveitamento • Tempo: ${formatHHMMSS(r.durationSec)}</div>
            </div>
          </div>

          <!-- 3 Critérios de Eliminação -->
          <div class="grid-3">
            <div class="card">
              <div class="flex-row" style="justify-content:space-between;margin-bottom:6px;">
                <strong>Módulo I (Peso 1)</strong>
                <span class="pill ${r.m1Pass ? 'green' : 'red'}">${r.m1Pass ? '✔ ≥ 50%' : '✖ < 50%'}</span>
              </div>
              <div class="kpi-value mono">${r.m1Points} / ${r.m1Max} pts</div>
              <div class="text-xs muted">${r.m1Correct}/${r.m1Total} questões (${r.m1Pct}%)</div>
            </div>

            <div class="card">
              <div class="flex-row" style="justify-content:space-between;margin-bottom:6px;">
                <strong>Módulo II (Peso 2)</strong>
                <span class="pill ${r.m2Pass ? 'green' : 'red'}">${r.m2Pass ? '✔ ≥ 50%' : '✖ < 50%'}</span>
              </div>
              <div class="kpi-value mono">${r.m2Points} / ${r.m2Max} pts</div>
              <div class="text-xs muted">${r.m2Correct}/${r.m2Total} questões (${r.m2Pct}%)</div>
            </div>

            <div class="card">
              <div class="flex-row" style="justify-content:space-between;margin-bottom:6px;">
                <strong>Regra de Zero em Matéria</strong>
                <span class="pill ${r.zeroedDisciplines.length === 0 ? 'green' : 'red'}">${r.zeroedDisciplines.length === 0 ? '✔ 0 Zeradas' : `✖ ${r.zeroedDisciplines.length} Zerada(s)`}</span>
              </div>
              <div class="text-sm" style="margin-top:6px;">
                ${r.zeroedDisciplines.length === 0 ? 'Nenhuma disciplina zerada.' : `<strong>Zeradas:</strong> ${escHtml(r.zeroedDisciplines.join(', '))}`}
              </div>
            </div>
          </div>

          <!-- Diagnóstico por Disciplina -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Diagnóstico Cirúrgico por Disciplina (do ponto mais fraco ao mais forte)</h3>
                <p class="card-sub">Todas as questões erradas já foram enviadas automaticamente para o seu Caderno de Erros.</p>
              </div>
              <div class="flex-row">
                <button class="btn-sm ghost" id="btnToggleSimGabarito">${UI.simReportExpanded ? 'Ocultar Gabarito Comentado' : '📖 Revisar Gabarito Comentado'}</button>
                <button class="btn-sm primary" id="btnCloseSimReport">Voltar ao Launcher</button>
              </div>
            </div>
            <div class="md-table-wrap">
              <table>
                <thead><tr><th>Disciplina</th><th>Peso</th><th>Acertos</th><th>Pontos</th><th>%</th><th>Diagnóstico</th></tr></thead>
                <tbody>
                  ${r.byDisciplina.map((d) => {
                    const statusPill = d.correct === 0
                      ? '<span class="pill red">ZERADA (ELIMINA)</span>'
                      : d.pct < 50
                        ? '<span class="pill red">Crítico (&lt;50%)</span>'
                        : d.pct < 75
                          ? '<span class="pill gold">Atenção (50–74%)</span>'
                          : '<span class="pill green">Competitivo (≥75%)</span>';
                    return `
                      <tr>
                        <td><strong>${escHtml(d.disciplina)}</strong></td>
                        <td class="mono">P${d.peso}</td>
                        <td class="mono">${d.correct}/${d.total}</td>
                        <td class="mono">${d.points}/${d.maxPoints}</td>
                        <td class="mono"><strong>${d.pct}%</strong></td>
                        <td>${statusPill}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Gabarito Comentado Completo -->
          ${UI.simReportExpanded && r.items ? `
            <div class="stack-16">
              ${r.items.map((it, idx) => {
                const fullQ = QUESTION_MAP.get(it.id);
                if (!fullQ) return '';
                return `
                  <div class="card">
                    <div class="flex-row" style="justify-content:space-between;margin-bottom:8px;">
                      <div class="flex-row">
                        <span class="pill mono">Q${idx + 1} • ${escHtml(fullQ.id)}</span>
                        <span class="pill ${fullQ.peso === 2 ? 'gold' : 'blue'}">${escHtml(fullQ.disciplina)} (P${fullQ.peso})</span>
                      </div>
                      <span class="pill ${it.isCorrect ? 'green' : 'red'}">${it.isCorrect ? `✔ Acertou (${it.gabarito})` : `✖ Marcou ${it.chosen || 'Branco'} • Gabarito ${it.gabarito}`}</span>
                    </div>
                    <div class="md-body" style="font-size:14px;margin-bottom:10px;">${renderMarkdown(fullQ.enunciado)}</div>
                    <div class="comment-box ${it.isCorrect ? '' : 'is-wrong'}">
                      <strong>Gabarito ${fullQ.gabarito}:</strong> ${renderInlineMd(fullQ.alternativas[fullQ.gabarito] || '')}
                      <hr style="margin:8px 0;">
                      <div class="md-body" style="font-size:13.5px;">${renderMarkdown(fullQ.comentario)}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    // Caso 3: Launcher de Simulados
    const simGroups = new Map();
    for (const q of DATA.questoes) {
      if (!q.simulado) continue;
      if (!simGroups.has(q.simulado)) simGroups.set(q.simulado, []);
      simGroups.get(q.simulado).push(q);
    }

    const officialSimsHtml = simGroups.size === 0
      ? `<div class="card"><p class="text-sm muted" style="margin:0;">Simulados 01 e 02 aparecerão aqui automaticamente assim que <code>06-discursiva-e-simulados/questoes.json</code> for compilado.</p></div>`
      : Array.from(simGroups.entries()).map(([nome, qs]) => {
          const m1 = qs.filter((q) => q.peso === 1).length;
          const m2 = qs.filter((q) => q.peso === 2).length;
          const maxPts = m1 + m2 * 2;
          const sugMin = Math.max(30, Math.round(qs.length * 3));
          return `
            <div class="card">
              <div class="flex-row" style="justify-content:space-between;margin-bottom:8px;">
                <span class="pill violet">SIMULADO OFICIAL DO CURSO</span>
                <span class="pill gold mono">${maxPts} pts máx</span>
              </div>
              <h3 class="card-title" style="margin-bottom:6px;">${escHtml(nome)}</h3>
              <p class="text-sm muted" style="margin:0 0 14px;">${qs.length} questões objetivas (${m1} Módulo I Peso 1 + ${m2} Módulo II Peso 2) • Tempo oficial sugerido: <strong>${sugMin} min</strong>.</p>
              <button class="btn primary" data-launch-sim="${escHtml(nome)}" data-launch-min="${sugMin}">▶ Iniciar ${escHtml(nome)}</button>
            </div>
          `;
        }).join('');

    return `
      <div class="stack-20">
        <div class="grid-2">${officialSimsHtml}</div>

        <!-- Simulado Personalizado FGV -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Gerar Simulado Personalizado Cronometrado FGV</h3>
              <p class="card-sub">Monte uma prova proporcional ao Edital (M1 Peso 1 + M2 Peso 2) ou foque em um módulo/disciplina específica.</p>
            </div>
          </div>
          <div class="flex-row">
            <label class="text-sm">Questões:
              <select class="select" id="customSimCount">
                <option value="15">15 questões (45 min)</option>
                <option value="30" selected>30 questões (90 min)</option>
                <option value="50">50 questões (150 min)</option>
                <option value="70">70 questões (210 min — Meia-Escala RFB)</option>
                <option value="140">140 questões (360 min — Escala Completa)</option>
              </select>
            </label>
            <label class="text-sm">Escopo:
              <select class="select" id="customSimScope">
                <option value="ALL">Proporcional ao Edital (M1 + M2)</option>
                <option value="M1">Apenas Módulo I — Básicos (Peso 1)</option>
                <option value="M2">Apenas Módulo II — Específicos (Peso 2)</option>
                ${OFFICIAL_DISCIPLINES.map((d) => `<option value="${escHtml(d.name)}">${escHtml(d.name)}</option>`).join('')}
              </select>
            </label>
            <button class="btn navy" id="btnStartCustomSim">⏱ Iniciar Simulado Personalizado</button>
          </div>
        </div>

        <!-- Histórico -->
        ${STATE.simuladoHistory.length > 0 ? `
          <div class="card">
            <div class="card-header"><h3 class="card-title">Boletins Anteriores (${STATE.simuladoHistory.length})</h3></div>
            <div class="stack-16" style="gap:8px;">
              ${STATE.simuladoHistory.map((h, idx) => `
                <div class="alert-item ${h.approved ? 'ok' : 'danger'}">
                  <div>
                    <strong>${escHtml(h.nome)}</strong>
                    <div class="text-xs muted">${new Date(h.date).toLocaleString('pt-BR')} • M1: ${h.m1Pct}% • M2: ${h.m2Pct}% • Total: <strong>${h.totalPoints}/${h.totalMax} pts (${h.totalPct}%)</strong></div>
                  </div>
                  <button class="btn-xs ghost" data-open-hist="${idx}">Ver Boletim</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindSimuladoEvents(el) {
    if (UI.simActive) {
      const sim = UI.simActive;
      const q = sim.questions[sim.currentIndex];

      el.querySelectorAll('[data-sim-pick]').forEach((b) => {
        b.addEventListener('click', () => {
          sim.answers[q.id] = b.dataset.simPick;
          renderQuestoes();
        });
      });
      el.querySelectorAll('[data-sim-strike]').forEach((b) => {
        b.addEventListener('click', () => {
          if (!sim.eliminated[q.id]) sim.eliminated[q.id] = {};
          sim.eliminated[q.id][b.dataset.simStrike] = !sim.eliminated[q.id][b.dataset.simStrike];
          renderQuestoes();
        });
      });
      el.querySelector('#btnSimFlag')?.addEventListener('click', () => {
        sim.flagged[q.id] = !sim.flagged[q.id];
        renderQuestoes();
      });
      el.querySelector('#btnSimPrev')?.addEventListener('click', () => { if (sim.currentIndex > 0) { sim.currentIndex--; renderQuestoes(); } });
      el.querySelector('#btnSimNext')?.addEventListener('click', () => { if (sim.currentIndex < sim.questions.length - 1) { sim.currentIndex++; renderQuestoes(); } });
      el.querySelectorAll('[data-sim-jump]').forEach((b) => {
        b.addEventListener('click', () => { sim.currentIndex = Number(b.dataset.simJump); renderQuestoes(); });
      });
      el.querySelector('#btnSimPause')?.addEventListener('click', () => { sim.paused = !sim.paused; renderQuestoes(); });
      el.querySelector('#btnSimFinish')?.addEventListener('click', () => {
        const blank = sim.questions.length - Object.keys(sim.answers).length;
        openModal({
          title: 'Finalizar e Corrigir Simulado FGV?',
          bodyHtml: `<p>Você respondeu <strong>${Object.keys(sim.answers).length} de ${sim.questions.length}</strong> questões.${blank > 0 ? ` Ainda existem <strong>${blank} questão(ões) em branco</strong>.` : ''}</p><p>Ao finalizar, seu Boletim Oficial estilo FGV será calculado (Peso 1 + Peso 2 + regras de eliminação).</p>`,
          buttons: [
            { label: 'Continuar Fazendo', variant: 'ghost' },
            { label: 'Finalizar e Corrigir', variant: 'primary', onClick: () => finishSimulado(false) },
          ],
        });
      });
      el.querySelector('#btnSimAbort')?.addEventListener('click', () => {
        openModal({
          title: 'Cancelar Simulado?',
          bodyHtml: '<p>O progresso deste simulado em andamento será descartado.</p>',
          buttons: [
            { label: 'Voltar à Prova', variant: 'ghost' },
            { label: 'Descartar', variant: 'danger', onClick: () => { stopSimTimer(); UI.simActive = null; renderQuestoes(); } },
          ],
        });
      });
      return;
    }

    if (UI.simReport) {
      el.querySelector('#btnToggleSimGabarito')?.addEventListener('click', () => {
        UI.simReportExpanded = !UI.simReportExpanded;
        renderQuestoes();
      });
      el.querySelector('#btnCloseSimReport')?.addEventListener('click', () => {
        UI.simReport = null;
        renderQuestoes();
      });
      return;
    }

    // Launcher events
    el.querySelectorAll('[data-launch-sim]').forEach((b) => {
      b.addEventListener('click', () => {
        const nome = b.dataset.launchSim;
        const mins = Number(b.dataset.launchMin) || 120;
        const qs = DATA.questoes.filter((q) => q.simulado === nome);
        startSimulado(nome, qs, mins);
      });
    });

    el.querySelector('#btnStartCustomSim')?.addEventListener('click', () => {
      const count = Number(document.getElementById('customSimCount').value) || 30;
      const scope = document.getElementById('customSimScope').value || 'ALL';
      const qs = buildCustomSimuladoQuestions(count, scope);
      const mins = Math.max(20, Math.round(qs.length * 3));
      const scopeLabel = scope === 'ALL' ? 'Proporcional Edital' : scope;
      startSimulado(`Simulado Personalizado (${scopeLabel} • ${qs.length}q)`, qs, mins);
    });

    el.querySelectorAll('[data-open-hist]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.simReport = STATE.simuladoHistory[Number(b.dataset.openHist)];
        UI.simReportExpanded = false;
        renderQuestoes();
      });
    });
  }

  // =========================================================================
  // VISÃO 6 — OFICINA DISCURSIVA & ESPELHO OFICIAL (20–30 LINHAS)
  // =========================================================================
  function estimateHandwrittenLines(text) {
    const trimmed = String(text || '');
    if (!trimmed.trim()) return { lines: 0, paragraphs: 0, words: 0, chars: 0 };
    const CHARS_PER_LINE = 92; // calibrado com os modelos oficiais 22–28 linhas FGV (~350-370 palavras)
    const rawLines = trimmed.split('\n');
    let estimated = 0;
    let nonEmptyParas = 0;
    for (const rl of rawLines) {
      if (!rl.trim()) continue;
      nonEmptyParas += 1;
      estimated += Math.max(1, Math.ceil(rl.trim().length / CHARS_PER_LINE));
    }
    const words = trimmed.trim().split(/\s+/).length;
    return { lines: estimated, paragraphs: nonEmptyParas, words, chars: trimmed.length };
  }

  function toggleDiscTimer() {
    if (UI.discTimerRunning) {
      clearInterval(UI.discTimerHandle);
      UI.discTimerHandle = null;
      UI.discTimerRunning = false;
    } else {
      UI.discTimerRunning = true;
      UI.discTimerHandle = setInterval(() => {
        UI.discTimerSec -= 1;
        const clock = document.getElementById('discTimerClock');
        if (clock) clock.textContent = formatMMSS(UI.discTimerSec);
        if (UI.discTimerSec <= 0) {
          clearInterval(UI.discTimerHandle);
          UI.discTimerHandle = null;
          UI.discTimerRunning = false;
          playSoftChime();
          showToast('Tempo de 35 minutos da discursiva encerrado!', 'info');
        }
      }, 1000);
    }
    renderDiscursiva();
  }

  function renderDiscursiva() {
    const el = document.getElementById('view-discursiva');
    const cases = DATA.discursivaCases || [];
    const manualLesson = LESSON_MAP.get('06-discursiva-e-simulados/01-oficina-discursiva-fgv.md');

    const topSwitch = `
      <div class="flex-row" style="justify-content:space-between;">
        <div class="subtabs">
          <button class="subtab-btn ${UI.discMode === 'cases' ? 'active' : ''}" data-disc-mode="cases">✍ Laboratório de Estudos de Caso (${cases.length})</button>
          <button class="subtab-btn ${UI.discMode === 'manual' ? 'active' : ''}" data-disc-mode="manual">📖 Manual Completo da Discursiva FGV</button>
        </div>
        <div class="flex-row">
          <span class="pill blue mono" id="discTimerClock" style="font-size:13.5px;padding:5px 10px;">⏱ ${formatMMSS(UI.discTimerSec)}</span>
          <button class="btn-xs ghost" id="btnDiscTimerToggle">${UI.discTimerRunning ? 'Pausar 35m' : 'Iniciar 35m'}</button>
          <button class="btn-xs ghost" id="btnDiscTimerReset">Reset</button>
        </div>
      </div>
    `;

    if (UI.discMode === 'manual') {
      el.innerHTML = `
        <div class="stack-16">
          ${topSwitch}
          <div class="card">
            ${manualLesson
              ? `<div class="md-body">${renderMarkdown(manualLesson.content)}</div>`
              : `<div class="empty-state"><h3>Manual da Oficina Discursiva ainda não compilado</h3><p>Será carregado automaticamente de <code>06-discursiva-e-simulados/01-oficina-discursiva-fgv.md</code>.</p></div>`
            }
          </div>
        </div>
      `;
      bindDiscursivaCommonEvents(el);
      return;
    }

    if (cases.length === 0) {
      el.innerHTML = `
        <div class="stack-16">
          ${topSwitch}
          <div class="empty-state">
            <h3>Estudos de Caso Discursivos aguardando compilação</h3>
            <p>Assim que <code>06-discursiva-e-simulados/01-oficina-discursiva-fgv.md</code> for concluído e compilado, os 8 casos aparecerão aqui com editor 20–30 linhas e espelho oculto.</p>
          </div>
        </div>
      `;
      bindDiscursivaCommonEvents(el);
      return;
    }

    if (!cases.some((c) => c.id === UI.discCaseId)) UI.discCaseId = cases[0].id;
    const activeCase = cases.find((c) => c.id === UI.discCaseId);
    const draft = STATE.discursivaDrafts[activeCase.id] || { text: '', updatedAt: null, selfScore: null, checkedCriterios: {} };
    const meter = estimateHandwrittenLines(draft.text);
    const meterClass = meter.lines === 0 ? '' : meter.lines < 20 ? 'under' : meter.lines <= 30 ? 'ideal' : 'over';
    const meterStatus =
      meter.lines === 0 ? 'Comece a redigir sua resposta técnica (meta: 20 a 30 linhas).' :
      meter.lines < 20 ? `Faltam ~${20 - meter.lines} linha(s) para atingir o mínimo de 20 linhas.` :
      meter.lines <= 30 ? '✔ Faixa ideal FGV (20 a 30 linhas)!' :
      `⚠️ Excedeu em ~${meter.lines - 30} linha(s) o limite máximo de 30 linhas!`;

    const isRevealed = Boolean(UI.discRevealed[activeCase.id]);

    // Cálculo automático de nota pelos critérios marcados
    let criteriosScore = 0;
    if (activeCase.criterios && activeCase.criterios.length > 0) {
      activeCase.criterios.forEach((cr, idx) => {
        if (draft.checkedCriterios && draft.checkedCriterios[idx]) criteriosScore += cr.pontos;
      });
    }

    el.innerHTML = `
      <div class="stack-16">
        ${topSwitch}

        <!-- Seletor dos 8 Estudos de Caso -->
        <div class="filter-bar">
          ${cases.map((c) => {
            const hasDraft = Boolean(STATE.discursivaDrafts[c.id]?.text?.trim());
            const isAct = c.id === activeCase.id;
            const shortDisc = c.disciplina.includes('Aduaneira') ? 'Aduaneiro' : 'Tributário';
            return `
              <button class="btn-sm ${isAct ? 'navy' : 'ghost'}" data-select-case="${escHtml(c.id)}">
                ${hasDraft ? '📝 ' : ''}Caso ${String(c.numero).padStart(2, '0')} (${shortDisc})
              </button>
            `;
          }).join('')}
        </div>

        <!-- Workspace Dividido: Enunciado + Folha de Resposta 20-30 linhas -->
        <div class="disc-workspace">
          <div class="card">
            <div class="flex-row" style="margin-bottom:10px;">
              <span class="pill violet">${escHtml(activeCase.disciplina)}</span>
              <span class="pill gold">Valor: 30,00 pontos</span>
              <span class="pill">20 a 30 linhas</span>
            </div>
            <h3 class="card-title" style="margin-bottom:14px;">${escHtml(activeCase.titulo)}</h3>
            <div class="md-body" style="font-size:14.5px;">${renderMarkdown(activeCase.enunciado)}</div>
          </div>

          <div class="card answer-sheet-wrap">
            <div class="flex-row" style="justify-content:space-between;">
              <div>
                <h3 class="card-title">Folha de Resposta Definitiva</h3>
                <p class="card-sub">Salvo automaticamente • Estimativa calibrada (~92 caracteres/linha manuscrita FGV)</p>
              </div>
              <div class="flex-row">
                <button class="btn-xs ghost" id="btnCopyDraft">Copiar</button>
                <button class="btn-xs ghost" id="btnClearDraft">Limpar</button>
              </div>
            </div>

            <div class="line-meter ${meterClass}" id="discLineMeter">
              <div>
                <strong class="mono" id="discLineCount">${meter.lines} / 20–30 linhas</strong>
                <span class="text-xs" style="margin-left:8px;" id="discLineMsg">${meterStatus}</span>
              </div>
              <span class="text-xs mono" id="discWordCount">${meter.words} pal. • ${meter.chars} car.</span>
            </div>

            <textarea class="answer-sheet" id="discDraftTextarea" placeholder="Estruture sua resposta com o Esqueleto Espelhado FGV:&#10;a) Responda diretamente ao item (a) citando dispositivo legal/súmula e aplicando ao caso...&#10;b) Enfrente o item (b) de forma objetiva e fundamentada...&#10;c) Conclua o item (c) respondendo exatamente ao comando da banca...">${escHtml(draft.text)}</textarea>
          </div>
        </div>

        <!-- Espelho Oficial FGV e Modelo Nota 30/30 -->
        <div class="card">
          ${!isRevealed
            ? `
              <div class="espelho-locked">
                <div style="font-size:28px;">🔒</div>
                <h3 style="margin:0;">Espelho Oficial FGV &amp; Modelo Nota 30/30 Ocultos</h3>
                <p class="text-sm muted" style="max-width:540px;margin:0;">Redija primeiro seu rascunho completo entre 20 e 30 linhas para treinar recuperação ativa (Active Recall). Quando terminar, revele o espelho pontuado para autoavaliação rigorosa.</p>
                <button class="btn primary" id="btnRevealEspelho">🔓 Revelar Espelho Oficial FGV e Modelo Nota 30/30</button>
              </div>
            `
            : `
              <div class="stack-20">
                <div class="flex-row" style="justify-content:space-between;">
                  <div>
                    <h3 class="card-title">Espelho Oficial FGV &amp; Modelo Nota 30/30</h3>
                    <p class="card-sub">Compare sua resposta item a item com os critérios objetivos da banca.</p>
                  </div>
                  <button class="btn-sm ghost" id="btnHideEspelho">🔒 Ocultar Espelho</button>
                </div>

                ${activeCase.criterios && activeCase.criterios.length > 0 ? `
                  <div style="padding:16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-strong);">
                    <div class="flex-row" style="justify-content:space-between;margin-bottom:10px;">
                      <strong>Autoavaliação Guiada pelo Espelho</strong>
                      <span id="discSelfScorePill" class="pill ${criteriosScore >= 21 ? 'green' : criteriosScore >= 15 ? 'gold' : 'red'} mono" style="font-size:14px;padding:5px 12px;">
                        Sua Nota: ${criteriosScore.toFixed(2).replace('.', ',')} / 30,00 pts
                      </span>
                    </div>
                    <div class="stack-16" style="gap:7px;">
                      ${activeCase.criterios.map((cr, idx) => {
                        const checked = Boolean(draft.checkedCriterios && draft.checkedCriterios[idx]);
                        return `
                          <label class="criterio-row" style="cursor:pointer;">
                            <span class="flex-row" style="gap:8px;">
                              <input type="checkbox" data-criterio-idx="${idx}" ${checked ? 'checked' : ''}>
                              <span class="text-sm">${escHtml(cr.descricao)}</span>
                            </span>
                            <span class="pill gold mono">${cr.pontos.toFixed(2).replace('.', ',')} pts</span>
                          </label>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                ${activeCase.espelho ? `
                  <div>
                    <h4 style="margin:0 0 8px;">📋 Espelho Oficial de Correção Pontuado</h4>
                    <div class="md-body">${renderMarkdown(activeCase.espelho)}</div>
                  </div>
                ` : ''}

                ${activeCase.modelo ? `
                  <div style="padding-top:16px;border-top:1px solid var(--border);">
                    <h4 style="margin:0 0 8px;">🏆 Modelo de Resposta Definitiva (Nota 30/30)</h4>
                    <div class="md-body">${renderMarkdown(activeCase.modelo)}</div>
                  </div>
                ` : ''}

                ${activeCase.checklist ? `
                  <div style="padding-top:16px;border-top:1px solid var(--border);">
                    <h4 style="margin:0 0 8px;">⚠️ Checklist de Erros Fatais</h4>
                    <div class="md-body">${renderMarkdown(activeCase.checklist)}</div>
                  </div>
                ` : ''}

                ${!activeCase.espelho && !activeCase.modelo ? `
                  <div class="md-body">${renderMarkdown(activeCase.fullMarkdown)}</div>
                ` : ''}
              </div>
            `
          }
        </div>
      </div>
    `;

    bindDiscursivaCommonEvents(el);

    el.querySelectorAll('[data-select-case]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.discCaseId = b.dataset.selectCase;
        renderDiscursiva();
      });
    });

    const ta = el.querySelector('#discDraftTextarea');
    let saveT = null;
    ta?.addEventListener('input', () => {
      const mInfo = estimateHandwrittenLines(ta.value);
      const cls = mInfo.lines === 0 ? '' : mInfo.lines < 20 ? 'under' : mInfo.lines <= 30 ? 'ideal' : 'over';
      const msg =
        mInfo.lines === 0 ? 'Comece a redigir sua resposta técnica (meta: 20 a 30 linhas).' :
        mInfo.lines < 20 ? `Faltam ~${20 - mInfo.lines} linha(s) para atingir o mínimo de 20 linhas.` :
        mInfo.lines <= 30 ? '✔ Faixa ideal FGV (20 a 30 linhas)!' :
        `⚠️ Excedeu em ~${mInfo.lines - 30} linha(s) o limite máximo de 30 linhas!`;

      const meterEl = document.getElementById('discLineMeter');
      if (meterEl) meterEl.className = `line-meter ${cls}`;
      const lcEl = document.getElementById('discLineCount');
      if (lcEl) lcEl.textContent = `${mInfo.lines} / 20–30 linhas`;
      const lmEl = document.getElementById('discLineMsg');
      if (lmEl) lmEl.textContent = msg;
      const wcEl = document.getElementById('discWordCount');
      if (wcEl) wcEl.textContent = `${mInfo.words} pal. • ${mInfo.chars} car.`;

      clearTimeout(saveT);
      saveT = setTimeout(() => {
        const prev = STATE.discursivaDrafts[activeCase.id] || { checkedCriterios: {} };
        STATE.discursivaDrafts[activeCase.id] = { ...prev, text: ta.value, updatedAt: new Date().toISOString() };
        saveState();
      }, 250);
    });

    el.querySelector('#btnCopyDraft')?.addEventListener('click', () => {
      if (ta && navigator.clipboard) {
        navigator.clipboard.writeText(ta.value).then(() => showToast('Rascunho copiado!', 'success')).catch(() => {});
      }
    });

    el.querySelector('#btnClearDraft')?.addEventListener('click', () => {
      openModal({
        title: 'Limpar rascunho deste estudo de caso?',
        bodyHtml: '<p>O texto digitado neste estudo de caso será apagado.</p>',
        buttons: [
          { label: 'Cancelar', variant: 'ghost' },
          {
            label: 'Limpar',
            variant: 'danger',
            onClick: () => {
              if (STATE.discursivaDrafts[activeCase.id]) STATE.discursivaDrafts[activeCase.id].text = '';
              saveState();
              renderDiscursiva();
            },
          },
        ],
      });
    });

    el.querySelector('#btnRevealEspelho')?.addEventListener('click', () => {
      UI.discRevealed[activeCase.id] = true;
      renderDiscursiva();
    });
    el.querySelector('#btnHideEspelho')?.addEventListener('click', () => {
      UI.discRevealed[activeCase.id] = false;
      renderDiscursiva();
    });

    el.querySelectorAll('[data-criterio-idx]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const idx = chk.dataset.criterioIdx;
        if (!STATE.discursivaDrafts[activeCase.id]) {
          STATE.discursivaDrafts[activeCase.id] = { text: ta ? ta.value : '', checkedCriterios: {} };
        }
        if (!STATE.discursivaDrafts[activeCase.id].checkedCriterios) {
          STATE.discursivaDrafts[activeCase.id].checkedCriterios = {};
        }
        STATE.discursivaDrafts[activeCase.id].checkedCriterios[idx] = chk.checked;
        let sum = 0;
        (activeCase.criterios || []).forEach((cr, i) => {
          if (STATE.discursivaDrafts[activeCase.id].checkedCriterios[i]) sum += cr.pontos;
        });
        STATE.discursivaDrafts[activeCase.id].selfScore = sum;
        saveState();
        const pill = document.getElementById('discSelfScorePill');
        if (pill) {
          pill.className = `pill ${sum >= 21 ? 'green' : sum >= 15 ? 'gold' : 'red'} mono`;
          pill.textContent = `Sua Nota: ${sum.toFixed(2).replace('.', ',')} / 30,00 pts`;
        }
      });
    });
  }

  function bindDiscursivaCommonEvents(el) {
    el.querySelectorAll('[data-disc-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.discMode = b.dataset.discMode;
        renderDiscursiva();
      });
    });
    el.querySelector('#btnDiscTimerToggle')?.addEventListener('click', toggleDiscTimer);
    el.querySelector('#btnDiscTimerReset')?.addEventListener('click', () => {
      clearInterval(UI.discTimerHandle);
      UI.discTimerHandle = null;
      UI.discTimerRunning = false;
      UI.discTimerSec = 35 * 60;
      renderDiscursiva();
    });
  }

  // =========================================================================
  // Tema, Backup JSON, Sidebar Mobile e Atalhos de Teclado
  // =========================================================================
  function applyTheme(theme) {
    STATE.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', STATE.theme);
    const icon = document.getElementById('themeIcon');
    const lbl = document.getElementById('themeLabel');
    if (icon) icon.textContent = STATE.theme === 'dark' ? '☀️' : '🌙';
    if (lbl) lbl.textContent = STATE.theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
  }

  function openMobileSidebar() {
    document.getElementById('sidebar')?.classList.add('open');
    document.getElementById('sidebarBackdrop')?.classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  function exportProgressBackup() {
    const payload = {
      app: 'AFRFB2027_PORTAL',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: STATE,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, `backup-afrfb-2027-${todayYMD()}.json`);
    showToast('Backup JSON exportado com sucesso!', 'success');
  }

  function importProgressBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const incoming = parsed.state || parsed;
        if (!incoming || typeof incoming !== 'object') throw new Error('Estrutura inválida.');
        const base = defaultState();
        STATE = {
          ...base,
          ...incoming,
          pomodoro: { ...base.pomodoro, ...(incoming.pomodoro || {}) },
        };
        applyTheme(STATE.theme);
        saveState();
        renderActiveView();
        showToast('Backup restaurado com sucesso!', 'success');
      } catch (err) {
        showToast(`Erro ao importar backup: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file, 'utf8');
  }

  function initGlobalEvents() {
    // Navegação Sidebar
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.view));
    });

    // Mobile drawer
    document.getElementById('btnOpenSidebar')?.addEventListener('click', openMobileSidebar);
    document.getElementById('btnCloseSidebar')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop')?.addEventListener('click', closeMobileSidebar);

    // Modal close
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });

    // Mini Pomodoro na sidebar
    document.getElementById('miniPomoToggle')?.addEventListener('click', togglePomodoro);
    document.getElementById('miniPomoReset')?.addEventListener('click', resetPomodoro);

    // Theme toggle
    document.getElementById('btnThemeToggle')?.addEventListener('click', () => {
      applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
      saveState();
    });

    // Quick Search button
    document.getElementById('btnQuickSearch')?.addEventListener('click', () => {
      navigateTo('biblioteca');
      setTimeout(() => document.getElementById('libSearchInput')?.focus(), 40);
    });

    // Backup Export / Import
    document.getElementById('btnExportBackup')?.addEventListener('click', exportProgressBackup);
    const fileInput = document.getElementById('inputImportBackup');
    document.getElementById('btnImportBackup')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) {
        importProgressBackup(fileInput.files[0]);
        fileInput.value = '';
      }
    });

    // Atalhos de Teclado Globais
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
      if (isTyping) return;

      if (e.key === '/') {
        e.preventDefault();
        navigateTo('biblioteca');
        setTimeout(() => document.getElementById('libSearchInput')?.focus(), 40);
        return;
      }

      if (e.key === 'Escape') {
        closeModal();
        closeMobileSidebar();
        return;
      }

      // Flashcards: Espaço vira, 1-4 avalia SM-2
      if (UI.activeView === 'flashcards' && UI.fcMode === 'study') {
        if (e.code === 'Space') {
          e.preventDefault();
          if (!UI.fcFlipped && UI.fcCurrentId) {
            UI.fcFlipped = true;
            renderFlashcards();
          }
          return;
        }
        if (UI.fcFlipped && UI.fcCurrentId && ['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          applySm2Rating(UI.fcCurrentId, Number(e.key));
        }
      }
    });
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================
  function boot() {
    applyTheme(STATE.theme);
    initGlobalEvents();
    updateCountdownDisplay();
    setInterval(updateCountdownDisplay, 30000);
    syncPomodoroUI();
    updateSidebarBadges();
    navigateTo('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
