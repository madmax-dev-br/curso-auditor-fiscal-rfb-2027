/* ==========================================================================
   Renderizador Markdown + LaTeX do Portal AFRFB 2027
   100% offline, sem dependências. Expõe window.AFRFB_MD.
   ========================================================================== */
(function (root) {
  'use strict';

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // slugify e stripMdInline precisam ficar iguais aos de build-bundle.mjs (âncoras do sumário).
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

  // =========================================================================
  // LaTeX -> HTML (subconjunto usado no curso)
  // =========================================================================
  const REL = {
    times: '×', cdot: '·', pm: '±', div: '÷', ast: '∗', approx: '≈', equiv: '≡', sim: '∼',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', ll: '≪', gg: '≫',
    in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', supset: '⊃', cap: '∩', cup: '∪', setminus: '∖',
    to: '→', rightarrow: '→', longrightarrow: '⟶', leftarrow: '←', leftrightarrow: '↔', Rightarrow: '⇒', implies: '⇒',
    Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔', mapsto: '↦', land: '∧', wedge: '∧', lor: '∨', vee: '∨',
    oplus: '⊕', veebar: '⊻', mid: '|', parallel: '∥', perp: '⊥', therefore: '∴', propto: '∝', models: '⊨', vdash: '⊢',
  };
  const SYM = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν',
    pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', eta: 'η', kappa: 'κ',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    neg: '¬', lnot: '¬', forall: '∀', exists: '∃', nexists: '∄', emptyset: '∅', varnothing: '∅', infty: '∞', partial: '∂', nabla: '∇',
    uparrow: '↑', downarrow: '↓', dots: '…', ldots: '…', cdots: '⋯', vdots: '⋮', prime: '′', circ: '∘', bullet: '•',
    sum: '∑', prod: '∏', int: '∫', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', langle: '⟨', rangle: '⟩',
    lbrace: '{', rbrace: '}', checkmark: '✓', top: '⊤', bot: '⊥', ell: 'ℓ', degree: '°', star: '⋆', vert: '|', Vert: '‖',
  };
  const BIG = new Set(['sum', 'prod', 'int']);
  const FUNCS = new Set(['max', 'min', 'log', 'ln', 'exp', 'sin', 'cos', 'tan', 'lim', 'det', 'dim', 'gcd', 'arg', 'Pr', 'sup', 'inf']);
  const SPACES = { ',': '\u2009', ';': '\u2005', ':': '\u2005', '!': '', ' ': ' ', quad: '\u2003', qquad: '\u2003\u2003' };
  const BB = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ', E: '𝔼', P: 'ℙ', I: '𝕀' };
  const TEXT_CMDS = new Set(['text', 'textrm', 'mathrm', 'operatorname', 'textnormal', 'mbox', 'textsf', 'mathsf']);
  const BOLD_CMDS = new Set(['mathbf', 'textbf', 'boldsymbol', 'bm']);

  function texTokens(src) {
    const out = [];
    const re = /\\([a-zA-Z]+)\*?|\\([\s\S])|([\s\S])/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      if (m[1]) out.push({ t: 'cmd', v: m[1], end: re.lastIndex });
      else if (m[2]) out.push({ t: 'esc', v: m[2], end: re.lastIndex });
      else out.push({ t: 'ch', v: m[3], end: re.lastIndex });
    }
    return out;
  }

  function texToHtml(src) {
    const toks = texTokens(String(src));
    let p = 0;
    const peek = () => toks[p];
    const isCh = (tk, v) => tk && tk.t === 'ch' && tk.v === v;
    const skipWs = () => { while (peek() && peek().t === 'ch' && /\s/.test(peek().v)) p++; };

    function rawGroup() {
      skipWs();
      if (!isCh(peek(), '{')) {
        const tk = toks[p++];
        return tk ? tk.v : '';
      }
      p++;
      let depth = 1;
      let s = '';
      while (p < toks.length) {
        const tk = toks[p++];
        if (tk.t === 'ch' && tk.v === '{') { depth++; continue; }
        if (tk.t === 'ch' && tk.v === '}') { depth--; if (depth === 0) break; continue; }
        if (tk.t === 'cmd') s += SYM[tk.v] || REL[tk.v] || (tk.v in SPACES ? ' ' : '');
        else if (tk.t === 'esc') s += tk.v in SPACES ? ' ' : tk.v;
        else s += tk.v;
      }
      return s;
    }

    function group() {
      skipWs();
      if (isCh(peek(), '{')) {
        p++;
        return seq((tk) => isCh(tk, '}'), true);
      }
      const a = atom(null);
      return a ? a.html : '';
    }

    function bracketArg() {
      skipWs();
      if (!isCh(peek(), '[')) return null;
      p++;
      return seq((tk) => isCh(tk, ']'), true);
    }

    function delim() {
      skipWs();
      const tk = toks[p++];
      if (!tk) return '';
      if (tk.t === 'ch') return tk.v === '.' ? '' : escHtml(tk.v);
      if (tk.t === 'esc') return tk.v === '|' ? '‖' : escHtml(tk.v);
      return SYM[tk.v] || REL[tk.v] || '';
    }

    function environment(name) {
      const rows = [[]];
      if (name === 'array') rawGroup();
      const stop = (tk) => isCh(tk, '&') || (tk.t === 'esc' && tk.v === '\\') || (tk.t === 'cmd' && tk.v === 'end');
      while (p < toks.length) {
        rows[rows.length - 1].push(seq(stop, false));
        const tk = toks[p++];
        if (!tk) break;
        if (tk.t === 'cmd') { rawGroup(); break; }
        if (tk.t === 'esc') rows.push([]);
      }
      const body = rows
        .filter((r) => r.some((c) => c.trim()))
        .map((r) => `<span class="tx-row">${r.map((c) => `<span class="tx-cell">${c}</span>`).join('')}</span>`)
        .join('');
      const wrap = { cases: ['{', ''], pmatrix: ['(', ')'], bmatrix: ['[', ']'], vmatrix: ['|', '|'] }[name] || ['', ''];
      const cls = { '{': ' tx-lbrace', '(': ' tx-lpar', '[': ' tx-lbrk', '|': ' tx-lbar' }[wrap[0]] || '';
      return `<span class="tx-env${cls}${wrap[1] ? ' tx-closed' : ''}">${body}</span>`;
    }

    // Devolve { html, k } — k: 'ord' | 'op' (operador/relação) | 'open' | 'sp'
    function atom(prev) {
      const tk = toks[p++];
      if (!tk) return null;
      if (tk.t === 'esc') {
        if (tk.v === '\\') return { html: '<br>', k: 'sp' };
        if (tk.v in SPACES) return { html: SPACES[tk.v], k: 'sp' };
        if (/\s/.test(tk.v)) return { html: ' ', k: 'sp' };
        if (tk.v === '|') return { html: '‖', k: 'ord' };
        return { html: escHtml(tk.v), k: tk.v === '{' ? 'open' : 'ord' };
      }
      if (tk.t === 'cmd') {
        const c = tk.v;
        if (TEXT_CMDS.has(c)) return { html: `<span class="tx-t">${escHtml(rawGroup())}</span>`, k: 'ord' };
        if (c === 'textit' || c === 'mathit' || c === 'emph') return { html: `<i>${escHtml(rawGroup())}</i>`, k: 'ord' };
        if (c === 'texttt' || c === 'mathtt') return { html: `<code>${escHtml(rawGroup())}</code>`, k: 'ord' };
        if (BOLD_CMDS.has(c)) return { html: `<b>${group()}</b>`, k: 'ord' };
        if (c === 'frac' || c === 'dfrac' || c === 'tfrac' || c === 'cfrac') {
          const n = group();
          const d = group();
          return { html: `<span class="tx-frac"><span class="tx-num">${n}</span><span class="tx-den">${d}</span></span>`, k: 'ord' };
        }
        if (c === 'binom' || c === 'dbinom' || c === 'tbinom') {
          const n = group();
          const d = group();
          return { html: `<span class="tx-binom"><span>${n}</span><span>${d}</span></span>`, k: 'ord' };
        }
        if (c === 'sqrt') {
          const idx = bracketArg();
          return { html: `${idx ? `<sup class="tx-idx">${idx}</sup>` : ''}<span class="tx-sqrt"><span>${group()}</span></span>`, k: 'ord' };
        }
        if (c === 'bar' || c === 'overline') return { html: `<span class="tx-over">${group()}</span>`, k: 'ord' };
        if (c === 'underline') return { html: `<span class="tx-under">${group()}</span>`, k: 'ord' };
        if (c === 'hat' || c === 'widehat') return { html: `<span class="tx-hat">${group()}</span>`, k: 'ord' };
        if (c === 'underbrace' || c === 'overbrace') {
          const body = group();
          skipWs();
          let note = '';
          if (isCh(peek(), '_') || isCh(peek(), '^')) { p++; note = group(); }
          return { html: `<span class="tx-brace"><span class="tx-brace-body">${body}</span><span class="tx-brace-note">${note}</span></span>`, k: 'ord' };
        }
        if (c === 'mathbb') { const g = rawGroup(); return { html: escHtml(BB[g] || g), k: 'ord' }; }
        if (c === 'mathcal' || c === 'mathscr') return { html: `<i>${escHtml(rawGroup())}</i>`, k: 'ord' };
        if (c === 'boxed') return { html: `<span class="tx-box">${group()}</span>`, k: 'ord' };
        if (c === 'color') { rawGroup(); return { html: '', k: 'sp' }; }
        if (c === 'begin') return { html: environment(rawGroup()), k: 'ord' };
        if (c === 'end') { rawGroup(); return { html: '', k: 'sp' }; }
        if (c === 'left') return { html: delim(), k: 'open' };
        if (c === 'right') return { html: delim(), k: 'ord' };
        if (/^(big|Big|bigg|Bigg)[lrm]?$/.test(c)) return { html: delim(), k: 'ord' };
        if (c === 'not') {
          skipWs();
          const nx = atom(null);
          return { html: ` ${(nx ? nx.html.trim() : '')}\u0338 `, k: 'op' };
        }
        if (c in SPACES) return { html: SPACES[c], k: 'sp' };
        if (BIG.has(c)) return { html: `<span class="tx-big">${SYM[c]}</span>`, k: 'ord' };
        if (FUNCS.has(c)) return { html: `<span class="tx-fn">${c}</span>`, k: 'ord', fn: true };
        if (REL[c]) return { html: ` ${REL[c]} `, k: 'op' };
        if (SYM[c]) return { html: SYM[c], k: 'ord' };
        if (/^(displaystyle|textstyle|scriptstyle|limits|nolimits|tag|label|nonumber)$/.test(c)) return { html: '', k: 'sp' };
        return { html: escHtml(c), k: 'ord' };
      }
      const ch = tk.v;
      if (/\s/.test(ch)) return { html: '', k: 'ws' };
      if (ch === '{') return { html: seq((x) => isCh(x, '}'), true), k: 'ord' };
      if (ch === '}') return { html: '', k: 'ws' };
      if (ch === '~') return { html: '\u00a0', k: 'sp' };
      if (ch === '&') return { html: '', k: 'ws' };
      if (/\p{L}/u.test(ch)) {
        let w = ch;
        while (peek() && peek().t === 'ch' && /\p{L}/u.test(peek().v)) w += toks[p++].v;
        if (peek() && peek().t === 'esc' && peek().v === '$') return { html: escHtml(w), k: 'ord' }; // R\$
        return { html: `<i>${escHtml(w)}</i>`, k: 'ord' };
      }
      if (/\d/.test(ch)) {
        let w = ch;
        while (peek() && peek().t === 'ch' && (/\d/.test(peek().v) || (/[.,]/.test(peek().v) && toks[p + 1] && toks[p + 1].t === 'ch' && /\d/.test(toks[p + 1].v)))) w += toks[p++].v;
        return { html: w, k: 'ord' };
      }
      if (ch === '-' || ch === '+') {
        const sign = ch === '-' ? '−' : '+';
        const unary = !prev || prev.k === 'op' || prev.k === 'open';
        return { html: unary ? sign : ` ${sign} `, k: unary ? 'open' : 'op' };
      }
      if (/[=<>*]/.test(ch)) return { html: ` ${ch === '*' ? '∗' : escHtml(ch)} `, k: 'op' };
      if (ch === ',' || ch === ';') return { html: `${ch} `, k: 'open' };
      if (ch === '(' || ch === '[') return { html: ch, k: 'open' };
      if (ch === "'") return { html: '′', k: 'ord' };
      return { html: escHtml(ch), k: 'ord' };
    }

    function seq(stop, consume) {
      let html = '';
      let prev = null;
      while (p < toks.length) {
        if (stop && stop(toks[p])) { if (consume) p++; break; }
        if (isCh(peek(), '^') || isCh(peek(), '_')) {
          let sup = '';
          let sub = '';
          while (isCh(peek(), '^') || isCh(peek(), '_')) {
            const kind = toks[p++].v;
            const g = group();
            if (kind === '^') sup += g; else sub += g;
            const save = p;
            skipWs();
            if (!isCh(peek(), '^') && !isCh(peek(), '_')) { p = save; break; }
          }
          html += sup && sub
            ? `<span class="tx-ss"><sup>${sup}</sup><sub>${sub}</sub></span>`
            : sup ? `<sup>${sup}</sup>` : `<sub>${sub}</sub>`;
          prev = { k: 'ord' };
          continue;
        }
        const a = atom(prev);
        if (!a) break;
        if (a.k === 'ws') continue;
        // "log x", "max y": separa o nome da função do argumento
        if (prev && prev.fn && a.k === 'ord') html += '\u2009';
        html += a.html;
        prev = a.k === 'sp' ? prev : a;
      }
      return html.replace(/ {2,}/g, ' ');
    }

    return seq(null, false).trim();
  }

  const renderTex = (src, display) => {
    const html = texToHtml(src);
    return display ? `<span class="tex tex-display">${html}</span>` : `<span class="tex">${html}</span>`;
  };

  // =========================================================================
  // Markdown inline
  // =========================================================================
  const RE_CODE = /(`+)([\s\S]*?[^`])\1(?!`)/g;
  const RE_MATH_DISPLAY = /\$\$([\s\S]+?)\$\$/g;
  // Exige $ colado ao conteúdo e não precedido de letra/dígito: "R$ 10" e "US$ 5" ficam como texto.
  const RE_MATH_INLINE = /(?<![\p{L}\p{N}$\\])\$(?=[^\s$])((?:\\[\s\S]|[^$\\])*?(?:\\[\s\S]|[^\s$\\]))\$(?![\p{L}\p{N}$])/gu;
  const RE_TAGS = /<br\s*\/?>|<\/?(?:sup|sub|kbd|strong|em|b|i|u|mark|small)>/gi;

  function resolvePath(base, rel) {
    const parts = rel.startsWith('/') ? [] : String(base || '').split('/').slice(0, -1);
    for (const seg of rel.split('/')) {
      if (!seg || seg === '.') continue;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    }
    return parts.join('/');
  }

  function renderInlineMd(rawText, opts = {}) {
    const slots = [];
    const slot = (html) => `\u0001${slots.push(html) - 1}\u0002`;
    let s = String(rawText ?? '').replace(/[\u0001\u0002]/g, '');

    s = s.replace(RE_CODE, (_, _t, code) => slot(`<code>${escHtml(code.replace(/^ (.*) $/, '$1'))}</code>`));
    s = s.replace(RE_MATH_DISPLAY, (_, tex) => slot(renderTex(tex, true)));
    s = s.replace(RE_MATH_INLINE, (_, tex) => slot(renderTex(tex, false)));
    s = s.replace(RE_TAGS, (tag) => slot(/^<br/i.test(tag) ? '<br>' : tag.toLowerCase()));
    s = s.replace(/\\([\\`*_{}[\]()#+\-.!|$~<>])/g, (_, ch) => slot(escHtml(ch)));
    s = escHtml(s);

    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      if (/^https?:\/\//i.test(url)) return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      if (/^(#|mailto:)/i.test(url)) return `<a href="${url}">${label}</a>`;
      const [file, anchor] = url.split('#');
      if (/\.md$/i.test(file) && opts.hasLesson) {
        let decoded = file;
        try { decoded = decodeURIComponent(file); } catch (_) { /* mantém como veio */ }
        const path = resolvePath(opts.basePath, decoded);
        if (opts.hasLesson(path)) {
          return `<a href="#${anchor || ''}" data-lesson-link="${path}"${anchor ? ` data-lesson-anchor="${anchor}"` : ''}>${label}</a>`;
        }
      }
      return label;
    });

    // Itálico com negritos dentro: *o **porquê**, um **não***
    s = s.replace(/(?<![\p{L}\p{N}*])\*(?![\s*])([^*\n]*(?:\*\*[^*\n]+\*\*[^*\n]*)+)\*(?!\*)/gu, (_, t) => `<em>${t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</em>`);
    s = s.replace(/\*\*\*(?=\S)([^*]+?)(?<=\S)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*\*(?=\S)([^*]+?)(?<=\S)\*\*(?!\*)([^*\n]+?)\*(?!\*)/g, '<em><strong>$1</strong>$2</em>');
    s = s.replace(/\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*(?!\*)/g, '<strong>$1</strong>');
    s = s.replace(/(?<![\p{L}\p{N}_])__(?=\S)([\s\S]+?)(?<=\S)__(?![\p{L}\p{N}_])/gu, '<strong>$1</strong>');
    s = s.replace(/~~(?=\S)([\s\S]+?)(?<=\S)~~/g, '<del>$1</del>');
    // Não abre itálico em "COUNT(*)" nem em "2 * 3"
    s = s.replace(/(?<![\p{L}\p{N}*])\*(?=[^\s*).,;:])([^*\n]*?[^\s*(])\*(?![\p{L}\p{N}*])/gu, '<em>$1</em>');
    s = s.replace(/(?<![\p{L}\p{N}_])_(?=[^\s_])([^_\n]*?[^\s_])_(?![\p{L}\p{N}_])/gu, '<em>$1</em>');

    return s.replace(/\u0001(\d+)\u0002/g, (_, i) => slots[Number(i)]);
  }

  // =========================================================================
  // Markdown em blocos
  // =========================================================================
  const RE_FENCE = /^\s*(`{3,}|~{3,})\s*([\w+-]*).*$/;
  const RE_HR = /^\s*(?:(?:-\s*){3,}|(?:\*\s*){3,}|(?:_\s*){3,})$/;
  const RE_HEAD = /^(#{1,6})\s+(.+?)\s*#*$/;
  const RE_QUOTE = /^\s*>\s?/;
  const RE_ITEM = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/;
  const RE_TABLE_SEP = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?\s*$/;
  const RE_DETAILS = /^\s*<details(\s+open)?\s*>/i;
  const indentOf = (l) => l.match(/^\s*/)[0].replace(/\t/g, '    ').length;
  const isTableAt = (lines, i) => lines[i].includes('|') && i + 1 < lines.length && RE_TABLE_SEP.test(lines[i + 1]);
  const startsBlock = (lines, i) =>
    RE_FENCE.test(lines[i]) || RE_HEAD.test(lines[i]) || RE_QUOTE.test(lines[i]) || RE_ITEM.test(lines[i]) ||
    RE_HR.test(lines[i]) || RE_DETAILS.test(lines[i]) || /^\s*<\/?(details|summary)/i.test(lines[i]) ||
    /^\s*\$\$/.test(lines[i]) || isTableAt(lines, i);

  function splitRow(row) {
    const slots = [];
    const keep = (m) => `\u0001${slots.push(m) - 1}\u0002`;
    let r = row.trim().replace(RE_CODE, keep).replace(RE_MATH_DISPLAY, keep).replace(RE_MATH_INLINE, keep).replace(/\\\|/g, () => keep('|'));
    if (r.startsWith('|')) r = r.slice(1);
    if (r.endsWith('|')) r = r.slice(0, -1);
    return r.split('|').map((c) => c.trim().replace(/\u0001(\d+)\u0002/g, (_, i) => {
      const raw = slots[Number(i)];
      // Em GFM, \| dentro de código em tabela representa um | literal
      return raw.startsWith('`') ? raw.replace(/\\\|/g, '|') : raw;
    }));
  }

  function callout(qLines) {
    const first = (qLines[0] || '').trim();
    const gh = first.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
    if (gh) {
      const body = gh[2] ? [gh[2], ...qLines.slice(1)] : qLines.slice(1);
      const kind = gh[1].toUpperCase();
      if (kind === 'WARNING' || kind === 'CAUTION') return ['danger', '⚠️ Atenção', body];
      if (kind === 'IMPORTANT') return ['radar', '🎯 Ponto Crítico', body];
      if (kind === 'TIP') return ['tip', '💡 Dica', body];
      return ['info', '📌 Nota', body];
    }
    if (/radar\s+(?:de\s+pegadinhas\s+)?fgv|pegadinha|armadilha|aten[cç][aã]o\s+fgv|alerta\s+fgv/i.test(first)) return ['radar', '🎯 Radar de Pegadinhas FGV', qLines];
    if (/feynman|resumo\s+r[aá]pido|em\s+1\s+minuto|dica\s+de\s+ouro|mnem[oô]nico/i.test(first)) return ['tip', '💡 Síntese & Fixação', qLines];
    if (/erro\s+fatal|cuidado\s+m[aá]ximo|n[aã]o\s+confunda/i.test(first)) return ['danger', '⚠️ Não Confunda na Prova', qLines];
    return null;
  }

  function renderMarkdown(md, opts = {}) {
    if (!md) return '';
    const usedIds = new Map();
    const inline = (t) => renderInlineMd(t, opts);
    const highlight = opts.highlight || ((code) => escHtml(code));

    function headingId(text) {
      const base = slugify(stripMdInline(text));
      const c = usedIds.get(base) || 0;
      usedIds.set(base, c + 1);
      return c === 0 ? base : `${base}-${c}`;
    }

    function parseList(lines, i) {
      const m0 = lines[i].match(RE_ITEM);
      const baseIndent = indentOf(lines[i]);
      const ordered = /\d/.test(m0[2]);
      const items = [];
      let loose = false;
      while (i < lines.length) {
        const m = lines[i].match(RE_ITEM);
        if (!m || Math.abs(indentOf(lines[i]) - baseIndent) > 1 || /\d/.test(m[2]) !== ordered || RE_HR.test(lines[i])) break;
        const contentIndent = indentOf(lines[i]) + m[2].length + 1;
        const body = [m[3]];
        i++;
        while (i < lines.length) {
          const l = lines[i];
          if (!l.trim()) {
            // Linha em branco só continua o item se o próximo conteúdo estiver recuado
            let j = i;
            while (j < lines.length && !lines[j].trim()) j++;
            if (j < lines.length && indentOf(lines[j]) >= Math.min(contentIndent, baseIndent + 2)) {
              body.push('');
              i = j;
              continue;
            }
            break;
          }
          const ind = indentOf(l);
          if (ind >= baseIndent + 2) {
            body.push(l.replace(/\t/g, '    ').slice(Math.min(ind, contentIndent)));
            i++;
            continue;
          }
          if (startsBlock(lines, i)) break;
          body.push(l.trim()); // continuação do parágrafo sem recuo
          i++;
        }
        const task = body[0].match(/^\[( |x|X)\]\s+(.*)$/);
        if (task) body[0] = task[2];
        // Texto simples não ganha <p>; blocos internos são renderizados recursivamente
        let k = 0;
        while (k < body.length && body[k].trim() && (k === 0 || !startsBlock(body, k))) k++;
        const head = k === 1 && startsBlock(body, 0) && (RE_FENCE.test(body[0]) || isTableAt(body, 0)) ? 0 : k;
        const text = body.slice(0, head).map(inline).join('<br>');
        const rest = body.slice(head);
        const nested = rest.some((x) => x.trim()) ? blocks(rest, false) : '';
        items.push(task
          ? `<li class="md-task"><input type="checkbox" disabled ${task[1] === ' ' ? '' : 'checked'}> ${text}${nested}</li>`
          : `<li>${text}${nested}</li>`);
        // Lista "solta": linhas em branco entre itens do mesmo nível
        let j = i;
        while (j < lines.length && !lines[j].trim()) j++;
        if (j > i) {
          const nx = j < lines.length && lines[j].match(RE_ITEM);
          if (nx && Math.abs(indentOf(lines[j]) - baseIndent) <= 1 && /\d/.test(nx[2]) === ordered) { loose = true; i = j; } else break;
        }
      }
      const cls = loose ? ' class="md-loose"' : '';
      const start = ordered ? parseInt(m0[2], 10) : 1;
      return [ordered
        ? `<ol${cls}${start !== 1 ? ` start="${start}"` : ''}>${items.join('')}</ol>`
        : `<ul${cls}>${items.join('')}</ul>`, i];
    }

    function blocks(lines, withIds) {
      const out = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) { i++; continue; }

        const fence = line.match(RE_FENCE);
        if (fence) {
          const close = new RegExp(`^\\s*${fence[1][0]}{${fence[1].length},}\\s*$`);
          const pad = indentOf(line);
          const lang = fence[2] || 'texto';
          const code = [];
          i++;
          while (i < lines.length && !close.test(lines[i])) {
            code.push(lines[i].slice(Math.min(pad, indentOf(lines[i]))));
            i++;
          }
          i++;
          const raw = code.join('\n');
          out.push(
            `<div class="md-code-block"><div class="md-code-head"><span>${escHtml(lang)}</span>` +
            `<button type="button" class="md-code-copy" data-copy-code="${escHtml(encodeURIComponent(raw))}">Copiar</button></div>` +
            `<pre><code>${highlight(raw, lang)}</code></pre></div>`
          );
          continue;
        }

        if (/^\s*\$\$/.test(line)) {
          let buf = line.trim().slice(2);
          i++;
          let end = buf.indexOf('$$');
          while (end === -1 && i < lines.length) { buf += `\n${lines[i++]}`; end = buf.indexOf('$$'); }
          const tex = end === -1 ? buf : buf.slice(0, end);
          const after = end === -1 ? '' : buf.slice(end + 2).trim();
          out.push(`<div class="tex-block">${renderTex(tex, true)}</div>${after ? `<p>${inline(after)}</p>` : ''}`);
          continue;
        }

        const det = line.match(RE_DETAILS);
        if (det) {
          let buf = [line.replace(RE_DETAILS, '')];
          let depth = 1 - (buf[0].match(/<\/details>/gi) || []).length;
          i++;
          while (i < lines.length && depth > 0) {
            depth += (lines[i].match(/<details/gi) || []).length - (lines[i].match(/<\/details>/gi) || []).length;
            buf.push(lines[i++]);
          }
          let inner = buf.join('\n').replace(/<\/details>\s*$/i, '');
          let summary = 'Ver resposta';
          inner = inner.replace(/<summary>([\s\S]*?)<\/summary>/i, (_, s) => { summary = s.trim().replace(/\n/g, ' '); return '\n'; });
          out.push(`<details class="md-details"${det[1] ? ' open' : ''}><summary>${inline(summary)}</summary><div class="md-details-body">${blocks(inner.split('\n'), withIds)}</div></details>`);
          continue;
        }

        if (RE_HR.test(line)) { out.push('<hr>'); i++; continue; }

        const h = line.match(RE_HEAD);
        if (h) {
          const lvl = h[1].length;
          const id = withIds && (lvl === 2 || lvl === 3) ? ` id="${headingId(h[2])}"` : '';
          out.push(`<h${lvl}${id}>${inline(h[2])}</h${lvl}>`);
          i++;
          continue;
        }

        if (RE_QUOTE.test(line)) {
          const q = [];
          while (i < lines.length && RE_QUOTE.test(lines[i])) q.push(lines[i++].replace(RE_QUOTE, ''));
          const c = callout(q);
          out.push(c
            ? `<div class="md-callout ${c[0]}"><div class="md-callout-title">${c[1]}</div><div>${blocks(c[2], false)}</div></div>`
            : `<blockquote>${blocks(q, false)}</blockquote>`);
          continue;
        }

        if (isTableAt(lines, i)) {
          const headers = splitRow(line);
          const align = splitRow(lines[i + 1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : ''));
          const st = (k) => (align[k] ? ` style="text-align:${align[k]}"` : '');
          i += 2;
          const rows = [];
          while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(splitRow(lines[i++]));
          out.push(
            `<div class="md-table-wrap"><table><thead><tr>${headers.map((c, k) => `<th${st(k)}>${inline(c)}</th>`).join('')}</tr></thead>` +
            `<tbody>${rows.map((r) => `<tr>${headers.map((_, k) => `<td${st(k)}>${inline(r[k] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
          );
          continue;
        }

        if (RE_ITEM.test(line)) {
          const [html, next] = parseList(lines, i);
          out.push(html);
          i = next;
          continue;
        }

        const para = [];
        while (i < lines.length && lines[i].trim() && (para.length === 0 || !startsBlock(lines, i))) para.push(lines[i++].trim());
        // Junta antes de renderizar: negrito e fórmula podem atravessar a quebra de linha
        out.push(`<p>${inline(para.join('\n')).replace(/(?:<br>)?\n/g, '<br>')}</p>`);
      }
      return out.join('\n');
    }

    return blocks(String(md).replace(/\r\n/g, '\n').split('\n'), true);
  }

  root.AFRFB_MD = { renderMarkdown, renderInlineMd, texToHtml, escHtml, slugify, stripMdInline };
})(typeof window !== 'undefined' ? window : globalThis);
