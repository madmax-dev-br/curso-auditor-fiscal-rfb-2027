# Fluência em Dados — Manual Técnico e Prático FGV (AFRFB 2027)

> **Peso no Edital nº 1/2026-RFB:** Módulo I — Conhecimentos Básicos | **10 questões (Peso 1 = 10 pontos)** | **16,67% do Módulo I**  
> **Grande Destaque do Edital 2026/2027:** Ao lado de Língua Portuguesa (10q), **Fluência em Dados** é a maior disciplina do Módulo I. A Receita Federal opera um dos maiores ecossistemas de dados fiscais do planeta (NF-e, SPED, e-Social, Siscomex, malha fina por ML e IA Generativa) — e a banca FGV cobra **código SQL real, rastreamento em Python/pandas/R, métricas de Machine Learning e arquitetura de dados**, não apenas definições superficiais!

---

## 1. Bancos de Dados, Modelagem Relacional, Dimensional e NoSQL

### 1.1 Modelo Relacional, Chaves, Integridade e Transações (ACID)

Um Banco de Dados Relacional organiza dados em **relações (tabelas)** compostas por **tuplas (linhas/registros)** e **atributos (colunas/campos)**.

- **Tipos de Chaves:**
  - **Superchave:** qualquer conjunto de atributos que identifica unicamente uma tupla (pode conter atributos redundantes).
  - **Chave Candidata:** superchave **mínima** (nenhum subconjunto próprio identifica unicamente a tupla).
  - **Chave Primária (PK — *Primary Key*):** chave candidata escolhida para identificar cada registro; **não aceita valores repetidos nem `NULL`**.
  - **Chave Alternativa (Secundária):** chave candidata não escolhida como PK (ex.: `CNPJ` quando a PK é `id_contribuinte`).
  - **Chave Estrangeira (FK — *Foreign Key*):** atributo que referencia a PK (ou chave única) de outra tabela (ou da própria tabela em autorrelacionamento). **Pode ser `NULL`**, salvo restrição `NOT NULL`!
- **Regras de Integridade:**
  - **Integridade de Entidade:** nenhum atributo que compõe a **PK** pode ser `NULL`.
  - **Integridade Referencial:** todo valor não nulo de uma **FK** deve existir na tabela referenciada. Ações referenciais em `DELETE/UPDATE`: `RESTRICT`/`NO ACTION` (bloqueia), `CASCADE` (propaga), `SET NULL` (anula FK), `SET DEFAULT`.
  - **Integridade de Domínio:** valores respeitam tipo, formato e restrições (`CHECK`, `NOT NULL`, `UNIQUE`).
- **Propriedades ACID (Transações OLTP):**
  - **Atomicidade:** tudo ou nada (ou executa toda a transação via `COMMIT`, ou desfaz tudo via `ROLLBACK`).
  - **Consistência:** leva o banco de um estado válido a outro estado válido, preservando todas as regras de integridade.
  - **Isolamento:** transações concorrentes não interferem indevidamente entre si (níveis ANSI: *Read Uncommitted, Read Committed, Repeatable Read, Serializable*).
  - **Durabilidade:** uma vez confirmada (`COMMIT`), a alteração persiste mesmo após falha de energia/sistema (via *Write-Ahead Logging* — WAL).

### 1.2 Normalização de Dados (1FN, 2FN, 3FN e BCNF)

Objetivo: eliminar **redundância de dados** e **anomalias de inserção, atualização e exclusão**.

| Forma Normal | Regra Exata (Memorize para a FGV!) | Exemplo de Violação em Tabela Fiscal | Como Corrigir |
| :--- | :--- | :--- | :--- |
| **1FN** (Primeira) | Todos os atributos devem ser **atômicos** (indivisíveis); **sem colunas multivaloradas** nem grupos repetitivos. | `NF(id_nf, lista_itens_ncm)` armazenando `"8471, 8517"` na mesma célula. | Criar tabela filha `ITENS_NF(id_nf, seq_item, ncm, valor)`. |
| **2FN** (Segunda) | Estar na 1FN + **eliminar Dependências Funcionais Parciais** (nenhum atributo não-chave pode depender de apenas *parte* de uma PK composta). | Em `ITENS_NF(id_nf, id_produto, nome_produto, qtd)`, `nome_produto` depende só de `id_produto` (e não da PK inteira). | Mover `nome_produto` para `PRODUTOS(id_produto, nome_produto)`. *(Obs.: se a PK tem só 1 coluna, a tabela em 1FN já está automaticamente em 2FN!)* |
| **3FN** (Terceira) | Estar na 2FN + **eliminar Dependências Funcionais Transitivas** (nenhum atributo não-chave pode depender de outro atributo não-chave). | Em `CONTRIBUINTES(id_contrib, cod_municipio, nome_municipio, uf)`, `id_contrib → cod_municipio → nome_municipio, uf`. | Extrair `MUNICIPIOS(cod_municipio, nome_municipio, uf)`. |
| **BCNF** (Boyce-Codd) | Forma mais rígida da 3FN: para **toda** dependência funcional não trivial $X \to Y$, **$X$ deve ser uma superchave**. | Tabela com chaves candidatas compostas sobrepostas onde um atributo não-chave determina parte de uma chave candidata. | Decompor garantindo que todo determinante seja chave. |

### 1.3 Modelagem Dimensional, BI, Data Warehouse, Data Lake e Lakehouse

#### OLTP vs. OLAP

| Critério | OLTP (*Online Transaction Processing*) | OLAP (*Online Analytical Processing*) |
| :--- | :--- | :--- |
| **Finalidade** | Operação diária (emissão de NF-e, pagamento de DARF). | Análise gerencial, cruzamento fiscal, BI, suporte à decisão. |
| **Modelagem** | **Normalizada (3FN)** — evita redundância em escritas. | **Desnormalizada (Star/Snowflake)** — acelera leituras agregadas. |
| **Dados** | Correntes/atuais, detalhados, voláteis (muitos `INSERT/UPDATE`). | Históricos (séries de anos), integrados, **não voláteis** (somente leitura/carga periódica). |
| **Consultas** | Curtas, rápidas, poucas linhas por índice. | Complexas, varreduras em milhões/bilhões de linhas (`GROUP BY`, agregações). |

- **Operações OLAP clássicas (Cubo Multidimensional):**
  - **Roll-up:** agrega/sobe na hierarquia (ex.: Município → UF → Região).
  - **Drill-down:** detalha/desce na hierarquia (ex.: Ano → Trimestre → Mês → Dia).
  - **Slice:** fixa um único valor em uma dimensão (fatia do cubo, ex.: apenas `Ano = 2026`).
  - **Dice:** recorta um subcubo filtrando múltiplas dimensões (ex.: `Ano IN (2025, 2026)` e `UF IN ('SP','RJ')`).
  - **Pivot (Rotate):** gira os eixos de visualização (linhas ↔ colunas).

#### Arquitetura Dimensional: Fato, Dimensão, Star Schema vs. Snowflake e SCD

- **Tabela Fato:** fica no centro; armazena **métricas/medidas numéricas** (ex.: `valor_nf`, `imposto_devido`, `qtd_unidades`) e as **FKs** das dimensões. Define o **grão (granularidade)** — nível máximo de detalhe de cada linha. Medidas podem ser **aditivas** (somam em todas as dimensões, ex.: valor de vendas), **semi-aditivas** (não somam no tempo, ex.: saldo em estoque/conta bancária) ou **não aditivas** (ex.: margem percentual, preço unitário).
- **Tabela Dimensão:** armazena o contexto descritivo (*quem, o quê, quando, onde, por quê* — ex.: `dim_tempo`, `dim_contribuinte`, `dim_ncm`). Usa preferencialmente **Chave Substituta (*Surrogate Key*)** — inteiro sequencial artificial desacoplado do sistema origem, essencial para suportar histórico!
- **Star Schema (Esquema Estrela):** dimensões totalmente desnormalizadas ligadas diretamente à Fato. **Vantagem:** menos `JOINs`, consultas mais rápidas e simples. **Desvantagem:** maior redundância nas dimensões.
- **Snowflake Schema (Floco de Neve):** dimensões normalizadas em subdimensões hierárquicas (ex.: `dim_produto → dim_subcategoria → dim_categoria`). **Vantagem:** economiza espaço/reduz redundância. **Desvantagem:** mais `JOINs`, consultas mais lentas.
- **SCD (*Slowly Changing Dimensions* — Dimensões que Mudam Lentamente):**
  - **SCD Tipo 0:** valor original mantido fixo (imutável).
  - **SCD Tipo 1:** **sobrescreve** o registro antigo (fácil, mas **perde o histórico** — ex.: correção de erro de digitação).
  - **SCD Tipo 2 (CAMPEÃO FGV!):** insere **nova linha** com nova *surrogate key*, mantendo a linha antiga com colunas `data_inicio`, `data_fim` e `flag_ativo` → **preserva 100% do histórico** (ex.: contribuinte mudou do Simples Nacional para Lucro Real em 2026).
  - **SCD Tipo 3:** cria uma **nova coluna** (`regime_anterior`, `regime_atual`) → guarda histórico limitado (geralmente apenas o valor imediatamente anterior).

#### ETL vs. ELT, Data Warehouse, Data Lake e Data Lakehouse

- **ETL (*Extract, Transform, Load*):** extrai, transforma em um servidor intermediário (*staging*) e carrega já estruturado no Data Warehouse (*schema-on-write*).
- **ELT (*Extract, Load, Transform*):** extrai e carrega dados brutos diretamente no repositório em nuvem (Data Lake / Cloud DW) e transforma sob demanda usando o próprio poder computacional do destino (*schema-on-read* / escalável para Big Data).
- **Data Warehouse (DW):** repositório corporativo **integrado, orientado por assunto, variante no tempo e não volátil** (definição de Inmon) para dados estruturados; **Data Mart** é um subconjunto departamental do DW (ex.: Data Mart Aduaneiro).
- **Data Lake:** armazena volumes massivos de dados **brutos** em qualquer formato (**estruturados, semiestruturados e não estruturados** — tabelas, JSON, XML, PDFs, imagens de raio-X de contêineres), adotando ***schema-on-read***. Risco sem governança: virar um ***Data Swamp*** (pântano de dados).
- **Data Lakehouse:** arquitetura moderna (ex.: Delta Lake, Apache Iceberg) que combina o baixo custo e flexibilidade do **Data Lake** (formatos abertos como Parquet em *object storage*) com **transações ACID, controle de esquema, versionamento (*time travel*) e governança do Data Warehouse** — suportando BI e Machine Learning sobre a mesma camada!

### 1.4 Bancos NoSQL e Teorema CAP

- **Teorema CAP (Brewer):** Em um sistema distribuído sujeito a falhas de rede (**P — Tolerância a Particionamento** é obrigatória na prática), diante de uma partição é preciso escolher entre **C (Consistência forte)** ou **A (Disponibilidade)**.
- **Modelo BASE** (*Basically Available, Soft state, Eventual consistency*): comum em bancos NoSQL distribuídos que privilegiam escalabilidade horizontal (*scale-out*) e disponibilidade em detrimento de ACID estrito.

| Família NoSQL | Estrutura | Exemplos | Caso de Uso Ideal (Foco RFB / FGV) |
| :--- | :--- | :--- | :--- |
| **Chave-Valor** | Dicionário `chave → valor` opaco | Redis, DynamoDB, Memcached | Cache de altíssima velocidade, controle de sessões, *rate limiting*. |
| **Documento** | Documentos autodescritivos JSON/BSON/XML | MongoDB, CouchDB | Armazenamento de XML/JSON de NF-e, catálogos com esquemas variáveis e aninhados. |
| **Colunar (Família de Colunas)** | Colunas agrupadas por chave de linha distribuída | Apache Cassandra, HBase, Bigtable | Séries temporais, logs de telemetria massivos, altíssima taxa de escrita distribuída. |
| **Grafo** | Nós (vértices), arestas (relacionamentos) e propriedades | Neo4j, Amazon Neptune | **Detecção de fraudes fiscais, redes societárias de laranjas, notas frias em cadeia, lavagem de dinheiro** (consultas de múltiplos saltos em milissegundos!). |

---

## 2. SQL Prático para Provas FGV (Consultas Fiscais Reais Executadas!)

### 2.1 Sublinguagens SQL e Ordem Lógica de Execução

- **DDL (Definição):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE` *(atenção: `TRUNCATE` remove todas as linhas rapidamente sem log linha a linha e geralmente é classificado como DDL!)*.
- **DML (Manipulação):** `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE`.
- **DCL (Controle de Acesso):** `GRANT`, `REVOKE`.
- **TCL (Transações):** `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

> **Ordem LÓGICA de Execução do `SELECT` (Campeã de Pegadinhas FGV!):**  
> **1.** `FROM` / `JOIN` → **2.** `WHERE` → **3.** `GROUP BY` → **4.** `HAVING` → **5.** `SELECT` (e Window Functions) → **6.** `DISTINCT` → **7.** `ORDER BY` → **8.** `LIMIT` / `OFFSET`.

**Consequências diretas cobradas pela FGV:**
1. **`WHERE`** filtra **linhas individuais ANTES do `GROUP BY`** e **NÃO** pode conter funções de agregação (`SUM`, `COUNT`, `AVG`)!
2. **`HAVING`** filtra **grupos DEPOIS do `GROUP BY`** e aceita funções de agregação!
3. Um apelido (*alias*) criado no `SELECT` **NÃO** pode ser usado no `WHERE` (pois o `WHERE` roda antes!), mas **PODE** ser usado no `ORDER BY`!

### 2.2 Base Fiscal de Referência (Executada e Verificada em SQLite)

Considere as tabelas abaixo (que usaremos nos exemplos práticos):

```sql
-- Tabela: contribuintes
-- (1, 'Alfa Ltda',  'SP', 'Lucro Real')
-- (2, 'Beta SA',    'RJ', 'Lucro Real')
-- (3, 'Gama ME',    'SP', 'Simples')
-- (4, 'Delta Ltda', 'MG', 'Lucro Presumido')

-- Tabela: notas_fiscais
-- (101, 1, '2026-01-10', 1000, 180)
-- (102, 1, '2026-01-15', 2000, 360)
-- (103, 1, '2026-02-01', 1500, NULL)   <-- imposto NULL!
-- (104, 2, '2026-01-20', 2000, 360)
-- (105, 2, '2026-02-05',  500,  90)
-- (106, 3, '2026-02-10',  800,  40)
-- Note: contribuinte 4 ('Delta Ltda') não emitiu nenhuma NF!
```

### 2.3 Tratamento de `NULL` e Lógica Ternária (Pegadinha Clássica FGV!)

Em SQL, `NULL` significa **ausente/desconhecido** (não é zero nem string vazia!). Qualquer comparação aritmética ou relacional com `NULL` (`NULL = NULL`, `NULL <> 5`, `NULL + 10`) resulta em **`UNKNOWN`** (ou `NULL`), **NUNCA em `TRUE`**! Por isso, use sempre `IS NULL` / `IS NOT NULL` e `COALESCE(col, valor_padrao)`.

```sql
SELECT
    COUNT(*)                   AS total_linhas,      -- 3 (conta TODAS as linhas, inclusive NULL)
    COUNT(imposto)             AS qtd_nao_nulos,     -- 2 (IGNORA o NULL da NF 103!)
    SUM(imposto)               AS soma_imposto,      -- 540 (180 + 360)
    AVG(imposto)               AS media_sem_null,    -- 270.0 (540 / 2 — divide SÓ pelos não nulos!)
    AVG(COALESCE(imposto, 0))  AS media_com_zero     -- 180.0 (540 / 3 — COALESCE transforma NULL em 0!)
FROM notas_fiscais
WHERE id_contrib = 1;
```
**Saída verificada:** `(3, 2, 540, 270.0, 180.0)`. Repare na armadilha: **`AVG(imposto)` = 270,0**, enquanto **`AVG(COALESCE(imposto, 0))` = 180,0**!

### 2.4 JOINs — e a Armadilha Mortal do Filtro no `WHERE` vs. `ON`

- **`INNER JOIN`:** apenas correspondências existentes em ambas as tabelas.
- **`LEFT [OUTER] JOIN`:** todas as linhas da tabela esquerda + correspondências da direita (ou `NULL` quando não houver).
- **`RIGHT [OUTER] JOIN`:** inverso do `LEFT JOIN`.
- **`FULL [OUTER] JOIN`:** todas as linhas de ambas as tabelas, preenchendo com `NULL` onde não casar.
- **`CROSS JOIN`:** produto cartesiano ($M \times N$ linhas; sem cláusula `ON`).
- **`SELF JOIN`:** tabela ligada a si mesma (ex.: funcionário → gestor; empresa matriz → filial).

**Pegadinha Mortal FGV (`LEFT JOIN` com filtro no `WHERE` vs. `ON`):**
```sql
-- Consulta A: filtro n.valor > 1000 no WHERE -> ANULA O LEFT JOIN (descarta linhas onde n.valor é NULL)!
SELECT c.id_contrib, COUNT(n.id_nf) AS qtd
FROM contribuintes c
LEFT JOIN notas_fiscais n ON c.id_contrib = n.id_contrib
WHERE n.valor > 1000
GROUP BY c.id_contrib;
-- Saída verificada: [(1, 2), (2, 1)]  <-- Contribuintes 3 e 4 SUMIRAM!

-- Consulta B: filtro n.valor > 1000 no ON -> PRESERVA TODOS os contribuintes da esquerda!
SELECT c.id_contrib, COUNT(n.id_nf) AS qtd
FROM contribuintes c
LEFT JOIN notas_fiscais n ON c.id_contrib = n.id_contrib AND n.valor > 1000
GROUP BY c.id_contrib;
-- Saída verificada: [(1, 2), (2, 1), (3, 0), (4, 0)]  <-- Contribuintes 3 e 4 aparecem com 0!
```

### 2.5 Subqueries, CTEs (`WITH`) e a Armadilha do `NOT IN` com `NULL`

Suponha uma tabela `auditados(id_contrib)` contendo `(1)` e `(NULL)`.
```sql
-- PERIGO: NOT IN com NULL na subconsulta retorna ZERO LINHAS!
-- Motivo: id_contrib NOT IN (1, NULL) equivale a (id <> 1 AND id <> NULL) -> (TRUE AND UNKNOWN) = UNKNOWN!
SELECT id_contrib FROM contribuintes
WHERE id_contrib NOT IN (SELECT id_contrib FROM auditados);
-- Saída verificada: [] (VAZIO!)

-- SOLUÇÃO SEGURA: NOT EXISTS (trata NULL sem colapsar o resultado!)
SELECT c.id_contrib FROM contribuintes c
WHERE NOT EXISTS (
    SELECT 1 FROM auditados a WHERE a.id_contrib = c.id_contrib
)
ORDER BY c.id_contrib;
-- Saída verificada: [(2,), (3,), (4,)]
```

**CTE (*Common Table Expression* — cláusula `WITH`):** cria uma tabela temporária nomeada válida apenas durante a consulta principal, melhorando legibilidade, reusabilidade e permitindo consultas **recursivas** (`WITH RECURSIVE` — ideal para percorrer árvores societárias!).

```sql
WITH resumo_uf AS (
    SELECT c.uf, COUNT(*) AS qtd_nfs, SUM(n.valor) AS total_valor
    FROM contribuintes c
    INNER JOIN notas_fiscais n ON c.id_contrib = n.id_contrib
    WHERE n.valor >= 800
    GROUP BY c.uf
)
SELECT uf, qtd_nfs, total_valor
FROM resumo_uf
WHERE total_valor > 2500;
-- Saída verificada: [('SP', 4, 5300)]  (Alfa: 1000+2000+1500=4500; Gama: 800 -> total SP=5300; RJ=2000 filtrado!)
```

### 2.6 Window Functions (Funções de Janela — Estrela da FGV!)

Diferentemente do `GROUP BY`, as **Window Functions** (`func() OVER (PARTITION BY ... ORDER BY ...)`) calculam agregações, rankings ou deslocamentos **sem reduzir o número de linhas** do resultado!

Considere `arrecadacao` na região `'SE'`: Mês 1 = `500`, Mês 2 = `500`, Mês 3 = `300`, Mês 4 = `200`.

```sql
-- 1) Diferença entre ROW_NUMBER, RANK e DENSE_RANK (em caso de empate 500, 500):
SELECT id, valor,
       ROW_NUMBER() OVER (ORDER BY valor DESC, id ASC) AS rn,   -- 1, 2, 3, 4 (sempre único)
       RANK()       OVER (ORDER BY valor DESC)         AS rk,   -- 1, 1, 3, 4 (PULA o 2!)
       DENSE_RANK() OVER (ORDER BY valor DESC)         AS drk   -- 1, 1, 2, 3 (NÃO pula!)
FROM arrecadacao
WHERE regiao = 'SE'
ORDER BY valor DESC, id ASC;

-- 2) Soma Acumulada (Running Total) e Variação Mensal com LAG:
SELECT mes, valor,
       SUM(valor) OVER (PARTITION BY regiao ORDER BY mes)          AS acum,
       LAG(valor, 1, 0) OVER (PARTITION BY regiao ORDER BY mes)    AS mes_anterior,
       valor - LAG(valor, 1, 0) OVER (PARTITION BY regiao ORDER BY mes) AS variacao
FROM arrecadacao
WHERE regiao = 'SE'
ORDER BY mes;
```

**Saídas verificadas em SQLite:**

| `mes` | `valor` | `rn` (desc) | `rk` (desc) | `drk` (desc) | `acum` (`SUM OVER`) | `mes_anterior` (`LAG`) | `variacao` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 500 | 1 | 1 | 1 | 500 | 0 *(default)* | +500 |
| 2 | 500 | 2 | 1 | 1 | 1000 | 500 | 0 |
| 3 | 300 | 3 | **3** | **2** | 1300 | 500 | -200 |
| 4 | 200 | 4 | **4** | **3** | 1500 | 300 | -100 |

*(Analogamente, `LEAD(valor, 1, 0)` acessa a **próxima** linha da partição!)*

---

## 3. Python e R para Ciência de Dados (Leitura de Código FGV)

### 3.1 Estruturas de Dados em Python — Comparativo Essencial

| Tipo | Sintaxe | Ordenada? | Mutável? | Permite Duplicatas? | Observação FGV |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`list`** | `[10, 20, 10]` | Sim | **Sim** | Sim | Slicing `[i:j]` inclui `i` e **exclui** `j`! |
| **`tuple`** | `(10, 20)` | Sim | **Não** | Sim | Mais leve; pode ser chave de `dict`. Tupla de 1 elemento: `(10,)`! |
| **`dict`** | `{'SP': 18}` | Sim *(3.7+)* | **Sim** | Chaves únicas | Chaves devem ser imutáveis (*hashable*). `d.get('RJ', 0)` evita `KeyError`. |
| **`set`** | `{'NF-e', 'CT-e'}` | **Não** | **Sim** | **Não** | Operações: união `\|`, interseção `&`, diferença `-`, diferença simétrica `^`. |

**Armadilhas Clássicas de Python em Provas FGV:**
```python
# 1) Slicing + List Comprehension (saída verificada em Python 3!)
notas = [120, 450, 80, 900, 300, 150]
# notas[1:5] -> índices 1, 2, 3, 4 -> [450, 80, 900, 300]
res = [x * 2 for x in notas[1:5] if x % 100 == 0]
# Apenas 900 e 300 são múltiplos de 100 -> multiplicados por 2: [1800, 600]

# 2) Aliasing (referência compartilhada) vs Cópia rasa
a = [10, 20, 30]
b = a          # b aponta para o MESMO objeto na memória!
c = a[:]       # c é uma NOVA lista (cópia)!
b.append(40)   # altera a e b -> a = [10, 20, 30, 40] (soma = 100)
c.append(50)   # altera apenas c -> c = [10, 20, 30, 50] (soma = 110)

# 3) Operações de Conjunto (set)
s1 = {"NF-e", "CT-e", "NFC-e", "MDF-e"}
s2 = {"NF-e", "NFS-e", "CT-e"}
# s1 ^ s2 (diferença simétrica: elementos que estão em UM ou no OUTRO, mas não em ambos):
# {'MDF-e', 'NFC-e', 'NFS-e'}
# s1 - s2 (em s1 mas não em s2): {'MDF-e', 'NFC-e'}
```

### 3.2 `pandas` e `numpy` — O Que a FGV Mais Cobra

- **`loc` vs. `iloc` (PEGADINHA Nº 1 DE PANDAS!):**
  - **`df.loc[linha_rotulo, col_rotulo]`:** seleciona por **rótulo (label)**. No fatiamento `df.loc[1:3]`, o limite superior `3` é **INCLUSIVO**!
  - **`df.iloc[pos_linha, pos_col]`:** seleciona por **posição inteira (0-based)**. No fatiamento `df.iloc[1:3]`, o limite superior `3` é **EXCLUSIVO** (retorna posições 1 e 2)!
- **`groupby` e valores ausentes (`NaN`):**
  - `df.groupby("uf")["val"].count()` conta apenas **não nulos** (ignora `NaN`).
  - `df.groupby("uf")["val"].size()` conta **todas** as linhas do grupo (inclusive `NaN`)!
  - `mean()`, `sum()` ignoram `NaN` por padrão (`skipna=True`).
- **`merge`:** `pd.merge(df1, df2, on="id_contrib", how="left")` — equivalente direto aos JOINs do SQL (`inner`, `left`, `right`, `outer`).
- **`pivot_table`:** `df.pivot_table(values="valor", index="uf", columns="regime", aggfunc="sum", fill_value=0)` — cria tabela dinâmica multidimensional.
- **Tratamento de `NaN`:** `df.isna().sum()` (conta nulos por coluna), `df.dropna(subset=["imposto"])` (remove linhas nulas), `df["imposto"].fillna(df["imposto"].median())` (imputação).
- **`numpy`:** arrays homogêneos vetorizados (`np.array`), operações elemento a elemento (*broadcasting*) sem laços `for`, e a convenção de eixos: **`axis=0`** colapsa linhas (opera **por coluna**!); **`axis=1`** colapsa colunas (opera **por linha**!).

### 3.3 Noções de Linguagem R (Diferenças Críticas frente ao Python)

| Aspecto | Python (`pandas`) | R (`base` / `dplyr`) |
| :--- | :--- | :--- |
| **Indexação inicial** | **0-based** (`v[0]` é o 1º elemento) | **1-based** (`v[1]` é o 1º elemento!) |
| **Atribuição padrão** | `=` | `<-` (ex.: `x <- c(10, 20, 30)`) |
| **Fatiamento `v[1:3]`** | Índices 1 e 2 (exclui 3) | Posições 1, 2 e 3 (**inclusivo nos dois extremos!**) |
| **Valor ausente** | `None` / `np.nan` | `NA` (em `mean(v)` com `NA`, retorna `NA` salvo se passar **`na.rm = TRUE`**!) |
| **Pipeline de dados** | Encadeamento de métodos `.query().groupby()` | Operador *pipe* `%>%` ou `\|>` no **`dplyr`**: `filter()`, `select()`, `mutate()` (cria/altera coluna), `group_by()`, `summarise()`, `arrange()`. |

---

## 4. Ciência de Dados, Machine Learning e Big Data

### 4.1 Metodologia CRISP-DM (6 Fases Cíclicas)

1. **Entendimento do Negócio (*Business Understanding*):** definir objetivo fiscal e métricas de sucesso.
2. **Entendimento dos Dados (*Data Understanding*):** coleta, EDA (análise exploratória), qualidade dos dados.
3. **Preparação dos Dados (*Data Preparation*):** limpeza, imputação, *encoding*, normalização, *feature engineering* (**historicamente consome 60%–80% do tempo do projeto!**).
4. **Modelagem (*Modeling*):** seleção e treinamento de algoritmos + ajuste de hiperparâmetros.
5. **Avaliação (*Evaluation*):** validar se o modelo atinge critérios técnicos e de negócio antes de ir à produção.
6. **Implantação (*Deployment*):** colocar em produção, monitorar *data drift* / *concept drift*.

### 4.2 Paradigmas e Algoritmos de Machine Learning

- **Aprendizado Supervisionado (possui variável-alvo rotulada $y$):**
  - **Regressão** ($y$ contínuo — ex.: estimar valor sonegado): Regressão Linear, Ridge (L2 — encolhe coeficientes), Lasso (L1 — zera coeficientes e faz seleção de variáveis!), Árvores de Regressão, SVR. Métricas: MAE, MSE, RMSE, $R^2$.
  - **Classificação** ($y$ categórico — ex.: fraude vs. legítima):
    - **Regressão Logística:** apesar do nome "regressão", é um **classificador linear** que usa a função **sigmoide** para produzir probabilidades entre 0 e 1!
    - **Árvores de Decisão (CART/ID3/C4.5):** particionam o espaço minimizando a impureza (**Índice de Gini** $= 1 - \sum p_i^2$, ou **Entropia** $= -\sum p_i \log_2 p_i$). Altamente interpretáveis, porém propensas a *overfitting*.
    - **Random Forest (*Bagging*):** conjunto (*ensemble*) de árvores treinadas em paralelo sobre amostras *bootstrap* + subconjunto aleatório de atributos → **reduz variância** (combate *overfitting*).
    - **Gradient Boosting / XGBoost / LightGBM (*Boosting*):** treina árvores **sequencialmente**, cada nova árvore corrigindo os erros residuais das anteriores → **reduz viés** e atinge altíssima performance em dados tabulares fiscais!
    - **SVM (*Support Vector Machine*):** busca o hiperplano que maximiza a **margem** entre classes; utiliza o ***kernel trick*** para dados não linearmente separáveis.
- **Aprendizado Não Supervisionado (SEM rótulo $y$):**
  - **Clusterização:**
    - **K-Means:** particiona em $k$ grupos minimizando distâncias aos centroides. Exige definir $k$ a priori, exige normalização de escala, assume clusters convexos/esféricos e é **sensível a outliers**.
    - **DBSCAN:** agrupa por **densidade** (`eps` e `minPts`). **Não exige definir $k$**, descobre clusters de formatos arbitrários e marca pontos isolados automaticamente como **ruído/outliers**!
  - **Redução de Dimensionalidade — PCA (*Principal Component Analysis*):** projeta dados em componentes principais **ortogonais** que capturam a máxima variância; exige padronização prévia (z-score) quando atributos estão em escalas diferentes.
  - **Regras de Associação — Apriori** ($A \Rightarrow B$):
    - **Suporte:** $P(A \cap B)$ (frequência conjunta na base).
    - **Confiança:** $P(B|A) = \frac{P(A \cap B)}{P(A)}$ (força condicional).
    - **Lift:** $\frac{P(B|A)}{P(B)} = \frac{P(A \cap B)}{P(A)P(B)}$ ($>1$ associação positiva; $=1$ independência; $<1$ associação negativa).

### 4.3 Overfitting, Underfitting, Bias-Variance e Validação Cruzada

- **Underfitting (Subajuste):** modelo simples demais → **Alto Viés (*Bias*)**, erro elevado tanto no treino quanto no teste.
- **Overfitting (Sobreajuste):** modelo complexo demais decora o ruído do treino → **Alta Variância**, erro baixíssimo no treino e **erro alto no teste/produção**. Combate: mais dados, regularização (L1/L2), redução de profundidade/poda da árvore, *dropout* em redes neurais, validação cruzada.
- **Validação Cruzada (*k-fold Cross-Validation*):** divide o conjunto de treino em $k$ dobras; treina $k$ vezes usando $k-1$ dobras para treino e 1 para validação, tirando a média das métricas. Em classificação desbalanceada (fraude fiscal), use ***Stratified k-fold*** (mantém a proporção das classes em cada dobra!).
- **Data Leakage (Vazamento de Dados):** erro gravíssimo quando informações do conjunto de teste "vazam" para o treino (ex.: calcular média/desvio padrão de normalização ou SMOTE no dataset inteiro *antes* de separar treino e teste!).

### 4.4 Matriz de Confusão e Métricas de Classificação (Exemplo Fiscal Verificado!)

Suponha que um modelo de malha fiscal avaliou **1.000 declarações**, onde **100 eram fraudes reais** (Positivo) e **900 eram legítimas** (Negativo):

| | **Previsto: Fraude (Positivo)** | **Previsto: Legítima (Negativo)** | Total Real |
| :--- | :---: | :---: | :---: |
| **Real: Fraude (Positivo)** | **TP = 80** *(Verdadeiro Positivo)* | **FN = 20** *(Falso Negativo — fraude escapou!)* | 100 |
| **Real: Legítima (Negativo)** | **FP = 40** *(Falso Positivo — alarme falso!)* | **TN = 860** *(Verdadeiro Negativo)* | 900 |
| **Total Previsto** | 120 | 880 | **1.000** |

**Fórmulas e Valores Exatos (verificados em Python):**
- **Acurácia:** $\frac{TP + TN}{Total} = \frac{80 + 860}{1000} = \mathbf{94{,}00\%}$
- **Precisão (*Precision*):** dos que o modelo apontou como fraude, quantos eram realmente fraude? $\frac{TP}{TP + FP} = \frac{80}{120} = \frac{2}{3} \approx \mathbf{66{,}67\%}$ *(priorize quando o custo de investigar Falsos Positivos é altíssimo!)*.
- **Recall / Sensibilidade (*True Positive Rate*):** das fraudes reais existentes, quantas o modelo capturou? $\frac{TP}{TP + FN} = \frac{80}{100} = \mathbf{80{,}00\%}$ *(priorize quando deixar escapar uma fraude — FN — gera prejuízo bilionário!)*.
- **Especificidade (*True Negative Rate*):** das legítimas reais, quantas foram corretamente liberadas? $\frac{TN}{TN + FP} = \frac{860}{900} = \frac{86}{90} \approx \mathbf{95{,}56\%}$.
- **F1-Score:** média **harmônica** entre Precisão e Recall: $2 \times \frac{\text{Prec} \times \text{Rec}}{\text{Prec} + \text{Rec}} = 2 \times \frac{\frac{2}{3}\cdot\frac{4}{5}}{\frac{2}{3}+\frac{4}{5}} = \frac{8}{11} \approx \mathbf{72{,}73\%}$.
- **Paradoxo da Acurácia:** Em uma base com 99% legítimas e 1% fraudes, um classificador inútil que responde "legítima" para tudo obtém **99% de acurácia**, mas **Recall = 0%**! Portanto, **nunca avalie classes desbalanceadas apenas por Acurácia** — use **Precisão, Recall, F1, PR-AUC e ROC-AUC**!
- **Curva ROC e AUC:** plota **Sensibilidade (TPR)** no eixo Y vs. **Taxa de Falsos Positivos ($FPR = 1 - \text{Especificidade}$)** no eixo X para todos os limiares (*thresholds*). $AUC = 0{,}5$ equivale a chute aleatório; $AUC = 1{,}0$ é separação perfeita.

### 4.5 Big Data: 5 Vs, Ecossistema e Formatos de Arquivo

- **Os 5 Vs do Big Data:** **Volume** (terabytes/petabytes), **Velocidade** (geração e processamento em tempo real/streaming), **Variedade** (estruturados, semiestruturados, não estruturados), **Veracidade** (confiabilidade/qualidade dos dados) e **Valor** (retorno estratégico/fiscal gerado).
- **Tecnologias Clássicas:**
  - **Hadoop HDFS:** sistema de arquivos distribuído com replicação de blocos em hardware *commodity*.
  - **MapReduce:** processamento distribuído em lote (*batch*) em duas fases (*Map* mapeia/filtra; *Reduce* agrega), gravando resultados intermediários em disco (mais lento para algoritmos iterativos de ML).
  - **Apache Spark:** motor distribuído que processa dados predominantemente **em memória (RAM)** (RDDs, DataFrames, Spark SQL, MLlib, Structured Streaming) — até 100× mais rápido que MapReduce para ML iterativo!
  - **Apache Kafka:** plataforma distribuída de **streaming de eventos em tempo real** (arquitetura *publish-subscribe* com tópicos e partições — ex.: ingestão de milhões de NF-e por minuto).
- **Formatos de Armazenamento:**
  - **Apache Parquet:** armazenamento **colunar**, altamente comprimido, com tipagem forte e *predicate pushdown* → **imbatível para consultas analíticas (OLAP/BI/Data Lakehouse)** que leem poucas colunas de bilhões de linhas!
  - **Apache Avro:** armazenamento **orientado a linhas**, binário compacto com esquema JSON embutido e excelente **evolução de esquema** → ideal para ingestão rápida, serialização e mensagens no **Kafka**.
  - **JSON / CSV:** formato texto legível por humanos; maior consumo de espaço e I/O, sem otimização colunar nativa.

---

## 5. IA Generativa, Segurança da Informação e LGPD

### 5.1 Fundamentos de LLMs, Embeddings, RAG e Governança de IA

- **Transformers e Self-Attention:** arquitetura base dos LLMs modernos (GPT, Gemini, Claude, Llama). O mecanismo de **autoatenção (*Self-Attention*)** pondera dinamicamente a relevância de cada **token** em relação a todos os demais em paralelo, superando limitações sequenciais de redes RNN/LSTM.
- **Embeddings:** vetores numéricos densos que capturam o **significado semântico** de textos/documentos em um espaço multidimensional (textos semanticamente parecidos ficam próximos pela **similaridade de cosseno** → base dos *Vector Databases*).
- **RAG (*Retrieval-Augmented Generation* — Geração Aumentada por Recuperação):** combina busca semântica (via embeddings/banco vetorial) sobre uma base documental confiável e atualizada (ex.: normas da RFB, acórdãos do CARF) com um LLM que redige a resposta **ancorada nos trechos recuperados**. **Vantagens:** reduz drasticamente **alucinações**, fornece citações verificáveis e permite atualizar o conhecimento **sem retreinar (fine-tuning)** o modelo!
- **Prompt Engineering e Parâmetros:** *Zero-shot* (sem exemplos), *Few-shot* (com exemplos), *Chain-of-Thought / CoT* (raciocínio passo a passo). **Temperatura** controla a aleatoriedade da amostragem de tokens (temperatura baixa ≈ 0 → respostas mais determinísticas e precisas; temperatura alta → mais criativas/variadas).
- **Riscos e Governança:** **Alucinação** (gerar informações falsas/jurisprudência inexistente com tom convincente), **Prompt Injection** (manipular instruções do modelo via entrada maliciosa), **Vazamento de dados sensíveis/sigilo fiscal**, **Viés algorítmico** e necessidade de **explicabilidade** e **supervisão humana** (*human-in-the-loop*).

### 5.2 Segurança da Informação e Criptografia (ICP-Brasil)

- **Propriedades Fundamentais:**
  - **Confidencialidade:** acesso apenas a autorizados (garantida por **criptografia** e controle de acesso).
  - **Integridade:** garantia de que a informação não foi alterada indevidamente (garantida por **funções hash** e assinatura digital).
  - **Disponibilidade:** sistema/dado acessível quando necessário (ameaçada por **DDoS** e falhas sem redundância/backup).
  - **Autenticidade** (certeza da identidade do emissor) e **Não Repúdio / Irretratabilidade** (autor não pode negar a autoria — garantida pela **assinatura digital com chave privada**).
- **Criptografia Simétrica vs. Assimétrica vs. Hash:**
  - **Simétrica (AES, 3DES):** **mesma chave** cifra e decifra. Muito rápida (ideal para grandes volumes), mas tem desafio de distribuição segura da chave.
  - **Assimétrica (RSA, ECC):** par matematicamente vinculado de **chave pública** e **chave privada**. Mais lenta; frequentemente combinada com simétrica em criptografia híbrida (ex.: TLS/HTTPS).
    - *Confidencialidade:* remetente cifra com a **chave pública do destinatário** → apenas o destinatário decifra com sua **chave privada**.
    - *Assinatura Digital (e-CPF / e-CNPJ / NF-e na ICP-Brasil):* calcula-se o **Hash** (ex.: **SHA-256** — função unidirecional, não reversível, de saída fixa!) do documento e cifra-se o hash com a **chave privada do remetente**. O receptor recalcula o hash e decifra a assinatura com a **chave pública do remetente** (validada por Autoridade Certificadora): se os hashes coincidirem, prova **Autenticidade + Integridade + Não Repúdio** (atenção: assinatura digital sozinha **NÃO** garante confidencialidade!).
- **Principais Ameaças e Controles:**
  - **SQL Injection (OWASP):** inserção de comandos SQL em entradas não tratadas → defesa principal: **Prepared Statements / consultas parametrizadas** (e validação/privilégio mínimo).
  - **XSS (*Cross-Site Scripting*):** injeção de scripts maliciosos no navegador da vítima.
  - **Phishing / Spear Phishing:** engenharia social (e-mail/SMS fraudulento direcionado) para roubar credenciais.
  - **Ransomware:** malware que criptografa arquivos exigindo resgate → defesa: **backup offline/imutável (regra 3-2-1)**, segmentação de rede, MFA, atualização de patches.
  - **Backup:** **Completo** (tudo), **Incremental** (apenas o alterado desde o *último backup de qualquer tipo* → backup mais rápido, restauração mais lenta exigindo o completo + todos os incrementais) vs. **Diferencial** (tudo o alterado desde o *último completo* → restauração exige apenas completo + último diferencial).

### 5.3 LGPD (Lei nº 13.709/2018) no Poder Público e Dados Fiscais

- **Definições-chave (art. 5º):**
  - **Dado Pessoal:** informação relacionada a pessoa natural identificada ou identificável (**não** se aplica diretamente a dados puramente empresariais de PJ, mas protege sócios/representantes pessoas naturais!).
  - **Dado Pessoal Sensível:** origem racial/étnica, convicção religiosa, opinião política, filiação a sindicato ou organização religiosa/filosófica/política, dado referente à **saúde ou vida sexual**, dado **genético ou biométrico**. *(Atenção FGV: dado financeiro/bancário ou CPF NÃO é "dado pessoal sensível" no rol taxativo do art. 5º, II da LGPD, embora possa ter sigilo fiscal/bancário por lei própria!)*
  - **Dado Anonimizado (art. 12):** dado que perdeu a possibilidade de associação ao indivíduo por meios técnicos razoáveis → **não é considerado dado pessoal** para fins da LGPD, **salvo** quando o processo de anonimização puder ser revertido!
- **Agentes de Tratamento:** **Controlador** (toma as decisões sobre o tratamento), **Operador** (realiza o tratamento em nome do controlador), **Encarregado (DPO)** (canal de comunicação com titulares e ANPD).
- **Princípios (art. 6º):** Finalidade, Adequação, **Necessidade** (limitação ao mínimo necessário), Livre Acesso, Qualidade, Transparência, Segurança, Prevenção, Não Discriminação, Responsabilização e Prestação de Contas.
- **Bases Legais e Poder Público (arts. 7º, 23–30):**
  - A Receita Federal **NÃO precisa de consentimento** do contribuinte para tratar dados pessoais no exercício de sua competência tributária e aduaneira: aplicam-se **cumprimento de obrigação legal ou regulatória (art. 7º, II)** e **execução de políticas públicas previstas em leis/regulamentos (art. 7º, III e art. 23)**.
  - **Art. 26, § 1º (Compartilhamento pelo Poder Público):** É **vedado** ao Poder Público transferir a entidades privadas dados pessoais constantes de bases a que tenha acesso, **exceto** em casos específicos: (I) execução descentralizada de atividade pública; (III) dados acessíveis publicamente; (IV) previsão legal ou transferência respaldada em contratos/convênios; (V) prevenção exclusiva de fraudes/irregularidades ou proteção da integridade do titular.
  - **Art. 48 (Incidente de Segurança):** O controlador deve comunicar à **ANPD** e ao **titular** a ocorrência de incidente que possa acarretar **risco ou dano relevante** aos titulares, em prazo razoável.

---

## 6. Bateria de 20 Questões Estilo FGV (Comentadas Alternativa por Alternativa)

### Questão 1 (`fd-01`) — Normalização (1FN, 2FN, 3FN) | Dificuldade: Média
Considere a tabela `DECLARACOES_FISCAIS(id_decl, cnpj_contrib, cod_municipio, nome_municipio, uf_municipio, valor_tributo)`, cuja chave primária é composta exclusivamente por `id_decl`, sendo que cada município possui um único código que determina seu nome e sua UF.

A respeito das formas normais, essa tabela:

- **A)** viola a 1FN por conter mais de cinco atributos descritivos.
- **B)** viola a 2FN porque `nome_municipio` depende parcialmente da chave primária.
- **C)** está na 2FN, mas viola a 3FN por apresentar dependência funcional transitiva entre atributos não-chave.
- **D)** está na 3FN e na BCNF, pois a chave primária é simples.
- **E)** não pode ser normalizada sem destruir a integridade referencial do banco.

> **Gabarito: C**
> - **A) Incorreta:** A 1FN trata de atomicidade dos atributos e ausência de grupos repetitivos, não do número de colunas.
> - **B) Incorreta:** Como a PK é **simples** (`id_decl`), não existe dependência funcional *parcial* — a tabela já está na 2FN!
> - **C) Correta:** Existe dependência funcional transitiva (`id_decl → cod_municipio → nome_municipio, uf_municipio`), o que viola diretamente a **3FN**. A solução é extrair a tabela `MUNICIPIOS(cod_municipio, nome_municipio, uf_municipio)`.
> - **D) Incorreta:** PK simples garante 2FN (se em 1FN), mas não garante 3FN nem BCNF.
> - **E) Incorreta:** A decomposição em 3FN justamente reforça a integridade referencial via FK `cod_municipio`.

---

### Questão 2 (`fd-02`) — Modelagem Dimensional (Star Schema e SCD) | Dificuldade: Média
Um Data Warehouse da Receita Federal precisa acompanhar a arrecadação histórica de empresas que migram, ao longo dos anos, entre os regimes *Simples Nacional*, *Lucro Presumido* e *Lucro Real*, preservando fielmente o regime vigente na data de cada fato gerador para análises temporais.

Para atender a esse requisito na dimensão `dim_contribuinte`, a técnica dimensional adequada é:

- **A)** SCD Tipo 0, sobrescrevendo o regime apenas no encerramento do exercício fiscal.
- **B)** SCD Tipo 1, substituindo o regime anterior pelo atual na mesma linha da dimensão.
- **C)** SCD Tipo 2, inserindo uma nova linha com nova chave substituta (*surrogate key*) e atributos de vigência (`data_inicio`, `data_fim`, `flag_ativo`).
- **D)** conversão da tabela `dim_contribuinte` em tabela Fato desnormalizada sem chave primária.
- **E)** eliminação das chaves substitutas, vinculando a tabela Fato diretamente ao nome fantasia da empresa.

> **Gabarito: C**
> - **A) Incorreta:** SCD Tipo 0 mantém valores imutáveis (não registra alterações).
> - **B) Incorreta:** SCD Tipo 1 sobrescreve o valor antigo, **destruindo o histórico** — impossibilitando saber qual era o regime na data do fato gerador passado!
> - **C) Correta:** **SCD Tipo 2** é a técnica padrão de DW para preservar histórico completo das mudanças de atributos dimensionais, criando nova versão da linha com *surrogate key* e janela de vigência.
> - **D) e E) Incorretas:** Violam fundamentos elementares de modelagem dimensional (Fato guarda métricas, não atributos descritivos de entidade; nome fantasia muda e nunca deve ser chave).

---

### Questão 3 (`fd-03`) — NoSQL e Arquitetura Lakehouse | Dificuldade: Média
Para investigar um esquema complexo de emissão de notas fiscais frias envolvendo centenas de empresas de fachada, sócios interpostos ("laranjas") e transferências circulares de créditos tributários em múltiplos níveis de profundidade, qual categoria de banco de dados NoSQL foi projetada especificamente para percorrer esses relacionamentos complexos com alta performance?

- **A)** Chave-Valor (ex.: Redis).
- **B)** Orientado a Documentos (ex.: MongoDB).
- **C)** Orientado a Colunas / Família de Colunas (ex.: Cassandra).
- **D)** Orientado a Grafos (ex.: Neo4j).
- **E)** Arquivo plano CSV em armazenamento frio.

> **Gabarito: D**
> - **A) Incorreta:** Bancos Chave-Valor são ótimos para lookup direto por chave/cache, mas não modelam travessia de relacionamentos complexos.
> - **B) Incorreta:** Bancos de Documentos são excelentes para estruturas hierárquicas JSON/XML autocontidas, não para travessias multi-salto entre entidades interconectadas.
> - **C) Incorreta:** Colunares como Cassandra brilham em ingestão massiva de séries temporais/logs, não em grafos societários.
> - **D) Correta:** Bancos **Orientados a Grafos** armazenam nós (empresas, CPFs, NFs) e arestas tipadas diretamente como estruturas de primeira classe, executando consultas de múltiplos saltos (detecção de ciclos de fraude/laranjas) em milissegundos.
> - **E) Incorreta:** CSV nem sequer é banco NoSQL e tem desempenho péssimo para travessia relacional.

---

### Questão 4 (`fd-04`) — SQL: `NULL`, `COUNT` e `AVG` (Verificado em SQLite!) | Dificuldade: Média
Considere a tabela `notas_fiscais` com as 3 linhas emitidas pelo contribuinte `id_contrib = 1`:

| `id_nf` | `id_contrib` | `valor` | `imposto` |
| :---: | :---: | :---: | :---: |
| 101 | 1 | 1000 | 180 |
| 102 | 1 | 2000 | 360 |
| 103 | 1 | 1500 | `NULL` |

Ao executar a consulta SQL padrão abaixo:
```sql
SELECT COUNT(*), COUNT(imposto), AVG(imposto), AVG(COALESCE(imposto, 0))
FROM notas_fiscais
WHERE id_contrib = 1;
```
O resultado retornado será:

- **A)** `3, 3, 180.0, 180.0`
- **B)** `3, 2, 270.0, 180.0`
- **C)** `2, 2, 270.0, 270.0`
- **D)** `3, 2, NULL, 180.0`
- **E)** `3, 2, 180.0, 270.0`

> **Gabarito: B**
> - **Análise passo a passo (verificada em SQLite):**
>   - `COUNT(*)` conta **todas** as linhas selecionadas (inclusive onde `imposto` é `NULL`) = **3**.
>   - `COUNT(imposto)` conta apenas os valores **não nulos** (`180` e `360`) = **2**.
>   - `AVG(imposto)` ignora `NULL` tanto no numerador quanto no denominador: $(180 + 360) / 2 = \mathbf{270.0}$.
>   - `AVG(COALESCE(imposto, 0))` substitui `NULL` por `0`, entrando no denominador: $(180 + 360 + 0) / 3 = \mathbf{180.0}$.
> - **B) Correta** (`3, 2, 270.0, 180.0`). As demais alternativas erram o comportamento de `COUNT(col)` ou do denominador de `AVG` com `NULL`.

---

### Questão 5 (`fd-05`) — SQL: `LEFT JOIN` com Filtro em `WHERE` vs. `ON` (Verificado!) | Dificuldade: Difícil
Considere `contribuintes(id_contrib)` com IDs `{1, 2, 3, 4}` e `notas_fiscais(id_nf, id_contrib, valor)` contendo:
`(101, 1, 1000)`, `(102, 1, 2000)`, `(103, 1, 1500)`, `(104, 2, 2000)`, `(105, 2, 500)`, `(106, 3, 800)`.

Compare as duas consultas SQL abaixo:
```sql
-- Consulta 1
SELECT c.id_contrib, COUNT(n.id_nf)
FROM contribuintes c
LEFT JOIN notas_fiscais n ON c.id_contrib = n.id_contrib
WHERE n.valor > 1000
GROUP BY c.id_contrib;

-- Consulta 2
SELECT c.id_contrib, COUNT(n.id_nf)
FROM contribuintes c
LEFT JOIN notas_fiscais n ON c.id_contrib = n.id_contrib AND n.valor > 1000
GROUP BY c.id_contrib;
```
Assinale a alternativa correta sobre o número de linhas retornadas por cada consulta.

- **A)** Ambas retornam 4 linhas, pois ambas utilizam `LEFT JOIN`.
- **B)** A Consulta 1 retorna 2 linhas (`id_contrib` 1 e 2) e a Consulta 2 retorna 4 linhas (com contagem `0` para os contribuintes 3 e 4).
- **C)** A Consulta 1 retorna 4 linhas e a Consulta 2 retorna 2 linhas.
- **D)** Ambas retornam 3 linhas, excluindo apenas o contribuinte 4 por não possuir notas fiscais.
- **E)** A Consulta 2 gera erro de sintaxe porque condições de valor não podem aparecer na cláusula `ON`.

> **Gabarito: B**
> - **A) Incorreta:** Na Consulta 1, o predicado `WHERE n.valor > 1000` é avaliado **após** o `LEFT JOIN`; linhas sem correspondência têm `n.valor = NULL` (`NULL > 1000` é `UNKNOWN`) e linhas do contribuinte 3 têm `800 <= 1000`, sendo eliminadas — convertendo efetivamente o `LEFT JOIN` em `INNER JOIN`!
> - **B) Correta (verificado em SQLite):** Consulta 1 retorna `[(1, 2), (2, 1)]` (2 linhas). Consulta 2 aplica `n.valor > 1000` **durante** a junção (`ON`), preservando todos os registros da tabela esquerda e retornando `[(1, 2), (2, 1), (3, 0), (4, 0)]` (4 linhas)!
> - **C) e D) Incorretas:** Invertem ou erram o efeito do `WHERE` pós-junção.
> - **E) Incorreta:** Predicados adicionais na cláusula `ON` são 100% válidos no SQL padrão e representam a forma correta de filtrar a tabela direita preservando o `LEFT JOIN`.

---

### Questão 6 (`fd-06`) — SQL: Window Functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`) | Dificuldade: Média
Na tabela `arrecadacao(id, valor)` com 4 registros `(1, 500)`, `(2, 500)`, `(3, 300)` e `(4, 200)`, executa-se:
```sql
SELECT id,
       ROW_NUMBER() OVER (ORDER BY valor DESC, id ASC) AS rn,
       RANK()       OVER (ORDER BY valor DESC)         AS rk,
       DENSE_RANK() OVER (ORDER BY valor DESC)         AS drk
FROM arrecadacao
ORDER BY valor DESC, id ASC;
```
Para a linha de `id = 3` (valor `300`), os valores de `rn`, `rk` e `drk` serão, respectivamente:

- **A)** `3, 3, 3`
- **B)** `3, 2, 2`
- **C)** `3, 3, 2`
- **D)** `2, 2, 2`
- **E)** `3, 4, 3`

> **Gabarito: C**
> - **Verificação linha a linha (confirmada em SQLite):**
>   - `id=1 (500)` → `rn=1, rk=1, drk=1`
>   - `id=2 (500)` → `rn=2, rk=1, drk=1` (empate!)
>   - **`id=3 (300)` → `rn=3` (sequencial), `rk=3` (pula o 2 após empate duplo!), `drk=2` (não pula posições!)**
>   - `id=4 (200)` → `rn=4, rk=4, drk=3`
> - **C) Correta** (`3, 3, 2`). As demais confundem o salto de `RANK` com a continuidade de `DENSE_RANK`.

---

### Questão 7 (`fd-07`) — SQL: `SUM() OVER` e `LAG()` (Verificado em SQLite!) | Dificuldade: Difícil
Sobre a mesma sequência mensal da região `'SE'` (`mes=1: 500`, `mes=2: 500`, `mes=3: 300`, `mes=4: 200`), executa-se:
```sql
SELECT mes,
       SUM(valor) OVER (PARTITION BY regiao ORDER BY mes) AS acum,
       valor - LAG(valor, 1, 0) OVER (PARTITION BY regiao ORDER BY mes) AS diff
FROM arrecadacao
WHERE regiao = 'SE'
ORDER BY mes;
```
Na linha correspondente a **`mes = 3`**, os valores de `acum` e `diff` serão, respectivamente:

- **A)** `1300` e `-200`
- **B)** `1500` e `-200`
- **C)** `1300` e `+200`
- **D)** `800` e `-200`
- **E)** `1300` e `NULL`

> **Gabarito: A**
> - **Verificação passo a passo (SQLite):**
>   - `mes=1`: `acum = 500`, `LAG = 0` (valor default), `diff = 500 - 0 = 500`.
>   - `mes=2`: `acum = 500 + 500 = 1000`, `LAG = 500`, `diff = 500 - 500 = 0`.
>   - **`mes=3`: `acum = 500 + 500 + 300 = 1300`, `LAG = 500` (valor do mês 2), `diff = 300 - 500 = -200`!**
> - **A) Correta.** **B)** usou o total geral (`1500`), ignorando o `ORDER BY mes` dentro do `OVER()` (que cria soma acumulada!). **C)** inverteu o sinal de `diff`. **D)** somou apenas dois meses. **E)** ignorou que no mês 3 há mês anterior (`500`).

---

### Questão 8 (`fd-08`) — SQL: Armadilha `NOT IN` com `NULL` vs. `NOT EXISTS` | Dificuldade: Difícil
A tabela `contribuintes` possui `id_contrib` = `{1, 2, 3, 4}` e a tabela `auditados` possui `id_contrib` = `{1, NULL}`. Considere a consulta:
```sql
SELECT id_contrib
FROM contribuintes
WHERE id_contrib NOT IN (SELECT id_contrib FROM auditados);
```
De acordo com a lógica ternária do SQL padrão, essa consulta retornará:

- **A)** `2, 3, 4`
- **B)** `2, 3, 4, NULL`
- **C)** nenhuma linha (conjunto vazio).
- **D)** `1, 2, 3, 4`
- **E)** erro de execução por comparação com valor nulo.

> **Gabarito: C**
> - **Análise lógica (verificada em SQLite):** `x NOT IN (1, NULL)` equivale a `(x <> 1) AND (x <> NULL)`. Para `x = 2`, `(2 <> 1)` é `TRUE`, mas `(2 <> NULL)` é `UNKNOWN`; e `TRUE AND UNKNOWN = UNKNOWN`! Como o `WHERE` aceita apenas linhas onde a condição é `TRUE`, **nenhuma linha é retornada!**
> - **C) Correta.** Para evitar essa armadilha clássica, usa-se `NOT EXISTS` ou filtra-se `WHERE id_contrib IS NOT NULL` dentro da subconsulta.

---

### Questão 9 (`fd-09`) — SQL: Ordem Lógica (`WHERE` vs. `GROUP BY` vs. `HAVING`) | Dificuldade: Média
Sobre a ordem lógica de execução e o uso das cláusulas `WHERE` e `HAVING` no SQL padrão, assinale a alternativa **correta**.

- **A)** A cláusula `HAVING` é executada antes do `GROUP BY` para descartar linhas individuais antes do agrupamento.
- **B)** É válido utilizar `WHERE SUM(valor) > 10000` sempre que a consulta possuir cláusula `GROUP BY`.
- **C)** A cláusula `WHERE` filtra tuplas antes do agrupamento (`GROUP BY`), enquanto `HAVING` filtra grupos resultantes após o agrupamento, podendo usar funções de agregação.
- **D)** Um apelido (*alias*) de coluna definido na lista do `SELECT` pode ser referenciado livremente na cláusula `WHERE` do SQL ANSI.
- **E)** A cláusula `ORDER BY` é executada antes de `GROUP BY` e `HAVING`.

> **Gabarito: C**
> - **A) Incorreta:** `HAVING` executa **depois** do `GROUP BY`, filtrando grupos.
> - **B) Incorreta:** Funções de agregação (`SUM`, `AVG`, `COUNT`) não são permitidas diretamente na cláusula `WHERE`.
> - **C) Correta:** Descreve com precisão a ordem lógica ANSI (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`).
> - **D) Incorreta:** `WHERE` executa antes do `SELECT`; logo, aliases do `SELECT` não são visíveis no `WHERE` (apenas no `ORDER BY`).
> - **E) Incorreta:** `ORDER BY` é uma das últimas etapas executadas (logo antes de `LIMIT/OFFSET`).

---

### Questão 10 (`fd-10`) — Python: Slicing e *List Comprehension* (Verificado!) | Dificuldade: Média
Analise o trecho de código Python 3 abaixo:
```python
notas = [120, 450, 80, 900, 300, 150]
res = [x * 2 for x in notas[1:5] if x % 100 == 0]
print(res)
```
Qual será a saída exibida na tela?

- **A)** `[900, 300]`
- **B)** `[1800, 600]`
- **C)** `[1800, 600, 300]`
- **D)** `[900, 1800, 600]`
- **E)** `[240, 1800, 600]`

> **Gabarito: B**
> - **Rastreamento verificado em Python 3:**
>   1. `notas` tem índices `0:120, 1:450, 2:80, 3:900, 4:300, 5:150`.
>   2. `notas[1:5]` (início 1 inclusivo, fim 5 exclusivo!) = `[450, 80, 900, 300]`.
>   3. Filtro `x % 100 == 0` (divisível por 100): restam `[900, 300]` (450 e 80 têm resto 50 e 80).
>   4. Expressão `x * 2`: `[1800, 600]`.
> - **B) Correta.** As demais erram o fatiamento (`1:5`), esquecem a multiplicação por 2 ou aplicam mal o operador módulo `%`.

---

### Questão 11 (`fd-11`) — Python: Mutabilidade, *Aliasing* vs. Cópia e `set` (Verificado!) | Dificuldade: Difícil
Analise o código Python 3 abaixo:
```python
a = [10, 20, 30]
b = a
c = a[:]
b.append(40)
c.append(50)
print(sum(a), sum(c))
```
A saída impressa será:

- **A)** `60 110`
- **B)** `100 110`
- **C)** `100 150`
- **D)** `60 150`
- **E)** `100 100`

> **Gabarito: B**
> - **Rastreamento verificado em Python 3:**
>   - `b = a` cria um **alias** (ambas apontam para a mesma lista em memória!).
>   - `c = a[:]` cria uma **cópia independente** (`[10, 20, 30]`).
>   - `b.append(40)` modifica a lista compartilhada por `a` e `b` → `a = [10, 20, 30, 40]`, logo `sum(a) = 100`.
>   - `c.append(50)` modifica apenas `c` → `c = [10, 20, 30, 50]`, logo `sum(c) = 110`.
> - **B) Correta** (`100 110`).

---

### Questão 12 (`fd-12`) — `pandas`: `loc` vs. `iloc` e `groupby` com `NaN` | Dificuldade: Difícil
Considere um DataFrame `df` no `pandas` com índice padrão `0, 1, 2, 3` contendo os registros:
`0: ('SP', 100)`, `1: ('SP', 200)`, `2: ('SP', np.nan)`, `3: ('RJ', 300)`, nas colunas `['uf', 'val']`.

Assinale a alternativa **correta** sobre o comportamento do `pandas`:

- **A)** `df.iloc[0:2]` retorna 3 linhas (índices 0, 1 e 2), pois `iloc` inclui o limite superior.
- **B)** `df.loc[0:2]` retorna apenas 2 linhas (índices 0 e 1), pois `loc` exclui o limite superior.
- **C)** Para o grupo `'SP'` em `df.groupby('uf')['val']`, `.count()` retorna `2`, `.size()` retorna `3` e `.mean()` retorna `150.0`.
- **D)** Para o grupo `'SP'`, `.mean()` retorna `100.0`, pois `pandas` trata `np.nan` como zero por padrão.
- **E)** `df.dropna()` substitui automaticamente todos os valores `np.nan` pela média da coluna.

> **Gabarito: C**
> - **A) e B) Incorretas:** Invertem exatamente a regra de ouro! `iloc[0:2]` (posicional) **exclui** o fim (retorna 2 linhas: 0 e 1); `loc[0:2]` (por rótulo) **inclui** o fim (retorna 3 linhas: 0, 1 e 2)!
> - **C) Correta:** No grupo `'SP'`, há 3 linhas no total (`size() = 3`), das quais 2 possuem `val` não nulo (`count() = 2`), e a média dos não nulos é $(100 + 200)/2 = 150{,}0$!
> - **D) Incorreta:** `pandas` **ignora** `NaN` no cálculo da média (`skipna=True`), não substitui por zero.
> - **E) Incorreta:** `dropna()` **remove** linhas/colunas com valores ausentes; quem preenche é `fillna()`.

---

### Questão 13 (`fd-13`) — Linguagem R (`dplyr`, `NA` e Indexação) | Dificuldade: Média
Um auditor utiliza a linguagem R com o pacote `dplyr` para analisar um vetor numérico `v <- c(10, 20, NA, 30)` e um `data.frame` chamado `fisco`. Assinale a alternativa **correta**.

- **A)** Em R, `v[1]` retorna `20`, pois vetores começam no índice zero como em Python.
- **B)** A chamada `mean(v)` retorna automaticamente `20`, ignorando `NA` sem necessidade de parâmetros adicionais.
- **C)** A chamada `mean(v, na.rm = TRUE)` retorna `20`, enquanto `mean(v)` sem esse argumento retorna `NA`.
- **D)** No pacote `dplyr`, a função `filter()` cria novas colunas calculadas, enquanto `mutate()` filtra linhas.
- **E)** O operador `<-` em R é utilizado exclusivamente para comparações lógicas de menor que.

> **Gabarito: C**
> - **A) Incorreta:** R é **1-based** (`v[1]` retorna `10`!).
> - **B) Incorreta:** Em R, funções agregadoras como `mean(v)` propagam `NA` e retornam `NA`, a menos que `na.rm = TRUE` seja informado!
> - **C) Correta:** Com `na.rm = TRUE`, `NA` é removido e `(10 + 20 + 30) / 3 = 20`.
> - **D) Incorreta:** Inverte os verbos do `dplyr`: `filter()` filtra **linhas**, `select()` seleciona **colunas**, `mutate()` **cria/transforma colunas**.
> - **E) Incorreta:** `<-` é o operador idiomaticamente padrão de **atribuição** em R.

---

### Questão 14 (`fd-14`) — Matriz de Confusão e Métricas de Fraude Fiscal (Verificado!) | Dificuldade: Média
Um classificador binário de detecção de fraudes fiscais avaliou 1.000 declarações e produziu a seguinte matriz de confusão:
- **Verdadeiros Positivos (TP):** 80
- **Falsos Negativos (FN):** 20
- **Falsos Positivos (FP):** 40
- **Verdadeiros Negativos (TN):** 860

Assinale a alternativa que apresenta corretamente a **Acurácia**, a **Precisão**, o **Recall (Sensibilidade)** e o **F1-Score** aproximados do modelo.

- **A)** Acurácia = 94,0%; Precisão = 80,0%; Recall = 66,7%; F1-Score = 72,7%.
- **B)** Acurácia = 94,0%; Precisão = 66,7%; Recall = 80,0%; F1-Score = 72,7%.
- **C)** Acurácia = 86,0%; Precisão = 66,7%; Recall = 80,0%; F1-Score = 73,3%.
- **D)** Acurácia = 94,0%; Precisão = 95,6%; Recall = 80,0%; F1-Score = 87,1%.
- **E)** Acurácia = 88,0%; Precisão = 66,7%; Recall = 95,6%; F1-Score = 78,6%.

> **Gabarito: B**
> - **Cálculos verificados em Python:**
>   - $\text{Acurácia} = \frac{80 + 860}{1000} = 0{,}94 = \mathbf{94{,}0\%}$.
>   - $\text{Precisão} = \frac{TP}{TP + FP} = \frac{80}{80 + 40} = \frac{80}{120} = \frac{2}{3} \approx \mathbf{66{,}7\%}$.
>   - $\text{Recall} = \frac{TP}{TP + FN} = \frac{80}{80 + 20} = \frac{80}{100} = \mathbf{80{,}0\%}$.
>   - $\text{F1-Score} = 2 \times \frac{\frac{2}{3}\cdot\frac{4}{5}}{\frac{2}{3}+\frac{4}{5}} = \frac{8}{11} \approx \mathbf{72{,}7\%}$ *(média harmônica, sempre menor ou igual à média aritmética 73,3%!)*.
> - **B) Correta.** **A)** inverteu Precisão e Recall; **C)** errou Acurácia e usou média aritmética no lugar do F1; **D)** confundiu Precisão com Especificidade ($860/900 = 95{,}6\%$); **E)** errou Acurácia e Recall.

---

### Questão 15 (`fd-15`) — Overfitting, *Ensemble* e Classes Desbalanceadas | Dificuldade: Difícil
Em um projeto de detecção de sonegação aduaneira onde apenas 0,8% das Declarações de Importação são fraudulentas, um analista treinou uma árvore de decisão sem limite de profundidade obtendo 99,9% de acurácia no treino e 99,2% de acurácia no teste — porém, ao inspecionar a matriz de confusão do teste, descobriu que o modelo quase nunca identificava fraudes reais.

Sobre esse cenário, assinale a alternativa **correta**.

- **A)** A acurácia de 99,2% no teste prova que o modelo atingiu desempenho excelente e está pronto para produção.
- **B)** O cenário ilustra o paradoxo da acurácia em classes desbalanceadas combinado com *overfitting* da árvore sem poda; deve-se avaliar Precisão, Recall, F1/PR-AUC e aplicar técnicas como *Stratified k-fold*, ajuste de pesos de classe ou algoritmos de *ensemble* regularizados.
- **C)** Para resolver o *overfitting*, deve-se aumentar ainda mais a profundidade máxima da árvore e remover a validação cruzada.
- **D)** O algoritmo **Random Forest** reduz o viés treinando árvores sequencialmente sobre os resíduos das anteriores, enquanto o **XGBoost** treina árvores independentes em paralelo via *bagging*.
- **E)** Deve-se aplicar SMOTE (sobreamostragem sintética) em toda a base de dados antes de dividir treino e teste para maximizar a generalização.

> **Gabarito: B**
> - **A) Incorreta:** Com 99,2% de casos legítimos, prever "tudo legítimo" já dá 99,2% de acurácia com Recall = 0%!
> - **B) Correta:** Diagnóstico técnico impecável: paradoxo da acurácia + *overfitting* de árvore sem poda + métricas e práticas corretas.
> - **C) Incorreta:** Aumentar a profundidade piora o *overfitting*!
> - **D) Incorreta:** Inverte os conceitos! **Random Forest** usa *Bagging* (paralelo → reduz variância); **XGBoost** usa *Boosting* (sequencial nos resíduos → reduz viés)!
> - **E) Incorreta:** Aplicar SMOTE antes do `train_test_split` causa **Data Leakage** grave (exemplos sintéticos derivados do teste contaminam o treino)!

---

### Questão 16 (`fd-16`) — Aprendizado Não Supervisionado (K-Means, DBSCAN, PCA, Impureza Gini) | Dificuldade: Difícil
Um nó de uma árvore de decisão fiscal contém 30 empresas fraudulentas e 70 regulares. Em paralelo, outra equipe aplica algoritmos não supervisionados para segmentar contribuintes sem rótulos prévios, buscando identificar grupos de formatos irregulares e isolar comportamentos anômalos (*outliers*) sem fixar previamente o número de clusters.

O **Índice de Gini** desse nó e o **algoritmo não supervisionado** mais adequado ao segundo objetivo são, respectivamente:

- **A)** `0,42` e **DBSCAN**.
- **B)** `0,58` e **K-Means**.
- **C)** `0,42` e **K-Means**.
- **D)** `0,21` e **PCA**.
- **E)** `0,50` e **Apriori**.

> **Gabarito: A**
> - **Cálculo do Índice de Gini (verificado em Python):**
>   $$\text{Gini} = 1 - (p_1^2 + p_2^2) = 1 - (0{,}30^2 + 0{,}70^2) = 1 - (0{,}09 + 0{,}49) = 1 - 0{,}58 = \mathbf{0{,}42}$$
> - **Algoritmo:** **DBSCAN** agrupa por densidade, **não exige definir $k$** previamente, identifica clusters de formatos arbitrários e classifica pontos isolados como **ruído/outliers** (ao contrário do K-Means, que exige $k$ e assume clusters esféricos).
> - **A) Correta.**

---

### Questão 17 (`fd-17`) — Big Data (Spark, Kafka e Formatos Parquet/Avro) | Dificuldade: Média
A Receita Federal recebe milhões de eventos de NF-e por minuto em fluxo contínuo e precisa: (I) ingerir e distribuir esse fluxo em tempo real de forma tolerante a falhas; (II) processá-lo rapidamente em memória para cálculos analíticos e ML; e (III) armazenar o histórico consolidado em um Data Lakehouse otimizado para consultas analíticas que agregam apenas 4 colunas de tabelas com 80 colunas e bilhões de linhas.

A combinação tecnológica mais adequada para (I), (II) e (III) é, respectivamente:

- **A)** MapReduce, CSV e Avro.
- **B)** Apache Kafka, Apache Spark e Apache Parquet.
- **C)** Apache Parquet, MapReduce e JSON.
- **D)** Redis, Hadoop HDFS e CSV.
- **E)** Apache Avro, Apache Kafka e XML.

> **Gabarito: B**
> - **B) Correta:** (I) **Apache Kafka** (streaming distribuído de eventos em tempo real); (II) **Apache Spark** (processamento distribuído *in-memory* para analytics e ML); (III) **Apache Parquet** (formato colunar comprimido que lê apenas as 4 colunas necessárias, ignorando as outras 76!).
> - **A), C), D) e E) Incorretas:** Trocam papéis de ingestão/processamento/armazenamento ou usam formatos orientados a linha/texto (CSV, JSON, XML, Avro) inadequados para projeção analítica colunar massiva.

---

### Questão 18 (`fd-18`) — IA Generativa, Embeddings e RAG | Dificuldade: Média
Um órgão fiscal pretende implantar um assistente baseado em LLM para responder dúvidas de auditores sobre Instruções Normativas recentes da RFB, reduzindo o risco de alucinações, garantindo citação de artigos vigentes e evitando o custo de retreinar os pesos do modelo a cada nova norma publicada.

A arquitetura mais recomendada para esse objetivo é:

- **A)** elevar a *temperatura* do LLM para `1.5` para que ele deduza novas normas com maior criatividade.
- **B)** utilizar **RAG (*Retrieval-Augmented Generation*)**, indexando as normas em vetores (*embeddings*) em um banco vetorial para recuperar os trechos pertinentes e injetá-los no contexto do prompt.
- **C)** desativar o mecanismo de *Self-Attention* do Transformer para impedir a leitura do contexto.
- **D)** realizar pré-treinamento completo (*from scratch*) do modelo toda semana com o Diário Oficial.
- **E)** substituir o LLM por um algoritmo K-Means não supervisionado.

> **Gabarito: B**
> - **A) Incorreta:** Aumentar temperatura eleva aleatoriedade e alucinação!
> - **B) Correta:** **RAG** resolve exatamente esse problema: mantém a base normativa externa atualizada (indexada via *embeddings*), recupera os trechos relevantes e ancora a geração do LLM neles, reduzindo alucinações e permitindo rastreabilidade/citações sem retreinamento caro.
> - **C) Incorreta:** *Self-Attention* é o núcleo do Transformer que permite compreender contexto.
> - **D) Incorreta:** Pré-treinamento semanal *from scratch* é financeiramente e operacionalmente inviável.
> - **E) Incorreta:** K-Means faz clusterização numérica, não geração de respostas jurídicas em linguagem natural.

---

### Questão 19 (`fd-19`) — Segurança da Informação, Assinatura Digital (ICP-Brasil) e OWASP | Dificuldade: Média
Ao transmitir uma Nota Fiscal Eletrônica (NF-e) assinada digitalmente com certificado ICP-Brasil (e-CNPJ), o emissor gera um resumo criptográfico (**hash SHA-256**) do XML e cifra esse resumo com sua **chave privada**.

Assinale a alternativa **correta** sobre as propriedades garantidas por essa assinatura digital e sobre a proteção contra *SQL Injection* na aplicação receptora.

- **A)** A assinatura digital garante confidencialidade absoluta do conteúdo do XML, impedindo que terceiros leiam os valores da nota.
- **B)** A assinatura digital garante **autenticidade, integridade e não repúdio**, sendo verificada por qualquer interessado com a **chave pública** do emissor; e a principal defesa contra *SQL Injection* é o uso de **consultas parametrizadas (*Prepared Statements*)**.
- **C)** A função hash SHA-256 permite reverter o resumo criptográfico para recuperar o XML original caso o arquivo seja perdido.
- **D)** A assinatura digital utiliza criptografia exclusivamente simétrica (AES), compartilhando a chave privada com todos os destinatários.
- **E)** Para garantir confidencialidade, o emissor deve cifrar a mensagem usando sua própria chave privada.

> **Gabarito: B**
> - **A) Incorreta:** Assinatura digital **NÃO garante confidencialidade** (o XML trafega legível salvo se também for cifrado com a chave pública do destinatário ou sobre canal TLS!).
> - **B) Correta:** Resumo perfeito! Assinatura (hash cifrado com chave privada do emissor → validado com chave pública do emissor) assegura **Autenticidade, Integridade e Não Repúdio**; e *Prepared Statements* (consultas parametrizadas) separam código SQL de dados, neutralizando *SQL Injection*.
> - **C) Incorreta:** Hash é **unidirecional** (não reversível!).
> - **D) Incorreta:** Assinatura digital usa criptografia **assimétrica** + hash; e a chave privada **jamais** é compartilhada!
> - **E) Incorreta:** Se cifrar com a própria chave privada, qualquer pessoa com a chave pública consegue abrir — não há confidencialidade! Confidencialidade exige cifrar com a **chave pública do destinatário**.

---

### Questão 20 (`fd-20`) — LGPD (Lei nº 13.709/2018) no Poder Público e Dados Fiscais | Dificuldade: Difícil
À luz da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD) aplicada à atuação da Receita Federal, assinale a alternativa **correta**.

- **A)** A Receita Federal depende de consentimento prévio e expresso de cada contribuinte para cruzar declarações de Imposto de Renda com dados bancários obtidos legalmente.
- **B)** Os dados de renda declarada e o número de CPF são classificados expressamente pela LGPD como "dados pessoais sensíveis".
- **C)** Dados anonimizados, cujo processo de anonimização não possa ser revertido com meios técnicos razoáveis, não são considerados dados pessoais para os fins da LGPD.
- **D)** O Poder Público tem autorização irrestrita para comercializar ou transferir bases de dados pessoais de contribuintes a empresas privadas de crédito sem previsão legal.
- **E)** Caso ocorra um incidente de segurança com risco relevante aos titulares, o controlador fica dispensado de comunicar a ANPD quando se tratar de órgão da Administração Direta.

> **Gabarito: C**
> - **A) Incorreta:** O tratamento pelo Poder Público para fiscalização tributária dispensa consentimento, amparando-se no cumprimento de obrigação legal e execução de políticas públicas/competências legais (arts. 7º, II e III, e 23).
> - **B) Incorreta:** Pegadinha clássica FGV! Renda, patrimônio e CPF **não** constam no rol taxativo de **dados pessoais sensíveis** do art. 5º, II da LGPD (origem racial/étnica, religião, opinião política, sindicato, saúde/vida sexual, genético/biométrico) — embora tenham proteção específica pelo sigilo fiscal (CTN, art. 198).
> - **C) Correta:** Literalidade do **art. 12 da LGPD**: dados anonimizados não são considerados dados pessoais, salvo quando o processo de anonimização puder ser revertido utilizando esforços razoáveis.
> - **D) Incorreta:** O **art. 26, § 1º** veda a transferência pelo Poder Público de dados pessoais a entidades privadas, salvo exceções legais taxativas.
> - **E) Incorreta:** O **art. 48** obriga o controlador (inclusive público!) a comunicar à ANPD e ao titular incidentes que possam acarretar risco ou dano relevante.

---

## 7. Checklist de Revisão Rápida — 24h Antes da Prova

- [ ] **Normalização:** 1FN = atômico; 2FN = sem dependência parcial (só se PK composta); 3FN = sem dependência transitiva; BCNF = todo determinante é superchave.
- [ ] **DW:** Star Schema (rápido, menos JOINs) vs. Snowflake (dimensões normalizadas); **SCD Tipo 2** preserva histórico com nova linha + *surrogate key*.
- [ ] **SQL:** Ordem `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`; `AVG` ignora `NULL`; `LEFT JOIN` com filtro da direita no `WHERE` vira `INNER JOIN`; `NOT IN` com `NULL` retorna **vazio**!
- [ ] **Window Functions:** `ROW_NUMBER` (1,2,3,4), `RANK` (1,1,3,4), `DENSE_RANK` (1,1,2,3), `LAG`/`LEAD`, `SUM() OVER (PARTITION BY ... ORDER BY ...)`.
- [ ] **Python/R:** `loc` (inclusivo!) vs. `iloc` (exclusivo!); `b = a` é alias; `c = a[:]` é cópia; R é **1-based** e `mean()` precisa de `na.rm = TRUE`.
- [ ] **ML:** Precisão $= \frac{TP}{TP+FP}$; Recall $= \frac{TP}{TP+FN}$; F1 = média harmônica; classes desbalanceadas → **nunca** confie só na Acurácia! Random Forest = Bagging (↓ variância); XGBoost = Boosting (↓ viés).
- [ ] **Big Data & IA:** Kafka (streaming), Spark (in-memory), Parquet (colunar analítico), Avro (linha/schema); RAG = embeddings + busca + LLM (↓ alucinação sem retreinar).
- [ ] **Segurança & LGPD:** Assinatura digital = Hash + chave **privada** do emissor (Autenticidade + Integridade + Não Repúdio; **NÃO** confidencialidade!); CPF/renda ≠ dado pessoal sensível na LGPD; dado anonimizado irreversível fora da LGPD.
