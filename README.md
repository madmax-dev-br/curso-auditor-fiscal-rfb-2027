# Curso Completo de 60 Dias — Auditor-Fiscal da Receita Federal do Brasil (AFRFB 2027)

> **Portal Interativo Online (GitHub Pages):** **[https://madmax-dev-br.github.io/curso-auditor-fiscal-rfb-2027/](https://madmax-dev-br.github.io/curso-auditor-fiscal-rfb-2027/)** · **Baralho Anki Direto:** [`flashcards/anki-completo-afrfb-2027.tsv`](https://madmax-dev-br.github.io/curso-auditor-fiscal-rfb-2027/flashcards/anki-completo-afrfb-2027.tsv)
>
> **Edital nº 1/2026-RFB** (publicado em 18/12/2026) · **Banca:** Fundação Getulio Vargas (FGV) · **Cargo:** Auditor-Fiscal da Receita Federal do Brasil (30 vagas, sem cadastro de reserva) · **Remuneração Inicial:** R$ 22.921,71 (+ Bônus de Eficiência e Produtividade) · **Provas Objetiva e Discursiva:** 21 de março de 2027 (todas as capitais + DF).

---

## 1. Visão Geral e Arquitetura do Curso

Este repositório contém um **sistema de preparação intensiva em 60 dias, que funciona offline** para o concurso de **Auditor-Fiscal da Receita Federal do Brasil (AFRFB — Edital nº 1/2026-RFB / FGV)**.

O projeto foi desenhado sob três pilares combinados:
1. **Engenharia Cirúrgica de Edital (Pareto Fiscal):** alocação proporcional de tempo orientada pelo retorno real de pontos sobre a nota final de **280 pontos** (220 na Objetiva + 60 na Discursiva), com foco absoluto nas 7 disciplinas de **Peso 2** (57,14% da nota final), nas **2 Super-Disciplinas com Discursiva** (*Direito Tributário* e *Legislação Aduaneira*, que juntas representam **38,57%** de toda a nota do concurso) e nas **3 grandes novidades do ciclo 2026/2027**:
   - **Reforma Tributária do Consumo:** EC nº 132/2023 + LC nº 214/2025 (**CBS** e **Imposto Seletivo**, *split payment*, cashback, transição 2026–2033).
   - **Código de Defesa do Contribuinte:** LC nº 225/2026 (Programas *Confia*, *Sintonia*, *OEA/SCTA*, presunção de boa-fé e regime do *Devedor Contumaz*).
   - **Fluência em Dados 2026/2027:** SQL, Python/R, Big Data, Microsoft Fabric, Data Warehouses/BI, Machine Learning, IA Generativa (LLMs, *prompt engineering*, alucinação/viés) e **Portaria RFB nº 647/2026** (Política de IA na RFB).
2. **Ciência Cognitiva Aplicada:** todo o ciclo diário integra *Active Recall* (evocação ativa), Repetição Espaçada com algoritmo **SM-2** + revisões programadas **24h / 7d / 15d / 30d**, *Interleaving* (estudo intercalado), Método Feynman, *Dual Coding*, Caderno de Erros FGV e blocos **Pomodoro 50/10**.
3. **Ecossistema Interativo Offline + Anki:** além dos manuais técnicos completos em Markdown, o curso entrega um **Portal Interativo Web** (`portal-interativo/index.html`) que funciona diretamente no navegador sem servidor nem internet, e baralhos prontos de **Flashcards no padrão Anki** (`flashcards/anki-completo-afrfb-2027.tsv`).

---

## 2. Raio-X Rápido do Concurso (Edital nº 1/2026-RFB)

| Componente | Turno (21/03/2027) | Duração | Questões | Peso | Pontos Máx. | % da Nota Final | Critério Eliminatório |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Módulo I — Conhecimentos Básicos** | Manhã (08h–12h, **portão fecha 7h30**) | 4h *(junto com Discursiva)* | 60 | 1 | 60 | 21,43% | Mínimo **50% (30 pts)** e **não zerar** nenhuma das 8 disciplinas |
| **Prova Discursiva** *(Dir. Tributário + Leg. Aduaneira)* | Manhã (08h–12h) | *(no mesmo turno de 4h)* | 2 *(20–30 linhas)* | 30/q | 60 | 21,43% | Mínimo **50% (30 pts)**; corrigidas 120 (+ 45 adicionais para mulheres) |
| **Módulo II — Conhecimentos Específicos** | Tarde (15h–19h, **portão fecha 14h30**) | 4h | 80 | 2 | 160 | 57,14% | Mínimo **50% (80 pts / 40q)** e **não zerar** nenhuma das 7 disciplinas |
| **TOTAL DA 1ª ETAPA** | **Domingo integral** | **8h de prova** | **140 obj + 2 disc** | — | **280** | **100,00%** | Aprovação cumulativa nos 3 critérios + 2ª Etapa (CFP em SP) |

> **Fato decisivo:** Módulo II (160 pts) + Discursiva (60 pts) somam **220 de 280 pontos (78,57% da nota final)**. Apenas **Direito Tributário (24 obj + 30 disc = 54 pts)** e **Legislação Aduaneira (24 obj + 30 disc = 54 pts)** respondem por **108 pontos (38,57% do concurso inteiro)**.

---

## 3. Mapa Completo das Pastas e Arquivos do Curso

```text
curso-auditor-fiscal-rfb-2027/
├── README.md                                        # Este guia mestre do curso
│
├── 00-plano-60-dias-e-metodologia/                  # Estratégia, Ciência Cognitiva e Cronograma
│   ├── 01-raio-x-edital-fgv-2026-2027.md            # Raio-X cirúrgico, ROI tempo×pontos, perfil FGV
│   ├── 02-ciencia-da-aprendizagem.md                # Protocolo SM-2, Active Recall, Interleaving, Feynman
│   ├── 03-cronograma-60-dias.md                     # Plano tático DIA A DIA (Dia 1 ao Dia 60; trilhas 4h/6h/8h+)
│   ├── 04-guia-de-prova-fgv.md                      # 10 pegadinhas FGV, gestão minuto a minuto, 3 passadas
│   └── cronograma.json                              # Dados estruturados dos 60 dias para o Portal Interativo
│
├── 01-nucleo-tributario/                            # 68 pts Objetiva (Peso 2) + 30 pts Discursiva
│   ├── 01-direito-tributario.md                     # STN, CTN integral, LC 225/2026 (Código de Defesa do Contribuinte)
│   ├── 02-legislacao-tributaria-e-reforma.md        # Tributos federais + EC 132/2023 & LC 214/2025 (CBS/IS)
│   ├── 03-direito-previdenciario.md                 # Seguridade, Custeio (Lei 8.212/91), retenção 11%, jurisprudência
│   ├── questoes.json                                # Banco estruturado estilo FGV comentado
│   └── flashcards.json                              # Baralho SM-2 de Direito/Legislação Tributária e Previdenciário
│
├── 02-contabilidade-e-auditoria/                    # 44 pts Objetiva (Peso 2)
│   ├── 01-contabilidade-geral-e-avancada.md         # Lei 6.404/76, CPCs essenciais, DFC, DVA, MEP, Consolidação
│   ├── 02-auditoria.md                              # NBC TA (200 a 706), risco, amostragem, relatórios, SPED
│   ├── questoes.json                                # Banco estruturado com resolução contábil passo a passo
│   └── flashcards.json                              # Baralho SM-2 de CPCs, lançamentos e NBC TA
│
├── 03-aduaneiro-e-comex/                            # 48 pts Objetiva (Peso 2) + 30 pts Discursiva
│   ├── 01-legislacao-aduaneira.md                   # Regulamento Aduaneiro, II/IE, regimes especiais, perdimento, OEA
│   ├── 02-comercio-internacional.md                 # OMC, AVA-GATT, INCOTERMS 2020, defesa comercial, Mercosul
│   ├── questoes.json                                # Banco estruturado estilo FGV comentado
│   └── flashcards.json                              # Baralho SM-2 de Aduaneiro e Comércio Internacional
│
├── 04-direito-publico-e-gestao/                     # 28 pts Objetiva (Peso 1)
│   ├── 01-direito-constitucional.md                 # CF/88, controle de constitucionalidade, ordem financeira/tributária
│   ├── 02-direito-administrativo.md                 # Lei 14.133/2021, Improbidade (Lei 14.230/2021), PAD, responsabilidade
│   ├── 03-economia-e-financas-publicas.md           # Micro/Macroeconomia, LRF, política fiscal, dívida pública
│   ├── 04-administracao-geral-e-publica.md          # Gestão estratégica, processos, governança pública, orçamento/PPA-LDO-LOA
│   ├── questoes.json                                # Banco estruturado estilo FGV comentado
│   └── flashcards.json                              # Baralho SM-2 de Direito Público, Economia e Gestão
│
├── 05-basicas-exatas-e-dados/                       # 32 pts Objetiva (Peso 1)
│   ├── 01-fluencia-em-dados.md                      # SQL, Python/R, Big Data, Fabric, ML, IA Generativa, Portaria RFB 647/2026
│   ├── 02-lingua-portuguesa-fgv.md                  # Engenharia reversa de Português FGV (semântica, reescrita, coesão)
│   ├── 03-lingua-inglesa.md                         # Leitura técnica tributária/econômica/aduaneira estilo FGV
│   ├── 04-rlm-e-estatistica.md                      # Lógica proposicional, combinatória, inferência, distribuições, regressão
│   ├── questoes.json                                # Banco estruturado com queries SQL, Python e cálculos passo a passo
│   └── flashcards.json                              # Baralho SM-2 de Dados, Português FGV, Inglês e RLM/Estatística
│
├── 06-discursiva-e-simulados/                       # 60 pts Discursiva + Simulados Completos FGV
│   ├── 01-oficina-discursiva-fgv.md                 # Método Esqueleto Espelhado + 8 Estudos de Caso (30 pts / 20–30 linhas)
│   ├── 02-simulado-01-fgv-completo.md               # Simulado 01 (Dia 30 — Calibração: 70 obj + 2 disc comentadas)
│   ├── 03-simulado-02-reta-final-fgv.md             # Simulado 02 (Dia 50 — Reta Final Nível Difícil: 70 obj + 2 disc)
│   ├── questoes.json                                # 140 questões completas dos Simulados 01 e 02 para o Simulador
│   └── flashcards.json                              # Teses jurídicas, súmulas e conectivos para Discursiva nota 30/30
│
├── flashcards/                                      # Artefatos Consolidados de Repetição Espaçada
│   ├── flashcards-consolidado.json                  # Todos os flashcards do curso em formato JSON único
│   └── anki-completo-afrfb-2027.tsv                 # Arquivo pronto para importação direta no Anki (Desktop/Mobile)
│
└── portal-interativo/                               # Aplicação Web 100% Offline
    ├── index.html                                   # Ponto de entrada — abra direto no navegador
    ├── styles.css                                   # Interface editorial de alta performance (claro/escuro)
    ├── markdown.js                                  # Renderizador de Markdown e LaTeX offline
    ├── firebase-sync.js                             # Login e sincronização opcionais (Firebase)
    ├── app.js                                       # Lógica de Dashboard, Cronograma, Leitor, SM-2, Simulador e Discursiva
    ├── course-data.js                               # Bundle offline gerado por build-bundle.mjs
    └── build-bundle.mjs                             # Script Node.js ESM de consolidação e validação
```

---

## 4. Como Usar o Curso nos Próximos 60 Dias (Passo a Passo)

> **Calendário:** o Dia 60 deve cair na véspera da prova (20/03/2027), então o **Dia 1 é 20/01/2027**. O que fazer antes disso está na seção 0 do [`03-cronograma-60-dias.md`](00-plano-60-dias-e-metodologia/03-cronograma-60-dias.md).

### Dia 0 (Preparação de 60 minutos antes do Dia 1)
1. Leia integralmente os 4 documentos da pasta `00-plano-60-dias-e-metodologia/`:
   - `01-raio-x-edital-fgv-2026-2027.md` para calibrar suas prioridades por retorno de pontos.
   - `02-ciencia-da-aprendizagem.md` para configurar sua rotina cognitiva (Pomodoro 50/10, Caderno de Erros, Active Recall).
   - `03-cronograma-60-dias.md` para escolher sua **Trilha de Carga Horária**:
     - **Trilha A — 4h/dia** *(240h totais — ideal para quem trabalha em tempo integral)*.
     - **Trilha B — 6h/dia** *(360h totais — carga recomendada de equilíbrio ótimo)*.
     - **Trilha C — 8h+/dia** *(480h+ totais — dedicação exclusiva ou licença para estudo)*.
   - `04-guia-de-prova-fgv.md` para conhecer desde o primeiro dia as 10 armadilhas da FGV.
2. Abra o **Portal Interativo** (`portal-interativo/index.html`) e selecione sua trilha no Cronograma.
3. Opcionalmente, importe o baralho completo no **Anki** (`flashcards/anki-completo-afrfb-2027.tsv`) para revisar flashcards no celular em filas, transporte e intervalos.

### Rotina Diária de Execução (Fases 1 a 4)
- **Fase 1 (Dias 1–20) — Base de Alto Peso e Núcleo Fiscal:** prioridade absoluta em *Direito Tributário*, *Legislação Aduaneira*, *Contabilidade*, *Legislação Tributária & Reforma*, *Comércio Internacional*, *Fluência em Dados* e *Português FGV*.
- **Fase 2 (Dias 21–40) — Completude de Edital e Discursiva Semanal:** fechamento de *Auditoria*, *Previdenciário*, *Constitucional*, *Administrativo*, *Economia*, *Administração*, *RLM/Estatística* e *Inglês*, com **Simulado 01 no Dia 30** e oficina semanal de redação técnica (20–30 linhas).
- **Fase 3 (Dias 41–52) — Aprofundamento, Lei Seca, Jurisprudência e Simulado Difícil:** baterias intensivas de questões FGV, consolidação de LC 214/2025, LC 225/2026, Portaria RFB 647/2026, Súmulas STF/STJ e **Simulado 02 no Dia 50**.
- **Fase 4 (Dias 53–60) — Revisão Turbo, Caderno de Erros e Véspera:** zero teoria nova; revisão cirúrgica de prazos, alíquotas, exceções constitucionais, NBC TA, INCOTERMS, consultas SQL/Python e protocolo de desaceleração controlada na véspera (Dia 60).

---

## 5. Como Abrir e Usar o Portal Interativo (`portal-interativo/index.html`)

O Portal Interativo foi construído para funcionar **100% offline, sem instalação de pacotes (`npm install` desnecessário) e sem servidor obrigatório**:

### Opção 1 — Abertura Direta (mais rápida)
1. Navegue até a pasta `curso-auditor-fiscal-rfb-2027/portal-interativo/`.
2. Dê duplo clique em **`index.html`** (ou abra via terminal: `open portal-interativo/index.html` no macOS / `start portal-interativo/index.html` no Windows / `xdg-open portal-interativo/index.html` no Linux).
3. Todo o conteúdo já está embutido em `course-data.js` (`window.COURSE_DATA`), sem restrições de CORS em `file://`. Só o login não funciona nesse modo.

### Opção 2 — Servidor Local (opcional)
```bash
cd curso-auditor-fiscal-rfb-2027/portal-interativo
python3 -m http.server 8080
# Acesse http://localhost:8080 no navegador (use "localhost", não 127.0.0.1, para o login funcionar)
```

### Recursos do Portal Interativo
- **Dashboard & Timer Pomodoro 50/10:** contagem regressiva até 21/03/2027, progresso global, cobertura ponderada por peso (Peso 1 / Peso 2 / Discursiva) e alertas de revisão espaçada.
- **Cronograma Interativo (60 Dias):** alternância entre trilhas `4h`, `6h` e `8h+`, checkboxes persistentes em `localStorage`, data real de cada dia (com Dia 1 ajustável) e link direto de cada bloco para a aula Markdown, questões e flashcards da disciplina.
- **Biblioteca & Leitor Markdown:** sumário automático (TOC), busca full-text instantânea em todas as aulas, tabelas estilizadas, destaque de blocos SQL/Python e campo de **Anotações Feynman** por aula.
- **Flashcards SM-2 no Navegador:** revisão espaçada real com atalhos de teclado (`Espaço` para virar; `1` Errei, `2` Difícil, `3` Bom, `4` Fácil) e exportação `.tsv` completa ou por disciplina.
- **Banco de Questões & Simulador Cronometrado FGV:** Modo Treino Inteligente com **Caderno de Erros** automático + **Modo Simulado FGV** com boletim (cálculo automático Peso 1 + Peso 2, checagem da regra dos 50% por módulo e alerta de disciplina zerada). Um simulado em andamento sobrevive ao fechamento da aba.
- **Oficina Discursiva:** rascunho integrado com contador de linhas em tempo real na zona segura de **20 a 30 linhas** e revelação sob demanda do **espelho simulado (30,00 pts)** e do modelo de resposta. Os espelhos são do curso; a FGV não divulgou tabela de pontos por item.
- **Modo claro e escuro:** segue o tema do sistema até você escolher um no botão ☀️/🌙.
- **Login opcional:** entre com Google ou e-mail para sincronizar o progresso entre aparelhos (veja a seção 5.1). Sem login, tudo fica só no navegador.
- **Backup em JSON:** use *Backup* e *Restaurar* na barra lateral para guardar o seu histórico, principalmente se não usar login.

### Recompilando o Bundle (caso edite aulas ou adicione flashcards próprios)
```bash
cd curso-auditor-fiscal-rfb-2027
node portal-interativo/build-bundle.mjs --strict
```

### 5.1. Login e sincronização (Firebase, opcional)

- Projeto Firebase: `curso-afrfb-2027` (Authentication com Google e e-mail/senha; Firestore em `southamerica-east1`).
- O que vai para a nuvem: o progresso (dias, aulas, questões, flashcards, simulados), as anotações Feynman e os rascunhos de discursiva. O tema fica só no aparelho.
- Onde fica: `users/{uid}/progresso/portal`. As regras em [`firestore.rules`](firestore.rules) só deixam cada conta ler e gravar o próprio documento.
- Sem internet, o portal segue salvando no aparelho e junta tudo quando a conexão volta. Se o mesmo item mudou em dois aparelhos, vale o mais recente.
- Em *Conta* é possível sair, apagar o progresso do aparelho ou excluir a conta e os dados da nuvem.
- A `apiKey` em `firebase-sync.js` é o identificador público do app web, não uma senha: a proteção vem das regras.
- Para publicar o portal em outro endereço, inclua o domínio em *Authentication → Settings → Authorized domains*.

---

## 6. Como Importar os Flashcards no Anki (`flashcards/anki-completo-afrfb-2027.tsv`)

O arquivo `flashcards/anki-completo-afrfb-2027.tsv` está pré-configurado com cabeçalhos nativos do Anki (`#separator:tab`, `#html:true`, `#tags column:3`), contendo **Frente**, **Verso enriquecido com Dica FGV** e **Tags hierárquicas por módulo e disciplina**.

### Passo a passo no Anki Desktop (macOS / Windows / Linux)
1. Abra o **Anki** (versão 23.10+ recomendada) e clique em **Arquivo → Importar** (`Cmd+Shift+I` no macOS ou `Ctrl+Shift+I` no Windows/Linux).
2. Selecione o arquivo `flashcards/anki-completo-afrfb-2027.tsv`.
3. O Anki reconhecerá automaticamente os metadados do cabeçalho:
   - **Separador de campo:** Tabulação (`Tab`).
   - **Permitir HTML nos campos:** Ativado (`#html:true`).
   - **Tipo de nota:** `Básico` (*Basic*), mapeando Coluna 1 → `Frente`, Coluna 2 → `Verso`, Coluna 3 → `Etiquetas (Tags)`.
4. Escolha (ou crie) o baralho **`AFRFB 2027 — FGV (60 Dias)`** e clique em **Importar**.
5. **Configuração recomendada do Baralho (Opções → FSRS ou SM-2):**
   - **Novos cartões/dia:** `25` (Trilha 4h), `35` (Trilha 6h) ou `45` (Trilha 8h+).
   - **Máximo de revisões/dia:** `9999` *(nunca limite revisões acumuladas!)*.
   - **Etapas de aprendizagem:** `10m 1d` (ou habilite **FSRS** com retenção desejada em `0,90` para os 60 dias).
   - **Estudo filtrado por disciplina:** use o navegador de etiquetas (`tag:AFRFB2027::Direito_Tributario`, `tag:AFRFB2027::Legislacao_Aduaneira`, `tag:AFRFB2027::Fluencia_em_Dados`, `tag:lc-214-2025`, `tag:discursiva`, `tag:Prioridade::Critica`) para sincronizar exatamente com a Fase do seu Cronograma.
6. Sincronize com o **AnkiWeb** para revisar no **AnkiMobile (iOS)** ou **AnkiDroid (Android)** durante qualquer janela ociosa do dia.

---

> **Próximo passo imediato:** abra [`00-plano-60-dias-e-metodologia/01-raio-x-edital-fgv-2026-2027.md`](00-plano-60-dias-e-metodologia/01-raio-x-edital-fgv-2026-2027.md) para dominar a matemática da aprovação antes da primeira hora de estudo teórico.
