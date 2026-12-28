#!/usr/bin/env node
/**
 * build-bundle.mjs
 * Compilador e Validador de Dados do Portal Interativo de Estudos — AFRFB 2027 (FGV)
 * Zero dependências externas (Node.js ESM puro).
 *
 * Gera:
 *  - flashcards/flashcards-consolidado.json
 *  - flashcards/anki-completo-afrfb-2027.tsv
 *  - portal-interativo/course-data.js
 *
 * Flags opcionais:
 *  --strict   Exige todas as 7 pastas (00 a 06), README.md, 60 dias e 15 disciplinas presentes.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COURSE_ROOT = path.resolve(__dirname, '..');
const STRICT_MODE = process.argv.includes('--strict');
const ALLOW_PARTIAL = process.argv.includes('--allow-partial');

const EXPECTED_MODULE_FOLDERS = [
  '00-plano-60-dias-e-metodologia',
  '01-nucleo-tributario',
  '02-contabilidade-e-auditoria',
  '03-aduaneiro-e-comex',
  '04-direito-publico-e-gestao',
  '05-basicas-exatas-e-dados',
  '06-discursiva-e-simulados',
];

const MODULE_META = {
  'README.md': {
    id: 'readme',
    order: 0,
    title: 'Guia Mestre do Curso',
    shortTitle: 'Guia Mestre',
    badge: 'Início',
    description: 'Visão geral do curso de 60 dias, mapa de pastas e instruções de uso.',
  },
  '00-plano-60-dias-e-metodologia': {
    id: '00-plano-60-dias-e-metodologia',
    order: 1,
    title: '00 • Plano 60 Dias & Metodologia',
    shortTitle: 'Metodologia & 60D',
    badge: 'Estratégia',
    description: 'Raio-X do Edital nº 1/2026-RFB, ciência da aprendizagem, cronograma e guia FGV.',
  },
  '01-nucleo-tributario': {
    id: '01-nucleo-tributario',
    order: 2,
    title: '01 • Núcleo Tributário & Previdenciário',
    shortTitle: 'Núcleo Tributário',
    badge: 'Peso 2 • 68 pts + Disc.',
    description: 'Direito Tributário, Legislação Tributária & Reforma (CBS/IS) e Previdenciário.',
  },
  '02-contabilidade-e-auditoria': {
    id: '02-contabilidade-e-auditoria',
    order: 3,
    title: '02 • Contabilidade & Auditoria',
    shortTitle: 'Contab. & Auditoria',
    badge: 'Peso 2 • 44 pts',
    description: 'Contabilidade Geral/Avançada (CPCs, DFC, MEP) e Auditoria (NBC TA + SPED).',
  },
  '03-aduaneiro-e-comex': {
    id: '03-aduaneiro-e-comex',
    order: 4,
    title: '03 • Aduaneiro & Comércio Internacional',
    shortTitle: 'Aduaneiro & Comex',
    badge: 'Peso 2 • 48 pts + Disc.',
    description: 'Legislação Aduaneira (RA, AVA/GATT, Regimes, DUIMP) e Comércio Internacional.',
  },
  '04-direito-publico-e-gestao': {
    id: '04-direito-publico-e-gestao',
    order: 5,
    title: '04 • Direito Público, Economia & Gestão',
    shortTitle: 'Direito Púb. & Gestão',
    badge: 'Peso 1 • 28 pts',
    description: 'Constitucional, Administrativo (Lei 14.133), Economia/AFO e Administração.',
  },
  '05-basicas-exatas-e-dados': {
    id: '05-basicas-exatas-e-dados',
    order: 6,
    title: '05 • Fluência em Dados, Português, Inglês & RLM',
    shortTitle: 'Dados & Básicas',
    badge: 'Peso 1 • 32 pts',
    description: 'Fluência em Dados (SQL/Python/IA), Português FGV, Inglês e RLM/Estatística.',
  },
  '06-discursiva-e-simulados': {
    id: '06-discursiva-e-simulados',
    order: 7,
    title: '06 • Oficina Discursiva & Simulados FGV',
    shortTitle: 'Discursiva & Simulados',
    badge: '60 pts + Simulados',
    description: '8 Estudos de Caso Discursivos com Espelho FGV e 2 Simulados Completos.',
  },
};

const OFFICIAL_DISCIPLINES = [
  // Módulo I - Conhecimentos Básicos (60q, Peso 1 = 60 pts)
  {
    name: 'Língua Portuguesa',
    shortName: 'Português',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 10,
    pontosEdital: 10,
    folder: '05-basicas-exatas-e-dados',
    lessonPath: '05-basicas-exatas-e-dados/02-lingua-portuguesa-fgv.md',
  },
  {
    name: 'Língua Inglesa',
    shortName: 'Inglês',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 6,
    pontosEdital: 6,
    folder: '05-basicas-exatas-e-dados',
    lessonPath: '05-basicas-exatas-e-dados/03-lingua-inglesa.md',
  },
  {
    name: 'Raciocínio Lógico-Matemático e Estatística',
    shortName: 'RLM & Estatística',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 6,
    pontosEdital: 6,
    folder: '05-basicas-exatas-e-dados',
    lessonPath: '05-basicas-exatas-e-dados/04-rlm-e-estatistica.md',
  },
  {
    name: 'Direito Constitucional',
    shortName: 'Dir. Constitucional',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 8,
    pontosEdital: 8,
    folder: '04-direito-publico-e-gestao',
    lessonPath: '04-direito-publico-e-gestao/01-direito-constitucional.md',
  },
  {
    name: 'Direito Administrativo',
    shortName: 'Dir. Administrativo',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 8,
    pontosEdital: 8,
    folder: '04-direito-publico-e-gestao',
    lessonPath: '04-direito-publico-e-gestao/02-direito-administrativo.md',
  },
  {
    name: 'Economia e Finanças Públicas',
    shortName: 'Economia & Finanças',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 6,
    pontosEdital: 6,
    folder: '04-direito-publico-e-gestao',
    lessonPath: '04-direito-publico-e-gestao/03-economia-e-financas-publicas.md',
  },
  {
    name: 'Administração Geral e Pública',
    shortName: 'Adm. Geral e Pública',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 6,
    pontosEdital: 6,
    folder: '04-direito-publico-e-gestao',
    lessonPath: '04-direito-publico-e-gestao/04-administracao-geral-e-publica.md',
  },
  {
    name: 'Fluência em Dados',
    shortName: 'Fluência em Dados',
    modulo: 'Módulo I - Conhecimentos Básicos',
    moduloCode: 'M1',
    peso: 1,
    questoesEdital: 10,
    pontosEdital: 10,
    folder: '05-basicas-exatas-e-dados',
    lessonPath: '05-basicas-exatas-e-dados/01-fluencia-em-dados.md',
  },
  // Módulo II - Conhecimentos Específicos (80q, Peso 2 = 160 pts)
  {
    name: 'Contabilidade Geral e Avançada',
    shortName: 'Contabilidade',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 12,
    pontosEdital: 24,
    folder: '02-contabilidade-e-auditoria',
    lessonPath: '02-contabilidade-e-auditoria/01-contabilidade-geral-e-avancada.md',
  },
  {
    name: 'Auditoria',
    shortName: 'Auditoria',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 10,
    pontosEdital: 20,
    folder: '02-contabilidade-e-auditoria',
    lessonPath: '02-contabilidade-e-auditoria/02-auditoria.md',
  },
  {
    name: 'Direito Tributário',
    shortName: 'Dir. Tributário',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 12,
    pontosEdital: 24,
    folder: '01-nucleo-tributario',
    lessonPath: '01-nucleo-tributario/01-direito-tributario.md',
    temDiscursiva: true,
  },
  {
    name: 'Direito Previdenciário',
    shortName: 'Dir. Previdenciário',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 10,
    pontosEdital: 20,
    folder: '01-nucleo-tributario',
    lessonPath: '01-nucleo-tributario/03-direito-previdenciario.md',
  },
  {
    name: 'Legislação Tributária',
    shortName: 'Leg. Tributária',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 12,
    pontosEdital: 24,
    folder: '01-nucleo-tributario',
    lessonPath: '01-nucleo-tributario/02-legislacao-tributaria-e-reforma.md',
  },
  {
    name: 'Comércio Internacional',
    shortName: 'Comércio Int.',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 12,
    pontosEdital: 24,
    folder: '03-aduaneiro-e-comex',
    lessonPath: '03-aduaneiro-e-comex/02-comercio-internacional.md',
  },
  {
    name: 'Legislação Aduaneira',
    shortName: 'Leg. Aduaneira',
    modulo: 'Módulo II - Conhecimentos Específicos',
    moduloCode: 'M2',
    peso: 2,
    questoesEdital: 12,
    pontosEdital: 24,
    folder: '03-aduaneiro-e-comex',
    lessonPath: '03-aduaneiro-e-comex/01-legislacao-aduaneira.md',
    temDiscursiva: true,
  },
];

const DISCIPLINE_MAP = new Map(OFFICIAL_DISCIPLINES.map((d) => [d.name, d]));
const LESSON_PATH_TO_DISC = new Map(OFFICIAL_DISCIPLINES.map((d) => [d.lessonPath, d]));
const VALID_ALTERNATIVES = ['A', 'B', 'C', 'D', 'E'];

const errors = [];
const warnings = [];

function addError(msg) {
  errors.push(msg);
}

function addWarning(msg) {
  warnings.push(msg);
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

function extractTitle(content, fallbackName) {
  const match = content.match(/^#\s+(.+)$/m);
  if (match) return stripMdInline(match[1]);
  return fallbackName.replace(/\.md$/i, '').replace(/^\d+-/, '').replace(/-/g, ' ');
}

function extractHeadings(content) {
  const headings = [];
  const usedIds = new Map();
  let inFence = false;
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (m) {
      const level = m[1].length;
      const text = stripMdInline(m[2]);
      let baseId = slugify(text);
      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count}`;
      headings.push({ level, text, id });
    }
  }
  return headings;
}

function countWords(text) {
  const cleaned = String(text || '').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function inferLessonMetadata(relPath, folder) {
  const exact = LESSON_PATH_TO_DISC.get(relPath);
  if (exact) {
    return {
      disciplina: exact.name,
      modulo: exact.modulo,
      peso: exact.peso,
    };
  }
  if (relPath === 'README.md') {
    return { disciplina: 'Guia Geral', modulo: 'Apresentação', peso: 0 };
  }
  if (folder === '00-plano-60-dias-e-metodologia') {
    return { disciplina: 'Metodologia & Plano 60 Dias', modulo: 'Estratégia & Planejamento', peso: 0 };
  }
  if (folder === '06-discursiva-e-simulados') {
    if (relPath.includes('discursiva')) {
      return { disciplina: 'Prova Discursiva', modulo: 'Prova Discursiva', peso: 0 };
    }
    return { disciplina: 'Simulados FGV', modulo: 'Simulados Completos', peso: 0 };
  }
  return { disciplina: MODULE_META[folder]?.shortTitle || folder, modulo: MODULE_META[folder]?.title || folder, peso: 0 };
}

/**
 * Extrai os Estudos de Caso Discursivos de 06-discursiva-e-simulados/01-oficina-discursiva-fgv.md
 * separando Enunciado (visível) de Espelho/Modelo/Checklist (ocultos até o aluno revelar).
 */
function extractDiscursivaCases(markdown) {
  if (!markdown || !markdown.trim()) return [];

  const lines = markdown.split(/\r?\n/);
  const caseStarts = [];
  let inFence = false;
  let currentAreaHint = 'Direito Tributário';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    // Detecta cabeçalho de seção macro (ex: "## Parte II — Casos de Legislação Aduaneira")
    if (/^#{1,2}\s+.*legisla[cç][aã]o\s+aduaneira/i.test(line) && !/estudo\s+de\s+caso|caso\s+\d/i.test(line)) {
      currentAreaHint = 'Legislação Aduaneira';
    } else if (/^#{1,2}\s+.*direito\s+tribut[aá]rio/i.test(line) && !/estudo\s+de\s+caso|caso\s+\d/i.test(line)) {
      currentAreaHint = 'Direito Tributário';
    }

    // Detecta cabeçalho de estudo de caso (h2 ou h3)
    const caseMatch = line.match(/^(#{2,3})\s+(?:(?:Estudo\s+de\s+Caso|Caso\s+(?:Pr[aá]tico\s+|Discursivo\s+)?|Quest[aã]o\s+Discursiva)\s*(?:n[º°.]?\s*)?0?(\d+))\b(.*)$/i);
    if (caseMatch) {
      caseStarts.push({
        lineIndex: i,
        headingLevel: caseMatch[1].length,
        number: Number(caseMatch[2]),
        rawHeading: stripMdInline(line.replace(/^#{2,3}\s+/, '')),
        areaHint: currentAreaHint,
      });
    }
  }

  if (caseStarts.length === 0) return [];

  const cases = [];
  for (let idx = 0; idx < caseStarts.length; idx++) {
    const start = caseStarts[idx];
    let endLine = idx + 1 < caseStarts.length ? caseStarts[idx + 1].lineIndex : lines.length;

    // Interrompe se encontrar um cabeçalho de nível estritamente superior (ex: nova seção de nível H2 após casos H3)
    for (let j = start.lineIndex + 1; j < endLine; j++) {
      const hm = lines[j].match(/^(#{1,2})\s+/);
      if (hm && hm[1].length < start.headingLevel) {
        endLine = j;
        break;
      }
    }

    const blockLines = lines.slice(start.lineIndex + 1, endLine);
    const fullMarkdown = blockLines.join('\n').trim();

    // Determina disciplina do caso
    const titleLower = start.rawHeading.toLowerCase();
    let disciplina = start.areaHint;
    if (/aduaneir|importa[cç]|exporta[cç]|perdimento|valora[cç]|drawback|interposi[cç]|canal\s+cinza|duimp|admiss[aã]o\s+tempor|regimes?\s+aduaneir/i.test(titleLower)) {
      disciplina = 'Legislação Aduaneira';
    } else if (/tribut[aá]r|ctn|decad[eê]ncia|lan[cç]amento|cbs|reforma|lc\s*225|responsabilidade\s+tribut|devedor\s+contumaz/i.test(titleLower)) {
      disciplina = 'Direito Tributário';
    } else if (start.number >= 5 && start.number <= 8) {
      disciplina = 'Legislação Aduaneira';
    }

    // Separa Enunciado vs Espelho vs Modelo vs Checklist
    let section = 'enunciado';
    const buckets = {
      enunciado: [],
      espelho: [],
      modelo: [],
      checklist: [],
    };

    let fenceInside = false;
    for (const bl of blockLines) {
      if (/^\s*```/.test(bl)) {
        fenceInside = !fenceInside;
        buckets[section].push(bl);
        continue;
      }
      if (!fenceInside) {
        const isHeadingLike = /^(?:#{2,5}\s+|\*\*(?:\([a-d]\)\s*)?)/i.test(bl.trim());
        if (isHeadingLike) {
          const clean = stripMdInline(bl.replace(/^#{2,5}\s+/, '')).toLowerCase();
          if (/espelho|crit[eé]rios\s+de\s+corre[cç]|grade\s+de\s+corre[cç]|padr[aã]o\s+de\s+corre[cç]/i.test(clean)) {
            section = 'espelho';
          } else if (/modelo\s+de\s+resposta|resposta\s+definitiva|resposta\s+nota\s+30|texto\s+definitivo|proposta\s+de\s+resolu[cç]/i.test(clean)) {
            section = 'modelo';
          } else if (/checklist|erros\s+fatais|pegadinhas\s+fatais|o\s+que\s+evitar/i.test(clean)) {
            section = 'checklist';
          }
        }
      }
      buckets[section].push(bl);
    }

    const enunciadoMd = buckets.enunciado.join('\n').trim();
    const espelhoMd = buckets.espelho.join('\n').trim();
    const modeloMd = buckets.modelo.join('\n').trim();
    const checklistMd = buckets.checklist.join('\n').trim();

    // Tenta extrair itens pontuados do espelho para autoavaliação interativa
    const criterios = [];
    const espelhoLines = espelhoMd.split(/\r?\n/);
    for (const el of espelhoLines) {
      // Captura linhas de tabela Markdown com pontuação (ex: "| Item a) ... | 8,00 |" ou "| 1 | ... | 6,0 pts |")
      if (el.trim().startsWith('|') && !/^\|\s*:?-{2,}/.test(el.trim())) {
        const cols = el.split('|').map((c) => c.trim()).filter(Boolean);
        if (cols.length >= 2) {
          const scoreCol = cols.find((c) => /^\*{0,2}\d{1,2}(?:[.,]\d{1,2})?\s*(?:pts?|pontos?)?\*{0,2}$/i.test(c));
          if (scoreCol) {
            const pts = parseFloat(stripMdInline(scoreCol).replace(',', '.'));
            const descCols = cols.filter((c) => c !== scoreCol);
            const desc = stripMdInline(descCols.join(' — '));
            const isTotalRow = /^total\b|^pontua[cç][aã]o\s+total\b|^soma\b/i.test(desc) || pts >= 30;
            if (!Number.isNaN(pts) && pts > 0 && !isTotalRow) {
              if (desc && !/^(?:item|crit[eé]rio|aspecto|quesito|pontua[cç][aã]o)$/i.test(desc)) {
                criterios.push({ descricao: desc, pontos: pts });
              }
            }
          }
        }
      } else {
        // Captura bullets tipo "- **Item a** ... (8,00 pontos)" ou "- Critério 1 — 5,0 pts"
        const bm = el.match(/^\s*(?:[-*]|\d+\.)\s+(.+?)(?:\(|—|–|:)\s*(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:pts?|pontos?)\)?/i);
        if (bm) {
          const desc = stripMdInline(bm[1]);
          const pts = parseFloat(bm[2].replace(',', '.'));
          if (!Number.isNaN(pts) && pts > 0 && pts < 30 && !/^total\b/i.test(desc)) {
            criterios.push({ descricao: desc, pontos: pts });
          }
        }
      }
    }

    cases.push({
      id: `disc-caso-${String(start.number).padStart(2, '0')}`,
      numero: start.number,
      titulo: start.rawHeading,
      disciplina,
      pontuacaoMaxima: 30,
      linhasMin: 20,
      linhasMax: 30,
      enunciado: enunciadoMd || fullMarkdown,
      espelho: espelhoMd,
      modelo: modeloMd,
      checklist: checklistMd,
      criterios,
      fullMarkdown,
    });
  }

  return cases;
}

/**
 * Converte texto simples/markdown básico para HTML seguro de uma única linha (para Anki TSV).
 */
function formatAnkiHtml(raw) {
  let s = String(raw ?? '').trim();
  // Escapa entidades HTML básicas
  s = s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  // Markdown inline básico -> HTML limpo para Anki
  s = s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // Remove tabs e converte quebras de linha literais em <br>
  s = s.replace(/\t+/g, ' ').replace(/\r?\n/g, '<br>');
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

function buildAnkiTsv(flashcards) {
  const headerLines = [
    '#separator:tab',
    '#html:true',
    '#tags column:3',
  ];

  const dataLines = flashcards.map((fc) => {
    const discSafe = formatAnkiHtml(fc.disciplina);
    const topicSafe = formatAnkiHtml(fc.topico || '');
    const prioSafe = formatAnkiHtml(fc.prioridade || 'Média');

    const frontHtml =
      `<div class="afrfb-front">` +
      `<div class="afrfb-meta" style="font-size:12px;color:#64748b;margin-bottom:8px;">` +
      `<strong>${discSafe}</strong>${topicSafe ? ` &bull; ${topicSafe}` : ''} &bull; Prioridade: ${prioSafe}` +
      `</div>` +
      `<div class="afrfb-pergunta" style="font-size:18px;line-height:1.45;">${formatAnkiHtml(fc.frente)}</div>` +
      `</div>`;

    const backHtml =
      `<div class="afrfb-back">` +
      `<div class="afrfb-resposta" style="font-size:16px;line-height:1.5;">${formatAnkiHtml(fc.verso)}</div>` +
      `<hr style="margin:12px 0;border:none;border-top:1px solid #cbd5e1;">` +
      `<div class="afrfb-dica" style="font-size:14px;background:#fef3c7;color:#78350f;padding:10px 12px;border-radius:6px;">` +
      `<strong>Radar FGV:</strong> ${formatAnkiHtml(fc.dica_fgv)}` +
      `</div>` +
      `</div>`;

    const tagSet = new Set(['AFRFB2027']);
    const discTag = sanitizeAnkiTag(fc.disciplina);
    if (discTag) tagSet.add(`AFRFB2027::${discTag}`);
    const prioTag = sanitizeAnkiTag(fc.prioridade);
    if (prioTag) tagSet.add(`Prioridade::${prioTag}`);
    if (Array.isArray(fc.tags)) {
      for (const t of fc.tags) {
        const clean = sanitizeAnkiTag(t);
        if (clean) tagSet.add(clean);
      }
    }
    const tagsCol = Array.from(tagSet).join(' ');

    // Garantia rígida de 0 quebras de linha e 0 tabs extras
    const col1 = frontHtml.replace(/[\t\r\n]/g, ' ');
    const col2 = backHtml.replace(/[\t\r\n]/g, ' ');
    const col3 = tagsCol.replace(/[\t\r\n]/g, ' ');
    return `${col1}\t${col2}\t${col3}`;
  });

  // Auto-auditoria do TSV antes de gravar
  if (dataLines.length !== flashcards.length) {
    addError(`Anki TSV: contagem de linhas (${dataLines.length}) diverge do total de flashcards (${flashcards.length}).`);
  }
  for (let i = 0; i < dataLines.length; i++) {
    const line = dataLines[i];
    if (line.includes('\n') || line.includes('\r')) {
      addError(`Anki TSV: quebra de linha literal detectada na linha de dados ${i + 1}.`);
      break;
    }
    const cols = line.split('\t');
    if (cols.length !== 3) {
      addError(`Anki TSV: linha de dados ${i + 1} possui ${cols.length} colunas em vez de 3.`);
      break;
    }
  }

  return [...headerLines, ...dataLines].join('\n') + '\n';
}

function readJsonFile(filePath, label) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    addError(`${label}: erro ao ler arquivo (${err.message})`);
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    addError(`${label}: JSON inválido — ${err.message}`);
    return null;
  }
}

function run() {
  console.log('===================================================================');
  console.log('  AFRFB 2027 (FGV) — Compilador & Validador do Portal Interativo');
  console.log('===================================================================');
  console.log(`Raiz do curso: ${COURSE_ROOT}`);
  console.log(`Modo: ${STRICT_MODE ? 'STRICT (validação completa obrigatória)' : 'PADRÃO (validação rigorosa dos arquivos presentes)'}\n`);

  const lessons = [];
  const modules = [];
  const lessonPathSet = new Set();

  // 1. Ler README.md
  const readmePath = path.join(COURSE_ROOT, 'README.md');
  if (fs.existsSync(readmePath)) {
    const content = fs.readFileSync(readmePath, 'utf8');
    const words = countWords(content);
    const lines = content.split(/\r?\n/).length;
    const meta = inferLessonMetadata('README.md', 'README.md');
    lessons.push({
      path: 'README.md',
      folder: 'README.md',
      folderTitle: MODULE_META['README.md'].title,
      filename: 'README.md',
      title: extractTitle(content, 'README.md'),
      disciplina: meta.disciplina,
      modulo: meta.modulo,
      peso: meta.peso,
      words,
      lines,
      readMinutes: Math.max(1, Math.round(words / 220)),
      headings: extractHeadings(content),
      content,
    });
    lessonPathSet.add('README.md');
    modules.push({ ...MODULE_META['README.md'], lessonCount: 1 });
  } else {
    const msg = 'Arquivo README.md ainda não encontrado na raiz do curso.';
    STRICT_MODE ? addError(msg) : addWarning(msg);
  }

  // 2. Descobrir e ler pastas 00-* a 06-*
  const existingDirs = fs
    .readdirSync(COURSE_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^0[0-6]-/.test(d.name))
    .map((d) => d.name)
    .sort();

  for (const expected of EXPECTED_MODULE_FOLDERS) {
    if (!existingDirs.includes(expected)) {
      const msg = `Pasta esperada ausente: ${expected}`;
      STRICT_MODE ? addError(msg) : addWarning(msg);
    }
  }

  for (const folder of existingDirs) {
    const folderAbs = path.join(COURSE_ROOT, folder);
    const mdFiles = fs
      .readdirSync(folderAbs)
      .filter((f) => f.endsWith('.md'))
      .sort();

    if (mdFiles.length === 0) {
      const msg = `Pasta ${folder} não contém arquivos .md.`;
      STRICT_MODE ? addError(msg) : addWarning(msg);
    }

    const modInfo = MODULE_META[folder] || {
      id: folder,
      order: 99,
      title: folder,
      shortTitle: folder,
      badge: 'Módulo',
      description: '',
    };
    modules.push({ ...modInfo, lessonCount: mdFiles.length });

    for (const filename of mdFiles) {
      const abs = path.join(folderAbs, filename);
      const relPath = `${folder}/${filename}`;
      const content = fs.readFileSync(abs, 'utf8');
      const words = countWords(content);
      const lines = content.split(/\r?\n/).length;
      const meta = inferLessonMetadata(relPath, folder);

      lessons.push({
        path: relPath,
        folder,
        folderTitle: modInfo.title,
        filename,
        title: extractTitle(content, filename),
        disciplina: meta.disciplina,
        modulo: meta.modulo,
        peso: meta.peso,
        words,
        lines,
        readMinutes: Math.max(1, Math.round(words / 220)),
        headings: extractHeadings(content),
        content,
      });
      lessonPathSet.add(relPath);
    }
  }

  // 3. Extrair estudos de caso discursivos de 06-discursiva-e-simulados/01-oficina-discursiva-fgv.md
  const discursivaLesson = lessons.find((l) => l.path === '06-discursiva-e-simulados/01-oficina-discursiva-fgv.md');
  const discursivaCases = discursivaLesson ? extractDiscursivaCases(discursivaLesson.content) : [];
  if (discursivaLesson && discursivaCases.length === 0) {
    addWarning('01-oficina-discursiva-fgv.md encontrado, mas nenhum Estudo de Caso estruturado foi extraído automaticamente.');
  }

  // 4. Ler e validar cronograma.json
  let cronograma = [];
  const cronoPath = path.join(COURSE_ROOT, '00-plano-60-dias-e-metodologia', 'cronograma.json');
  if (fs.existsSync(cronoPath)) {
    const parsed = readJsonFile(cronoPath, '00-plano-60-dias-e-metodologia/cronograma.json');
    if (Array.isArray(parsed)) {
      if (parsed.length !== 60) {
        addError(`cronograma.json: esperado exatamente 60 dias, encontrado ${parsed.length}.`);
      }
      const seenDays = new Set();
      for (let i = 0; i < parsed.length; i++) {
        const d = parsed[i];
        const ctx = `cronograma.json [índice ${i}, dia ${d?.dia}]`;
        if (!d || typeof d !== 'object') {
          addError(`${ctx}: item não é objeto.`);
          continue;
        }
        if (typeof d.dia !== 'number' || d.dia < 1 || d.dia > 60) {
          addError(`${ctx}: campo 'dia' inválido (${d.dia}).`);
        } else if (seenDays.has(d.dia)) {
          addError(`${ctx}: dia duplicado (${d.dia}).`);
        } else {
          seenDays.add(d.dia);
        }
        if (!d.titulo || typeof d.titulo !== 'string') addError(`${ctx}: campo 'titulo' obrigatório.`);
        if (!d.fase || typeof d.fase !== 'string') addError(`${ctx}: campo 'fase' obrigatório.`);
        if (!Array.isArray(d.blocos) || d.blocos.length === 0) {
          addError(`${ctx}: 'blocos' deve ser um array não vazio.`);
        } else {
          for (let b = 0; b < d.blocos.length; b++) {
            const bloco = d.blocos[b];
            const bCtx = `${ctx} bloco[${b}]`;
            if (!bloco.disciplina) addError(`${bCtx}: 'disciplina' ausente.`);
            if (!bloco.atividade) addError(`${bCtx}: 'atividade' ausente.`);
            if (typeof bloco.duracaoMin !== 'number' || bloco.duracaoMin <= 0) {
              addError(`${bCtx}: 'duracaoMin' inválido (${bloco.duracaoMin}).`);
            }
            if (!bloco.moduloPath || typeof bloco.moduloPath !== 'string') {
              addError(`${bCtx}: 'moduloPath' ausente.`);
            } else if (!lessonPathSet.has(bloco.moduloPath)) {
              const targetFolder = bloco.moduloPath.split('/')[0];
              if (!ALLOW_PARTIAL && (existingDirs.includes(targetFolder) || STRICT_MODE)) {
                addError(`${bCtx}: moduloPath '${bloco.moduloPath}' não existe no bundle!`);
              } else {
                addWarning(`${bCtx}: moduloPath '${bloco.moduloPath}' ainda não disponível (${targetFolder}).`);
              }
            }
          }
        }
      }
      cronograma = parsed.slice().sort((a, b) => (a.dia || 0) - (b.dia || 0));
    } else if (parsed !== null) {
      addError('cronograma.json: raiz deve ser um array de 60 dias.');
    }
  } else {
    const msg = '00-plano-60-dias-e-metodologia/cronograma.json ainda não encontrado.';
    STRICT_MODE ? addError(msg) : addWarning(msg);
  }

  // 5. Ler e validar todos os questoes.json (01-* a 06-*)
  const allQuestions = [];
  const questionIds = new Map(); // id -> sourceFile
  const contentFolders = existingDirs.filter((d) => /^0[1-6]-/.test(d));

  for (const folder of contentFolders) {
    const qPath = path.join(COURSE_ROOT, folder, 'questoes.json');
    const relLabel = `${folder}/questoes.json`;
    if (!fs.existsSync(qPath)) {
      const msg = `${relLabel}: arquivo ainda não encontrado.`;
      STRICT_MODE ? addError(msg) : addWarning(msg);
      continue;
    }

    const arr = readJsonFile(qPath, relLabel);
    if (!Array.isArray(arr)) {
      if (arr !== null) addError(`${relLabel}: raiz deve ser um array JSON.`);
      continue;
    }

    for (let i = 0; i < arr.length; i++) {
      const q = arr[i];
      const qCtx = `${relLabel} [${i} / id=${q?.id}]`;
      if (!q || typeof q !== 'object') {
        addError(`${qCtx}: entrada não é objeto.`);
        continue;
      }

      const id = typeof q.id === 'string' ? q.id.trim() : '';
      if (!id) {
        addError(`${qCtx}: 'id' obrigatório.`);
      } else if (questionIds.has(id)) {
        addError(`${qCtx}: ID duplicado '${id}' (já definido em ${questionIds.get(id)}).`);
      } else {
        questionIds.set(id, relLabel);
      }

      const disciplina = typeof q.disciplina === 'string' ? q.disciplina.trim() : '';
      const discMeta = DISCIPLINE_MAP.get(disciplina);
      if (!discMeta) {
        addError(`${qCtx}: disciplina '${disciplina}' não pertence aos 15 nomes oficiais do edital.`);
      } else {
        if (q.peso !== discMeta.peso) {
          addError(`${qCtx}: peso '${q.peso}' incorreto para '${disciplina}' (esperado peso ${discMeta.peso}).`);
        }
      }

      if (!q.modulo || typeof q.modulo !== 'string') {
        addError(`${qCtx}: 'modulo' obrigatório.`);
      }
      if (!q.enunciado || typeof q.enunciado !== 'string' || !q.enunciado.trim()) {
        addError(`${qCtx}: 'enunciado' obrigatório e não vazio.`);
      }
      if (!q.comentario || typeof q.comentario !== 'string' || !q.comentario.trim()) {
        addError(`${qCtx}: 'comentario' obrigatório e não vazio.`);
      }

      const gab = typeof q.gabarito === 'string' ? q.gabarito.trim().toUpperCase() : '';
      if (!VALID_ALTERNATIVES.includes(gab)) {
        addError(`${qCtx}: 'gabarito' inválido ('${q.gabarito}'; esperado A–E).`);
      }

      if (!q.alternativas || typeof q.alternativas !== 'object' || Array.isArray(q.alternativas)) {
        addError(`${qCtx}: 'alternativas' deve ser um objeto {A, B, C, D, E}.`);
      } else {
        const keys = Object.keys(q.alternativas).sort();
        if (keys.join(',') !== 'A,B,C,D,E') {
          addError(`${qCtx}: chaves de 'alternativas' devem ser exatamente A,B,C,D,E (encontrado: ${keys.join(',')}).`);
        } else {
          for (const k of VALID_ALTERNATIVES) {
            if (typeof q.alternativas[k] !== 'string' || !q.alternativas[k].trim()) {
              addError(`${qCtx}: alternativa '${k}' vazia ou não-string.`);
            }
          }
        }
      }

      allQuestions.push({
        id,
        simulado: q.simulado ? String(q.simulado).trim() : null,
        modulo: discMeta ? discMeta.modulo : String(q.modulo || '').trim(),
        disciplina,
        peso: typeof q.peso === 'number' ? q.peso : (discMeta ? discMeta.peso : 1),
        topico: String(q.topico || '').trim(),
        origem: String(q.origem || '').trim(),
        dificuldade: String(q.dificuldade || 'Média').trim(),
        enunciado: String(q.enunciado || '').trim(),
        alternativas: q.alternativas || {},
        gabarito: gab,
        comentario: String(q.comentario || '').trim(),
        sourceFolder: folder,
      });
    }
  }

  // 6. Ler e validar todos os flashcards.json (01-* a 06-*)
  const allFlashcards = [];
  const flashcardIds = new Map();

  for (const folder of contentFolders) {
    const fcPath = path.join(COURSE_ROOT, folder, 'flashcards.json');
    const relLabel = `${folder}/flashcards.json`;
    if (!fs.existsSync(fcPath)) {
      const msg = `${relLabel}: arquivo ainda não encontrado.`;
      STRICT_MODE ? addError(msg) : addWarning(msg);
      continue;
    }

    const arr = readJsonFile(fcPath, relLabel);
    if (!Array.isArray(arr)) {
      if (arr !== null) addError(`${relLabel}: raiz deve ser um array JSON.`);
      continue;
    }

    for (let i = 0; i < arr.length; i++) {
      const fc = arr[i];
      const fCtx = `${relLabel} [${i} / id=${fc?.id}]`;
      if (!fc || typeof fc !== 'object') {
        addError(`${fCtx}: entrada não é objeto.`);
        continue;
      }

      const id = typeof fc.id === 'string' ? fc.id.trim() : '';
      if (!id) {
        addError(`${fCtx}: 'id' obrigatório.`);
      } else if (flashcardIds.has(id)) {
        addError(`${fCtx}: ID duplicado '${id}' (já definido em ${flashcardIds.get(id)}).`);
      } else {
        flashcardIds.set(id, relLabel);
      }

      for (const field of ['modulo', 'disciplina', 'frente', 'verso', 'dica_fgv', 'prioridade']) {
        if (!fc[field] || typeof fc[field] !== 'string' || !fc[field].trim()) {
          addError(`${fCtx}: campo obrigatório '${field}' ausente ou vazio.`);
        }
      }

      const prioRaw = String(fc.prioridade || '').trim();
      const prioValid = ['Crítica', 'Alta', 'Média'].includes(prioRaw);
      if (prioRaw && !prioValid) {
        addWarning(`${fCtx}: prioridade '${prioRaw}' fora do padrão (Crítica | Alta | Média).`);
      }

      const tags = Array.isArray(fc.tags)
        ? fc.tags.map((t) => String(t).trim()).filter(Boolean)
        : [];

      allFlashcards.push({
        id,
        modulo: String(fc.modulo || '').trim(),
        disciplina: String(fc.disciplina || '').trim(),
        topico: String(fc.topico || '').trim(),
        prioridade: prioRaw || 'Média',
        frente: String(fc.frente || '').trim(),
        verso: String(fc.verso || '').trim(),
        dica_fgv: String(fc.dica_fgv || '').trim(),
        tags,
        sourceFolder: folder,
      });
    }
  }

  // 7. Checagem de cobertura das 15 disciplinas oficiais em modo --strict
  const statsByDisciplina = {};
  for (const d of OFFICIAL_DISCIPLINES) {
    statsByDisciplina[d.name] = {
      modulo: d.modulo,
      peso: d.peso,
      questoesEdital: d.questoesEdital,
      pontosEdital: d.pontosEdital,
      questoesBanco: 0,
      questoesSimulados: 0,
      flashcards: 0,
      aulas: 0,
      palavras: 0,
    };
  }

  for (const l of lessons) {
    if (statsByDisciplina[l.disciplina]) {
      statsByDisciplina[l.disciplina].aulas += 1;
      statsByDisciplina[l.disciplina].palavras += l.words;
    }
  }
  for (const q of allQuestions) {
    if (statsByDisciplina[q.disciplina]) {
      statsByDisciplina[q.disciplina].questoesBanco += 1;
      if (q.simulado) statsByDisciplina[q.disciplina].questoesSimulados += 1;
    }
  }
  for (const fc of allFlashcards) {
    if (statsByDisciplina[fc.disciplina]) {
      statsByDisciplina[fc.disciplina].flashcards += 1;
    }
  }

  if (STRICT_MODE) {
    for (const d of OFFICIAL_DISCIPLINES) {
      const s = statsByDisciplina[d.name];
      if (s.questoesBanco === 0) addError(`Cobertura STRICT: disciplina '${d.name}' tem 0 questões no banco.`);
      if (s.flashcards === 0) addError(`Cobertura STRICT: disciplina '${d.name}' tem 0 flashcards.`);
      if (s.aulas === 0) addError(`Cobertura STRICT: disciplina '${d.name}' tem 0 aulas Markdown.`);
    }
  }

  // Descobre simulados presentes no banco de questões
  const simuladoMap = new Map();
  for (const q of allQuestions) {
    if (q.simulado) {
      if (!simuladoMap.has(q.simulado)) {
        simuladoMap.set(q.simulado, { nome: q.simulado, total: 0, m1: 0, m2: 0 });
      }
      const sm = simuladoMap.get(q.simulado);
      sm.total += 1;
      if (q.peso === 1) sm.m1 += 1;
      else sm.m2 += 1;
    }
  }
  const simuladosMeta = Array.from(simuladoMap.values());

  // 8. Gerar saídas
  const flashcardsDir = path.join(COURSE_ROOT, 'flashcards');
  fs.mkdirSync(flashcardsDir, { recursive: true });

  const consolidatedFcPath = path.join(flashcardsDir, 'flashcards-consolidado.json');
  const ankiTsvPath = path.join(flashcardsDir, 'anki-completo-afrfb-2027.tsv');
  const bundleJsPath = path.join(COURSE_ROOT, 'portal-interativo', 'course-data.js');

  const ankiTsvContent = buildAnkiTsv(allFlashcards);

  const totalWords = lessons.reduce((acc, l) => acc + l.words, 0);
  const totalLines = lessons.reduce((acc, l) => acc + l.lines, 0);

  const courseData = {
    meta: {
      courseTitle: 'Curso Completo 60 Dias — Auditor-Fiscal da Receita Federal (AFRFB 2027)',
      shortTitle: 'AFRFB 2027 • 60 Dias',
      edital: 'Edital nº 1/2026-RFB • Banca FGV',
      examDate: '2027-03-21',
      generatedAt: new Date().toISOString(),
      stats: {
        totalLessons: lessons.length,
        totalWords,
        totalLines,
        totalQuestions: allQuestions.length,
        totalFlashcards: allFlashcards.length,
        totalDays: cronograma.length,
        totalDiscursivaCases: discursivaCases.length,
        simulados: simuladosMeta,
        byDisciplina: statsByDisciplina,
      },
      disciplinasOficiais: OFFICIAL_DISCIPLINES,
    },
    modules,
    lessons,
    cronograma,
    questoes: allQuestions,
    flashcards: allFlashcards,
    discursivaCases,
  };

  // Escreve os 3 artefatos (mesmo em caso de avisos; bloqueia apenas se houver erros críticos?
  // Não: se houver erros de validação, reportamos detalhadamente e encerramos com exit code 1!)
  if (errors.length > 0) {
    console.error(`\n[ERROS DE VALIDAÇÃO ENCONTRADOS: ${errors.length}]`);
    for (const e of errors) console.error(`  ✖ ${e}`);
    if (warnings.length > 0) {
      console.warn(`\n[AVISOS: ${warnings.length}]`);
      for (const w of warnings) console.warn(`  ⚠ ${w}`);
    }
    console.error('\nBuild abortado devido a erros de validação. Corrija os arquivos acima e execute novamente.');
    process.exit(1);
  }

  fs.writeFileSync(consolidatedFcPath, JSON.stringify(allFlashcards, null, 2) + '\n', 'utf8');
  fs.writeFileSync(ankiTsvPath, ankiTsvContent, 'utf8');

  // Serialização segura para <script src="course-data.js"> (offline file:// + HTTP)
  const serialized = JSON.stringify(courseData)
    .replace(/<\/script/gi, '<\\/script')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  const bundleJsContent =
    `// Auto-generated by portal-interativo/build-bundle.mjs at ${courseData.meta.generatedAt}\n` +
    `// Curso Completo 60 Dias — Auditor-Fiscal da Receita Federal (AFRFB 2027 — FGV)\n` +
    `window.COURSE_DATA = ${serialized};\n`;
  fs.writeFileSync(bundleJsPath, bundleJsContent, 'utf8');

  // 9. Relatório detalhado
  console.log('--- Resumo por Disciplina (15 Oficiais do Edital) ---');
  console.log(
    `${'Disciplina'.padEnd(44)} | ${'P'.padEnd(2)} | ${'Aulas'.padStart(5)} | ${'Questões'.padStart(8)} | ${'Simul.'.padStart(6)} | ${'Cards'.padStart(5)}`
  );
  console.log('-'.repeat(85));
  for (const d of OFFICIAL_DISCIPLINES) {
    const s = statsByDisciplina[d.name];
    console.log(
      `${d.name.padEnd(44)} | P${d.peso} | ${String(s.aulas).padStart(5)} | ${String(s.questoesBanco).padStart(8)} | ${String(s.questoesSimulados).padStart(6)} | ${String(s.flashcards).padStart(5)}`
    );
  }
  const discCardsCount = allFlashcards.filter((fc) => !DISCIPLINE_MAP.has(fc.disciplina)).length;
  if (discCardsCount > 0) {
    console.log(`${'Prova Discursiva (Tributário + Aduaneiro)'.padEnd(44)} | D  |     - |        - |      - | ${String(discCardsCount).padStart(5)}`);
  }

  console.log('\n--- Totais Consolidados ---');
  console.log(`  Aulas Markdown:        ${lessons.length} arquivos (${totalLines.toLocaleString('pt-BR')} linhas | ${totalWords.toLocaleString('pt-BR')} palavras)`);
  console.log(`  Cronograma 60 Dias:    ${cronograma.length} dias`);
  console.log(`  Banco de Questões:     ${allQuestions.length} questões (${simuladosMeta.map((s) => `${s.nome}: ${s.total}`).join(', ') || 'sem simulados ainda'})`);
  console.log(`  Banco de Flashcards:   ${allFlashcards.length} flashcards`);
  console.log(`  Estudos de Caso Disc.: ${discursivaCases.length} casos extraídos`);

  const fmtSize = (p) => `${(fs.statSync(p).size / 1024).toFixed(1)} KB`;
  console.log('\n--- Artefatos Gerados ---');
  console.log(`  ✔ flashcards/flashcards-consolidado.json  (${fmtSize(consolidatedFcPath)})`);
  console.log(`  ✔ flashcards/anki-completo-afrfb-2027.tsv (${fmtSize(ankiTsvPath)})`);
  console.log(`  ✔ portal-interativo/course-data.js        (${fmtSize(bundleJsPath)})`);

  if (warnings.length > 0) {
    console.log(`\n[Avisos (${warnings.length}) — pastas ainda em construção]:`);
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  } else {
    console.log('\n✔ ZERO erros e ZERO avisos! Bundle 100% íntegro.');
  }
}

run();
