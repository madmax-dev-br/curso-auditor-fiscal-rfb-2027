# Raciocínio Lógico-Matemático e Estatística — Manual Quantitativo FGV (AFRFB 2027)

> **Peso no Edital nº 1/2026-RFB:** Módulo I — Conhecimentos Básicos | **6 questões (Peso 1 = 6 pontos)** | **10% do Módulo I**  
> **Estratégia FGV:** São apenas 6 questões, mas a disciplina é **eliminatória** (não pode zerar!) e possui fórmulas diretas com retorno altíssimo quando você domina os 4 pilares recordistas da FGV: **Equivalências/Negações Lógicas**, **Combinatória & Bayes**, **Estatística Descritiva ($Y = aX+b$ e CV)** e **Normal/Inferência/Regressão**.

---

## 1. Lógica Proposicional, Quantificadores e Argumentação

### 1.1 Conectivos Lógicos e Tabela-Verdade

Uma **proposição** é toda sentença declarativa fechada à qual se pode atribuir um único valor lógico: **Verdadeiro (V)** ou **Falso (F)** (não são proposições: perguntas, exclamações, ordens/imperativos e sentenças abertas como *"x + 2 = 5"*).

| Conectivo | Símbolo | Leitura | Regra de Ouro para Memorizar (Quando é V ou F?) |
| :--- | :---: | :--- | :--- |
| **Negação** | $\neg P$ ou $\sim P$ | não $P$ | Inverte o valor lógico de $P$. |
| **Conjunção** | $P \land Q$ | $P$ **e** $Q$ | Só é **V** quando **ambas** são V (`V e V = V`). |
| **Disjunção Inclusiva** | $P \lor Q$ | $P$ **ou** $Q$ | Só é **F** quando **ambas** são F (`F ou F = F`). |
| **Disjunção Exclusiva** | $P \underline{\lor} Q$ | **ou** $P$, **ou** $Q$ | É **V** quando têm valores **diferentes** (`VF` ou `FV`). |
| **Condicional** *(CAMPEÃO!)* | $P \to Q$ | **se** $P$, **então** $Q$ | Só é **F** na **Vera Fischer** (`V → F = F`)! |
| **Bicondicional** | $P \leftrightarrow Q$ | $P$ **se e somente se** $Q$ | É **V** quando têm valores **iguais** (`VV` ou `FF`). |

- **Tautologia:** tabela-verdade é **sempre V** (ex.: $P \lor \neg P$).
- **Contradição:** tabela-verdade é **sempre F** (ex.: $P \land \neg P$).
- **Contingência:** apresenta tanto V quanto F.
- **Formas equivalentes de escrever $P \to Q$ na FGV:** *"Se P, então Q"*; *"P implica Q"*; *"P é condição **suficiente** para Q"*; *"Q é condição **necessária** para P"*; *"Somente se Q, P"* (atenção: *"A somente se B"* = $A \to B$!); *"Quando P, Q"*.

### 1.2 Equivalências Lógicas e Negações (Recordistas Absolutas da FGV!)

| Operação | Fórmula Exata | Mnemônico / Exemplo Fiscal |
| :--- | :--- | :--- |
| **Contrapositiva** *(Equivalência 1 de $P \to Q$)* | $P \to Q \equiv \neg Q \to \neg P$ | *"Se há fraude, há multa"* $\equiv$ *"Se não há multa, não há fraude."* |
| **Disjuntiva** *(Equivalência 2 de $P \to Q$)* | $P \to Q \equiv \neg P \lor Q$ | **NEyMAr** (NEga a 1ª ou MAntém a 2ª): *"Não há fraude ou há multa."* |
| **Bicondicional** | $P \leftrightarrow Q \equiv (P \to Q) \land (Q \to P)$ | Condição necessária **e** suficiente. |
| **De Morgan (Negação do E)** | $\neg(P \land Q) \equiv \neg P \lor \neg Q$ | Nega tudo e troca **E** por **OU**. |
| **De Morgan (Negação do OU)** | $\neg(P \lor Q) \equiv \neg P \land \neg Q$ | Nega tudo e troca **OU** por **E**. |
| **Negação da Condicional** *(CAMPEÃ Nº 1!)* | $\neg(P \to Q) \equiv P \land \neg Q$ | **MANÉ** (**MA**ntém a 1ª **E** **NE**ga a 2ª!): *"Há fraude **e** não há multa."* **(JAMAIS vira outro "Se... então"!)** |
| **Negação da Bicondicional** | $\neg(P \leftrightarrow Q) \equiv P \underline{\lor} Q \equiv (P \land \neg Q) \lor (Q \land \neg P)$ | Troca "se e somente se" por "ou... ou...". |

### 1.3 Quantificadores (Todo / Algum / Nenhum) e Diagramas Lógicos

| Proposição Categórica | Representação / Sentido | **Negação Exata (FGV!)** | Armadilha Mortal! |
| :--- | :--- | :--- | :--- |
| **Todo A é B** ($\forall x, A(x) \to B(x)$) | Conjunto $A \subseteq B$ | **Algum A não é B** *(Pelo menos um / Existe A que não é B)* | **NUNCA** é *"Nenhum A é B"*! |
| **Nenhum A é B** ($\forall x, A(x) \to \neg B(x)$) | $A \cap B = \emptyset$ (disjuntos) | **Algum A é B** *(Pelo menos um A é B)* | **NUNCA** é *"Todo A é B"*! |
| **Algum A é B** ($\exists x, A(x) \land B(x)$) | $A \cap B \neq \emptyset$ | **Nenhum A é B** *(Todo A não é B)* | **NUNCA** é *"Algum A não é B"*! |
| **Algum A não é B** ($\exists x, A(x) \land \neg B(x)$) | Existe elemento em $A - B$ | **Todo A é B** | — |

### 1.4 Lógica de Argumentação, Verdades/Mentiras e Associação Lógica

- **Argumento Válido:** a conclusão decorre **necessariamente** das premissas (é impossível todas as premissas serem V e a conclusão ser F).
  - **Modus Ponens (Válido):** $P \to Q$ e $P$ $\implies Q$.
  - **Modus Tollens (Válido):** $P \to Q$ e $\neg Q$ $\implies \neg P$.
  - **Silogismo Disjuntivo (Válido):** $P \lor Q$ e $\neg P$ $\implies Q$.
  - **Falácias Clássicas (INVÁLIDOS!):** Afirmação do Consequente ($P \to Q$ e $Q \not\Rightarrow P$!) e Negação do Antecedente ($P \to Q$ e $\neg P \not\Rightarrow \neg Q$!).
- **Verdades e Mentiras:** procure **declarações contraditórias** (uma afirma $X$, outra afirma $\neg X$ → exatamente uma é V e outra é F!) ou teste hipóteses verificando consistência com a quantidade exata de mentirosos informada.
- **Associação / Correlação Lógica:** construa uma matriz (pessoas × cargos/estados/tribunais), marque `✓` e `✗` a partir das restrições diretas e elimine linhas/colunas por exclusão.

---

## 2. Análise Combinatória e Probabilidade

### 2.1 Árvore de Decisão da Análise Combinatória

1. **Princípio Fundamental da Contagem (PFC):** se uma tarefa ocorre em etapas independentes com $n_1, n_2, \dots, n_k$ escolhas, o total é $n_1 \times n_2 \times \dots \times n_k$.
2. **A ORDEM dos elementos escolhidos importa?**
   - **SIM (ordem importa → muda o resultado se trocar de posição):**
     - Usa **todos** os $n$ elementos? → **Permutação:**
       - Simples: $P_n = n!$
       - Com repetição ($a, b, \dots$ elementos idênticos): $P_n^{a,b,\dots} = \frac{n!}{a!\,b!\dots}$
       - Circular (mesa redonda): $PC_n = (n - 1)!$
     - Usa apenas $p < n$ elementos (cargos distintos: Presidente, Secretário)? → **Arranjo:** $A_{n,p} = \frac{n!}{(n - p)!}$.
   - **NÃO (ordem NÃO importa → comissões, equipes, sorteios simultâneos):**
     - **Combinação:** $C_{n,p} = \binom{n}{p} = \frac{n!}{p!(n - p)!}$.
3. **Truque FGV — Contagem Complementar:** Quando o enunciado pedir *"pelo menos um..."* ou *"não fiquem juntos..."*, calcule:
   $$\text{Desejados} = \text{Total sem restrição} - \text{Indesejados (todos juntos / nenhum)}$$

### 2.2 Probabilidade, Independência, Condicional e Teorema de Bayes

- **Definição Clássica:** $P(A) = \frac{\text{casos favoráveis}}{\text{casos possíveis}}$ ($0 \le P(A) \le 1$).
- **Complementar:** $P(A^c) = 1 - P(A)$ *(use sempre para "pelo menos um"!)*
- **União (Princípio da Inclusão-Exclusão):** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
  - Se **mutuamente exclusivos (disjuntos)**: $P(A \cap B) = 0$.
- **Eventos Independentes:** a ocorrência de um não altera a probabilidade do outro $\iff P(A \cap B) = P(A) \cdot P(B)$ (e $P(A|B) = P(A)$). *(Atenção: eventos mutuamente exclusivos com probabilidade positiva NUNCA são independentes!)*
- **Probabilidade Condicional:** probabilidade de $A$ **sabendo que $B$ ocorreu**:
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
- **Teorema de Bayes (Favorito em Problemas de Malha Fiscal / Auditoria!):**
  $$P(F \mid A) = \frac{P(A \mid F) \cdot P(F)}{P(A \mid F)\cdot P(F) + P(A \mid F^c)\cdot P(F^c)}$$
  > **Dica de Ouro:** Em provas, transforme o Teorema de Bayes em uma **tabela de 1.000 casos hipotéticos**! Evita erros com decimais e deixa a conta trivial em 30 segundos!

---

## 3. Estatística Descritiva e Inferencial

### 3.1 Medidas de Tendência Central e Assimetria

- **Média Aritmética ($\bar{x}$):** $\frac{1}{n}\sum x_i$ (ponderada: $\frac{\sum p_i x_i}{\sum p_i}$). **Sensível a valores extremos (*outliers*)!**
- **Mediana ($Md$):** valor central dos dados **ordenados** (se $n$ par, média dos dois centrais). **Robusta a *outliers*!**
- **Moda ($Mo$):** valor de maior frequência (pode ser amodal, unimodal, bimodal...).
- **Relação em Distribuições Assimétricas (Cobra-se MUITO na FGV!):**
  - **Simétrica (unimodal):** $\text{Média} = \text{Mediana} = \text{Moda}$.
  - **Assimétrica Positiva (cauda longa à direita — ex.: distribuição de renda/faturamento!):** $\mathbf{\text{Moda} < \text{Mediana} < \text{Média}}$ (a cauda direita puxa a média para cima!).
  - **Assimétrica Negativa (cauda longa à esquerda):** $\mathbf{\text{Média} < \text{Mediana} < \text{Moda}}$.

### 3.2 Medidas de Dispersão, Transformação Linear e Boxplot

- **Variância Populacional ($\sigma^2$) vs. Amostral ($s^2$):**
  $$\sigma^2 = \frac{\sum (x_i - \mu)^2}{N} \qquad \text{vs.} \qquad s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}$$
  *(Fórmula prática de cálculo rápido: $\sigma^2 = E(X^2) - [E(X)]^2$. O divisor $n - 1$ na variância amostral — correção de Bessel — torna $s^2$ um estimador **não viesado** de $\sigma^2$!)*
- **Desvio Padrão:** $\sigma = \sqrt{\sigma^2}$ ou $s = \sqrt{s^2}$ (mesma unidade original dos dados!).
- **Coeficiente de Variação ($CV$):** $CV = \frac{s}{\bar{x}}$ (ou em %). É **adimensional** — permite comparar a homogeneidade de conjuntos com médias ou unidades diferentes! Quanto **menor** o $CV$, **mais homogêneo** o conjunto.
- **Propriedades da Transformação Linear $Y = aX + b$ (CAMPEÃ FGV!):**
  - **Medidas de posição (Média, Mediana, Moda, Quartis):** sofrem **ambas** as operações $\implies \bar{Y} = a\bar{X} + b$.
  - **Desvio Padrão, Amplitude e IQR:** **ignoram a soma $b$**, multiplicam por $|a|$ $\implies DP(Y) = |a| \cdot DP(X)$.
  - **Variância:** **ignora a soma $b$**, multiplica por $a^2$ $\implies \text{Var}(Y) = a^2 \cdot \text{Var}(X)$.
- **Separatrizes, Quartis e Boxplot:**
  - $Q_1$ (25%), $Q_2 = \text{Mediana}$ (50%), $Q_3$ (75%).
  - **Amplitude Interquartílica:** $IQR = Q_3 - Q_1$ (contém os 50% centrais dos dados!).
  - **Outliers (critério de Tukey no Boxplot):** valores abaixo de $Q_1 - 1{,}5 \cdot IQR$ ou acima de $Q_3 + 1{,}5 \cdot IQR$.

### 3.3 Distribuições de Probabilidade (Discretas e Contínuas)

| Distribuição | Tipo | Parâmetros | Fórmula / Densidade | Esperança $E(X)$ | Variância $Var(X)$ | Quando Usar |
| :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| **Bernoulli** | Discreta | $p$ | $P(1)=p,\; P(0)=1-p$ | $p$ | $p(1-p)$ | 1 único ensaio (sucesso/fracasso). |
| **Binomial** | Discreta | $n, p$ | $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | $n$ ensaios independentes com prob. constante $p$. |
| **Poisson** | Discreta | $\lambda > 0$ | $P(X=k) = \frac{e^{-\lambda}\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | Contagem de eventos raros por unidade de tempo/espaço. |
| **Uniforme** | Contínua | $[a, b]$ | $f(x) = \frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | Probabilidade igual em qualquer subintervalo de mesmo comprimento. |
| **Normal** | Contínua | $\mu, \sigma^2$ | Padronize: $Z = \frac{X - \mu}{\sigma} \sim N(0,1)$ | $\mu$ | $\sigma^2$ | Regra empírica: $\pm 1\sigma \approx 68{,}3\%$; $\pm 2\sigma \approx 95{,}4\%$ ($\pm 1{,}96\sigma = 95\%$); $\pm 3\sigma \approx 99{,}7\%$. |

### 3.4 Amostragem, Intervalo de Confiança, Testes de Hipótese e Regressão

- **Técnicas de Amostragem Probabilística:**
  - **Aleatória Simples (AAS):** todos têm a mesma probabilidade de seleção.
  - **Sistemática:** escolhe ponto inicial aleatório e seleciona a cada $k = N/n$ elementos.
  - **Estratificada:** divide a população em estratos **homogêneos internamente** (e heterogêneos entre si — ex.: Simples, Presumido, Real) e sorteia **dentro de TODOS os estratos**.
  - **Por Conglomerados:** divide em blocos/conglomerados **heterogêneos internamente** (ex.: bairros/municípios), sorteia **alguns conglomerados** e analisa seus elementos.
- **Teorema Central do Limite (TCL):** para $n$ grande (em geral $n \ge 30$), a distribuição da **média amostral** $\bar{X}$ aproxima-se de uma Normal $N\!\left(\mu, \frac{\sigma^2}{n}\right)$, mesmo que a população original não seja Normal! Erro padrão: $EP = \frac{\sigma}{\sqrt{n}}$.
- **Intervalo de Confiança para a Média ($\sigma$ conhecido):**
  $$IC = \bar{x} \pm z_{\alpha/2} \cdot \frac{\sigma}{\sqrt{n}}$$
  *(Para 95%: $z = 1{,}96$; para 90%: $z = 1{,}645$; para 99%: $z = 2{,}576$. Se $\sigma$ desconhecido e $n$ pequeno, usa-se a distribuição **t de Student** com $n-1$ graus de liberdade! Para **reduzir a margem de erro à metade**, é preciso **quadruplicar** o tamanho da amostra $n$!)*
- **Testes de Hipótese:**

| Decisão \ Realidade | **$H_0$ é Verdadeira** | **$H_0$ é Falsa** |
| :--- | :---: | :---: |
| **Rejeitar $H_0$** | **Erro Tipo I ($\alpha$ — Nível de Significância)** | **Acerto — Poder do Teste ($1 - \beta$)** |
| **Não Rejeitar $H_0$** | **Acerto — Nível de Confiança ($1 - \alpha$)** | **Erro Tipo II ($\beta$)** |

  - **Regra do p-valor:** se **$\text{p-valor} < \alpha$**, **rejeita-se $H_0$** (resultado estatisticamente significativo!). Se $\text{p-valor} \ge \alpha$, não há evidência suficiente para rejeitar $H_0$.
- **Correlação de Pearson ($r$) e Regressão Linear Simples ($\hat{Y} = \beta_0 + \beta_1 X$):**
  - $-1 \le r \le 1$: mede direção e força da associação **linear** ($r = 0$ indica ausência de correlação *linear*, mas pode haver relação quadrática/não linear! E **correlação não implica causalidade**!).
  - Inclinação por Mínimos Quadrados (MQO): $\beta_1 = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$; intercepto: $\beta_0 = \bar{y} - \beta_1 \bar{x}$.
  - **Resíduo:** $e_i = Y_i - \hat{Y}_i$ (observado menos previsto).
  - **Coeficiente de Determinação ($R^2$):** na regressão linear simples, **$R^2 = r^2$**, indicando a proporção da variância de $Y$ explicada linearmente por $X$.

### 3.5 Exponencial, Estimação, Poder do Teste, Regressão Múltipla e Logística

- **Distribuição Exponencial (tempo entre eventos de Poisson):** $f(x)=\lambda e^{-\lambda x}$, $x \ge 0$; $E(X)=\frac{1}{\lambda}$; $Var(X)=\frac{1}{\lambda^2}$; $P(X \le x)=1-e^{-\lambda x}$ e $P(X>x)=e^{-\lambda x}$. É **sem memória**: $P(X>s+t \mid X>s)=P(X>t)$.
  - *Exemplo:* chegam em média 2 cargas por hora. $P(\text{espera} > 0{,}5\text{ h}) = e^{-2 \times 0{,}5} = e^{-1} \approx 36{,}8\%$; tempo médio entre chegadas $= 1/2$ h.
- **Estimação pontual:** estimador é a **fórmula** (variável aleatória); estimativa é o **valor** obtido. Boas propriedades: **não viesado** ($E(\hat\theta)=\theta$), **eficiente** (menor variância) e **consistente** (converge ao parâmetro quando $n$ cresce). $EQM = Var(\hat\theta) + \text{viés}^2$.
- **IC para proporção:** $\hat p \pm z\sqrt{\frac{\hat p(1-\hat p)}{n}}$. **Tamanho da amostra** com margem $e$: $n=\frac{z^2\,p(1-p)}{e^2}$; sem informação prévia, use $p=0{,}5$ (pior caso). *Exemplo:* 95% e margem de 5 p.p.: $n = \frac{1{,}96^2 \times 0{,}25}{0{,}05^2} = 384{,}16 \Rightarrow \mathbf{385}$ (arredonde para cima).
- **Leitura correta do IC de 95%:** repetindo a amostragem, cerca de 95% dos intervalos assim construídos conteriam o parâmetro. O parâmetro é fixo; não se diz que ele "varia" dentro do intervalo.
- **p-valor:** probabilidade, **supondo $H_0$ verdadeira**, de obter estatística tão ou mais extrema que a observada. **Não** é a probabilidade de $H_0$ ser verdadeira. Teste bilateral ($H_1: \mu \ne \mu_0$) soma as duas caudas; unilateral ($>$ ou $<$) usa uma.
- **Poder ($1-\beta$)** aumenta com: $n$ maior, **efeito real maior**, $\sigma$ menor, $\alpha$ maior. *Exemplo:* $H_0:\mu=500$ contra $H_1:\mu>500$, $\sigma=16$, $n=64$ ($EP=2$), $\alpha=5\%$ ($z=1{,}645$). Se a média real é 505, poder $=P\!\left(Z>1{,}645-\frac{5}{2}\right)=P(Z>-0{,}855)\approx 80{,}4\%$.
- **Regressão linear múltipla:** $\hat Y=\beta_0+\beta_1X_1+\dots+\beta_kX_k$; $\beta_j$ é a variação média de $Y$ por unidade de $X_j$, **mantidas as demais constantes**. O $R^2$ **nunca diminui** ao incluir variável; por isso se usa $R^2_{aj}=1-(1-R^2)\frac{n-1}{n-k-1}$. **Teste F** avalia o modelo em conjunto; **teste t**, cada coeficiente. **Multicolinearidade** (preditoras muito correlacionadas) infla os erros-padrão (diagnóstico: VIF). Categoria com $m$ níveis exige $m-1$ variáveis *dummy*.
- **Pressupostos do modelo linear:** linearidade, erros independentes, variância constante (**homocedasticidade**) e, para inferência em amostra pequena, erros normais. **Predição:** evite extrapolar para fora da faixa observada de $X$.
- **Regressão logística (resposta binária):** $\ln\!\left(\frac{p}{1-p}\right)=\beta_0+\beta_1X \iff p=\frac{1}{1+e^{-(\beta_0+\beta_1X)}}$, estimada por **máxima verossimilhança** (não por MQO). $e^{\beta_1}$ é a **razão de chances** (*odds ratio*) por unidade de $X$.
  - *Exemplo:* logito $=-3+0{,}5X$. Para $X=8$: logito $=1$ e $p=\frac{1}{1+e^{-1}}\approx 73{,}1\%$. Cada unidade de $X$ multiplica as **chances** (não a probabilidade) por $e^{0{,}5}\approx 1{,}65$.
  - **Predição × classificação:** o modelo **prediz a probabilidade**; a **classe** surge ao comparar com um limiar (ex.: 0,5). Baixar o limiar aumenta (ou mantém) o Recall e gera mais falsos positivos.

### 3.6 Séries Temporais: Tendência, Sazonalidade e Previsão

- **Componentes:** **tendência** (T, direção de longo prazo), **sazonalidade** (S, padrão que se repete em **período fixo** de até um ano, como o pico de dezembro), **ciclo** (C, ondas de duração **variável**, ligadas à economia) e **irregular** (I, ruído).
- **Modelo aditivo** $Y=T+S+I$: amplitude sazonal constante. **Multiplicativo** $Y=T\times S\times I$: amplitude cresce com o nível da série (o logaritmo o torna aditivo).
- **Previsão:** **média móvel** (média dos últimos $k$ valores: 120, 132, 126 → 126; $k$ maior suaviza mais e reage mais devagar); **suavização exponencial** $F_{t+1}=\alpha Y_t+(1-\alpha)F_t$ ($\alpha$ próximo de 1 reage mais ao dado recente); **Holt** acrescenta tendência e **Holt-Winters**, tendência e sazonalidade; **ARIMA(p, d, q)** combina autorregressão, diferenciação e médias móveis.
  - *Exemplo:* $\alpha=0{,}3$, observado 200, previsto 180 → próxima previsão $=0{,}3(200)+0{,}7(180)=186$.
- **Índice sazonal:** no modelo multiplicativo, índice 1,20 em dezembro = 20% acima da tendência. Valor **dessazonalizado** = observado ÷ índice (600 ÷ 1,20 = 500).
- **Estacionariedade:** média e variância constantes no tempo; a **diferenciação** ($Y_t-Y_{t-1}$) remove tendência.
- **Validação:** separe treino e teste **em ordem cronológica** (nunca embaralhe). Erros: **MAE**, **RMSE** (penaliza mais os erros grandes) e **MAPE** (percentual).

---

## 4. Raciocínio Matemático Essencial (Itens 1.2 a 1.12 do Edital)

### 4.1 Números, Porcentagem, Juros e Proporcionalidade

- **Fatores de variação:** aumento de $i$ → $\times(1+i)$; desconto → $\times(1-i)$. Variações sucessivas se **multiplicam**: $+20\%$ e depois $-20\%$ = $1{,}2 \times 0{,}8 = 0{,}96$ → **queda de 4%**. Para voltar ao valor após queda de 20%, é preciso subir **25%** ($1/0{,}8$).
- **Ponto percentual × percentual:** alíquota de 10% para 12% subiu **2 p.p.** ou **20%**.
- **Juros simples:** $M=C(1+in)$. **Compostos:** $M=C(1+i)^n$. *Exemplo:* R\$ 10.000 a 2% a.m. por 3 meses: simples = 10.600,00; compostos = 10.612,08. Compostos superam os simples só para $n>1$; em $n=1$ são iguais, e para $0<n<1$ os simples são maiores.
- **Proporção direta:** $y=kx$ (razão constante). **Inversa:** $xy=k$ (produto constante). **Regra de três composta:** 6 auditores analisam 120 processos em 10 dias; 8 auditores, 200 processos: $10 \times \frac{200}{120} \times \frac{6}{8} = 12{,}5$ dias (processos: direta; auditores: inversa).
- **Divisão proporcional:** 900 em partes diretamente proporcionais a 2, 3 e 4 → $k=100$ → 200, 300, 400. Inversamente a 2 e 3: proporcional a $\frac12$ e $\frac13$, isto é, a 3 e 2.
- **Inteiros:** MMC para **coincidências periódicas** (plantões a cada 6 e 8 dias coincidem a cada 24); MDC para **dividir em partes iguais máximas**. Dízima: $0{,}333\ldots=\frac13$; $\sqrt2$ e $\pi$ são irracionais.

### 4.2 Conjuntos, Sequências, Calendário e Orientação

- **Inclusão-exclusão:** $n(A\cup B)=n(A)+n(B)-n(A\cap B)$; com três: $n(A)+n(B)+n(C)-n(A\cap B)-n(A\cap C)-n(B\cap C)+n(A\cap B\cap C)$. Preencha o diagrama **do centro para fora**. Conjunto com $n$ elementos tem $2^n$ subconjuntos.
- **Predicados:** *"x é maior que 5"* é sentença aberta; vira proposição ao atribuir valor a $x$ ou ao quantificar (*"existe x..."*). A ordem importa: *"para todo x existe y"* ≠ *"existe y para todo x"*.
- **PA:** $a_n=a_1+(n-1)r$; soma $\frac{(a_1+a_n)n}{2}$. **PG:** $a_n=a_1q^{n-1}$; soma $a_1\frac{q^n-1}{q-1}$; infinita com $|q|<1$: $\frac{a_1}{1-q}$. **Sequência cíclica:** use o **resto** da divisão pela extensão do ciclo.
- **Calendário:** dias da semana repetem a cada 7 (100 dias após segunda: $100=7\times14+2$ → **quarta**). Ano comum avança 1 dia da semana; bissexto, 2, se o intervalo contiver 29 de fevereiro. Bissexto: divisível por 4, exceto os de século não divisíveis por 400.
- **Orientação:** norte → leste → sul → oeste no sentido horário; giro de 90° à direita segue essa ordem. Desenhe o trajeto e some os deslocamentos por eixo.

### 4.3 Unidades, Geometria, Plano Cartesiano e Matrizes

- **Unidades:** comprimento ×10, área ×100, volume ×1.000 por degrau. $1\text{ m}^3=1.000$ L; $1\text{ dm}^3=1$ L; $1\text{ ha}=10.000\text{ m}^2$; $1\text{ t}=1.000$ kg. **Tempo é sexagesimal:** 2,35 h = 2 h **21 min** (0,35 × 60), não 2 h 35 min.
- **Ângulos e polígonos:** triângulo soma 180°; ângulo externo = soma dos dois internos não adjacentes; soma interna do polígono $=(n-2)180°$; diagonais $=\frac{n(n-3)}{2}$. Desigualdade triangular: cada lado é menor que a soma dos outros dois.
- **Pitágoras:** $a^2=b^2+c^2$ (3-4-5; 5-12-13). **Semelhança de razão $k$:** comprimentos e perímetros ×$k$, **áreas ×$k^2$, volumes ×$k^3$**.
- **Áreas:** triângulo $\frac{bh}{2}$; equilátero $\frac{\ell^2\sqrt3}{4}$; trapézio $\frac{(B+b)h}{2}$; losango $\frac{Dd}{2}$; círculo $\pi r^2$ (perímetro $2\pi r$). **Volumes:** paralelepípedo $abc$; cilindro $\pi r^2h$; cone e pirâmide $\frac13 A_b h$; esfera $\frac43\pi r^3$.
- **Plano cartesiano:** distância $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$; ponto médio = média das coordenadas; inclinação $m=\frac{y_2-y_1}{x_2-x_1}$. *Exemplo:* de (1, 2) a (4, 6): $d=\sqrt{9+16}=5$. **Distância por ruas em malha ortogonal:** $|x_2-x_1|+|y_2-y_1|=7$.
- **Matrizes:** o produto $A_{m\times n}B_{n\times p}$ resulta $m\times p$ e em geral $AB\ne BA$; $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$; a matriz tem inversa se, e só se, $\det\ne0$.
- **Leitura de gráficos e tabelas:** confira unidade, escala, base do percentual (100% **de quê?**) e se o eixo começa em zero. Percentuais de grupos de tamanhos diferentes **não se somam nem se tiram em média simples**: pondere.

---

## 5. Bateria de 15 Questões Quantitativas Estilo FGV (100% Conferidas!)

### Questão 1 (`rlm-01`) — Equivalências da Condicional | Dificuldade: Média
Considere a afirmação:
> *"Se o importador subfaturar a mercadoria, então a Receita Federal aplicará a pena de perdimento."*

Uma proposição **logicamente equivalente** à afirmação acima é:

- **A)** Se o importador não subfaturar a mercadoria, então a Receita Federal não aplicará a pena de perdimento.
- **B)** Se a Receita Federal aplicar a pena de perdimento, então o importador subfaturou a mercadoria.
- **C)** O importador não subfatura a mercadoria e a Receita Federal não aplica a pena de perdimento.
- **D)** O importador subfatura a mercadoria e a Receita Federal não aplica a pena de perdimento.
- **E)** O importador não subfatura a mercadoria ou a Receita Federal aplica a pena de perdimento.

> **Gabarito: E**
> - Seja $P =$ *"o importador subfaturar a mercadoria"* e $Q =$ *"a RFB aplicará a pena de perdimento"*. Temos $P \to Q$.
> - As duas equivalências clássicas de $P \to Q$ são: (1) Contrapositiva: $\neg Q \to \neg P$; e (2) Disjuntiva (NEyMAr): $\neg P \lor Q$.
> - **A) Incorreta:** $\neg P \to \neg Q$ (inversa — falácia!).
> - **B) Incorreta:** $Q \to P$ (recíproca — falácia!).
> - **C) Incorreta:** $\neg P \land \neg Q$ não é equivalente.
> - **D) Incorreta:** $P \land \neg Q$ é a **negação** de $P \to Q$, não a equivalência!
> - **E) Correta:** $\neg P \lor Q$ (*"não subfatura **ou** aplica a pena de perdimento"* — verificado por tabela-verdade!).

---

### Questão 2 (`rlm-02`) — Negação de Condicional e De Morgan | Dificuldade: Média
Assinale a opção que apresenta a **negação lógica** da proposição:
> *"Se a empresa omitiu receitas, então o auditor lavrou o auto de infração e comunicou o Ministério Público."*

- **A)** Se a empresa não omitiu receitas, então o auditor não lavrou o auto de infração ou não comunicou o Ministério Público.
- **B)** A empresa omitiu receitas e o auditor não lavrou o auto de infração ou não comunicou o Ministério Público.
- **C)** A empresa omitiu receitas e o auditor não lavrou o auto de infração e não comunicou o Ministério Público.
- **D)** A empresa não omitiu receitas ou o auditor lavrou o auto de infração e comunicou o Ministério Público.
- **E)** Se o auditor não lavrou o auto de infração, então a empresa não omitiu receitas.

> **Gabarito: B**
> - Estrutura: $P \to (Q \land R)$.
> - Passo 1 — Negação da condicional (MANÉ): $\neg[P \to (Q \land R)] \equiv P \land \neg(Q \land R)$.
> - Passo 2 — Lei de De Morgan em $\neg(Q \land R)$: $\neg Q \lor \neg R$.
> - Resultado exato: $P \land (\neg Q \lor \neg R)$ → *"A empresa omitiu receitas **e** o auditor não lavrou o auto de infração **ou** não comunicou o Ministério Público."*
> - **B) Correta.** **A)** e **E)** tentam negar condicional usando outra condicional (erro clássico!); **C)** esqueceu De Morgan (manteve **e** em vez de **ou**); **D)** escreveu a equivalência disjuntiva, não a negação.

---

### Questão 3 (`rlm-03`) — Negação de Quantificadores e Diagramas Lógicos | Dificuldade: Média
Considere verdadeiras as premissas:
- **I.** *"Todo Auditor-Fiscal aprovado domina Direito Tributário."*
- **II.** *"Algum candidato que domina Direito Tributário é economista."*

Com base exclusivamente nas premissas e nas regras de negação lógica, assinale a alternativa **correta**.

- **A)** A negação da premissa I é *"Nenhum Auditor-Fiscal aprovado domina Direito Tributário"*.
- **B)** Deduz-se necessariamente das premissas I e II que pelo menos um Auditor-Fiscal aprovado é também economista.
- **C)** A negação da premissa II é *"Algum candidato que domina Direito Tributário não é economista"*.
- **D)** Deduz-se necessariamente que todo economista domina Direito Tributário.
- **E)** A negação da premissa I é *"Existe pelo menos um Auditor-Fiscal aprovado que não domina Direito Tributário"*.

> **Gabarito: E**
> - **A) Incorreta:** A negação de *Todo A é B* é *Algum A não é B*, nunca *Nenhum A é B*.
> - **B) Incorreta:** Pelos diagramas de Venn, o conjunto dos Auditores aprovados ($A$) está dentro de Tributário ($T$), e Economistas ($E$) intersecta $T$ — mas $E$ pode intersectar $T$ totalmente **fora** de $A$! Logo, não se deduz necessariamente.
> - **C) Incorreta:** A negação de *"Algum X é Y"* é *"Nenhum X é Y"*.
> - **D) Incorreta:** *"Algum T é E"* não implica *"Todo E é T"*.
> - **E) Correta:** $\neg(\forall x, A(x) \to T(x)) \equiv \exists x, A(x) \land \neg T(x)$ (*"Existe pelo menos um Auditor-Fiscal aprovado que não domina Direito Tributário"*).

---

### Questão 4 (`rlm-04`) — Lógica de Argumentação e Verdades/Mentiras | Dificuldade: Difícil
Três contribuintes — Alice, Bruno e Carlos — são suspeitos de uma irregularidade aduaneira cometida por **exatamente um** deles. Em depoimento, fazem as seguintes declarações:
- **Alice:** *"Eu não cometi a irregularidade."*
- **Bruno:** *"Carlos cometeu a irregularidade."*
- **Carlos:** *"Bruno está mentindo."*

Sabe-se que **exatamente uma** das três declarações é **verdadeira** (e as outras duas são falsas). Quem cometeu a irregularidade e quem falou a verdade?

- **A)** Cometeu: Alice; Falou a verdade: Carlos.
- **B)** Cometeu: Bruno; Falou a verdade: Alice.
- **C)** Cometeu: Carlos; Falou a verdade: Bruno.
- **D)** Cometeu: Alice; Falou a verdade: Bruno.
- **E)** Cometeu: Carlos; Falou a verdade: Alice.

> **Gabarito: A**
> - **Resolução cirúrgica pelo método da contradição:**
>   1. Observe que **Bruno** e **Carlos** contradizem-se diretamente (*"Carlos cometeu"* vs. *"Bruno está mentindo"*). Logo, entre Bruno e Carlos, há **exatamente 1 verdade e 1 mentira**!
>   2. Como existe **apenas 1 verdade no total** entre os três, **Alice obrigatoriamente MENTE!**
>   3. Se Alice mente ao dizer *"Eu não cometi"*, então **Alice cometeu a irregularidade!**
>   4. Como apenas um cometeu, Carlos é inocente → logo **Bruno MENTE** (*"Carlos cometeu"*) → portanto **Carlos FALOU A VERDADE** (*"Bruno está mentindo"*)!
> - **Conferência:** Alice = F, Bruno = F, Carlos = V (exatamente 1 verdade!). **A) Correta!**

---

### Questão 5 (`rlm-05`) — Análise Combinatória: Comissões com Restrição | Dificuldade: Média
Uma delegacia da Receita Federal dispõe de **6 auditores especialistas em Tributário** e **4 auditores especialistas em Aduaneiro**. Deseja-se formar uma comissão de fiscalização de **5 membros** que contenha **pelo menos 3 especialistas em Tributário**. De quantas maneiras distintas essa comissão pode ser formada?

- **A)** 120
- **B)** 156
- **C)** 180
- **D)** 186
- **E)** 252

> **Gabarito: D**
> - Como a ordem dos membros na comissão não importa, usamos **Combinação** ($C_{n,p}$), somando os 3 casos mutuamente exclusivos ("pelo menos 3 de Tributário"):
>   - **Caso 1 (3 Tributário e 2 Aduaneiro):** $\binom{6}{3}\cdot\binom{4}{2} = 20 \times 6 = 120$
>   - **Caso 2 (4 Tributário e 1 Aduaneiro):** $\binom{6}{4}\cdot\binom{4}{1} = 15 \times 4 = 60$
>   - **Caso 3 (5 Tributário e 0 Aduaneiro):** $\binom{6}{5}\cdot\binom{4}{0} = 6 \times 1 = 6$
>   - **Total (verificado em Python):** $120 + 60 + 6 = \mathbf{186}$.
> - **D) Correta.** *(Conferência complementar: $\binom{10}{5} = 252$; casos proibidos: 2T3A = $15 \times 4 = 60$, 1T4A = $6 \times 1 = 6$; $252 - 66 = 186$!)*

---

### Questão 6 (`rlm-06`) — Análise Combinatória: Anagramas com Repetição e Restrição | Dificuldade: Difícil
Quantos anagramas distintos da palavra **RECEITA** possuem as **duas letras E separadas** (isto é, não adjacentes)?

- **A)** 720
- **B)** 1.440
- **C)** 1.800
- **D)** 2.520
- **E)** 3.600

> **Gabarito: C**
> - **Resolução pela Estratégia Complementar (verificada em Python):**
>   1. **Total de anagramas de RECEITA:** 7 letras, com a letra **E** repetida 2 vezes:
>      $$P_7^2 = \frac{7!}{2!} = \frac{5040}{2} = 2.520$$
>   2. **Anagramas indesejados (as duas letras E JUNTAS):** trate o bloco `[EE]` como uma única letra → permutamos 6 elementos distintos (`[EE], R, C, I, T, A`):
>      $$P_6 = 6! = 720$$
>   3. **Anagramas com os dois E SEPARADOS:**
>      $$2.520 - 720 = \mathbf{1.800}$$
> - **C) Correta.** **A)** calculou juntas; **D)** calculou o total sem restrição.

---

### Questão 7 (`rlm-07`) — Probabilidade Condicional e Teorema de Bayes (Malha Fiscal!) | Dificuldade: Difícil
Em uma malha fiscal, sabe-se que **5%** das declarações analisadas contêm fraude real. Um algoritmo de triagem aciona alerta em **90%** das declarações realmente fraudulentas, mas também gera falso alerta em **10%** das declarações legítimas.

Escolhida ao acaso uma declaração que **recebeu alerta do algoritmo**, qual é a probabilidade exata (em fração irredutível e percentual aproximado) de ela conter **fraude real**?

- **A)** $\frac{9}{10}$ (90,0%)
- **B)** $\frac{1}{2}$ (50,0%)
- **C)** $\frac{1}{20}$ (5,0%)
- **D)** $\frac{9}{28}$ (aprox. 32,14%)
- **E)** $\frac{9}{20}$ (45,0%)

> **Gabarito: D**
> - **Método Rápido da Tabela de 1.000 Declarações (e Bayes — verificado em Python):**
>   - **50 fraudes reais** (5% de 1.000): $90\% \times 50 = \mathbf{45}$ recebem alerta!
>   - **950 legítimas** (95% de 1.000): $10\% \times 950 = \mathbf{95}$ recebem falso alerta!
>   - **Total de alertas:** $45 + 95 = \mathbf{140}$.
>   - **Teorema de Bayes:**
>     $$P(F \mid A) = \frac{0{,}05 \times 0{,}90}{0{,}05 \times 0{,}90 + 0{,}95 \times 0{,}10} = \frac{0{,}045}{0{,}045 + 0{,}095} = \frac{45}{140} = \mathbf{\frac{9}{28}} \approx \mathbf{32{,}14\%}$$
> - **D) Correta.** *(Lição de prova: mesmo com 90% de sensibilidade, quando o evento é raro — 5% —, a maioria dos alertas ainda são falsos positivos!)*

---

### Questão 8 (`rlm-08`) — Probabilidade de Eventos Independentes | Dificuldade: Média
Dois sistemas autônomos de auditoria aduaneira atuam de forma **estatisticamente independente**. O Sistema A detecta determinada irregularidade com probabilidade **0,70**, e o Sistema B detecta a mesma irregularidade com probabilidade **0,60**. Qual é a probabilidade de a irregularidade ser detectada por **pelo menos um** dos dois sistemas?

- **A)** 0,42
- **B)** 0,65
- **C)** 0,88
- **D)** 0,92
- **E)** 1,30

> **Gabarito: C**
> - **Resolução via Probabilidade Complementar (verificada em Python):**
>   - $P(\text{A não detecta}) = 1 - 0{,}70 = 0{,}30$; $P(\text{B não detecta}) = 1 - 0{,}60 = 0{,}40$.
>   - Por independência: $P(\text{nenhum detecta}) = 0{,}30 \times 0{,}40 = 0{,}12$.
>   - $P(\text{pelo menos um}) = 1 - 0{,}12 = \mathbf{0{,}88}$ (ou pela união: $0{,}70 + 0{,}60 - 0{,}70 \times 0{,}60 = 1{,}30 - 0{,}42 = 0{,}88$).
> - **C) Correta.** **A)** calculou ambos detectarem ($0{,}42$); **E)** somou ignorando a interseção (probabilidade nunca pode exceder 1!).

---

### Questão 9 (`rlm-09`) — Estatística Descritiva e Transformação Linear ($Y = aX + b$) | Dificuldade: Média
Considere a amostra de 5 autuações (em milhares de reais): $X = \{10, 12, 12, 16, 20\}$.
Aplica-se uma correção linear dada por **$Y = 1{,}5X + 5$** a todos os valores.

Assinale a alternativa que apresenta corretamente a **média**, a **mediana**, a **variância amostral** e o **desvio padrão amostral** da nova variável **$Y$**.

- **A)** Média = 26; Mediana = 23; Variância = 36; Desvio Padrão = 6.
- **B)** Média = 26; Mediana = 23; Variância = 29; Desvio Padrão = 11.
- **C)** Média = 21; Mediana = 18; Variância = 36; Desvio Padrão = 6.
- **D)** Média = 26; Mediana = 23; Variância = 24; Desvio Padrão = 6.
- **E)** Média = 26; Mediana = 23; Variância = 41; Desvio Padrão = 6.

> **Gabarito: A**
> - **Passo 1 — Estatísticas de $X = \{10, 12, 12, 16, 20\}$ (verificado em Python):**
>   - $\bar{X} = \frac{10 + 12 + 12 + 16 + 20}{5} = \frac{70}{5} = 14$.
>   - $\text{Mediana}(X) = 12$ (3º elemento ordenado); $\text{Moda}(X) = 12$.
>   - Desvios $(x_i - 14)$: $-4, -2, -2, +2, +6$ → quadrados: $16 + 4 + 4 + 4 + 36 = 64$.
>   - **Variância amostral ($\div (n-1) = 4$):** $s_X^2 = \frac{64}{4} = 16 \implies s_X = \sqrt{16} = 4$.
> - **Passo 2 — Propriedades de $Y = 1{,}5X + 5$:**
>   - $\bar{Y} = 1{,}5(14) + 5 = 21 + 5 = \mathbf{26}$.
>   - $\text{Mediana}(Y) = 1{,}5(12) + 5 = 18 + 5 = \mathbf{23}$.
>   - $s_Y = |1{,}5| \cdot s_X = 1{,}5 \times 4 = \mathbf{6}$ *(a constante $+5$ NÃO afeta dispersão!)*.
>   - $s_Y^2 = (1{,}5)^2 \cdot s_X^2 = 2{,}25 \times 16 = \mathbf{36}$.
> - **A) Correta!** **B)** e **E)** somaram $+5$ na variância/desvio padrão (erro clássico!); **C)** esqueceu o $+5$ na média/mediana; **D)** multiplicou variância por $1{,}5$ em vez de $1{,}5^2$.

---

### Questão 10 (`rlm-10`) — Coeficiente de Variação e Assimetria | Dificuldade: Média
Em um levantamento de produtividade aduaneira, o **Grupo A** apresentou tempo médio de despacho de **50 horas** com desvio padrão de **10 horas**; já o **Grupo B** apresentou tempo médio de **200 horas** com desvio padrão de **30 horas**. Além disso, sabe-se que a distribuição de faturamento dos contribuintes do país possui forte **assimetria positiva (à direita)**.

Com base nesses dados, assinale a alternativa **correta**.

- **A)** O Grupo A é mais homogêneo que o Grupo B, pois seu desvio padrão absoluto (10h) é menor que o de B (30h), o que basta para comparar os grupos.
- **B)** Na distribuição com assimetria positiva, a Média é obrigatoriamente menor que a Mediana e menor que a Moda.
- **C)** Ambos os grupos possuem exatamente a mesma dispersão relativa.
- **D)** O Grupo B é mais homogêneo (CV de 15% contra 20%), e na assimetria positiva espera-se Moda < Mediana < Média.
- **E)** O Coeficiente de Variação do Grupo B é de 25%, indicando maior dispersão relativa que o Grupo A.

> **Gabarito: D**
> - **Cálculos verificados em Python:**
>   - $CV_A = \frac{10}{50} = 0{,}20 = \mathbf{20\%}$.
>   - $CV_B = \frac{30}{200} = 0{,}15 = \mathbf{15\%}$.
>   - Como $CV_B < CV_A$, o **Grupo B é mais homogêneo** (menor dispersão relativa), mesmo tendo desvio padrão absoluto maior!
>   - Em distribuição unimodal com **assimetria positiva (cauda longa à direita)**, os valores extremos altos puxam a média para a direita: $\text{Moda} < \text{Mediana} < \text{Média}$.
> - **D) Correta.**

---

### Questão 11 (`rlm-11`) — Distribuição Binomial | Dificuldade: Média
Sabe-se que **20%** das declarações de determinado segmento apresentam inconsistência cadastral. Selecionando-se ao acaso e de forma independente **4 declarações**, qual é a probabilidade de que **exatamente 2** apresentem inconsistência?

- **A)** 12,80%
- **B)** 15,36%
- **C)** 20,00%
- **D)** 25,60%
- **E)** 40,96%

> **Gabarito: B**
> - Modelo Binomial com $n = 4$, $p = 0{,}2$, $1 - p = 0{,}8$ e $k = 2$:
>   $$P(X = 2) = \binom{4}{2} \cdot (0{,}2)^2 \cdot (0{,}8)^2 = 6 \times 0{,}04 \times 0{,}64 = 6 \times 0{,}0256 = \mathbf{0{,}1536} = \mathbf{15{,}36\%}$$
> - *(Verificado em Python! Note que 40,96% é $0{,}8^4 = P(X=0)$ — distrator para quem erra a fórmula.)*
> - **B) Correta.**

---

### Questão 12 (`rlm-12`) — Distribuição de Poisson | Dificuldade: Difícil
O número de infrações aduaneiras graves registradas por dia em determinado porto segue uma **distribuição de Poisson** com taxa média de **$\lambda = 2$ infrações por dia**. Adotando $e^{-2} \approx 0{,}1353$, qual é a probabilidade de ocorrerem **no máximo 1 infração** em um dia escolhido ao acaso?

- **A)** 13,53%
- **B)** 27,06%
- **C)** 40,59%
- **D)** 59,41%
- **E)** 67,65%

> **Gabarito: C**
> - "No máximo 1 infração" significa $X \le 1$, ou seja, $P(X = 0) + P(X = 1)$:
>   - $P(X = 0) = \frac{e^{-2}\cdot 2^0}{0!} = e^{-2}$
>   - $P(X = 1) = \frac{e^{-2}\cdot 2^1}{1!} = 2e^{-2}$
>   - $P(X \le 1) = 3 \cdot e^{-2} \approx 3 \times 0{,}1353 = \mathbf{0{,}4059} = \mathbf{40{,}59\%}$ *(exato em Python: $40{,}60\%$)*.
> - **C) Correta.** **A)** calculou só $P(X=0)$; **B)** calculou só $P(X=1)$; **D)** calculou o complementar $P(X \ge 2) = 59{,}41\%$.

---

### Questão 13 (`rlm-13`) — Distribuição Normal (Z-score) | Dificuldade: Média
O tempo total de desembaraço de cargas em canal amarelo segue uma **distribuição Normal** com média **$\mu = 40$ horas** e desvio padrão **$\sigma = 8$ horas**. Sabendo que, para a Normal Padrão $Z \sim N(0, 1)$, $P(0 \le Z \le 1{,}5) = 0{,}4332$, qual é a probabilidade de uma carga escolhida ao acaso levar **mais de 52 horas** para ser desembaraçada?

- **A)** 43,32%
- **B)** 6,68%
- **C)** 93,32%
- **D)** 13,36%
- **E)** 3,34%

> **Gabarito: B**
> - **Padronização (verificada em Python):**
>   $$Z = \frac{X - \mu}{\sigma} = \frac{52 - 40}{8} = \frac{12}{8} = \mathbf{1{,}5}$$
> - Como a curva Normal é simétrica em torno de $Z = 0$, toda a metade direita soma $0{,}5000$:
>   $$P(Z > 1{,}5) = 0{,}5000 - P(0 \le Z \le 1{,}5) = 0{,}5000 - 0{,}4332 = \mathbf{0{,}0668} = \mathbf{6{,}68\%}$$
> - **B) Correta.** **C)** calculou $P(X \le 52)$; **D)** dobrou a cauda ($2 \times 6{,}68\%$); **A)** leu diretamente a área central.

---

### Questão 14 (`rlm-14`) — Intervalo de Confiança e Testes de Hipótese | Dificuldade: Difícil
Em uma auditoria por amostragem aleatória simples de **$n = 64$ notas fiscais**, obteve-se valor médio amostral de **R$ 500,00**, com desvio padrão populacional conhecido de **$\sigma = \text{R\$ } 40{,}00$**. Considerando $z_{0{,}025} = 1{,}96$ (nível de confiança de 95%), assinale a alternativa que apresenta corretamente o **Intervalo de Confiança de 95%** para a média populacional e a interpretação correta do **Erro Tipo I ($\alpha$)**.

- **A)** IC = `[490,20; 509,80]`; Erro Tipo I é rejeitar a hipótese nula $H_0$ quando ela é verdadeira.
- **B)** IC = `[490,20; 509,80]`; Erro Tipo I é não rejeitar a hipótese nula $H_0$ quando ela é falsa.
- **C)** IC = `[421,60; 578,40]`; Erro Tipo I é rejeitar a hipótese nula $H_0$ quando ela é verdadeira.
- **D)** IC = `[495,00; 505,00]`; Erro Tipo I é o mesmo que o poder do teste (1 - β).
- **E)** IC = `[480,40; 519,60]`; Erro Tipo I ocorre apenas quando o p-valor é maior que α.

> **Gabarito: A**
> - **Cálculo do IC 95% (verificado em Python):**
>   - Erro padrão: $EP = \frac{\sigma}{\sqrt{n}} = \frac{40}{\sqrt{64}} = \frac{40}{8} = 5{,}00$.
>   - Margem de erro: $ME = 1{,}96 \times 5{,}00 = 9{,}80$.
>   - Intervalo: $[500 - 9{,}80;\; 500 + 9{,}80] = \mathbf{[490{,}20;\; 509{,}80]}$.
> - **Teste de Hipótese:** **Erro Tipo I ($\alpha$)** é **rejeitar $H_0$ quando $H_0$ é verdadeira** (falso positivo estatístico!). Não rejeitar $H_0$ falsa é Erro Tipo II ($\beta$).
> - **A) Correta!** **C)** esqueceu de dividir $\sigma$ por $\sqrt{64} = 8$!

---

### Questão 15 (`rlm-15`) — Correlação de Pearson e Regressão Linear Simples ($R^2$) | Dificuldade: Difícil
Em um modelo de Regressão Linear Simples ajustado por Mínimos Quadrados Ordinários para relacionar o número de auditores alocados ($X$) e a arrecadação recuperada em milhões ($Y$), obteve-se para os 5 pares observados $(1,2), (2,4), (3,5), (4,4), (5,5)$ a equação **$\hat{Y} = 2{,}2 + 0{,}6X$** e o coeficiente de correlação linear de Pearson **$r \approx 0{,}7746$** (com $r^2 = 0{,}60$).

Assinale a alternativa **correta** sobre esse modelo.

- **A)** O modelo explica exatamente 77,46% da variação total da arrecadação $Y$.
- **B)** Se r fosse igual a 0, isso provaria que não existe nenhuma relação funcional (nem linear, nem não linear) entre X e Y.
- **C)** Cada acréscimo de 1 unidade em $X$ provoca uma redução média de 0,6 unidade em $Y$.
- **D)** O coeficiente r ≈ 0,7746 comprova matematicamente uma relação de causa e efeito entre o número de auditores e a arrecadação.
- **E)** Para X = 3, o valor previsto é 4,0 e o resíduo da observação (3, 5) é +1,0; além disso, o modelo explica 60% da variação de Y.

> **Gabarito: E**
> - **Verificação exata em Python:**
>   - $\bar{X} = 3, \bar{Y} = 4$; $S_{XX} = 10$, $S_{XY} = 6$, $S_{YY} = 6$; $\beta_1 = 6/10 = 0{,}6$; $\beta_0 = 4 - 0{,}6(3) = 2{,}2$; $r = 6/\sqrt{60} \approx 0{,}7746$; $R^2 = r^2 = 36/60 = \mathbf{0{,}60}$ (**60%** da variância de $Y$ explicada por $X$!).
>   - Para $X = 3$: $\hat{Y} = 2{,}2 + 0{,}6(3) = 4{,}0$. Como o observado é $Y = 5$, o resíduo é $e = Y - \hat{Y} = 5 - 4{,}0 = \mathbf{+1{,}0}$.
> - **A) Incorreta:** Quem mede % da variância explicada é **$R^2 = 60\%$**, não $r$!
> - **B) Incorreta:** $r = 0$ indica apenas ausência de correlação **linear** (pode existir relação parabólica perfeita $Y = X^2$ com $r = 0$, para $X$ simétrico em torno de zero!).
> - **C) Incorreta:** $\beta_1 = +0{,}6 > 0$ indica **acréscimo** médio, não redução.
> - **D) Incorreta:** Correlação não implica causalidade!
> - **E) Correta!**

---

## 6. Checklist de Revisão Rápida — 24h Antes da Prova

- [ ] **Equivalências de $P \to Q$:** Contrapositiva ($\neg Q \to \neg P$) e NEyMAr ($\neg P \lor Q$).
- [ ] **Negação de $P \to Q$:** MANÉ ($P \land \neg Q$) — **NUNCA** vira condicional!
- [ ] **Quantificadores:** $\neg(\text{Todo}) = \text{Algum... não}$; $\neg(\text{Nenhum}) = \text{Algum}$.
- [ ] **Combinatória:** Ordem importa → Arranjo/Permutação; Ordem NÃO importa → Combinação. "Pelo menos 1" ou "separados" → Total − Indesejados!
- [ ] **Bayes:** Monte a tabela de 1.000 casos para não errar denominador!
- [ ] **$Y = aX + b$:** Média/Mediana sofrem $a$ e $b$; Desvio Padrão multiplica por $|a|$ (ignora $b$); Variância multiplica por $a^2$ (ignora $b$)!
- [ ] **Assimetria Positiva (cauda à direita):** $\text{Moda} < \text{Mediana} < \text{Média}$.
- [ ] **Menor CV = Mais Homogêneo!**
- [ ] **IC:** Reduzir margem de erro à metade exige multiplicar $n$ por **4** (pois $\sqrt{n}$ está no denominador!).
- [ ] **Exponencial:** média $1/\lambda$, sem memória, $P(X>x)=e^{-\lambda x}$. **Logística:** prediz probabilidade; $e^{\beta}$ = razão de chances. **Séries:** tendência, sazonalidade (período fixo), ciclo, irregular.
- [ ] **Porcentagens sucessivas multiplicam** ($+20\%$ e $-20\%$ = $-4\%$); na semelhança, área ×$k^2$ e volume ×$k^3$; 0,35 h = 21 min.
- [ ] **Testes:** Erro Tipo I ($\alpha$) = rejeitar $H_0$ verdadeira; Erro Tipo II ($\beta$) = não rejeitar $H_0$ falsa; **p-valor $< \alpha \implies$ rejeita $H_0$**; na Regressão Simples, **$R^2 = r^2$**!
