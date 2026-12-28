# 02 — Protocolo de Ciência da Aprendizagem para Absorver um Edital Gigante em 60 Dias

> **Por que a maioria dos candidatos reprova mesmo estudando 8 horas por dia?** Em boa parte, porque dedica a maior parte do tempo a técnicas de **baixa utilidade comprovada** (leitura passiva, grifos excessivos, resumos copiados da tela e releituras lineares) — classificadas como de baixa utilidade na revisão de Dunlosky et al. (2013) — e fica com uma **ilusão de competência** que não resiste aos casos concretos da FGV.

Este protocolo operacionaliza **9 práticas**, parte delas com boa evidência em psicologia da aprendizagem e parte de rotina e bem-estar, adaptadas para a janela comprimida de **60 dias** e para o perfil exigente da **Receita Federal (FGV)**.

---

## 1. Hierarquia Científica das Técnicas de Estudo (O que Usar vs. O que Abandonar)

| Técnica | Evidência | Uso neste Curso de 60 Dias |
| :--- | :---: | :--- |
| **Prática de Evocação (*Active Recall* / Questões)** | **Alta** ¹ | **Diária** (questões, flashcards, fechamento de livro e escrita livre) |
| **Repetição Espaçada (SM-2 + 24h/7d/15d/30d)** | **Alta** ¹ | **Diária** (portal ou Anki + revisões do cronograma) |
| **Estudo Intercalado (*Interleaving*)** | **Moderada** ¹ | Ciclo de 2 a 4 disciplinas por dia; nunca uma matéria só a semana inteira |
| **Elaboração Interrogativa & Autoexplicação (Feynman)** | **Moderada** ¹ | Temas complexos (Reforma Tributária, CPCs, AVA-GATT, SQL/ML, Discursiva) |
| **Codificação Dupla (*Dual Coding*)** | Favorável, depende do material | Regras densas (quadros comparativos, fluxos de despacho, diagramas) |
| **Correção dos próprios erros (Caderno de Erros)** | Combina evocação, espaçamento e feedback | Após toda bateria de questões e simulados |
| Releitura linear / Sublinhar parágrafos inteiros | **Baixa** ¹ | Não use como método principal; troque por leitura com perguntas |
| Resumo extenso (transcrição) | **Baixa** ¹ | Evite em 60 dias; troque por flashcards e fichas de 1 página de exceções |

¹ Classificação de utilidade da revisão de Dunlosky e colaboradores (2013), *Improving Students' Learning With Effective Learning Techniques*, *Psychological Science in the Public Interest*, 14(1). As demais linhas são orientação do curso.

---

## 2. Os 9 Pilares Operacionais do Protocolo Cognitivo AFRFB 2027

### Pilar 1 — *Active Recall* (Evocação Ativa — O Efeito Teste)
Ler de novo dá sensação de domínio, mas o que mais fixa é **resgatar** a informação da memória com algum esforço (*desirable difficulty*, Bjork & Bjork).

**Como executar em toda aula deste curso:**
1. **Pré-teste de 3 minutos (efeito de pré-ativação):** antes de abrir o manual de uma aula, leia apenas os títulos das seções e tente responder mentalmente o que sabe — ou resolva 3 questões do tópico *antes* da teoria. Tentar responder antes de ler, mesmo errando, costuma melhorar a retenção do que se lê em seguida.
2. **Protocolo Fecha-Tela (a cada 25–30 min de teoria):** desvie os olhos do manual e escreva em tópicos soltos (ou explique em voz alta) os 3 a 5 conceitos-chave, exceções ou prazos que acabou de ler. Só então reabra o texto para auditar o que faltou.
3. **Regra 50/50:** em 60 dias, nunca encerre um bloco de teoria sem resolver no mínimo **10 a 15 questões imediatas** sobre o tópico (ou revisar 15 flashcards da matéria).

---

### Pilar 2 — Repetição Espaçada Dupla: Algoritmo SM-2 + Ciclo 24h / 7d / 15d / 30d

A **Curva do Esquecimento de Ebbinghaus** mostra que, sem resgate programado, boa parte dos detalhes (prazos do CTN, alíquotas, exceções à anterioridade, métodos do AVA-GATT) se perde nos primeiros dias. Este curso combate a curva em **duas camadas complementares**:

#### Camada A — Micro-revisão Diária por Algoritmo SM-2 (Flashcards no Portal ou Anki)
O algoritmo **SuperMemo-2 (SM-2)** calcula o intervalo ideal $I(n)$ de cada cartão individualmente a partir da nota original $q \in \{0, 1, 2, 3, 4, 5\}$, mapeada diretamente dos 4 botões da interface do Portal Interativo/Anki:
- **Fator de Facilidade inicial ($EF$):** $2,50$ (piso mínimo intransponível: $EF \ge 1,30$).
- **Atualização de $EF$ (escala SM-2 $q \in \{0..5\}$):** $EF' = \max\!\big(1{,}30;\; EF + (0{,}1 - (5 - q) \times (0{,}08 + (5 - q) \times 0{,}02))\big)$.
- **Mapeamento dos 4 botões e progressão de intervalos:**
  - Botão `1 (Errei)` $\rightarrow q = 1$ — reinicia as repetições ($n = 0$, $I = 1\text{ dia}$) e sinaliza lacuna crítica. O portal suaviza a queda da fórmula: aplica $\Delta EF = -0{,}20$ em vez de $-0{,}54$, para o cartão não "afundar" por um único erro.
  - Botão `2 (Difícil)` $\rightarrow q = 3$ ($\Delta EF = -0{,}14$) — intervalo curto ($1{,}2\times$ o anterior) e reduz $EF$ para revisões mais frequentes.
  - Botão `3 (Bom)` $\rightarrow q = 4$ ($\Delta EF = 0{,}00$) — mantém $EF$ estável com progressão $I(1) = 1\text{d}$, $I(2) = 6\text{d}$, $I(n) = \text{round}(I(n-1) \times EF)$.
  - Botão `4 (Fácil)` $\rightarrow q = 5$ ($\Delta EF = +0{,}10$) — eleva $EF$ e aplica bônus de $1{,}3\times$ no próximo intervalo.
- **Regra inegociável:** comece **todo dia** (primeiros 25–35 min) zerando os flashcards pendentes do dia no Portal Interativo ou no Anki, antes de abrir qualquer aula nova.

#### Camada B — Macro-revisão de Conteúdo (Ciclo 24h / 7d / 15d / 30d)
| Marco | Tempo Dedicado | O que Fazer Exatamente | Objetivo |
| :--- | :---: | :--- | :--- |
| **R1 — 24 horas** | 10–15 min | Sem reler a aula inteira: revise apenas os quadros de exceções + resolva 5 questões novas do tema visto ontem | Interromper o esquecimento inicial |
| **R2 — 7 dias** | 20–25 min | Bateria mista de 15 questões FGV dos temas da semana passada + revisão do Caderno de Erros semanal | Consolidar discriminação entre institutos parecidos (ex.: suspensão × exclusão do crédito) |
| **R3 — 15 dias** | 30 min | Revisão de lei seca grifada, súmulas e 1 esqueleto discursivo (se Tributário/Aduaneiro) | Manter prazos e números acessíveis |
| **R4 — 30 dias** | Simulado + Caderno | Simulado Completo (Dias 30 e 50) + revisão cirúrgica dos 20% de temas com taxa de acerto < 70% | Blindagem definitiva para o dia 21/03/2027 |

---

### Pilar 3 — *Interleaving* (Estudo Intercalado por Ciclo de Matérias)

Estudar uma única disciplina por 6 horas seguidas (*blocked practice*) produz sensação de fluidez enganosa porque a memória de trabalho mantém o contexto ativo. Na prova da FGV, porém, você salta em 30 segundos de uma questão de *Responsabilidade Tributária* para *Pena de Perdimento*, depois para *DFC Indireta* e *Amostragem Estatística de Auditoria*.

**Arquitetura de Intercalação adotada no Cronograma de 60 Dias:**
- **Regra da Rotação Diária:** cada dia alterna **3 blocos temáticos distintos** (ex.: 1 matéria Jurídica/Tributária + 1 matéria Quantitativa/Técnica como Contabilidade ou Dados + 1 matéria de Manutenção/Aduaneiro/Português).
- **Alternância de tipo de raciocínio:** evite colocar duas matérias de leitura jurídica pesada em sequência sem quebrar com uma disciplina de lógica/cálculo/código (Contabilidade, Fluência em Dados, RLM/Estatística) ou treino ativo de questões.
- **Por que funciona:** em [Rohrer e Taylor (2007)](https://doi.org/10.1007/s11251-007-9015-8), com problemas de matemática, quem treinou com os tipos misturados foi bem melhor no teste de uma semana depois do que quem treinou em blocos. A explicação mais aceita é que se aprende não só *como* aplicar a regra, mas *qual* regra escolher diante de um caso inédito — exatamente o que a FGV exige.

---

### Pilar 4 — Método Feynman (Teste da Explicação Simples e Precisa)

Se você não consegue explicar **como funciona o *split payment* da CBS na LC 214/2025** ou **por que a Súmula 436 do STJ afasta a decadência no tributo declarado e não pago** em 60 segundos sem consultar o texto, você **ainda não domina** o tema — apenas o reconhece.

**Protocolo Feynman em 4 etapas (aplicado a 1 tópico difícil por dia):**
1. **Escolha o alvo crítico:** selecione o conceito mais denso do dia (ex.: Método de Equivalência Patrimonial com lucros não realizados; Valoração Aduaneira — 2º ao 6º métodos; `WINDOW FUNCTIONS` em SQL; Devedor Contumaz na LC 225/2026).
2. **Escreva ou fale em linguagem direta:** use o campo **"Anotações Feynman"** do Portal Interativo (máximo de 10 linhas) explicando o mecanismo, a regra geral e as 2 exceções mais cobradas pela FGV, como se ensinasse um colega inteligente que nunca leu a lei.
3. **Detecte o ponto de gagueira:** onde você travou, usou termos vagos ("mais ou menos", "depende do caso") ou esqueceu o requisito legal? **Essa é exatamente a brecha onde a FGV colocará o distrator.**
4. **Refinamento cirúrgico + Exemplo próprio:** volte ao manual apenas no ponto em que travou, crie 1 mini-caso concreto de 2 linhas e transforme a exceção em 1 flashcard.

---

### Pilar 5 — Elaboração & *Dual Coding* (Codificação Verbal + Visual)

Segundo a Teoria da Codificação Dupla de Allan Paivio, informações armazenadas simultaneamente em **código verbal** (texto/lei) e **código visual-espacial** (tabelas comparativas, fluxogramas, matrizes 2×2) possuem **dois caminhos independentes de resgate** durante a prova.

**Formatos de Dual Coding de maior ROI para a Receita Federal:**
- **Matrizes de Comparação Lado a Lado:** ex. *Exceções à Anterioridade Anual vs. Nonagesimal vs. Legalidade*; *Suspensão vs. Extinção vs. Exclusão do Crédito Tributário*; *Drawback Suspensão vs. Isenção vs. Restituição*; *INCOTERMS 2020 (Grupo E/F/C/D — risco × frete × seguro)*.
- **Fluxogramas de Processo:** ex. *Linha do Tempo do Crédito Tributário* (FG → Lançamento → 5 anos decadência vs. 5 anos prescrição → Dívida Ativa → Execução Fiscal); *Fluxo do Despacho de Importação* (DI/DUIMP → Parametrização Verde/Amarelo/Vermelho/Cinza → Conferência → Desembaraço → Revisão Aduaneira 5 anos); *Fluxo de Opinião de Auditoria* (NBC TA 705: Relevante mas não generalizada vs. Relevante e generalizada).
- **Árvores de Decisão Contábil e de Dados:** ex. *Classificação de Ativos Financeiros (CPC 48)*; *Escolha do Modelo de ML (Supervisionado Regressão/Classificação vs. Não Supervisionado Clusterização)*.

---

### Pilar 6 — Prática Deliberada com o Caderno de Erros FGV

Resolver 2.000 questões sem analisar os erros apenas repete os mesmos vícios cognitivos. A **Prática Deliberada** (Anders Ericsson) exige foco obsessivo na fronteira do erro.

**Taxonomia Obrigatória de Registro no Caderno de Erros (disponível automaticamente no Portal Interativo):**
Para **toda** questão que você errar (ou acertar no chute!), classifique o erro em exatamente 1 das 5 causas-raiz:

| Código | Tipo de Erro | Diagnóstico | Ação Corretiva Imediata |
| :---: | :--- | :--- | :--- |
| **E1** | **Lacuna Conceitual / Legal** | Você nunca tinha visto o artigo, CPC, súmula ou comando SQL | Criar 1 flashcard objetivo (Frente: caso/regra → Verso: fundamento exato) |
| **E2** | **Troca de Exceção / Pegadinha FGV** | Sabia a regra geral, mas caiu na exceção ou palavra restritiva (*"exclusivamente"*, *"independe"*) | Anotar o par *"Regra vs. Exceção FGV"* no Caderno de Erros e marcar revisão em 24h |
| **E3** | **Erro de Leitura / Comando Invertido** | Marcou a correta quando a banca pediu a *INCORRETA* ou ignorou um dado temporal do enunciado | Treinar protocolo de sublinhar o comando final e a data-base antes das alternativas |
| **E4** | **Erro de Cálculo / Execução** | Sabia a fórmula (DFC, depreciação, Bayes, SQL `GROUP BY`), mas errou conta ou sinal | Refazer o cálculo do zero 48h depois sem olhar o gabarito |
| **E5** | **Falsa Certeza / Interpretação FGV** | Típico de Português e Administração FGV: raciocínio divergente do padrão da banca | Registrar o padrão lógico da FGV naquela família de questão |

> **Meta de ouro do Caderno de Erros:** nas Semanas 7 a 9 (Dias 43–59), **refaça 100% das questões do seu Caderno de Erros**. É o melhor uso do tempo na reta final.

---

### Pilar 7 — Técnica Pomodoro Calibrada (50/10) e Gestão de Energia Ultradiana

O ciclo Pomodoro clássico de 25/5 minutos pode ser curto para ler um caso de Contabilidade Avançada, analisar um acórdão tributário ou redigir uma discursiva de 30 linhas. Este curso usa o **bloco 50/10** (já no timer do portal). É uma escolha prática, não uma regra científica: se 25/5 rende mais para você, o portal também tem esse modo.

- **50 minutos de Foco Monotarefa Absoluto:** celular em outro cômodo (modo avião), notificações desativadas, apenas 1 aba aberta (Portal Interativo ou PDF/Caderno). Trocar de tarefa deixa parte da atenção presa na anterior (o "resíduo de atenção" descrito por Sophie Leroy, 2009), então uma mensagem custa mais do que o tempo de lê-la.
- **10 minutos de Pausa Real (NÃO use redes sociais!):** o feed prende a atenção e a pausa deixa de descansar. Na pausa de 10 minutos: levante-se, beba água, olhe para um ponto distante pela janela, alongue ombros/pescoço ou feche os olhos em silêncio (NSDR / descanso visual).
- **Macro-pausa:** a cada 3 blocos (3 horas), faça uma pausa restauradora de 30 a 45 minutos (refeição leve ou caminhada curta).

---

### Pilar 8 — Higiene do Sono, Exercício e Consolidação de Memória

Em um sprint de 60 dias, **trocar sono por 2 horas a mais de estudo costuma sair caro**: o sono participa da consolidação da memória, e dormir pouco piora a atenção no dia seguinte.

**Checklist Biológico dos 60 Dias:**
1. **Sono inegociável de 7h30 a 8h por noite** com horário fixo para acordar (nas duas últimas semanas, antecipe aos poucos para **5h00–5h30**: no dia 21/03/2027 você precisa estar no local às **6h30**, porque o portão fecha às 7h30).
2. **Corte de cafeína 8 horas antes de dormir** (ex.: último café às 14h se dorme às 22h) — a meia-vida da cafeína é de ~5–6h e pode piorar a qualidade do sono mesmo quando você "consegue adormecer".
3. **Revisão leve de flashcards 30 minutos antes de dormir (sem tela azul agressiva — use modo escuro):** é um bom momento para uma revisão curta, desde que não atrase o sono.
4. **30 minutos de exercício aeróbico moderado (4× a 5×/semana):** ajuda no sono, no humor e na disposição para estudar.
5. **Hidratação e glicemia estável:** evite picos glicêmicos no almoço (especialmente no treino para o intervalo 12h–15h do dia da prova, evitando sonolência no Módulo II de Peso 2!).

---

### Pilar 9 — Regulação Emocional e Controle de Ansiedade em Reta Final

Candidatos bem preparados perdem pontos por ansiedade: três questões difíceis seguidas bastam para o raciocínio travar.

**Ferramentas práticas:**
1. **Suspiro Fisiológico (*cyclic sighing*):** duas inspirações rápidas pelo nariz (uma profunda + uma curta de preenchimento alveolar) seguidas de uma expiração lenta e prolongada pela boca. Dois ou três ciclos ajudam a desacelerar — utilizável **dentro da sala de prova** antes de abrir o caderno ou ao travar em uma questão.
2. **Inoculação de Estresse via Simulados Reais (Dias 30 e 50):** a ansiedade tende a cair quando o cenário já é conhecido (tempo curto, questões difíceis que você precisa pular, cansaço no 2º turno).
3. **Separação entre Resultado (incontrolável) e Processo (100% controlável):** não acorde pensando *"preciso ficar entre os 30"*. Acorde pensando *"hoje vou executar 6 blocos Pomodoro 50/10, zerar 35 flashcards SM-2 e resolver 45 questões FGV"*. A meta de processo elimina a paralisia.
4. **Descompressão Programada (Meio período off no Domingo ou noite livre controlada):** 60 dias é uma maratona rápida, não uma corrida de 100 metros. Um bloco de descanso real por semana evita *burnout* na Semana 6 — exatamente quando o edital fecha e a retenção de longo prazo se consolida.

---

## 3. Fluxo Diário Padrão (Modelo de Execução de 1 Dia — Trilha 6h)

| Bloco | Duração | Atividade Cognitiva | Princípio Ativado |
| :--- | :---: | :--- | :--- |
| **Abertura (Ritual Matinal)** | 30 min | Zerar fila diária de Flashcards SM-2 (Portal/Anki) + revisão R1 de 24h | Repetição Espaçada + Active Recall |
| **Bloco 1 (Pico Cognitivo)** | 90 min *(50/10 + 30)* | Disciplina Tier S+/S (Teoria ativa + Fecha-Tela + 15 questões imediatas) | Active Recall + Prática Deliberada |
| **Bloco 2 (Intercalação)** | 90 min *(50/10 + 30)* | Disciplina contrastante (ex.: Contabilidade/Dados/Aduaneiro + 15 questões) | Interleaving + Dual Coding |
| **Bloco 3 (Complementar / Discursiva)** | 90 min *(50/10 + 30)* | Disciplina Módulo I ou Oficina Discursiva (20–30 linhas cronometradas) | Interleaving + Produção Ativa |
| **Fechamento (Auditoria)** | 60 min *(50/10)* | Bateria mista de revisão + Registro no Caderno de Erros + 1 nota Feynman | Prática Deliberada + Feynman |
| **TOTAL LÍQUIDO** | **360 min (6h)** | **40–60 questões + 30–40 flashcards + 1 nota Feynman** | **Sistema Completo Integrado** |

---

## 4. Checklist de Implementação do Protocolo Cognitivo

- [ ] Configurei meu ambiente sem celular no campo visual e ativei o Timer Pomodoro **50/10** do Portal Interativo.
- [ ] Entendi que **Flashcards SM-2 diários** são o primeiro bloco do dia (nunca ficam "se sobrar tempo").
- [ ] Comprometo-me a classificar todo erro de questão nas categorias **E1 a E5** no Caderno de Erros.
- [ ] Ajustei meu horário de despertar para chegar ao local às **6h30** no dia 21/03/2027 (portão fecha às 7h30).
- [ ] Praticarei 3 ciclos de **Suspiro Fisiológico** sempre que sentir pressão de tempo nos simulados.
