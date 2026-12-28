# Economia e Finanças Públicas — Manual Técnico FGV (AFRFB 2027)

> **Raio-X Estratégico no Edital nº 1/2026-RFB**
> - **Módulo:** Módulo I — Conhecimentos Básicos (Manhã)
> - **Questões / Peso:** 6 questões × Peso 1 = **6 pontos** (10% dos Básicos; 2,7% da nota objetiva total)
> - **Perfil FGV:** Diferentemente de bancas puramente decorebas, a FGV cobra **raciocínio econômico aplicado à tributação e à política fiscal**: incidência tributária via elasticidades, falhas de mercado (bens públicos, externalidades, seleção adversa/risco moral), IS-LM e Mundell-Fleming, Contas Nacionais, Orçamento Público (créditos adicionais, princípios, estágios da receita/despesa), **LRF (LC 101/2000)** e **Novo Arcabouço Fiscal (LC 200/2023)**.

---

## 1. Microeconomia Aplicada ao Fisco

### 1.0 Conceitos Básicos, Trocas e Eficiência
- **Problema econômico fundamental:** recursos **escassos** × necessidades ilimitadas → *o que, quanto, como e para quem* produzir. **Custo de oportunidade** = valor da melhor alternativa sacrificada.
- **Fluxo circular:** famílias ofertam fatores e demandam bens; firmas fazem o inverso. Fluxo **real** (bens e fatores) × **monetário** (pagamentos). **Variável-fluxo** (medida por período: PIB, renda, déficit, investimento) × **variável-estoque** (medida num instante: capital, riqueza, **dívida**, base monetária).
- **Fronteira de possibilidades de produção (FPP):** ponto **sobre** a curva = eficiência produtiva; **dentro** = ociosidade; **fora** = inatingível com a tecnologia atual. Concavidade = custos de oportunidade **crescentes**. Mais fatores ou tecnologia deslocam a curva; sair do desemprego só move o ponto até ela.
- **Vantagem absoluta** (menor uso de insumo) × **comparativa** (menor **custo de oportunidade**, Ricardo): o comércio beneficia os dois países mesmo que um seja melhor em tudo. Ex.: A faz 10 t de soja **ou** 5 máquinas; B faz 4 de soja **ou** 4 máquinas. Uma máquina custa 2 de soja em A e 1 em B → **B exporta máquinas**, A exporta soja, a um preço entre 1 e 2.
- **Eficiência nas trocas (Pareto):** ninguém melhora sem piorar outro; na caixa de Edgeworth, TMS iguais entre consumidores. Eficiência **não** implica equidade.
- **Excedente do consumidor** = disposição a pagar − preço pago (área abaixo da demanda e acima do preço). **Excedente do produtor** = preço − custo marginal (área acima da oferta). A concorrência perfeita **maximiza a soma** dos dois; imposto, teto, piso e monopólio a reduzem (peso morto). **Tarifa de importação:** reduz o excedente do consumidor, eleva o do produtor e gera receita ao governo; para país pequeno, há perda líquida.

### 1.1 Oferta, Demanda e Controle de Preços
- **Movimento AO LONGO da curva** = alteração no **preço do próprio bem** (variação na *quantidade* demandada/ofertada).
- **Deslocamento DA curva** = alteração em outros determinantes (*ceteris paribus*):
  - *Demanda:* renda, preço de bens relacionados (substitutos/complementares), gostos/preferências, expectativas, número de compradores.
  - *Oferta:* custos de insumos, tecnologia, tributos/subsídios, expectativas, número de vendedores.
- **Intervenção nos Preços:**
  - **Preço-teto (*price ceiling*)** abaixo do equilíbrio (ex.: congelamento de aluguéis): gera **excesso de demanda (escassez)**, filas e perda de peso morto.
  - **Preço-piso (*price floor*)** acima do equilíbrio (ex.: salário mínimo acima do equilíbrio): gera **excesso de oferta (excedente/desemprego)** e perda de peso morto.

### 1.2 Elasticidades e Incidência Tributária — Tópico Nº 1 da FGV em Microeconomia!

| Elasticidade | Fórmula | Classificação e Interpretação |
| :--- | :--- | :--- |
| **Preço da Demanda ($E_{pd}$)** | $E_{pd} = \left\|\frac{\%\Delta Q_d}{\%\Delta P}\right\|$ | **Elástica** ($>1$): muito sensível ao preço (muitos substitutos, bens supérfluos, longo prazo). **Unitária** ($=1$). **Inelástica** ($<1$): pouco sensível (essenciais, sem substitutos, curto prazo). **Relação com Receita Total ($RT = P \cdot Q$):** se demanda é **inelástica**, subir $P$ **aumenta $RT$**; se é **elástica**, subir $P$ **reduz $RT$**! |
| **Renda da Demanda ($E_R$)** | $E_R = \frac{\%\Delta Q_d}{\%\Delta R}$ | **$E_R > 0$:** Bem **Normal** (dividido em **Necessário** $0 < E_R < 1$ e **Superior / de Luxo** $E_R > 1$). **$E_R < 0$:** Bem **Inferior** (demanda cai quando a renda sobe, ex.: transporte precário ou alimento de baixa qualidade). |
| **Preço Cruzada ($E_{xy}$)** | $E_{xy} = \frac{\%\Delta Q_x}{\%\Delta P_y}$ | **$E_{xy} > 0$:** Bens **Substitutos** (preço da manteiga sobe → demanda por margarina sobe). **$E_{xy} < 0$:** Bens **Complementares** (preço da gasolina sobe → demanda por carros a combustão cai). **$E_{xy} = 0$:** Independentes. |
| **Preço da Oferta ($E_{po}$)** | $E_{po} = \frac{\%\Delta Q_s}{\%\Delta P}$ | Mede a sensibilidade da quantidade ofertada ao preço; no longo prazo a oferta é sempre mais elástica que no curto prazo. |

> [!IMPORTANT]
> **Radar FGV — Incidência Tributária (Quem REALMENTE paga o imposto?)**
> A incidência **econômica** de um tributo sobre consumo independe de quem é o contribuinte de direito (comprador ou vendedor). **SEMPRE arca com a maior parcela do imposto o lado MAIS INELÁSTICO (menos sensível a preço) do mercado!**
> $$\text{Parcela do Consumidor} = \frac{E_s}{|E_d| + E_s} \qquad \text{Parcela do Produtor} = \frac{|E_d|}{|E_d| + E_s}$$
> - Se a demanda é **perfeitamente inelástica** ($|E_d| = 0$, curva vertical): o **consumidor paga 100%** do imposto, e o **peso morto é ZERO**!
> - Se a demanda é **perfeitamente elástica** ($|E_d| = \infty$, curva horizontal): o **produtor paga 100%** do imposto!
> - **Peso Morto (Perda de Eficiência / Excesso de Carga — *Deadweight Loss*):** $PM = \frac{1}{2} \cdot t \cdot \Delta Q$. Quanto **mais elásticas** forem oferta e demanda, **MAIOR o peso morto**! Além disso, o peso morto cresce com o **QUADRADO da alíquota** ($t^2$): dobrar a alíquota de um imposto **quadruplica** o peso morto!

### 1.3 Teoria do Consumidor, Teoria da Firma e Estruturas de Mercado
- **Consumidor:** Curvas de indiferença convexas (Taxa Marginal de Substituição — $TMS$ — decrescente), não se cruzam, curvas mais distantes da origem indicam maior utilidade. Equilíbrio do consumidor (tangência com a restrição orçamentária): $TMS = \frac{UMg_x}{UMg_y} = \frac{P_x}{P_y}$.
  - *Decomposição de Slutsky/Hicks:* Efeito Substituição (ES) é **sempre negativo** (preço sobe → consome menos). Para bem normal, Efeito Renda (ER) reforça o ES. Para bem inferior, ER atua em sentido oposto; se $|ER| > |ES|$, surge o raro **Bem de Giffen** (curva de demanda positivamente inclinada!).
- **Firma (Produção e Custos):**
  - **Curto prazo (pelo menos 1 fator fixo):** vigora a **Lei dos Rendimentos Marginais Decrescentes**.
  - **Longo prazo (todos os fatores variáveis):** **Rendimentos de Escala** (crescentes = economias de escala; constantes; decrescentes = deseconomias de escala).
  - **Relação Custo Marginal × Custo Médio:** A curva de $CMg$ **corta as curvas de $CMe$ e $CVMe$ exatamente em seus pontos mínimos**!
  - **Maximização de lucro (todas as estruturas):** **$RMg = CMg$** (com $CMg$ crescente).
  - **Ponto de fechamento no curto prazo:** a firma fecha imediatamente se $P < CVMe$ (não cobre nem os custos variáveis; custos fixos são *sunk costs*!).

| Estrutura de Mercado | Nº Firmas / Produto | Barreiras / Poder de Preço | Condição de Equilíbrio | Lucro Econômico no Longo Prazo |
| :--- | :--- | :--- | :--- | :--- |
| **Concorrência Perfeita** | Muitas / Homogêneo | Livre entrada e saída / **Tomador de preço** ($P = RMg$) | $P = RMg = CMg = CMe_{\min}$ (eficiência alocativa e produtiva máxima) | **Zero** (lucro normal) |
| **Monopólio** | Única / Sem substitutos próximos | Elevadas (patentes, recursos, escala) / **Formador de preço** ($P > RMg$) | $RMg = CMg < P$. **Índice de Lerner:** $L = \frac{P - CMg}{P} = \frac{1}{\|E_{pd}\|}$ (monopolista opera sempre no trecho **elástico** da demanda!). Gera **peso morto**. | **Positivo** (extraordinário) |
| **Concorrência Monopolística** | Muitas / **Diferenciado** | Livre entrada e saída / Algum poder de preço | $RMg = CMg < P$; opera com **excesso de capacidade** (à esquerda do $CMe_{\min}$). | **Zero** (livre entrada elimina lucros extras) |
| **Oligopólio** | Poucas / Homogêneo ou diferenciado | Elevadas / **Interdependência estratégica** | Modelos: **Cournot** (decide quantidades simultaneamente), **Bertrand** (decide preços — produto homogêneo leva a $P = CMg$!), **Stackelberg** (líder-seguidor), **Cartel** (colusão instável: incentivo a trair no **Dilema dos Prisioneiros**). | **Positivo** (em regra) |

*Discriminação de Preços no Monopólio:* **1º grau (perfeita)** — cobra de cada unidade o preço máximo de reserva do consumidor (elimina todo o excedente do consumidor, mas **elimina o peso morto**!); **2º grau** — descontos por volume/quantidade; **3º grau** — segmentação de mercados com elasticidades diferentes (cobra preço maior no mercado mais **inelástico** e menor no mais elástico — por isso estudante e idoso, mais sensíveis a preço, pagam meia tarifa!).

*Monopsônio* (um único **comprador**, ex.: grande empregador local): a despesa marginal supera o preço, por isso compra **menos** e paga **menos** do que em concorrência, com peso morto. Salário mínimo moderado pode, nesse caso, **elevar** o emprego.

### 1.4 Falhas de Mercado (Justificativa Econômica da Ação Estatal)
1. **Bens Públicos:** Definidos por duas características cumulativas: **Não-rivalidade** (o consumo de um não reduz a disponibilidade para outro, $CMg = 0$) e **Não-excludência** (impossível ou proibitivo impedir quem não paga de consumir). Gera o problema do **carona (*free-rider*)**, levando o mercado privado a subofertar o bem (ex.: defesa nacional, iluminação pública).
   - *Matriz 2×2:* **Privado** (rival + excludente: pão); **Clube / Artificialmente Escasso** (não-rival + excludente: TV a cabo, rodovia pedagiada vazia); **Recursos Comuns** (rival + não-excludente: peixes no oceano → **Tragédia dos Comuns**); **Público Puro** (não-rival + não-excludente).
2. **Externalidades:** Efeitos colaterais (custos ou benefícios) impostos a terceiros sem compensação via preços.
   - *Externalidade Negativa* (ex.: poluição): Custo Marginal Social > Custo Marginal Privado → mercado **produz em excesso**. Solução estatal: **Imposto Pigouviano** (igual ao dano marginal externo — ex.: **Imposto Seletivo** da EC 132/2023!).
   - *Externalidade Positiva* (ex.: vacinação, pesquisa): Benefício Marginal Social > Benefício Marginal Privado → mercado **produz de menos**. Solução: **Subsídio Pigouviano**.
   - **Teorema de Coase:** Se os **direitos de propriedade** forem bem definidos e os **custos de transação forem nulos (ou baixos)**, as partes privadas negociarão entre si atingindo a alocação eficiente **independentemente** de a quem o direito foi inicialmente atribuído (dispensando intervenção tributária!).
3. **Assimetria de Informação:**
   - **Seleção Adversa (pré-contratual / *ex ante* / característica oculta):** Ex.: *Mercado de Limões* de George Akerlof (carros usados ruins expulsam os bons do mercado) e segurados de alto risco procurando mais seguros. Soluções: **sinalização** (garantia, diploma) e **filtragem/triagem** (exames médicos prévios).
   - **Risco Moral (*Moral Hazard* — pós-contratual / *ex post* / ação oculta):** Após contratar seguro ou proteção, o agente muda seu comportamento assumindo mais riscos (problema principal-agente). Soluções: franquia, coparticipação, bônus por sinistralidade zero.
4. **Monopólio Natural:** Ocorre quando há fortes **economias de escala** tais que o **Custo Médio ($CMe$) é decrescente** ao longo de toda a faixa relevante da demanda (logo, $CMg < CMe$ sempre — uma única firma atende o mercado a custo menor que duas!). Se o regulador impor preço igual a $CMg$, a firma tem **prejuízo** (exige subsídio ou tarifa em duas partes / regulação por custo médio $P = CMe$).

### 1.5 Economia Comportamental (Item Expresso do Edital!)
Parte da **racionalidade limitada** (Herbert Simon) e dos vieses mapeados por **Kahneman e Tversky**; políticas de *nudge* por **Thaler e Sunstein**.
- **Sistema 1** (rápido, automático, intuitivo) × **Sistema 2** (lento, deliberado, custoso). Vieses surgem quando o Sistema 1 responde sem supervisão.
- **Heurísticas:** *disponibilidade* (julga provável o que vem fácil à memória), *representatividade* (julga pela semelhança com o estereótipo e ignora a taxa-base), *ancoragem* (fixa-se no primeiro número).

| Conceito | Ideia | Exemplo fiscal |
| :--- | :--- | :--- |
| **Aversão à perda** (Teoria da Perspectiva) | A dor de perder supera o prazer de ganhar o mesmo valor; avalia-se por **ponto de referência** | Contribuinte com imposto **a pagar** arrisca mais que o que tem a restituir |
| **Viés do *status quo*** | Mantém-se a opção padrão (***default***) | Declaração pré-preenchida; adesão automática à previdência |
| **Comportamento de manada** | Segue-se a maioria; gera bolhas | Carta informando que "9 em cada 10 já pagaram" |
| **Sobrecarga de opções** | Alternativas demais paralisam ou pioram a escolha | Simplificar regimes e formulários |
| **Desconto hiperbólico** | Peso excessivo do presente | Adiar poupança e regularização |

- ***Nudge*** ("empurrão"): altera a **arquitetura da escolha** de modo previsível, **sem proibir opções nem mudar de forma relevante os incentivos econômicos**. Multa, tributo e proibição **não** são *nudges*!

---

## 2. Macroeconomia, Política Monetária e Setor Externo

### 2.1 Contas Nacionais e Índices de Preços
- **PIB (Produto Interno Bruto):** Valor de mercado de todos os **bens e serviços FINAIS** produzidos **dentro do território econômico** do país em determinado período (não inclui bens intermediários para evitar dupla contagem, nem revenda de usados, nem transferências puras como aposentadorias/Bolsa Família!).
- **3 Óticas do PIB (sempre idênticas):**
  1. **Ótica do Produto:** $\text{PIB} = \sum \text{Valor Adicionado Bruto} + \text{Impostos líquidos de subsídios sobre produtos}$.
  2. **Ótica da Despesa:** $\text{PIB} = C + I + G + (X - M)$ *(onde $I$ = Formação Bruta de Capital Fixo + **variação de estoques**!)*.
  3. **Ótica da Renda:** $\text{PIB} = \text{Salários} + \text{Aluguéis} + \text{Juros} + \text{Lucros} + \text{Depreciação} + \text{Impostos Indiretos Líquidos}$.
- **PIB vs PNB (RNB):** $\text{PNB} = \text{PIB} - \text{RLEE}$ *(Renda Líquida Enviada ao Exterior = renda enviada menos renda recebida; no Brasil, historicamente $RLEE > 0$, logo $PIB > PNB$)*.
- **Produto Líquido:** $\text{PNL} = \text{PNB} - \text{Depreciação}$.
- **Deflator do PIB vs IPC (IPCA):**
  - **Deflator do PIB** $= \frac{\text{PIB Nominal}}{\text{PIB Real}} \times 100$: é um **Índice de Paasche** (cesta variável com quantidades **correntes**; mede preços de **todos os bens produzidos domesticamente**, incluindo bens de capital, excluindo importados!).
  - **IPC / IPCA:** é um **Índice de Laspeyres** (cesta **fixa** do ano-base; inclui bens de consumo **importados**, exclui bens de capital; tende a **superestimar** a inflação do custo de vida pelo viés de substituição).

- **Conceitos de produto:** *bruto → líquido* (− depreciação); *interno → nacional* (− RLEE); *preços de mercado → custo de fatores* (− impostos indiretos + subsídios). Ex.: PIB pm 1.000, indiretos 150, subsídios 20 → PIB cf = **870**. **Renda Nacional** = PNL a custo de fatores.
- **Poupança e investimento (*ex post*):** $I = S_p + S_g + S_e$ (privada + do governo + **externa**). A poupança externa equivale ao **déficit em transações correntes**.
- **Índices no Brasil:** **IPCA** (IBGE, famílias de 1 a 40 salários mínimos, índice da **meta**); **INPC** (1 a 5 SM); **IGP-M** (FGV: 60% IPA + 30% IPC + 10% INCC — sensível a câmbio e atacado).

### 2.1-A Balanço de Pagamentos (BPM6) e Regimes Cambiais
Registro das transações entre **residentes e não residentes** num período (variável-**fluxo**), em partidas dobradas.

| Conta | Conteúdo |
| :--- | :--- |
| **Transações correntes (TC)** | **Balança comercial** (bens) + **serviços** (viagens, transportes, aluguel de equipamentos) + **renda primária** (juros, lucros, salários) + **renda secundária** (transferências unilaterais, remessas de migrantes) |
| **Conta capital** | Transferências de capital e ativos não financeiros não produzidos (passes de atletas, marcas) |
| **Conta financeira** | Investimento direto, em carteira, derivativos, outros investimentos (empréstimos) e **ativos de reserva** |
| **Erros e omissões** | Ajuste estatístico |

- **Identidade (BPM6):** Conta financeira = TC + Conta capital + Erros e omissões. Na conta financeira, sinal **positivo** é aquisição líquida de ativos no exterior (saída de recursos); **déficit** em TC corresponde a **captação** líquida ou perda de reservas. Lucro **reinvestido** é débito na renda primária e ingresso de investimento direto.
- **Câmbio:** cotado em reais por dólar, taxa que **sobe = depreciação**, que estimula exportações e encarece importações. **Câmbio real** $= e \cdot P^*/P$. **Regimes:** *fixo* (BC compra e vende reservas; perde autonomia monetária), *flutuante* (mercado; Brasil desde jan/1999, com intervenções — "flutuação suja") e *bandas* (intervalo).

### 2.2 Modelo Keynesiano, IS-LM e Crowding-Out
- **Modelo Keynesiano Simples (Renda-Despesa):**
  - Consumo: $C = C_0 + c \cdot Y_d$, onde $Y_d = Y - T$ e $c = PMgC$ ($0 < c < 1$).
  - **Multiplicador dos gastos públicos ($G$):** Sem tributo proporcional: $k_G = \frac{1}{1 - c}$. Com tributação proporcional ($T = T_0 + tY$): $k_G = \frac{1}{1 - c(1 - t)}$. *(O imposto proporcional funciona como **estabilizador automático**, reduzindo o multiplicador!)*
  - **Multiplicador de impostos fixos ($T_0$):** $k_T = \frac{-c}{1 - c}$.
  - **Teorema de Haavelmo (Multiplicador do Orçamento Equilibrado):** Se o governo aumenta gastos e tributos fixos no mesmo montante ($\Delta G = \Delta T$), a renda cresce exatamente na mesma magnitude: $k_{OE} = k_G + k_T = \frac{1 - c}{1 - c} = \mathbf{1}$!
- **Modelo IS-LM (Economia Fechada, Preços Fixos no Curto Prazo):**
  - **Curva IS** (Mercado de Bens — $I = S$): **Negativamente inclinada** ($i \downarrow \implies I \uparrow \implies Y \uparrow$). Deslocada por **Política Fiscal** ($G \uparrow$ ou $T \downarrow$ desloca IS para a **direita**).
  - **Curva LM** (Mercado Monetário — $M/P = L(Y, i)$): **Positivamente inclinada** ($Y \uparrow \implies L_t \uparrow \implies i \uparrow$). Deslocada por **Política Monetária** ($M \uparrow$ desloca LM para a **direita/baixo**).
  - **Efeito *Crowding-Out* (Deslocamento / Expulsão):** Política fiscal expansionista ($G \uparrow$) desloca IS para a direita → aumenta renda $Y$ → aumenta demanda por moeda para transação → **sobe a taxa de juros $i$** → **reduz o investimento privado $I$**, amortecendo o efeito multiplicador!
  - **Casos Extremos (Queridinhos da FGV!):**
    - **Armadilha da Liquidez (Caso Keynesiano — LM horizontal):** Juros muito baixos, sensibilidade da demanda de moeda aos juros é infinita. Política **Monetária é TOTALMENTE INEFICAZ**; Política **Fiscal tem EFICÁCIA MÁXIMA** (zero *crowding-out*!).
    - **Caso Clássico (LM vertical):** Demanda de moeda insensível aos juros. Política **Fiscal é TOTALMENTE INEFICAZ** (*crowding-out* de **100%**, só sobe juros sem aumentar $Y$!); Política **Monetária tem EFICÁCIA MÁXIMA**!

### 2.3 Política Monetária, Inflação, Curva de Phillips e Mundell-Fleming
- **Funções da moeda:** meio de troca, unidade de conta, reserva de valor. **Demanda por moeda (Keynes):** motivos **transação** e **precaução** (dependem da renda) e **especulação** (inversamente ligada aos juros). **Teoria quantitativa:** $MV = PY$; com $V$ e $Y$ estáveis, mais moeda = mais preços.
- **Agregados Monetários:** $M1 = PMPP + \text{Depósitos à Vista}$ (liquidez imediata); $M2 = M1 + \text{Poupança} + \text{Títulos privados}$; $M3 = M2 + \text{Quotas de fundos de renda fixa} + \text{Operações compromissadas}$; $M4 = M3 + \text{Títulos públicos federais}$.
- **Multiplicador Bancário:** $M1 = m \cdot B$, onde $B = PMPP + R$ (Base Monetária) e $m = \frac{1}{c + r(1 - c)}$ (sendo $c = PMPP/M1$ e $r = R/DV$).
- **Instrumentos de Política Monetária do BACEN/COPOM:**
  1. **Operações de Mercado Aberto (*Open Market*):** Compra/venda de títulos públicos (mais ágil e utilizado! **Comprar** títulos = **injeta moeda** / expansionista; **Vender** títulos = **enxuga moeda** / contracionista!).
  2. **Taxa Selic (Meta definida pelo COPOM):** Regime de Metas de Inflação (IPCA; meta definida pelo CMN). Desde 2025 a **meta é contínua** (Decreto 12.079/2024): **3%, com tolerância de ±1,5 p.p.**; considera-se descumprida se o IPCA em 12 meses ficar fora do intervalo por **6 meses consecutivos**, hipótese em que o BCB divulga **carta aberta** ao Ministro da Fazenda.
  3. **Depósito Compulsório:** Percentual dos depósitos que bancos retêm no BACEN (aumentar compulsório → contrai oferta monetária).
  4. **Redesconto (Empréstimos de Liquidez):** Taxa cobrada pelo BACEN aos bancos (aumentar taxa → contracionista).
- **Transmissão da Selic:** juros de mercado e **crédito**, **câmbio** (juro maior aprecia o real), preço dos **ativos** e **expectativas** → demanda agregada → preços, com defasagem.
- **Tipos de inflação:** *demanda* (excesso de gasto; trata-se com contração fiscal ou monetária), *custos* (choque de oferta: petróleo, câmbio; gera **estagflação**), *inercial* (indexação à inflação passada — diagnóstico que orientou o Cruzado e a URV). **Imposto inflacionário** = perda de valor da moeda em poder do público; **efeito Oliveira-Tanzi** = a inflação corrói a **receita real** entre fato gerador e recolhimento.
- **Ciclos e política fiscal:** fases de expansão, pico, recessão e vale. Política **anticíclica** = gastar mais ou tributar menos na recessão e o inverso na expansão; **pró-cíclica** amplia o ciclo. *Estabilizadores automáticos* (IR progressivo, seguro-desemprego) dispensam nova decisão. **Hiato do produto** = PIB efetivo − potencial.
- **Inflação e Curva de Phillips:**
  - *Curto Prazo (Original / Samuelson-Solow):* Trade-off negativo entre **inflação ($\pi$) e desemprego ($u$)**.
  - *Longo Prazo (Friedman-Phelps — Expectativas Adaptativas):* Curva de Phillips é **VERTICAL** na **Taxa Natural de Desemprego (NAIRU)**! Não há trade-off permanente entre inflação e desemprego; tentativas de manter $u < u^*$ geram apenas aceleração inflacionária.
  - *Expectativas Racionais (Lucas):* Política monetária antecipada é ineficaz até no curto prazo (vertical imediatamente); apenas choques **não antecipados** afetam o produto real.
- **Modelo Mundell-Fleming (Pequena Economia Aberta com Perfeita Mobilidade de Capitais — Clássico FGV!):**

| Regime Cambial | Política Fiscal Expansionista ($G \uparrow$) | Política Monetária Expansionista ($M \uparrow$) |
| :--- | :--- | :--- |
| **Câmbio FIXO** | **ALTAMENTE EFICAZ!** ($G \uparrow \implies i > i^* \implies$ entrada de dólares $\implies$ BACEN compra dólares para manter câmbio fixo $\implies M \uparrow$ e LM acompanha para direita!) | **TOTALMENTE INEFICAZ!** ($M \uparrow \implies i < i^* \implies$ fuga de capitais $\implies$ BACEN vende reservas para sustentar o câmbio $\implies M$ volta ao ponto inicial!) |
| **Câmbio FLUTUANTE** | **TOTALMENTE INEFICAZ!** ($G \uparrow \implies i > i^* \implies$ entrada de dólares $\implies$ **apreciação cambial** $\implies$ exportações líquidas $NX \downarrow \implies$ IS volta à origem!) | **ALTAMENTE EFICAZ!** ($M \uparrow \implies i < i^* \implies$ saída de capitais $\implies$ **depreciação cambial** $\implies NX \uparrow \implies$ IS desloca para direita ampliando $Y$!) |

*(Trindade Impossível: um país não pode ter simultaneamente livre mobilidade de capitais, câmbio fixo e política monetária autônoma!)*

### 2.4 Planos de Estabilização no Brasil (Quadro Decorável)

| Plano | Data / Governo | Traço distintivo |
| :--- | :--- | :--- |
| **Cruzado** | fev/1986, Sarney (Funaro) | Diagnóstico **inercial**; **congelamento** de preços, "tabelinha", **gatilho salarial** de 20%; nova moeda (cruzado). Ruiu com demanda aquecida, desabastecimento e ágio |
| **Bresser** | jun/1987, Sarney | Congelamento **temporário** (90 dias), URP para salários, ajuste fiscal e juros reais positivos; sem troca de moeda |
| **Verão** | jan/1989, Sarney (Maílson) | **Cruzado novo**, novo congelamento, tentativa de **desindexação** (fim da OTN), juros altos |
| **Collor I** | mar/1990 (Zélia) | **Bloqueio de ativos financeiros** (confisco de liquidez), volta do **cruzeiro**, abertura comercial e privatizações |
| **Collor II** | jan–fev/1991 | Novo congelamento, fim do *overnight*, criação da **TR** |
| **Real** | 1993–jul/1994, Itamar (FHC) | **3 fases:** ajuste fiscal (Fundo Social de Emergência) → **URV** (moeda de conta que alinhou preços, **sem congelamento**) → **Real** (1º/07/1994), com âncora cambial e juros altos |

*Em 1999 o Brasil trocou a âncora cambial pelo **tripé macroeconômico**: câmbio flutuante, metas de inflação e superávit primário.*

---

## 3. Finanças Públicas, Orçamento, LRF (LC 101/2000) e Arcabouço Fiscal (LC 200/2023)

### 3.1 Funções do Estado (Richard Musgrave) e Teoria da Tributação
- **3 Funções Clássicas de Musgrave:**
  1. **Alocativa:** Corrigir falhas de mercado, prover bens públicos/meritórios e incentivar investimentos onde o mercado privado é insuficiente.
  2. **Distributiva:** Promover justiça social e reduzir desigualdades de renda/regionais (impostos progressivos como IR, transferências focalizadas como Bolsa Família, fundos FPE/FPM).
  3. **Estabilizadora:** Manter pleno emprego, estabilidade de preços (combate à inflação) e crescimento sustentável, suavizando ciclos econômicos via políticas fiscal e monetária.
- **Princípios da Tributação:**
  - **Princípio do Benefício:** Cada contribuinte paga conforme o benefício direto recebido do serviço estatal (base das **taxas** e **contribuições de melhoria**; difícil aplicar a bens públicos puros).
  - **Princípio da Capacidade de Pagamento:** Quem pode pagar mais deve pagar mais (**Equidade Horizontal:** iguais tratados igualmente; **Equidade Vertical:** desiguais tratados desigualmente — base dos **impostos**).
  - **Progressividade, Proporcionalidade e Regressividade:**
    - *Progressivo:* alíquota média **cresce** com a renda (ex.: IRPF).
    - *Proporcional:* alíquota média **constante** para qualquer faixa de renda.
    - *Regressivo:* alíquota média efetiva **decresce** conforme a renda aumenta (peso proporcional maior sobre os mais pobres — típico dos **impostos indiretos sobre consumo** como ICMS/PIS/COFINS, daí a EC 132/2023 prever *cashback* e art. 145 §4º!).
  - **Regra de Ramsey (Tributação Ótima sobre Bens):** Para minimizar o peso morto (eficiência pura), as alíquotas sobre bens devem ser **inversamente proporcionais à elasticidade-preço da demanda** (tributar mais os bens inelásticos). *Conflito Eficiência × Equidade:* bens essenciais são inelásticos, logo a Regra de Ramsey tende a ser **regressiva**!
  - **Curva de Laffer:** Relação em forma de **"U" invertido** entre a **alíquota tributária** (eixo X) e a **arrecadação total** (eixo Y). Com alíquota 0% ou 100%, a arrecadação é zero. Além do ponto ótimo ($t^*$, zona proibitiva), aumentar ainda mais a alíquota **reduz a arrecadação** devido ao desestímulo à atividade econômica e ao aumento da elisão/evasão fiscal!

- **Financiamento do Estado:** *ingresso* (toda entrada nos cofres, inclusive transitória: caução, depósito) × *receita pública* em sentido estrito (entrada **definitiva**, que integra o patrimônio).
  - **Originária** (exploração do próprio patrimônio, relação de coordenação: aluguéis, dividendos, **preço público/tarifa**) × **derivada** (poder de império: **tributos** e multas).
  - **Efetiva** (aumenta o patrimônio líquido: impostos) × **não efetiva** (permutativa: operação de crédito, alienação de bens).
  - **Fontes não tributárias:** dívida pública, dividendos de estatais, *royalties*, concessões, alienação de ativos, emissão de moeda (senhoriagem).
  - **Fiscalidade** (arrecadar), **extrafiscalidade** (induzir condutas: II, IE, IPI, IOF, Imposto Seletivo) e **parafiscalidade** (arrecadação destinada a entidade diversa: Sistema S). Gasto tributário = renúncia que funciona como **despesa indireta**.

### 3.2 Orçamento Público: PPA, LDO, LOA, Princípios e Créditos Adicionais
- **Leis Orçamentárias (Art. 165 CF/88 + ADCT art. 35 §2º):**
  - **PPA (Plano Plurianual):** Duração de **4 anos** (vigência do **2º ano** do mandato até o **1º ano** do mandato seguinte!). Estabelece de forma regionalizada **DOM** (**D**iretrizes, **O**bjetivos e **M**etas) para despesas de capital e programas de duração continuada. Envio: até **31/08** do 1º ano de mandato.
  - **LDO (Lei de Diretrizes Orçamentárias):** Anual; elo entre PPA e LOA. Compreende metas e prioridades, orienta a LOA, dispõe sobre alterações tributárias e política das agências financeiras oficiais. Pela LRF (art. 4º), contém o **Anexo de Metas Fiscais (AMF)** (3 exercícios) e o **Anexo de Riscos Fiscais (ARF)**. Envio: até **15/04**; devolução até **17/07** (sessão legislativa **não será interrompida** sem aprovação da LDO — art. 57 §2º CF!).
  - **LOA (Lei Orçamentária Anual):** Compreende 3 orçamentos integrados (art. 165 §5º): **Orçamento Fiscal**, **Orçamento da Seguridade Social** e **Orçamento de Investimento das Empresas Estatais** (não dependentes em que a União detenha maioria do capital votante). Envio: até **31/08**; devolução até **22/12**.
- **Princípios Orçamentários Essenciais:**
  - *Unidade/Totalidade:* um único orçamento (consolidando as 3 peças).
  - *Universalidade:* todas as receitas e todas as despesas devem constar da LOA (Lei 4.320/64 arts. 2º–4º).
  - *Orçamento Bruto:* registro pelos valores totais, vedadas deduções.
  - *Exclusividade (art. 165 §8º):* a LOA não conterá dispositivo estranho à previsão de receita e fixação de despesa — **EXCEÇÕES:** autorização para abertura de **créditos suplementares** e contratação de **operações de crédito**, ainda que por **ARO** (Antecipação de Receita Orçamentária)!
  - *Não Afetação (art. 167 IV):* vedada vinculação de impostos (salvo repartição, saúde, educação, administração tributária, ARO/contragarantias).
- **Créditos Adicionais (Lei nº 4.320/1964, arts. 40–46 — Quadro Indispensável!):**

| Tipo | Finalidade | Autorização / Abertura | Indicação de Recursos Prévios | Vigência / Reabertura |
| :--- | :--- | :--- | :--- | :--- |
| **Suplementares** | **Reforçar** dotação orçamentária já existente. | Autorização por **lei** (pode constar na própria **LOA**!) + abertura por decreto. | **Obrigatória** (art. 43). | Apenas no exercício financeiro (**nunca** reabertos!). |
| **Especiais** | Despesas para as quais **não haja dotação específica** na LOA. | Autorização por **lei específica** + abertura por decreto. | **Obrigatória** (art. 43). | No exercício, **salvo** se o ato de autorização for promulgado nos **últimos 4 meses** (set–dez), podendo ser reabertos no exercício seguinte nos limites de seus saldos! |
| **Extraordinários** | Despesas **imprevisíveis e urgentes** (guerra, comoção interna ou calamidade pública — art. 167 §3º). | Na União: **Medida Provisória** (dispensa lei prévia!). Nos demais entes: decreto com comunicação imediata ao Legislativo. | **DISPENSADA**! | Mesma regra dos especiais: reabertura permitida no ano seguinte se promulgados nos **últimos 4 meses**! |

*Fontes de recursos para créditos suplementares/especiais (art. 43 Lei 4.320/64):* (1) **Superávit financeiro** apurado em balanço patrimonial do exercício anterior (Ativo Financeiro − Passivo Financeiro); (2) **Excesso de arrecadação**; (3) **Anulação parcial ou total** de dotações orçamentárias; (4) Produto de **operações de crédito** autorizadas; *(além de recursos sem despesas correspondentes por veto/emenda/rejeição — art. 166 §8º CF — e Reserva de Contingência).*

### 3.3 Receita, Despesa Pública, Restos a Pagar e Déficit
- **Receita Pública:**
  - *Orçamentária* (aumenta disponibilidade financeira do Estado, prevista na LOA — **Correntes**: tributária, contribuições, patrimonial, agropecuária, industrial, serviços, transferências correntes; **Capital**: operações de crédito, alienação de bens, amortização de empréstimos, transferências de capital) vs *Extraorçamentária* (ingressos transitórios/compensatórios: cauções, fianças, depósitos judiciais, **ARO**!).
  - *Estágios da Receita:* **Previsão → Lançamento → Arrecadação → Recolhimento** (entrega dos valores arrecadados ao Tesouro Nacional — **princípio da unidade de tesouraria / caixa único**!).
- **Despesa Pública:**
  - *Categorias Econômicas:* **3 — Despesas Correntes** (GND 1 Pessoal e Encargos; GND 2 Juros e Encargos da Dívida; GND 3 Outras Despesas Correntes) e **4 — Despesas de Capital** (GND 4 Investimentos; GND 5 Inversões Financeiras — ex.: compra de imóvel já construído ou ações; GND 6 Amortização da Dívida).
  - *Estágios da Despesa:* **Fixação/Planejamento → Empenho** (*Ordinário* = valor exato/pagamento único; *Estimativa* = valor não determinável, ex. luz/água; *Global* = valor conhecido com pagamento parcelado, ex. aluguel/obra) **→ Liquidação** (verificação do direito adquirido pelo credor) **→ Pagamento**.
- **Restos a Pagar (Art. 36 Lei 4.320/64):** Despesas **empenhadas, mas não pagas até 31 de dezembro** (distinguindo-se **Processados** — já liquidados — de **Não Processados** — ainda não liquidados).
- **DEA (Despesas de Exercícios Anteriores — Art. 37):** Compromissos de anos anteriores que **não foram empenhados** na época própria, ou Restos a Pagar com prescrição interrompida, ou compromissos reconhecidos após encerramento do exercício.
- **Resultado Primário vs Nominal:**
  - **Resultado Primário:** Receitas Primárias − Despesas Primárias (**EXCLUI juros** e correção monetária da dívida!). Mede o esforço fiscal genuíno do governo.
  - **Resultado Nominal:** Resultado Primário **− juros nominais líquidos** (superávit com sinal positivo). Ex.: primário de +20 e juros de 70 → nominal de **−50** (déficit). Na ótica da **NFSP** (necessidade de financiamento, déficit com sinal positivo), a conta é NFSP nominal = NFSP primária **+** juros nominais: −20 + 70 = 50. Cuidado com a convenção do enunciado!
  - **Resultado Operacional:** resultado nominal **sem a correção monetária** da dívida, isto é, primário − **juros reais**. Relevante em inflação alta, quando a atualização monetária infla artificialmente o déficit nominal.
  - **Critérios de apuração:** *acima da linha* (receitas − despesas, STN) × *abaixo da linha* (variação do endividamento, BCB).
- **Dívida pública e sustentabilidade:** **DBGG** (bruta do governo geral) × **DLSP** (líquida do setor público: deduz ativos, como as reservas internacionais). A razão dívida/PIB ($b$) evolui conforme $\Delta b = \frac{r - g}{1 + g}\,b_{t-1} - sp$, em que $r$ = juro real, $g$ = crescimento real e $sp$ = superávit primário/PIB. **Se $r > g$, só um superávit primário estabiliza a dívida.** Ex.: $b = 80\%$, $r = 6\%$, $g = 2\%$ → $sp^* = \frac{0,04}{1,02} \times 80\% \approx 3,14\%$ do PIB.

### 3.4 Lei de Responsabilidade Fiscal (LC nº 101/2000) e Novo Arcabouço Fiscal (LC nº 200/2023)
- **Pilares da LRF (LC nº 101/2000):**
  - **Renúncia de Receita (Art. 14 — Super cobrado na RFB!):** Concessão, ampliação ou **prorrogação** (LC 224/2025) de incentivo ou benefício tributário (anistia, remissão, subsídio, crédito presumido, isenção não geral, redução de base/alíquota) deve vir acompanhada de **estimativa de impacto orçamentário-financeiro no exercício de início e nos 2 seguintes** + atender a pelo menos **UMA de duas condições**: **(I)** demonstração de que foi considerada na estimativa de receita da LOA e não afetará as metas fiscais; **OU (II)** estar acompanhada de **medidas de compensação** (aumento permanente de receita via elevação de alíquotas, ampliação de base ou criação de tributo — só entra em vigor após implementadas!). *Exceção art. 14 §3º:* alterações de alíquotas dos impostos regulatórios (**II, IE, IPI, IOF**) e cancelamento de débito inferior aos custos de cobrança!
    - **Art. 14-A (LC 224/2025):** benefício a **pessoa jurídica** exige ainda estimativa do número de beneficiários, **vigência máxima de 5 anos**, metas de desempenho objetivas e mecanismos de transparência e avaliação.
    - **Art. 164-B CF (EC 143/2026):** no plano constitucional, a renúncia passa a exigir estimativa **e** compensação, com dispensas (ex.: já considerada na LOA sem afetar metas), sob pena de **nulidade** da norma. Leia o comando: "segundo a LRF" ou "segundo a CF".
  - **Limites de Despesa Total com Pessoal sobre RCL (Arts. 19–20):**
    - **União: 50% RCL** (Executivo 40,9%; Judiciário 6%; Legislativo+TCU 2,5%; MPU 0,6%).
    - **Estados: 60% RCL** (Executivo 49%; Judiciário 6%; Legislativo+TCE 3%; MP 2%).
    - **Municípios: 60% RCL** (Executivo 54%; Legislativo 6%).
    - **Escada de Limites:** **Alerta = 90%** do limite (emitido pelos Tribunais de Contas); **Prudencial = 95%** (art. 22 par. único — veda aumento salarial, criação de cargo, provimento de cargo salvo reposição em **educação, saúde e segurança**, e hora extra salvo exceções da LDO!); **Máximo = 100%** (art. 23 — eliminar excesso nos **2 quadrimestres seguintes**, sendo pelo menos **1/3 no primeiro**!).
  - **Restos a Pagar em Final de Mandato (Art. 42):** Nos **últimos 2 quadrimestres** do mandato (maio a dezembro), vedado contrair obrigação de despesa que não possa ser cumprida integralmente dentro dele, ou que tenha parcelas a pagar no exercício seguinte **sem suficiente disponibilidade de caixa**.
  - **Relatórios de Transparência:** **RREO** (Relatório Resumido da Execução Orçamentária — **bimestral**, publicado até 30 dias após cada bimestre) e **RGF** (Relatório de Gestão Fiscal — **quadrimestral**, publicado até 30 dias após cada quadrimestre).

> [!IMPORTANT]
> **Radar FGV — Novo Arcabouço Fiscal / Regime Fiscal Sustentável (LC nº 200/2023)!**
> A **LC nº 200/2023**, editada por determinação da EC 126/2022, **substituiu** o antigo Teto de Gastos (EC 95/2016) pelo Regime Fiscal Sustentável da União. Decore estes 5 números exatos para a prova:
> 1. **Meta de Resultado Primário com Banda:** Definida anualmente na LDO com **intervalo de tolerância de ±0,25 pontos percentuais do PIB**!
> 2. **Regra de Crescimento Real da Despesa Primária:** Limite cresce anualmente conforme a variação real acumulada da receita primária ajustada (12 meses até junho), aplicando-se o multiplicador de **70%** (se a meta primária do ano anterior foi cumprida dentro da banda) ou **50%** (se a meta foi **descumprida** — penalidade automática!).
> 3. **Piso e Teto Anticíclicos:** Independentemente da arrecadação, o crescimento real da despesa primária nunca será inferior ao **piso de 0,6% ao ano** nem superior ao **teto de 2,5% ao ano**!
> 4. **Piso de Investimentos Públicos:** Mínimo de **0,6% do PIB estimado no PLOA** (art. 10). Se houver superávit acima do teto da banda, até 70% do excedente (limitado a 0,25 p.p. do PIB) pode ser convertido em investimentos extras no ano seguinte (art. 9º).
> 5. **Gatilhos de Contenção (Art. 6º):** Descumprida a banda inferior da meta, além da queda do fator de 70% para 50%, aplicam-se vedações do art. 167-A CF: no 1º ano, parte delas (criação de cargos, de despesa obrigatória e de benefícios); no **2º ano seguido**, todas (inclusive reajuste e concurso, ressalvadas as reposições). Também há gatilho se a despesa **obrigatória** superar **95%** da primária (art. 8º). **Exclusões dos limites:** transferências constitucionais, Fundeb, piso nacional da enfermagem, créditos extraordinários, capitalização de estatais não dependentes, entre outras (art. 3º §2º).
> 6. **Limitadores recentes (não confundir com o teto geral de 2,5%):** **LC 211/2024** (déficit primário veda novos benefícios tributários e limita o crescimento da despesa de pessoal); **LC 239/2026** (a partir de 2027, crescimento real de no máximo **2%** no exercício em que houver contingenciamento do art. 9º da LRF e das medidas do art. 6º-C); **EC 143/2026** (acionado o art. 166 §21 da CF, por alta da dívida bruta/PIB, máximo de **1,80%**; e, até 2030, vedadas proposições que criem ou ampliem vinculação de receita ou piso de despesa primária).
> 7. **LC 235/2026:** projetado **déficit primário** do governo central no relatório bimestral que antecede o PLOA, ficam vedados, a partir do ano seguinte e até novo superávit, o crescimento de despesas vinculadas por lei **acima do limite da LC 200** e o cômputo de certas receitas de petróleo na base que indexa despesas à RCL (art. 14); a mesma lei flexibilizou, **só em 2026**, a compensação de renúncias ligadas ao choque de energia. A **LC 240/2026** teve **vetada** a mudança que faria na LRF: não alterou o art. 9º.

---

## 4. Resumo Feynman (5 Chaves de Ouro da Economia FGV)

1. **Incidência Tributária é Guerra de Elasticidades:** Quem tem menos alternativa para fugir do preço (o lado mais **inelástico**) paga a maior fatia do imposto! E o peso morto explode ao **quadrado da alíquota** — por isso impostos amplos com alíquotas baixas distorcem muito menos que impostos estreitos com alíquotas altas.
2. **IS-LM e Mundell-Fleming em 2 linhas:** Em economia fechada, **Armadilha da Liquidez** (LM deitada) faz a política **fiscal brilhar** e a monetária morrer; no **Caso Clássico** (LM em pé), é o oposto. Em economia aberta com capital livre, **Câmbio Fixo = Fiscal manda**, **Câmbio Flutuante = Monetária manda**!
3. **Falhas de Mercado:** Bem público = todo mundo usa sem pagar (*free-rider*); Externalidade = terceiro paga a conta (corrige com imposto de Pigou ou negociação de Coase); Assimetria = antes do contrato é **Seleção Adversa**, depois do contrato é **Risco Moral**.
4. **Créditos Adicionais (S-E-X):** **S**uplementar reforça (pode estar na LOA, nunca reabre); **E**special cria dotação nova (lei específica, reabre se dos últimos 4 meses); **EX**traordinário é urgência/calamidade (MP na União, **dispensa indicação de recursos**, reabre se dos últimos 4 meses).
5. **LRF + LC 200/2023:** Renúncia de receita exige impacto em **3 anos** + (previsão na LOA OU compensação, salvo II/IE/IPI/IOF). No Novo Arcabouço Fiscal, a despesa cresce **70% da receita** (ou **50%** se furar a meta ±0,25% PIB), em regra travada entre **0,6% e 2,5% real ao ano**.

---

## 5. Bateria FGV — 12 Questões Comentadas Alternativa por Alternativa

### Questão 01 (`eco-01`) — Elasticidades e Incidência Tributária
*(FGV — Inédita, Estilo AFRFB 2027)*
Suponha que o governo institua um imposto específico de R$ 20,00 por unidade sobre um determinado bem em mercado competitivo, cuja elasticidade-preço da demanda (em módulo) seja $|E_d| = 0,5$ e cuja elasticidade-preço da oferta seja $E_s = 1,5$. Paralelamente, o governo estuda dobrar a alíquota de outro imposto sobre bem de demanda elástica. Com base na teoria microeconômica da tributação:
- **A)** os produtores arcarão com 75% do ônus econômico do imposto (R$ 15,00), e os consumidores com 25% (R$ 5,00), independentemente de quem seja o contribuinte de direito.
- **B)** quem suportará 100% do imposto será o vendedor, caso a lei determine que ele é o sujeito passivo responsável pelo recolhimento ao Fisco.
- **C)** o ônus tributário será dividido igualmente (50% / 50%), pois o imposto incide sobre o preço de equilíbrio de mercado.
- **D)** os consumidores arcarão com 75% do ônus econômico do imposto (R$ 15,00), e os produtores com 25% (R$ 5,00); ademais, dobrar a alíquota de um imposto tende a quadruplicar a perda de peso morto.
- **E)** quanto mais inelásticas forem a demanda e a oferta, maior será a perda de peso morto causada pela tributação.

**Gabarito: D**
- **A) Incorreta:** Inverte os papéis! A demanda ($0,5$) é mais **inelástica** que a oferta ($1,5$), logo os **consumidores** suportam a maior parcela.
- **B) Incorreta:** A incidência econômica independe da incidência legal (contribuinte de direito).
- **C) Incorreta:** Só seria 50%/50% se $|E_d| = E_s$.
- **D) Correta:** Aplicando a fórmula exata: Parcela do Consumidor $= \frac{E_s}{|E_d| + E_s} = \frac{1,5}{0,5 + 1,5} = \frac{1,5}{2,0} = \mathbf{75\%}$ (R$ 15,00); Parcela do Produtor $= \frac{0,5}{2,0} = \mathbf{25\%}$ (R$ 5,00). Além disso, o peso morto é proporcional ao **quadrado da alíquota** ($t^2$): dobrar $t$ quadruplica o peso morto!
- **E) Incorreta:** Quanto mais **elásticas** (e não inelásticas!) forem demanda e oferta, maior a redução de quantidade transacionada e, portanto, maior o peso morto!

---

### Questão 02 (`eco-02`) — Elasticidade-Renda, Elasticidade Cruzada e Receita Total
*(FGV — Adaptada, Estilo AFRFB 2027)*
Um estudo econométrico da Receita Federal estimou as seguintes elasticidades para três bens tributados: (1) o Bem X apresenta elasticidade-preço da demanda $|E_{pd}| = 0,4$; (2) o Bem Y possui elasticidade-renda da demanda $E_R = -0,6$; e (3) a elasticidade-preço cruzada entre os Bens W e Z é $E_{wz} = +1,2$. A partir desses resultados, conclui-se corretamente que:
- **A)** um aumento no preço do Bem X aumentará a receita total dos vendedores; o Bem Y é um bem inferior; e W e Z são bens substitutos.
- **B)** um aumento no preço do Bem X reduzirá a receita total dos vendedores; o Bem Y é um bem de luxo; e W e Z são bens complementares.
- **C)** o Bem X possui demanda elástica; o Bem Y é um bem normal necessário; e W e Z são bens independentes.
- **D)** um aumento na renda dos consumidores elevará o consumo do Bem Y em 60%; e um aumento no preço de Z reduzirá a demanda por W.
- **E)** o Bem X é um bem de Giffen, o Bem Y é complementar a X e W e Z são bens públicos puros.

**Gabarito: A**
- **A) Correta:** Verificação direta: (1) $|E_{pd}| = 0,4 < 1 \implies$ demanda **inelástica** → elevação do preço reduz menos proporcionalmente a quantidade, logo a **Receita Total ($P \cdot Q$) AUMENTA**! (2) $E_R = -0,6 < 0 \implies$ **Bem Inferior** (quando a renda sobe, a demanda cai); (3) $E_{wz} = +1,2 > 0 \implies$ **Bens Substitutos** (preço de Z sobe → consumidores migram para W).
- **B) Incorreta:** Erra as três classificações!
- **C) Incorreta:** $|E_{pd}| < 1$ é inelástica; $E_R < 0$ é inferior; $E_{wz} > 0$ é substituto.
- **D) Incorreta:** Sendo $E_R < 0$, aumento da renda **reduz** a demanda de Y; e sendo $E_{wz} > 0$, aumento de $P_z$ **aumenta** a demanda de W.
- **E) Incorreta:** Nenhum dos dados caracteriza bem de Giffen ou bem público.

---

### Questão 03 (`eco-03`) — Estruturas de Mercado e Poder de Monopólio
*(FGV — Inédita, Estilo AFRFB 2027)*
Uma empresa monopolista opera em um mercado cuja elasticidade-preço da demanda (em módulo) no ponto de equilíbrio é igual a $|E_{pd}| = 2$, com custo marginal constante igual a $CMg = \text{R\$ } 40,00$. Sabendo que o monopolista maximiza lucro no ponto em que $RMg = CMg$ e considerando o Índice de Lerner $L = \frac{P - CMg}{P} = \frac{1}{|E_{pd}|}$, o preço de equilíbrio cobrado pelo monopolista e uma característica correta da discriminação de preços perfeita (1º grau) são, respectivamente:
- **A)** R$ 60,00; a discriminação perfeita aumenta a perda de peso morto em relação ao monopólio de preço único.
- **B)** R$ 40,00; o monopolista sempre iguala o preço ao custo marginal no longo prazo.
- **C)** R$ 80,00; a discriminação perfeita apropria-se de todo o excedente do consumidor, mas elimina a perda de peso morto (atingindo a quantidade eficiente de concorrência perfeita).
- **D)** R$ 100,00; o monopolista maximizador de lucro opera sempre no trecho inelástico da curva de demanda.
- **E)** R$ 80,00; a discriminação perfeita exige dividir o mercado apenas por faixa etária (estudantes e idosos), maximizando o excedente do consumidor.

**Gabarito: C**
- **A) Incorreta:** Erra o preço e afirma falsamente que discriminação perfeita aumenta peso morto (ela o zera!).
- **B) Incorreta:** $P = CMg = 40$ seria concorrência perfeita (no monopólio $P > CMg$).
- **C) Correta:** Cálculo exato do Índice de Lerner: $\frac{P - 40}{P} = \frac{1}{2} \implies 2P - 80 = P \implies P = \mathbf{80}$! (Conferência: $L = (80-40)/80 = 0,5 = 1/2$). E na discriminação de preços de **1º grau (perfeita)**, o monopolista cobra de cada consumidor sua disposição máxima a pagar até $P = CMg$: o excedente do consumidor cai a zero, mas a quantidade produzida iguala a de concorrência perfeita, **eliminando o peso morto**!
- **D) Incorreta:** Monopolista maximizador de lucro opera **sempre no trecho ELÁSTICO** ($|E_{pd}| > 1$, pois $RMg = P(1 - 1/|E_{pd}|)$ só é positivo se $|E_{pd}| > 1$!).
- **E) Incorreta:** Segmentação por grupos como estudantes/idosos é discriminação de **3º grau**, não de 1º grau.

---

### Questão 04 (`eco-04`) — Falhas de Mercado: Bens Públicos, Externalidades e Assimetria
*(FGV — Adaptada, Estilo AFRFB 2027)*
Associe corretamente os fenômenos microeconômicos de falhas de mercado às suas respectivas soluções ou classificações:
1. Uma fábrica despeja resíduos químicos em um rio sem arcar com os custos de despoluição suportados pelos pescadores a jusante.
2. Após contratar um seguro automotivo com cobertura total e franquia zero, o segurado passa a estacionar o veículo em locais de alto índice de furtos e a dirigir de forma imprudente.
3. Um bem caracterizado simultaneamente por **não-excludência** e **rivalidade** no consumo (como cardumes em águas internacionais).

Os itens 1, 2 e 3 correspondem, respectivamente, a:
- **A)** externalidade positiva (solucionável por subsídio de Pigou); seleção adversa; bem público puro.
- **B)** externalidade pecuniária; problema do carona (*free-rider*); bem público puro.
- **C)** monopólio natural; seleção adversa (*ex ante*); bem de clube.
- **D)** externalidade negativa (solucionável apenas por estatização); risco moral; bem privado puro.
- **E)** externalidade negativa (corrigível por imposto pigouviano); risco moral; recurso comum.

**Gabarito: E**
- **A) Incorreta:** Poluição é externalidade negativa; mudança de comportamento *após* o contrato é risco moral (não seleção adversa); bem rival e não-excludente é recurso comum (não público puro).
- **B) Incorreta:** Poluição é externalidade tecnológica/real (não meramente pecuniária), e o item 2 não é problema do carona.
- **C) Incorreta:** Seleção adversa é *ex ante* (antes do contrato), e bem de clube é não-rival + excludente.
- **D) Incorreta:** Externalidade não exige estatização, e o item 3 é não-excludente (não privado puro).
- **E) Correta:** Gabarito impecável: (1) Poluição = **externalidade negativa** → corrigível por **imposto pigouviano** ou, com direitos de propriedade bem definidos e custos de transação nulos, por negociação privada (**Teorema de Coase**); (2) Mudança de comportamento *ex post* após o seguro = **risco moral (*moral hazard*)**; (3) Rival + não-excludente = **recurso comum** (sujeito à *Tragédia dos Comuns*).

---

### Questão 05 (`eco-05`) — Contas Nacionais, PIB, PNB e Deflator
*(FGV — Inédita, Estilo AFRFB 2027)*
Em determinada economia aberta no ano de 2026, registraram-se os seguintes agregados macroeconômicos (em bilhões de reais): Consumo das Famílias ($C$) = 600; Formação Bruta de Capital Fixo = 180; Variação de Estoques = +20; Gastos do Governo em bens e serviços ($G$) = 200; Transferências Governamentais (aposentadorias e auxílios) = 150; Exportações ($X$) = 140; Importações ($M$) = 110; Renda Líquida Enviada ao Exterior ($RLEE$) = 30. Sabendo-se ainda que o PIB Real de 2026 (a preços do ano-base) foi de R$ 824 bilhões, os valores do **PIB Nominal**, do **PNB Nominal** e do **Deflator Implícito do PIB** são, respectivamente:
- **A)** R$ 1.180 bi; R$ 1.150 bi; e 143,2.
- **B)** R$ 1.030 bi; R$ 1.000 bi; e 125,0.
- **C)** R$ 1.010 bi; R$ 1.040 bi; e 122,6.
- **D)** R$ 1.030 bi; R$ 1.060 bi; e 125,0.
- **E)** R$ 1.000 bi; R$ 970 bi; e 121,4.

**Gabarito: B**
- **A) Incorreta:** Comete o erro clássico FGV de somar as Transferências Governamentais (150) no PIB! Transferências não representam produção corrente de bens/serviços e **não entram** no PIB!
- **B) Correta:** Cálculo passo a passo:
  - Investimento Bruto ($I$) = FBKF (180) + Variação de Estoques (+20) = **200**.
  - Exportações Líquidas ($NX$) = $X - M = 140 - 110 = \mathbf{30}$.
  - $\text{PIB Nominal} = C + I + G + (X - M) = 600 + 200 + 200 + 30 = \mathbf{1.030\text{ bi}}$ (transferências ficam fora!).
  - $\text{PNB Nominal} = \text{PIB} - RLEE = 1.030 - 30 = \mathbf{1.000\text{ bi}}$.
  - $\text{Deflator do PIB} = \frac{1.030}{824} \times 100 = 1,25 \times 100 = \mathbf{125,0}$!
- **C) Incorreta:** Esqueceu de incluir a variação de estoques (+20) no Investimento e somou (em vez de subtrair) a RLEE.
- **D) Incorreta:** Somou a RLEE em vez de subtrair ($PNB = PIB - RLEE$).
- **E) Incorreta:** Ignorou as exportações líquidas ($NX = +30$), parando em $C + I + G = 1.000$.

---

### Questão 06 (`eco-06`) — Modelo Keynesiano, Multiplicador e IS-LM
*(FGV — Inédita, Estilo AFRFB 2027)*
Considere uma economia fechada no modelo keynesiano simples em que a propensão marginal a consumir é $c = 0,8$ e a alíquota de tributação proporcional sobre a renda é $t = 0,25$. Um aumento autônomo nos gastos públicos de $\Delta G = \text{R\$ } 100\text{ milhões}$ elevará a renda de equilíbrio (desconsiderando variações na taxa de juros) em $\Delta Y$. Em seguida, incorporando o mercado monetário no modelo **IS-LM**, caso a economia encontre-se na situação de **armadilha da liquidez**, o valor de $\Delta Y$ e a eficácia relativa das políticas econômicas serão:
- **A)** ΔY = R$ 250 milhões; com a curva LM horizontal, a política fiscal tem eficácia máxima e a monetária é ineficaz.
- **B)** ΔY = R$ 500 milhões; na armadilha da liquidez, a política monetária tem eficácia máxima e a fiscal sofre crowding-out total.
- **C)** ΔY = R$ 250 milhões; na armadilha da liquidez (curva LM vertical), a política fiscal sofre 100% de crowding-out.
- **D)** ΔY = R$ 100 milhões; o imposto proporcional aumenta o valor do multiplicador keynesiano.
- **E)** ΔY = R$ 400 milhões; na armadilha da liquidez, ambas as políticas (fiscal e monetária) são completamente ineficazes.

**Gabarito: A**
- **A) Correta:** Cálculo exato com tributação proporcional: $k_G = \frac{1}{1 - c(1 - t)} = \frac{1}{1 - 0,8 \times (1 - 0,25)} = \frac{1}{1 - 0,8 \times 0,75} = \frac{1}{1 - 0,6} = \frac{1}{0,4} = \mathbf{2,5}$. Logo, $\Delta Y = 2,5 \times 100 = \mathbf{R\$ 250\text{ milhões}}$! Na **armadilha da liquidez**, a curva LM é **horizontal**: expandir moeda não reduz os juros (monetária **ineficaz**), enquanto expandir gastos públicos não eleva os juros (zero *crowding-out*, política fiscal com **eficácia máxima**!).
- **B) Incorreta:** Usou $k = 1/(1-0,8) = 5$ ignorando a alíquota $t = 0,25$, e trocou armadilha da liquidez pelo caso clássico!
- **C) Incorreta:** LM vertical é o **Caso Clássico**, não a armadilha da liquidez!
- **D) Incorreta:** O imposto proporcional é um estabilizador automático que **reduz** (e não aumenta) o multiplicador keynesiano (caiu de 5 para 2,5).
- **E) Incorreta:** Erra o cálculo do multiplicador e o efeito da política fiscal na armadilha da liquidez.

---

### Questão 07 (`eco-07`) — Política Monetária, Curva de Phillips e Mundell-Fleming
*(FGV — Adaptada, Estilo AFRFB 2027)*
Suponha uma pequena economia aberta com **perfeita mobilidade de capitais** e **regime de câmbio flutuante**, na qual o Banco Central realiza uma expressiva **compra de títulos públicos no mercado aberto (*open market*)**. Considerando o modelo **Mundell-Fleming** e a **Curva de Phillips de longo prazo** (Friedman-Phelps):
- **A)** a compra de títulos públicos é contracionista, elevando os juros e apreciando o câmbio, o que reduz o produto.
- **B)** a compra de títulos públicos reduz a base monetária e mantém o desemprego permanentemente abaixo da taxa natural.
- **C)** no regime de câmbio flutuante com perfeita mobilidade de capitais, a política monetária é totalmente ineficaz e a política fiscal tem eficácia máxima.
- **D)** a compra de títulos expande a moeda, deprecia o câmbio e eleva o produto no curto prazo; no longo prazo, a Curva de Phillips é vertical na taxa natural de desemprego.
- **E)** segundo Friedman-Phelps, existe um trade-off permanente e estável entre inflação e desemprego tanto no curto quanto no longo prazo.

**Gabarito: D**
- **A) Incorreta:** Comprar títulos públicos no *open market* **injeta dinheiro** na economia (política monetária **expansionista**!). Vender títulos é que contrai a moeda.
- **B) Incorreta:** Comprar títulos **aumenta** a base monetária.
- **C) Incorreta:** Inverte os regimes cambiais! Isso ocorre no **câmbio fixo**, não no flutuante.
- **D) Correta:** Cadeia causal perfeita do modelo Mundell-Fleming sob **câmbio flutuante**: Compra de títulos → $M \uparrow$ → $i < i^*$ → saída de capitais → **depreciação da moeda nacional** → exportações líquidas ($NX$) sobem → IS desloca para a direita → $Y$ cresce fortemente (**política monetária altamente eficaz** no curto prazo). No longo prazo, com expectativas adaptativas (Friedman-Phelps), a Curva de Phillips torna-se **vertical na NAIRU** (sem ganho permanente de produto/emprego).
- **E) Incorreta:** Friedman-Phelps justamente demonstraram que o trade-off existe apenas no curto prazo, desaparecendo no longo prazo (curva vertical).

---

### Questão 08 (`eco-08`) — Funções do Estado, Curva de Laffer e Regra de Ramsey
*(FGV — Inédita, Estilo AFRFB 2027)*
Um relatório técnico do Ministério da Fazenda analisa propostas de reforma tributária considerando os fundamentos de Finanças Públicas clássicas (Musgrave, Ramsey e Laffer). Assinale a alternativa tecnicamente correta:
- **A)** a instituição de imposto de renda com alíquotas marginais crescentes visando reduzir desigualdades de renda exemplifica a função alocativa de Musgrave.
- **B)** os impostos indiretos gerais sobre o consumo (como ICMS e PIS/COFINS sem mecanismo de devolução) tendem a ser progressivos por incidirem com alíquota nominal idêntica sobre ricos e pobres.
- **C)** segundo a Regra de Ramsey, bens de demanda mais inelástica devem sofrer alíquotas mais elevadas, o que minimiza o peso morto, mas tende a conflitar com a equidade vertical.
- **D)** segundo a Curva de Laffer, qualquer aumento de alíquota tributária sempre resulta em aumento proporcional da arrecadação estatal.
- **E)** o princípio do benefício é o critério mais adequado para financiar bens públicos puros, como defesa nacional e segurança pública, pois permite identificar exatamente o quanto cada cidadão consome.

**Gabarito: C**
- **A) Incorreta:** Reduzir desigualdades de renda via IR progressivo é a função **distributiva** de Musgrave (não alocativa!).
- **B) Incorreta:** Tributos indiretos sobre o consumo são **regressivos**, pois os mais pobres consomem parcela muito maior (ou toda) de sua renda, pagando percentual mais alto de tributo em relação à renda!
- **C) Correta:** Exata formulação da **Regra de Ramsey** (tributação ótima inversamente proporcional à elasticidade-preço da demanda) e de seu famoso dilema clássico entre eficiência e equidade (regressividade ao tributar bens essenciais inelásticos).
- **D) Incorreta:** A Curva de Laffer mostra justamente o contrário: acima do ponto ótimo (zona proibitiva), elevar a alíquota **reduz** a arrecadação!
- **E) Incorreta:** Pela não-excludência dos bens públicos puros (e problema do *free-rider*), o princípio do benefício é **inaplicável** à defesa nacional; aplica-se a taxas e contribuições de melhoria.

---

### Questão 09 (`eco-09`) — Orçamento Público: PPA, LDO, LOA e Princípios Orçamentários
*(FGV — Adaptada, Estilo AFRFB 2027)*
Ao analisar o Projeto de Lei Orçamentária Anual (PLOA) encaminhado pelo Poder Executivo federal ao Congresso Nacional, um Auditor-Fiscal verificou a presença de três dispositivos: (I) autorização para abertura de créditos suplementares até o limite de 10% da despesa fixada; (II) autorização para contratação de operações de crédito por antecipação de receita (ARO); e (III) norma alterando permanentemente as alíquotas do Imposto sobre Produtos Industrializados (IPI) e criando novos cargos efetivos na Receita Federal. À luz do art. 165 da CF/88 e dos princípios orçamentários:
- **A)** todos os três dispositivos violam o princípio da exclusividade orçamentária (art. 165, §8º).
- **B)** o dispositivo III é constitucional apenas quanto às alterações tributárias, mas a criação de cargos deve constar no PPA.
- **C)** apenas o dispositivo I é válido, sendo proibida qualquer referência a operações de crédito por ARO na LOA.
- **D)** os dispositivos I, II e III são constitucionais, porque a LOA pode dispor sobre alterações na legislação tributária e sobre criação de cargos com dotação prévia.
- **E)** os dispositivos I e II são constitucionais, por serem exceções expressas à exclusividade; o dispositivo III é matéria estranha à LOA.

**Gabarito: E**
- **A) Incorreta:** Os incisos I e II são justamente as duas exceções expressas do art. 165, §8º!
- **B) Incorreta:** Nem alterações tributárias nem criação de cargos podem integrar a LOA.
- **C) Incorreta:** ARO é exceção expressa no art. 165, §8º.
- **D) Incorreta:** A LDO (e não a LOA) dispõe sobre alterações na legislação tributária (art. 165, §2º), e mesmo a LDO não institui/majora tributos diretamente.
- **E) Correta:** Literalidade exata do **art. 165, §8º, CF/88** (**Princípio da Exclusividade**): a LOA não conterá dispositivo estranho à previsão da receita e à fixação da despesa, **NÃO se incluindo na proibição** a autorização para abertura de **créditos suplementares** e a contratação de **operações de crédito**, ainda que por **antecipação de receita (ARO)**! Alterações tributárias são orientadas pela **LDO** (art. 165 §2º) e feitas por lei tributária específica — colocá-las na LOA é "cauda orçamentária" inconstitucional.

---

### Questão 10 (`eco-10`) — Créditos Adicionais, Restos a Pagar e Classificação de Receita/Despesa
*(FGV — Inédita, Estilo AFRFB 2027)*
Em novembro de 2026, em razão de calamidade pública imprevisível causada por enchentes severas, a União necessitou abrir crédito adicional urgente para socorro imediato. Em paralelo, um órgão federal realizou a aquisição de um prédio comercial **já construído e pronto para uso** para instalar uma nova Delegacia da Receita Federal, tendo empenhado a despesa em dezembro de 2026, porém sem concluir sua liquidação nem seu pagamento até 31/12/2026. Segundo a Lei nº 4.320/1964 e a CF/88:
- **A)** o crédito de calamidade é do tipo especial, exige lei prévia, indicação obrigatória de recursos e perde vigência em 31/12/2026; a compra do prédio pronto classifica-se como Investimento; e o empenho pendente é Despesa de Exercício Anterior (DEA).
- **B)** o crédito é extraordinário e pode ser reaberto em 2027, no limite do saldo; a compra do prédio pronto é Inversão Financeira; e o empenho não liquidado inscreve-se em Restos a Pagar Não Processados.
- **C)** o crédito extraordinário nunca pode ser reaberto no exercício seguinte; e a aquisição de imóvel já construído é classificada como Despesa Corrente (GND 3).
- **D)** a aquisição do imóvel pronto classifica-se como Investimento (GND 4), e o empenho não liquidado até 31/12 inscreve-se em Restos a Pagar Processados.
- **E)** o crédito extraordinário exige autorização prévia na LOA e indicação de superávit financeiro; e a despesa não liquidada até 31/12 é automaticamente cancelada sem possibilidade de inscrição em Restos a Pagar.

**Gabarito: B**
- **A) Incorreta:** Confunde extraordinário com especial, Inversão Financeira com Investimento e Restos a Pagar com DEA.
- **B) Correta:** Combo clássico FGV de AFO com 3 pegadinhas desarmadas: (1) **Crédito Extraordinário** (art. 167 §3º CF + Lei 4.320/64): calamidade/urgência → aberto por **MP** na União, **dispensa indicação prévia de recursos**, e por ter sido promulgado em novembro (**últimos 4 meses**), pode ser reaberto em 2027 (art. 167 §2º); (2) Aquisição de **imóvel já em utilização/construído** (não gera novo bem de capital na economia, apenas transfere propriedade!) = **Inversão Financeira (GND 5)** (Lei 4.320/64, art. 12 §5º I — construção nova seria Investimento GND 4!); (3) Empenhada e não liquidada até 31/12 = **Restos a Pagar Não Processados**!
- **C) Incorreta:** Crédito extraordinário aberto nos últimos 4 meses **pode** ser reaberto; e compra de imóvel é Despesa de Capital.
- **D) Incorreta:** Construção é Investimento (GND 4), compra de imóvel pronto é Inversão Financeira (GND 5); e não liquidado = **Não Processado**.
- **E) Incorreta:** Crédito extraordinário dispensa previsão na LOA e indicação prévia de recursos; e despesas empenhadas podem ser inscritas em RP Não Processados.

---

### Questão 11 (`eco-11`) — Lei de Responsabilidade Fiscal (LC nº 101/2000): Renúncia de Receita e Limites de Pessoal
*(FGV — Adaptada, Estilo AFRFB 2027)*
O Poder Executivo federal encaminhou projeto de lei concedendo isenção específica de Imposto de Renda a determinado setor industrial e, simultaneamente, editou decreto reduzindo as alíquotas do Imposto sobre Produtos Industrializados (IPI) sobre bens de capital. No mesmo exercício, o Relatório de Gestão Fiscal (RGF) de determinado Estado apurou que o Poder Executivo atingiu despesa total com pessoal equivalente a **47% da Receita Corrente Líquida (RCL)** (sendo o limite legal do Executivo estadual de 49% da RCL). À luz da LRF (LC nº 101/2000):
- **A)** tanto a isenção de IR quanto a redução de alíquota do IPI exigem estimativa trienal de impacto e medidas de compensação previstas no art. 14 da LRF.
- **B)** a despesa total com pessoal do Poder Executivo estadual tem limite máximo de 50% da RCL, de modo que 47% não atinge sequer o limite prudencial.
- **C)** o limite prudencial do Poder Executivo estadual equivale a 90% do limite máximo (44,1% da RCL), o qual acarreta apenas emissão de alerta pelo TCE sem vedações automáticas.
- **D)** a isenção de IR submete-se ao art. 14 da LRF, do qual a redução do IPI está excetuada; e o percentual de 47% supera o limite prudencial do Executivo estadual, de 46,55% da RCL.
- **E)** o RGF é publicado bimestralmente e o RREO quadrimestralmente, sendo a renúncia de receita vedada durante toda a vigência do PPA.

**Gabarito: D**
- **A) Incorreta:** O art. 14, §3º, I da LRF **excetua expressamente** as alterações de alíquotas dos impostos regulatórios do art. 153 I, II, IV e V (**II, IE, IPI e IOF**)!
- **B) Incorreta:** 50% é o limite global da **União** (Estados = 60% global, Executivo Estadual = **49%**!).
- **C) Incorreta:** **90%** é o limite de **alerta** (art. 59 §1º II); **95%** é o limite **prudencial** (com vedações automáticas!).
- **D) Correta:** Exatidão matemática e jurídica: (1) Isenção específica de IR = renúncia de receita sujeita ao art. 14; (2) Alteração de alíquota do IPI = exceção do art. 14, §3º, I; (3) Limite máximo Executivo Estadual = **49% RCL** (art. 20, II, "c"); **Limite Prudencial (95%)** $= 0,95 \times 49\% = \mathbf{46,55\%}$! Como o Estado atingiu **47% > 46,55%**, ultrapassou o limite prudencial, sofrendo as 5 vedações do art. 22, parágrafo único!
- **E) Incorreta:** Inverte a periodicidade! **RREO = bimestral**; **RGF = quadrimestral**.

---

### Questão 12 (`eco-12`) — Novo Arcabouço Fiscal (LC nº 200/2023)
*(FGV — Inédita, Estilo AFRFB 2027)*
Suponha que, sob a vigência do Regime Fiscal Sustentável instituído pela Lei Complementar nº 200/2023 (Novo Arcabouço Fiscal), a União **cumpriu** a meta de resultado primário no exercício anterior (dentro da banda de tolerância legal) e apurou um crescimento real de **5,0%** na receita primária ajustada no período de apuração. Em um cenário alternativo hipotético, suponha que a União **descumpriu** a meta primária e a receita primária real apresentou retração de **-2,0%**. Desconsidere os limitadores adicionais e excepcionais (LC nº 239/2026 e art. 166, §21, da CF). Nos dois cenários, o limite de crescimento real das despesas primárias federais para o exercício seguinte será, respectivamente:
- **A)** 2,5% no primeiro cenário, pois 70% de 5,0% excede o teto real, e 0,6% no segundo, pois 50% de -2,0% fica abaixo do piso real.
- **B)** 3,5% no primeiro cenário e -1,0% no segundo cenário.
- **C)** 5,0% no primeiro cenário e 0,0% no segundo cenário, pois a LC nº 200/2023 apenas corrige despesas pela inflação (IPCA), exatamente como o antigo teto da EC nº 95/2016.
- **D)** 2,5% no primeiro cenário e 0,0% no segundo cenário, pois o descumprimento da meta congela nominalmente as despesas primárias.
- **E)** 3,5% no primeiro cenário (70% de 5,0%, sem teto) e 0,6% no segundo cenário, sendo a banda de tolerância da meta de resultado primário de ±1,0% do PIB.

**Gabarito: A**
- **A) Correta:** Aplicação perfeita da mecânica anticíclica da **LC nº 200/2023**:
  - *Cenário 1 (meta cumprida → fator 70%):* $70\% \times 5,0\% = 3,5\%$, mas o art. 5º trava no **teto máximo de 2,5%** de crescimento real ao ano!
  - *Cenário 2 (meta descumprida → fator 50%):* $50\% \times (-2,0\%) = -1,0\%$, mas o art. 5º assegura o **piso mínimo anticíclico de 0,6%** de crescimento real ao ano!
- **B) Incorreta:** Esqueceu de aplicar o **teto de 2,5%** e o **piso de 0,6%** previstos no art. 5º, §1º da LC nº 200/2023!
- **C) Incorreta:** A LC 200/2023 revogou o teto da EC 95/2016 (que só corrigia pelo IPCA = 0% real) e criou bandas de crescimento real entre 0,6% e 2,5%.
- **D) Incorreta:** Mesmo com meta descumprida, existe o piso real de **0,6%** (e o fator cai de 70% para 50%).
- **E) Incorreta:** Há teto de 2,5%, e a banda de tolerância da meta de resultado primário é de **±0,25% do PIB** (e não ±1,0%!).
