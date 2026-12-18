# Exportação da sessão: Pílulas de Conhecimento LM Consultoria

Exportado em 18/12/2026. Este arquivo reúne o objetivo, as decisões, as preferências, as fontes, o processo, o registro de postagens e todas as legendas produzidas nesta sessão. Ele foi feito para ser lido sozinho ou carregado como contexto em outra conversa.

## 1. Objetivo
- Criar diariamente uma postagem para o LinkedIn de Ewander Ferreira de Macedo (LM Consultoria): uma arte de 1080x1350 e uma legenda, no formato de "pílula de conhecimento".
- O conteúdo vem do contexto da LM Consultoria (`documentario_ewander.html`), do material da Mentoria de Carreira e das apostilas FGV. Esse material veio da sessão "Slides LM Consultoria" e está resumido em `posts/CONTEXTO_MENTORIA_FGV.md`.
- Uma tarefa agendada entrega uma nova pílula todos os dias por volta das 17h (horário de Brasília).

## 2. Pedidos e decisões, em ordem
1. Criar uma pílula diária com legenda, começando no próprio dia (14/11/2026), com entrega diária às 17h.
2. Usar a sessão "Slides LM Consultoria" como contexto, com esse material como fonte obrigatória em todos os dias.
3. Feedback sobre a #04: o título passou a ser **"Maior é o que serve"**. A legenda diz que o líder relevante investe em ouvir, discernir e servir a sua equipe. Regra que vale para todas as pílulas: títulos curtos, afirmativos e inspiradores, nunca "não existe X certo". A liderança é tratada como serviço.
4. Diversificar as artes: cores diferentes, fotos quando possível, tom sóbrio e corporativo, cada dia diferente do anterior. Para isso foram criados 6 layouts e 8 temas, com regra de rodízio.
5. Transformar as artes em uma apresentação corporativa no padrão Neki (projeto Neki RH), com acréscimos das apostilas. O resultado foi um deck de 20 slides (artifact Slides), mostrado na conversa e depois exportado para PowerPoint: `apresentacao-pilulas/Pilulas_de_Lideranca_LM_Consultoria.pptx`.
6. Montar um carrossel com os prints do Zoom da aula inaugural da disciplina Mentoria de Carreira, na Residência em TIC e na Residência em Dados do Serratec, sem janelas vazias nem pessoas repetidas, e com legenda. A pedido do Ewander, a logo e as referências à LM foram removidas do carrossel. Arquivos em `posts/carrossel-aula-inaugural-serratec/`.
7. Pergunta ainda sem resposta: as pílulas diárias também devem ficar sem a marca LM? Por enquanto, a marca continua nelas.

## 3. Voz e preferências
- Tom de consultor sênior falando com executivos e líderes: direto, reflexivo e prático. Frases curtas e sem jargão vazio.
- A legenda termina com uma pergunta e traz de 3 a 7 hashtags.
- O título é uma frase-chave afirmativa, com o trecho de destaque em `<em>`. O modelo é "Maior é o que serve".
- A liderança aparece como serviço: ouvir, discernir e servir. A FGV entra como base, não como protagonista.
- A legenda segue o estilo da #04: gancho, três pontos numerados (1️⃣ 2️⃣ 3️⃣), aplicação para quem lidera, pergunta final e a linha "📚 Fonte".
- Transparência: a legenda informa quando a citação aponta só a unidade ou o tema da apostila, sem página, ou quando a lista de três itens é uma síntese própria.

## 4. Identidade visual e rodízio
- Layouts:
  - classic
  - editorial
  - photo
  - quote
  - band (com `keyword` vertical)
  - cards
- Temas:
  - navy
  - ivory
  - burgundy
  - graphite
  - teal
  - cobalt
  - slate
  - plum
- Regras de rodízio:
  - Não repetir o layout nem o tema usados nos 3 posts anteriores.
  - Alternar fundo claro e fundo escuro. Os fundos claros são ivory, cobalt e slate.
- Fotos: o proxy da sessão bloqueia o Unsplash e o Pexels (erro 403). Sem foto, o layout photo gera uma arte geométrica. Para liberar, é preciso permitir os hosts unsplash.com, images.unsplash.com e images.pexels.com nas configurações de rede do ambiente.

## 5. Processo diário (o que a tarefa agendada executa)
1. Rodar `git pull` no branch `claude/lm-consultoria-daily-posts-s1vl6p`.
2. Ler `posts/PLANO_EDITORIAL.md` e `posts/CONTEXTO_MENTORIA_FGV.md`.
3. Escolher um conceito ainda não usado (veja o registro abaixo).
4. Criar `posts/AAAA-MM-DD/post.json`, com o campo `cta` no formato "Fonte: apostila FGV – <nome>".
5. Gerar a arte com `node posts/render.js posts/AAAA-MM-DD/post.json` e conferir visualmente: sem cortes, sem palavras órfãs, sem grandes vazios.
6. Escrever `legenda.md`, atualizar o registro, fazer commit e push, e entregar a arte e a legenda.

A tarefa agendada se chama "trig_01GzoUkNyDCWFxyNmofEbpub" e dispara todos os dias às 16:50 (America/Sao_Paulo).

### Estrutura do repositório
```
documentario_ewander.html              voz e posicionamento
posts/PLANO_EDITORIAL.md               plano, regras e registro
posts/CONTEXTO_MENTORIA_FGV.md         fonte obrigatória (mentoria + FGV)
posts/template.html, posts/render.js   gerador das artes (Playwright)
posts/catalogo_layouts.png             catálogo visual dos layouts
posts/AAAA-MM-DD/                      post.json, arte.png, legenda.md
posts/carrossel-aula-inaugural-serratec/
apresentacao-pilulas/                  deck Neki (.pptx e projeto)
```

### Próximas sugestões de conceitos
SWOT pessoal, BSC (gd), liderança situacional E1–E4 (pl p46–47), negociação baseada em interesses, roda de competências, plano de autocuidado, miopia gerencial (pi).

Faltam trechos de algumas apostilas: Estratégia de Negócios, Comunicação e Empreendedorismo. Com eles, o banco de temas confirmados ficaria mais rico.

## 6. Registro de postagens

| # | Data | Pilar | Tema | Layout/tema |
|---|------|-------|------|------|
| 01 | 2026-11-14 | Liderança e decisão | A complexidade não é o problema, ela é o trabalho: 3 movimentos para decidir sob pressão | classic/navy |
| 02 | 2026-11-14 | Carreira (mentoria + FGV cc/gd) | Carreira não é escada, é plano: carreira horizontal, competências humanas e PDI | classic/navy |
| 03 | 2026-11-15 | Estratégia e gestão (FGV gd p33–34) | Meta que não vira número vira opinião: método SMART e metas construídas em conjunto | classic/navy |
| 04 | 2026-11-16 | Pessoas e liderança (FGV pl p46–47, gd p33) | Maior é o que serve: ouvir, discernir e servir (liderança de apoio + situacional) | classic/navy |
| 05 | 2026-11-17 | Desenvolvimento (FGV gd p44) | Crescer é ter coragem de ser visto por inteiro: avaliação 360° | editorial/ivory |
| 06 | 2026-11-18 | Estratégia (FGV pj p40) | Propósito claro, resultado que se mede: OKR | band/teal |
| 07 | 2026-11-19 | Liderança (FGV gd p86) | Feedback é um presente entregue com cuidado: hora marcada, fatos e plano conjunto | cards/cobalt |
| 08 | 2026-11-20 | Gestão (FGV pj p22) | Toda experiência é matéria-prima: princípios PRINCE2 (aprender, justificar, gerenciar por exceção) | quote/graphite |
| 09 | 2026-11-21 | Pessoas (FGV pl Unid. 3 + mentoria) | Conflito bem conduzido fortalece a equipe: clima, fatos e interesses | photo/slate |
| 10 | 2026-11-22 | Carreira (FGV pl Unid. 9) | Competência é saber, fazer e querer: CHA | editorial/burgundy |
| 11 | 2026-11-23 | Desenvolvimento (FGV pl Unid. 8) | Conhecimento compartilhado se multiplica: treinamento, educação continuada, gestão do conhecimento | band/ivory |
| 12 | 2026-11-24 | ESG e pessoas (FGV pl Unid. 4) | O S do ESG começa dentro de casa: inclusão, bem-estar e propósito | cards/plum |
| 13 | 2026-11-25 | Liderança (FGV pl Unid. 6) | Avaliar com justiça é olhar o ciclo inteiro: halo, recência e tendência central | quote/cobalt |
| 14 | 2026-11-26 | Pessoas (FGV cs p50–52) | Quem entende necessidades engaja pessoas: Maslow aplicado à equipe | photo/teal |
| 15 | 2026-11-27 | Comunicação (FGV ec p12–16) | Comunicar é garantir que o outro entendeu: ruído, feedback e não verbal | classic/slate |
| 16 | 2026-11-28 | Projetos (FGV pj, stakeholders) | Todo projeto começa por quem ele toca: identificar, entender e engajar partes interessadas | band/graphite |
| 17 | 2026-11-29 | Empreendedorismo (FGV emp + mentoria aulas 02–06) | Toda boa solução começa por uma dor real: escutar, nomear a dor, validar | cards/ivory |
| 18 | 2026-11-30 | Cultura (FGV pl Unid. 1) | Cultura é o que a equipe faz quando ninguém está olhando: valores vividos, rituais, exemplo | quote/burgundy |
| 19 | 2026-12-01 | Gestão (FGV pl Unid. 7) | Meça menos, enxergue mais: poucos indicadores, valor agregado e diálogo | editorial/cobalt |
| 20 | 2026-12-02 | Liderança (FGV pi, orientações) | O melhor de cada lugar faz a equipe maior: etnocêntrica, policêntrica, geocêntrica | photo/plum |
| 21 | 2026-12-03 | Carreira (FGV cc, competências organizacionais) | Talento cresce quando serve à estratégia: conhecer, conectar, mostrar impacto | band/slate |
| 22 | 2026-12-04 | Pessoas (FGV pl Unid. 3, clima) | Clima bom se constrói todo dia: medir, responder e cuidar | cards/teal |
| 23 | 2026-12-05 | Carreira (mentoria aulas 11–15 + FGV gd p86) | Sua história convence quando mostra resultado: Situação, Ação, Resultado | quote/ivory |
| 24 | 2026-12-06 | Liderança (FGV pl Unid. 1, poder) | Autoridade se recebe, influência se conquista: cargo, conhecimento, exemplo | classic/navy |
| 25 | 2026-12-07 | Pessoas (FGV pl Unid. 2, motivação) | Motivação nasce dentro, o líder cuida do terreno: autonomia, reconhecimento, propósito | band/cobalt |
| 26 | 2026-12-08 | Liderança (FGV pl p46, caminho-objetivo) | O líder abre o caminho até a meta: diretivo, de apoio, participativo, orientado à realização | editorial/graphite |
| 27 | 2026-12-09 | Projetos (FGV pj, Canvas) | Clareza cabe em uma página: Canvas de projeto (por quê, o quê, quem e como) | cards/slate |
| 28 | 2026-12-10 | Cultura (Hofstede, mentoria aula 08 + FGV co) | Quem entende culturas constrói pontes: hierarquia, indivíduo e grupo, incerteza | quote/teal |
| 29 | 2026-12-11 | Estratégia (FGV cs, persona) | Quem conhece seu público fala ao coração: quem é, o que precisa, como decide | photo/ivory |
| 30 | 2026-12-12 | Gestão (FGV cc, remuneração) | Remuneração justa é estratégia: equilíbrio interno, competitividade, reconhecimento | band/burgundy |
| 31 | 2026-12-13 | Gestão (FGV cc Unid. 2, descrição de cargos) | Papel claro liberta a equipe: missão, indicadores e competências do cargo | classic/cobalt |
| 32 | 2026-12-14 | Liderança (FGV pl Unid. 7, avaliação contínua) | Desempenho se cuida o ano inteiro: conversar, registrar, ajustar | cards/navy |
| 33 | 2026-12-15 | Carreira (mentoria missão de vida + FGV cc) | Quem tem missão escolhe melhor: valores, talentos, contribuição | editorial/slate |
| 34 | 2026-12-16 | Mudança (mentoria campo de forças + FGV pi) | Para avançar, solte o freio: motrizes, restritivas, afrouxar o que trava | photo/graphite |
| 35 | 2026-12-17 | Carreira (mentoria Johari + FGV gd p86) | Feedback amplia a visão: área aberta, ponto cego, área oculta | classic/ivory |


## 7. Contexto-fonte: Mentoria de Carreira e apostilas FGV


Este arquivo resume o material da sessão "Slides LM Consultoria e Gestão Estratégica de Pessoas". É a fonte principal das pílulas diárias. Sempre que possível, cite a apostila e a página no rodapé da legenda.

### Mentoria de carreira: 17 aulas, 2 projetos
- **Projeto Mentalidade Empreendedora (aulas 02 a 06):** dor, solução tecnológica e autossustentabilidade (custo inicial, custo fixo, previsão de rentabilidade). Também cobre as três atitudes empreendedoras.
- **Projeto Currículo Comportamental / PDI (aulas 11 a 15):** construção do currículo comportamental e do Plano de Desenvolvimento Individual.
- **Ferramentas das aulas (cada uma tem uma ficha "o que é, para que serve, passo a passo e dica"):**
  - Roda de competências
  - Entrevista de empatia e declaração da dor
  - Os 9 blocos do Business Model Canvas, planilha de viabilidade e pitch com rubrica
  - CHAR (Conhecimentos, Habilidades, Atitudes e Resultados)
  - Campo de forças de Lewin
  - Plano de autocuidado
  - Missão de vida em 5 etapas
  - SWOT pessoal
  - Janela de Johari
  - PDI
  - Respostas no formato Situação → Ação → Resultado
  - Metas SMART e OKR
  - Negociação baseada em interesses (10 passos)
  - Liderança situacional (E1 a E4)
- **Encaixe das apostilas nas aulas:**
  - Aula 03: consumidor e segmentação
  - Aula 06: ruído na comunicação
  - Aula 08: liderança situacional e Hofstede
  - Aula 12: carreira horizontal
  - Aula 13: avaliação 360
  - Aula 14: PDI
  - Aula 17: SMART e OKR

### Apostilas FGV (13), por sigla
emp (Empreendedorismo) · adm · co (Comportamento Organizacional) · gerh (Gestão Estratégica de RH) · en (Estratégia de Negócios) · mk (Estratégias de Marketing) · pl (Gestão de Pessoas e Liderança) · pj (Gestão de Projetos) · cc (Cargos, Carreiras e Remuneração) · cs (comportamento do consumidor) · ec (comunicação) · gd (Gestão de Desempenho) · pi

### Banco de conceitos (com página da apostila)
- **Metas SMART** (gd p33–34): Drucker, *The Practice of Management* (1954). As metas devem ser específicas, mensuráveis, atingíveis, relevantes e com prazo. "Qualquer objetivo que não possa ser transformado claramente em um número permite a manipulação e interpretação." Exemplo: "Reduzir o prazo de pagamento ao fornecedor de 5 para 3 dias úteis até o final do ano fiscal corrente." A meta deve ser desafiadora, mas alcançável. Uma meta inatingível gera frustração e desânimo.
- **Planejamento do desempenho em conjunto** (gd p33): gestor e colaborador constroem as metas juntos, até chegar a um consenso. Uma pergunta-chave para o líder fazer: "o que eu posso fazer para ajudar você?" (Quinn et al., 2003).
- **OKR** (pj p40): o Objetivo diz o que precisa ser alcançado. Os Resultados-chave são resultados mensuráveis que mostram, de forma objetiva, quando o objetivo foi atingido. Os OKRs da empresa se desdobram em OKRs de equipe e de projeto.
- **Avaliação 360°** (gd p44): feedback de pares, superiores, liderados e clientes internos e externos, no lugar do modelo clássico em que só o líder avalia o subordinado. Segundo a apostila, citando Pontes (2016), a maioria das 1.000 maiores empresas da Fortune usa alguma forma de avaliação por múltiplas fontes.
- **Feedback** (gd p86): com hora marcada, com o avaliado levando perguntas e com comentários baseados em fatos que realmente ocorreram. O feedback termina com um plano de ação conjunto.
- **PDI** (gd p86–87): Propósito → Objetivos SMART → Planos de ação → Análise de situação → Coleta de feedbacks. Exemplos de ação: curso ou coaching de liderança, mentoria com líderes seniores, liderar projetos e pedir feedback.
- **Liderança situacional** (pl p46–47): de Hersey e Blanchard. O estilo do líder depende da maturidade do liderado.
  - E1 Direção: muita tarefa, pouco relacionamento
  - E2 Orientação: muita tarefa, muito relacionamento
  - E3 Apoio: muito relacionamento, pouca tarefa
  - E4 Delegação
- **Teoria do caminho-meta** (pl p46): quatro estilos de liderança: diretiva, de apoio, participativa e orientada para a realização.
- **Carreira horizontal** (cc p46–47): com organizações mais achatadas, a carreira se torna cada vez mais horizontal (Chiavenato, 2014). Segundo a Mercer (2020), 1 em cada 3 funcionários acredita que seu emprego deixará de existir em alguns anos por causa da IA e da automação. Um plano de carreira alinhado à estratégia aumenta o engajamento e a retenção e garante a sucessão.
- **Novas habilidades e RH 4.0** (cc p6): o Fórum Econômico Mundial lista imperativos como novas habilidades e novas carreiras. Com a automação e a IA assumindo tarefas, as competências humanas ganham peso.
- **Gestão de projetos** (pj p22, p40): os 7 princípios do PRINCE2 (justificativa de negócio contínua, aprender com a experiência, gerenciar por exceção…). Cronograma, orçamento e entregas.
- **Outros temas disponíveis nas apostilas:** CHA de competências (pl), BSC (gd), stakeholders (pj), persona e processo de decisão do consumidor, Maslow (cs), ruído e comunicação não verbal (ec), Hofstede (co).

### Sumários das apostilas (temas confirmados, sem página; cite a unidade)
- **Gestão de Pessoas e Liderança:**
  - U1 Organização, cultura e poder
  - U2 Motivação e correntes teóricas
  - U3 Clima organizacional e gestão de conflitos
  - U4 ESG e gestão de pessoas
  - U5 Liderança: competências essenciais do líder, teoria da capacidade, caminho-objetivo, situacional, hierarquias
  - U6 Instrumentos de avaliação de desempenho e distorções avaliativas
  - U7 Programas de avaliação: garantia de feedback, avaliação contínua, indicadores em excesso, diálogo avaliador e avaliado, foco no valor agregado
  - U8 Educação corporativa e gestão do conhecimento
  - U9 Gestão por competência
- **Cargos, Carreiras e Remuneração:** remuneração e competitividade, análise e descrição de cargos, competências organizacionais.
- **Pessoas e Internacionalização (pi):**
  - Orientações etnocêntrica, policêntrica, regiocêntrica e geocêntrica
  - Forças motrizes e restritivas
  - Miopia gerencial e cultura organizacional
  - Ambiente cultural nos negócios

## 8. Legendas publicadas

### #01 · 2026-11-14 · A complexidade não é o problema. Ela é o trabalho. 

A complexidade não é o problema. Ela é o trabalho.

Converso todas as semanas com líderes pressionados por prazos curtos, metas agressivas e cenários que mudam o tempo todo.

O primeiro impulso é quase sempre o mesmo: sair da pressão o mais rápido possível.

Só que decisão tomada para fugir do desconforto costuma criar o próximo problema.

Os líderes que vejo crescer de forma sustentável fazem o caminho inverso. Eles param de lutar contra a complexidade e começam a entendê-la. Na prática, isso passa por três movimentos:

1️⃣ Dados antes de opinião
A situação real raramente é a que aparece na reunião. Comece pelos números, pelos processos e pelos fatos.

2️⃣ Mapeie as tensões escondidas
Toda decisão difícil carrega tensões financeiras, regulatórias, organizacionais e pessoais. Quem enxerga as quatro decide melhor.

3️⃣ Procure dentro de casa
Muitas vezes a solução já está no contexto da empresa: nas pessoas, nos dados, na experiência acumulada. O trabalho é estruturá-la.

Se você está naquele ponto em que tudo parece difícil e complexo demais, a pressão não significa que você está perdido. Significa que você está sendo formado.

💬 Qual desses três movimentos é o mais difícil para você hoje?

#Liderança #TomadaDeDecisão #GestãoEstratégica #DesenvolvimentoDeCarreira #LMConsultoria

### #02 · 2026-11-14-b · Sua carreira não é mais uma escada. É um plano. 

Sua carreira não é mais uma escada. É um plano.

Durante muito tempo, crescer na carreira significava subir um degrau por vez na hierarquia.

Só que as organizações ficaram mais enxutas, com menos níveis. A apostila de Cargos, Carreiras e Remuneração da FGV mostra isso: o encarreiramento está cada vez mais horizontal. E, segundo a Mercer, 1 em cada 3 profissionais acredita que o próprio emprego deixará de existir em alguns anos por causa da IA e da automação.

Na mentoria de carreira, trabalho isso em três passos:

1️⃣ Pense na horizontal
Ampliar escopo, assumir projetos e desenvolver novas competências também é crescer, às vezes mais rápido do que esperar a próxima promoção.

2️⃣ Invista no que é humano
Com as máquinas assumindo tarefas, ganha valor o que elas não fazem bem: liderar pessoas, comunicar com clareza e decidir em contextos complexos.

3️⃣ Transforme intenção em PDI
Querer crescer não é plano. O Plano de Desenvolvimento Individual organiza o caminho:
→ propósito: o que você quer desenvolver e por quê
→ objetivos SMART: específicos, mensuráveis, atingíveis, relevantes e com prazo
→ ações práticas: curso, mentoria, liderar um projeto
→ feedback: checar o progresso e ajustar a rota

Carreira bem conduzida não depende da sorte nem do organograma. Depende de método.

💬 Você tem um PDI escrito hoje, ou o seu plano de carreira ainda está só na cabeça?

📚 Fontes: FGV, apostilas Cargos, Carreiras e Remuneração e Gestão de Desempenho.

#Carreira #PDI #DesenvolvimentoProfissional #GestãoDePessoas #LMConsultoria

### #03 · 2026-11-15 · Meta que não vira número vira opinião. 

Meta que não vira número vira opinião.

Quantas vezes você já saiu de uma reunião de resultados em que cada pessoa tinha uma interpretação diferente sobre a meta ter sido batida ou não?

Quase sempre, o problema não está na execução. Está na forma como a meta foi escrita.

A apostila de Gestão de Desempenho da FGV lembra uma ferramenta que Peter Drucker descreveu em 1954 e que continua atual: a meta SMART. Na prática, ela pede três cuidados:

1️⃣ Específica e mensurável
"Agilizar os pagamentos" é intenção. "Reduzir o prazo de pagamento ao fornecedor de 5 para 3 dias úteis até o fim do ano fiscal" é meta. Nas palavras da apostila: qualquer objetivo que não possa ser transformado claramente em um número abre espaço para manipulação e interpretação.

2️⃣ Desafiadora, não impossível
Um bom desafio faz a equipe se superar. Um número que nunca será alcançado só gera frustração e desânimo. Se a meta parece grande demais, divida-a em um plano de ação com etapas semanais ou mensais.

3️⃣ Relevante e com prazo
A meta precisa estar conectada à missão e à estratégia da empresa e ter uma data para ser cobrada. Sem prazo, ela vira um desejo.

Um detalhe que faz toda a diferença: a apostila recomenda que gestor e colaborador construam as metas juntos, até chegar a um consenso. Meta combinada é muito mais cumprida do que meta imposta.

💬 Pense na principal meta da sua equipe hoje: ela passaria no teste SMART?

📚 Fonte: FGV, apostila Gestão de Desempenho (método SMART, p. 33–34).

#Gestão #Metas #SMART #Liderança #LMConsultoria

### #04 · 2026-11-16 · Maior é o que serve. 

Maior é o que serve.

Por muito tempo, associamos liderança a cargo, a poder de decisão e a quem fala por último na reunião.

Mas os líderes que realmente fazem diferença na vida de uma equipe raramente são os que mais mandam. São os que mais se colocam à disposição.

O líder relevante investe em três atitudes:

1️⃣ Ouvir
Antes de decidir, escuta. A apostila de Gestão de Pessoas e Liderança da FGV descreve isso como escuta ativa e reflexiva: conhecer e considerar as opiniões e sugestões de quem está na linha de frente. Quem se sente ouvido se compromete.

2️⃣ Discernir
Cada pessoa vive um momento diferente. Uma precisa de direção clara. Outra precisa de orientação e diálogo. Outra só precisa de confiança e espaço. Discernir é ler essa maturidade e ajustar a própria postura, como propõe a Teoria Situacional de Hersey e Blanchard.

3️⃣ Servir
É a liderança de apoio: o líder se preocupa com o bem-estar do time e tira os obstáculos do caminho. Na prática, isso cabe em uma pergunta simples, que a apostila de Gestão de Desempenho recomenda fazer a cada colaborador: "o que eu posso fazer para ajudar você?"

Servir não é abrir mão de autoridade. É usar a autoridade a favor das pessoas e, por meio delas, dos resultados.

💬 Qual dessas três atitudes você mais valoriza no melhor líder que já teve?

📚 Fonte: FGV, apostilas Gestão de Pessoas e Liderança (p. 46–47) e Gestão de Desempenho (p. 33).

#Liderança #LiderançaServidora #GestãoDePessoas #Propósito #LMConsultoria

### #05 · 2026-11-17 · Crescer é ter coragem de ser visto por inteiro. 

Crescer é ter coragem de ser visto por inteiro.

Durante muito tempo, a avaliação de desempenho funcionou em uma só direção: o líder olhava para o liderado e dava o veredito.

O problema é que nenhum olhar, por mais experiente que seja, enxerga tudo.

A apostila de Gestão de Desempenho da FGV apresenta a avaliação 360°, ou avaliação por múltiplas fontes. O pressuposto central é desenvolver as pessoas por meio do feedback de quem convive com o trabalho delas: pares, superiores, liderados e clientes internos e externos.

Para quem quer crescer, isso vira um convite a três escutas:

1️⃣ Ouça os seus pares
Quem trabalha ao seu lado no dia a dia percebe atitudes, padrões e contribuições que nem sempre chegam ao gestor.

2️⃣ Escute quem você lidera
A qualidade da sua liderança não está no seu cargo. Está na experiência de quem trabalha com você. Perguntar à equipe "como posso liderar melhor?" exige humildade e devolve confiança.

3️⃣ Pergunte ao cliente
Interno ou externo, é ele quem sente o resultado do seu trabalho. É dele a resposta mais honesta sobre o valor que você entrega.

Pedir feedback de todos os lados não é sinal de fragilidade. É sinal de quem decidiu crescer de verdade, e de quem lidera servindo.

💬 Quando foi a última vez que você pediu, de forma aberta, um feedback para alguém da sua equipe?

📚 Fonte: FGV, apostila Gestão de Desempenho (avaliação 360°, p. 44).

#Feedback #Avaliação360 #DesenvolvimentoProfissional #Liderança #LMConsultoria

### #06 · 2026-11-18 · Propósito claro. Resultado que se mede. 

Propósito claro. Resultado que se mede.

Toda equipe trabalha melhor quando sabe responder a duas perguntas: para onde estamos indo, e como vamos saber que chegamos?

Quando a primeira resposta falta, o time se esforça sem direção. Quando falta a segunda, ninguém sabe se o esforço valeu a pena.

A apostila de Gestão de Projetos da FGV mostra por que tantas organizações adotaram os OKRs (Objectives and Key Results). Eles combinam uma meta e uma métrica para chegar a um resultado mensurável. Na prática, pedem três cuidados:

1️⃣ Um objetivo que inspira
O objetivo descreve o resultado desejado, o que precisa ser alcançado. Ele deve ser escrito de um jeito que mova as pessoas, e não só a planilha.

2️⃣ Resultados-chave que provam
São poucas métricas, objetivas, que mostram com clareza quando o objetivo foi atingido. Se tudo é resultado-chave, nada é.

3️⃣ Do topo para cada equipe
Os OKRs da empresa definem o destino comum. Os OKRs de cada área, projeto ou time mostram como cada grupo vai contribuir para chegar lá.

Quando cada pessoa enxerga como o próprio trabalho se conecta ao todo, o líder deixa de cobrar tarefas e passa a servir a um propósito compartilhado.

💬 A sua equipe consegue dizer, hoje, qual é o objetivo principal do trimestre e como ele será medido?

📚 Fonte: FGV, apostila Gestão de Projetos (Objetivos e Resultados-chave, p. 40).

#OKR #Estratégia #GestãoDeEquipes #Liderança #LMConsultoria

### #07 · 2026-11-19 · Feedback é um presente entregue com cuidado. 

Feedback é um presente entregue com cuidado.

Muita gente tem medo de feedback. Quem recebe teme ser julgado. Quem dá teme magoar ou criar conflito.

Por isso, ele acaba adiado, feito às pressas no corredor ou cheio de impressões vagas, que não ajudam ninguém.

A apostila de Gestão de Desempenho da FGV traz recomendações simples para transformar o feedback em uma conversa de desenvolvimento, e não de julgamento:

1️⃣ Hora marcada
Feedback importante merece agenda. Com tempo reservado, a pessoa chega preparada e pode levar as próprias perguntas sobre os temas que considera importantes.

2️⃣ Fatos, não impressões
Os comentários devem se apoiar em situações que realmente aconteceram. "Na reunião de terça, você interrompeu o cliente duas vezes" ajuda. "Você é desatento" só machuca.

3️⃣ Plano em conjunto
A conversa termina com um plano de ação construído a dois: o que muda, como o líder vai apoiar e quando será a próxima conversa.

Dar feedback é um ato de serviço. O líder que se dá ao trabalho de observar, preparar e conversar está dizendo: eu me importo com o seu crescimento.

💬 Qual foi o feedback mais transformador que você já recebeu, e o que o tornou diferente?

📚 Fonte: FGV, apostila Gestão de Desempenho (sessão de feedback e PDI, p. 86).

#Feedback #Liderança #GestãoDePessoas #DesenvolvimentoHumano #LMConsultoria

### #08 · 2026-11-20 · Toda experiência é matéria-prima. 

Toda experiência é matéria-prima.

Quantas vezes uma equipe repete o mesmo erro em projetos diferentes, só porque ninguém parou para registrar o que aprendeu da última vez?

A apostila de Gestão de Projetos da FGV apresenta os sete princípios da metodologia PRINCE2. Três deles servem a qualquer líder, com ou sem metodologia formal:

1️⃣ Aprenda com a experiência
Antes de começar algo novo, pergunte: o que os projetos anteriores já nos ensinaram? Ao terminar, registre as lições. A experiência só vira ativo quando é compartilhada.

2️⃣ Revise o porquê
O princípio da "justificativa de negócio contínua" lembra que não basta um projeto fazer sentido no início. A cada etapa, vale confirmar se ele ainda gera valor. Ter coragem de ajustar a rota também é liderar.

3️⃣ Delegue bem
"Gerenciar por exceção" significa combinar limites claros de prazo, custo e escopo, dar autonomia à equipe e intervir só quando esses limites forem ultrapassados. É confiança com estrutura.

O líder que serve cria um ambiente em que errar uma vez é aprendizado, e não repetição.

💬 Na sua equipe, onde ficam registradas as lições do último projeto?

📚 Fonte: FGV, apostila Gestão de Projetos (princípios PRINCE2, p. 22).

#GestãoDeProjetos #AprendizadoContínuo #Liderança #Delegação #LMConsultoria

### #09 · 2026-11-21 · Conflito bem conduzido fortalece a equipe. 

Conflito bem conduzido fortalece a equipe.

Equipes sem nenhuma divergência costumam ser equipes em que as pessoas deixaram de falar o que pensam.

O conflito em si não é o problema. O problema é o conflito mal conduzido: ignorado até explodir, ou resolvido na base de quem tem mais poder.

A apostila de Gestão de Pessoas e Liderança da FGV dedica uma unidade inteira ao clima organizacional e à gestão de conflitos. Na mentoria de carreira, trabalhamos a negociação baseada em interesses. Juntando as duas, ficam três atitudes para o líder:

1️⃣ Trate cedo
Conflito ignorado não desaparece. Ele contamina o clima, a confiança e os resultados. Uma conversa franca hoje evita uma crise amanhã.

2️⃣ Olhe os fatos
Separe as pessoas das posições. A pergunta não é "quem está certo", e sim "qual é o problema que precisamos resolver juntos".

3️⃣ Ouça interesses
Por trás de cada posição rígida existe uma necessidade real: reconhecimento, segurança, autonomia, prazo. Quando o líder escuta o interesse, abre espaço para soluções em que todos ganham.

Conduzir conflitos é uma forma de servir a equipe: proteger as relações sem abrir mão da verdade.

💬 Qual conflito na sua equipe está pedindo uma conversa que vem sendo adiada?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 3: Clima Organizacional e Gestão de Conflitos), e ferramenta de negociação baseada em interesses da mentoria de carreira.

#GestãoDeConflitos #ClimaOrganizacional #Liderança #Negociação #LMConsultoria

### #10 · 2026-11-22 · Competência é saber, fazer e querer. 

Competência é saber, fazer e querer.

Todo mundo conhece alguém brilhante no currículo que não consegue entregar. E alguém com menos títulos que faz a diferença em qualquer equipe.

A explicação está em um conceito clássico da gestão de pessoas: o CHA. A apostila de Gestão de Pessoas e Liderança da FGV dedica uma unidade à gestão por competências, e ela parte justamente dessa ideia. Competência é a soma de três dimensões:

1️⃣ Conhecimento: o saber
É o que você estudou, leu e entende do seu campo. É a base, mas sozinha não muda nada.

2️⃣ Habilidade: o saber fazer
É a capacidade de transformar conhecimento em prática: conduzir uma reunião, montar uma análise, negociar um prazo.

3️⃣ Atitude: o querer fazer
É a disposição de agir, aprender e servir. Na mentoria de carreira, é a dimensão que mais diferencia profissionais com trajetórias parecidas.

Quem quer crescer precisa olhar para as três. Quem lidera precisa desenvolver as três na equipe, começando pelo exemplo.

💬 Das três dimensões, qual você mais precisa desenvolver neste momento da sua carreira?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 9: Gestão por Competência).

#Competências #Carreira #GestãoDePessoas #DesenvolvimentoProfissional #LMConsultoria

### #11 · 2026-11-23 · Conhecimento compartilhado se multiplica. 

Conhecimento compartilhado se multiplica.

Em muitas empresas, o conhecimento mais valioso está na cabeça de poucas pessoas. Quando uma delas sai, uma parte da empresa sai junto.

A apostila de Gestão de Pessoas e Liderança da FGV trata disso na unidade de Educação Corporativa, que organiza o desenvolvimento das pessoas em camadas que se completam:

1️⃣ Treine para hoje
O treinamento desenvolve as competências de que a equipe precisa agora, para entregar o que o negócio exige neste momento.

2️⃣ Eduque para sempre
A educação continuada vai além do curso pontual. São trilhas de aprendizado que acompanham a carreira e preparam as pessoas para os próximos desafios.

3️⃣ Guarde o que se aprende
A gestão do conhecimento transforma experiência individual em patrimônio coletivo: processos documentados, lições registradas, mentorias internas. O que um sabe, todos podem acessar.

O líder que serve não guarda conhecimento como fonte de poder. Ele o distribui, porque sabe que uma equipe que aprende junto cresce junto.

💬 Se a pessoa que mais sabe na sua equipe saísse amanhã, quanto do conhecimento dela ficaria?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 8: Educação Corporativa e Gestão do Conhecimento).

#EducaçãoCorporativa #GestãoDoConhecimento #Aprendizagem #Liderança #LMConsultoria

### #12 · 2026-11-24 · O S do ESG começa dentro de casa. 

O S do ESG começa dentro de casa.

Muitas empresas falam de ESG olhando para fora: projetos sociais, metas ambientais, relatórios bem diagramados.

Tudo isso importa. Mas a primeira prova de responsabilidade social de uma organização é mais simples e mais exigente: como ela trata as próprias pessoas.

A apostila de Gestão de Pessoas e Liderança da FGV dedica uma unidade à relação entre ESG e gestão de pessoas. Na prática do líder, o "S" se traduz em três compromissos:

1️⃣ Inclusão
Equipes diversas só geram valor quando todas as vozes têm espaço real nas conversas e nas decisões.

2️⃣ Bem-estar
Saúde, segurança e equilíbrio entre vida e trabalho não são benefícios. São parte da estratégia de qualquer empresa que quer durar.

3️⃣ Propósito
As pessoas querem crescer e entender o sentido do que fazem. Desenvolvimento e significado são a base do engajamento.

Sustentabilidade começa no modo como o líder serve quem está ao seu lado todos os dias.

💬 Na sua empresa, o "S" do ESG aparece mais no relatório ou no dia a dia das equipes?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 4: ESG e Gestão de Pessoas).

#ESG #GestãoDePessoas #Sustentabilidade #Liderança #LMConsultoria

### #13 · 2026-11-25 · Avaliar com justiça é olhar o ciclo inteiro. 

Avaliar com justiça é olhar o ciclo inteiro.

Chega o fim do semestre, a planilha de avaliação abre e, em poucos minutos, o líder precisa resumir meses de trabalho de cada pessoa em uma nota.

É exatamente aí que moram as distorções. A apostila de Gestão de Pessoas e Liderança da FGV dedica parte da unidade sobre avaliação de desempenho às distorções dos processos avaliativos e às formas de eliminá-las. Três delas aparecem em quase toda equipe:

1️⃣ Efeito halo
Um traço marcante, positivo ou negativo, contamina a avaliação inteira. A pessoa muito simpática ganha nota alta em tudo. Quem errou feio uma vez perde em todos os critérios.

2️⃣ Recência
Só os fatos das últimas semanas pesam. O excelente trabalho de março desaparece diante de um tropeço em novembro.

3️⃣ Tendência central
Todo mundo fica na média, para evitar conversas difíceis. Parece justo, mas não reconhece quem se destacou nem ajuda quem precisa melhorar.

O antídoto é simples e trabalhoso: registrar fatos ao longo do ciclo, avaliar critério por critério e ouvir outras fontes, como pares e clientes.

Avaliar com justiça é uma forma de servir. É dizer a cada pessoa: o seu trabalho do semestre inteiro foi visto.

💬 Qual dessas distorções você já percebeu, como avaliador ou como avaliado?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 6: Instrumentos e Métodos de Avaliação de Desempenho, distorções dos processos avaliativos).

#AvaliaçãoDeDesempenho #Liderança #GestãoDePessoas #Feedback #LMConsultoria

### #14 · 2026-11-26 · Quem entende necessidades engaja pessoas. 

Quem entende necessidades engaja pessoas.

Todo líder já viveu isto: o mesmo bônus, o mesmo elogio ou o mesmo desafio que anima uma pessoa da equipe passa despercebido por outra.

A explicação mais conhecida vem de Abraham Maslow. A apostila de Comportamento do Consumidor da FGV apresenta a hierarquia de necessidades para mostrar o que move as decisões das pessoas. O mesmo raciocínio vale dentro de casa, para quem lidera:

1️⃣ Garanta a base
Antes de falar em propósito, as necessidades básicas precisam estar atendidas: segurança, remuneração justa e condições dignas de trabalho. Sem isso, nenhum discurso inspira.

2️⃣ Gere vínculo
Em seguida vêm o pertencimento e a estima: relações de confiança, um time que acolhe e reconhecimento genuíno pelo que cada pessoa entrega.

3️⃣ Abra o topo
Para quem já tem a base resolvida, o que engaja é a autorrealização: desafios, crescimento e a chance de fazer um trabalho com sentido.

Liderar servindo é perguntar, pessoa por pessoa: do que você precisa agora para dar o seu melhor? A resposta raramente é a mesma para todos.

💬 Na sua equipe, as pessoas estão mais buscando segurança, pertencimento ou crescimento?

📚 Fonte: FGV, apostila Comportamento do Consumidor (hierarquia de necessidades de Maslow, p. 50 e 52).

#Motivação #Engajamento #Liderança #GestãoDePessoas #LMConsultoria

### #15 · 2026-11-27 · Comunicar é garantir que o outro entendeu. 

Comunicar é garantir que o outro entendeu.

Quantas vezes um projeto atrasou não por falta de esforço, mas porque cada pessoa entendeu uma coisa diferente na mesma reunião?

Muitos líderes acham que comunicaram porque falaram. Mas a comunicação só se completa do outro lado, quando a mensagem é compreendida e vira ação.

A apostila de Comunicação da FGV apresenta o processo de comunicação e os elementos que interferem nele. Três deles fazem diferença no dia a dia de quem lidera:

1️⃣ Reduza o ruído
Ruído é tudo o que distorce a mensagem entre quem fala e quem ouve: jargão, excesso de informação, o canal errado, a hora errada. Clareza é uma forma de respeito.

2️⃣ Confirme o entendimento
O feedback fecha o ciclo da comunicação. Em vez de "ficou claro?", pergunte "como você vai começar?". A resposta mostra o que realmente foi entendido.

3️⃣ Cuide do não verbal
Tom de voz, postura, olhar e até o silêncio comunicam. Quando o não verbal contradiz as palavras, a equipe acredita no não verbal.

Comunicar bem é servir: é dar à equipe o que ela precisa para agir com segurança.

💬 Qual foi a última vez que um ruído de comunicação custou caro na sua equipe?

📚 Fonte: FGV, apostila de Comunicação (processo de comunicação, ruído, feedback e comunicação não verbal, p. 12–16).

#Comunicação #Liderança #GestãoDeEquipes #Feedback #LMConsultoria

### #16 · 2026-11-28 · Todo projeto começa por quem ele toca. 

Todo projeto começa por quem ele toca.

Muitos projetos falham não por erro técnico, mas porque alguém importante só descobriu o que estava acontecendo quando já era tarde: o cliente que esperava outra coisa, a área que precisava ser consultada, o diretor que não foi ouvido.

A apostila de Gestão de Projetos da FGV dá um lugar central às partes interessadas, os stakeholders: todas as pessoas e grupos afetados pelo projeto ou capazes de influenciá-lo. Na prática, cuidar delas pede três movimentos:

1️⃣ Identifique
Mapeie quem é afetado e quem decide: clientes, equipe, áreas parceiras, fornecedores, liderança. Quem fica de fora do mapa costuma aparecer depois, como surpresa.

2️⃣ Entenda
Cada parte interessada chega com expectativas, preocupações e critérios de sucesso próprios. Conversar antes de planejar evita entregar a coisa certa para a pessoa errada.

3️⃣ Engaje
Combine com que frequência e por qual canal cada grupo será informado. E, acima de tudo, ouça antes de entregar.

Gerenciar projetos é, antes de tudo, servir pessoas. O cronograma e o orçamento existem para atender alguém.

💬 No seu último projeto, qual parte interessada você gostaria de ter ouvido mais cedo?

📚 Fonte: FGV, apostila Gestão de Projetos (partes interessadas / stakeholders).

#GestãoDeProjetos #Stakeholders #Liderança #Comunicação #LMConsultoria

### #17 · 2026-11-29 · Toda boa solução começa por uma dor real. 

Toda boa solução começa por uma dor real.

Muitos projetos, produtos e até carreiras começam pelo lado errado: alguém se apaixona por uma ideia e só depois procura quem precise dela.

A mentalidade empreendedora faz o caminho inverso. É esse o ponto de partida do projeto de Mentalidade Empreendedora na mentoria de carreira, apoiado na apostila de Empreendedorismo da FGV: primeiro entender o problema, depois propor a solução. Na prática:

1️⃣ Escute
Converse com quem vive o problema. Pergunte sobre a rotina, as dificuldades e o que já tentaram, e não se a pessoa gostou da sua ideia. É a entrevista de empatia.

2️⃣ Nomeie a dor
Escreva em uma frase quem sofre, com o quê e por quê. Uma dor bem descrita já aponta metade da solução, e evita resolver o problema errado.

3️⃣ Valide
Teste a solução com essas mesmas pessoas, em pequena escala, antes de investir tempo e dinheiro. Ouvir de novo é mais barato do que refazer.

Empreender, dentro ou fora de uma empresa, é uma forma de servir: é colocar a necessidade do outro no centro do que se constrói.

💬 Qual foi a última vez que você mudou uma ideia depois de ouvir quem ia usá-la?

📚 Fonte: FGV, apostila Empreendedorismo, e o projeto Mentalidade Empreendedora da mentoria de carreira (entrevista de empatia e declaração da dor).

#Empreendedorismo #InovaçãoComPropósito #Carreira #MentalidadeEmpreendedora #LMConsultoria

### #18 · 2026-11-30 · Cultura é o que a equipe faz quando ninguém está olhando. 

Cultura é o que a equipe faz quando ninguém está olhando.

Quase toda empresa tem seus valores escritos em algum lugar: no site, no crachá, no quadro da recepção. Mas a cultura de verdade não está na parede. Está nas escolhas de cada dia.

A apostila de Gestão de Pessoas e Liderança da FGV abre justamente com organização, cultura, cultura organizacional e poder. Para quem lidera, três sinais mostram qual cultura está sendo construída:

1️⃣ Valores vividos
O que a empresa premia, promove e tolera diz mais do que qualquer discurso. Se a entrega a qualquer custo é celebrada, é isso que a equipe aprende, por mais que o quadro fale em colaboração.

2️⃣ Rituais
Reuniões, celebrações, a forma de receber quem chega e de lidar com o erro. Os rituais ensinam, sem palavras, o que realmente importa.

3️⃣ Exemplo do líder
A equipe repete o que o líder faz, mais do que o que ele diz. Pontualidade, respeito, transparência e cuidado começam no comportamento de quem lidera.

Liderar servindo é cuidar da cultura no detalhe: é ser, no dia a dia, aquilo que se espera da equipe.

💬 Qual comportamento do dia a dia da sua equipe mostra melhor a cultura de vocês?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 1: Organização, Cultura, Cultura Organizacional e Poder).

#CulturaOrganizacional #Liderança #GestãoDePessoas #Valores #LMConsultoria

### #19 · 2026-12-01 · Meça menos. Enxergue mais. 

Meça menos. Enxergue mais.

Já viu um painel de gestão com tantos indicadores que ninguém sabe dizer, ao final do mês, se a equipe foi bem ou mal?

Medir é fundamental. Mas medir demais tem um custo: a atenção se dispersa, as pessoas passam a perseguir números em vez de resultados, e a conversa sobre desempenho vira uma discussão sobre planilhas.

A apostila de Gestão de Pessoas e Liderança da FGV, na unidade sobre programas de avaliação de desempenho, trata de temas como indicadores em excesso, foco no valor agregado e diálogo entre avaliadores e avaliados. Na prática, três escolhas ajudam:

1️⃣ Poucos indicadores
Fique com os números que de fato mudam decisões. Se um indicador nunca provoca nenhuma ação, ele provavelmente pode sair do painel.

2️⃣ Valor agregado
Meça o resultado gerado para o cliente, interno ou externo, e não apenas o esforço: horas trabalhadas e tarefas concluídas não dizem, sozinhas, se algo melhorou.

3️⃣ Diálogo
O número é o começo da conversa, não o fim. Use cada indicador para perguntar "o que aconteceu?" e "como posso ajudar?" a quem faz o trabalho.

Medir bem é uma forma de servir: é dar à equipe clareza sobre o que importa.

💬 Quantos indicadores a sua equipe acompanha hoje, e quantos realmente mudam decisões?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 7: Programas de Avaliação do Desempenho, indicadores em excesso, foco no valor agregado e diálogo entre avaliadores e avaliados).

#Indicadores #GestãoDeDesempenho #Liderança #GestãoDePessoas #LMConsultoria

### #20 · 2026-12-02 · O melhor de cada lugar faz a equipe maior. 

O melhor de cada lugar faz a equipe maior.

Cada vez mais, liderar significa coordenar pessoas de cidades, regiões e até países diferentes, muitas vezes sem nunca estar na mesma sala.

A apostila da FGV sobre a internacionalização das empresas e a gestão de pessoas apresenta três orientações que ajudam a entender a postura de uma organização, e de um líder, diante da diversidade:

1️⃣ Etnocêntrica
O modelo da matriz vale para todos. As decisões são rápidas e padronizadas, mas a empresa deixa de ouvir o que cada realidade local tem a ensinar.

2️⃣ Policêntrica
Cada unidade se adapta à sua realidade. Há respeito pelas diferenças, mas o risco é virar um conjunto de ilhas, sem identidade comum.

3️⃣ Geocêntrica
Busca o melhor de cada lugar e o integra em uma visão compartilhada. É a mais exigente, porque pede escuta, confiança e humildade de quem lidera.

Mesmo em equipes no mesmo país, a lição vale: pessoas de origens, gerações e trajetórias diferentes enxergam o problema de ângulos diferentes. O líder que serve aproveita essa riqueza, em vez de apagá-la.

💬 Na sua equipe, as diferenças estão gerando mais atrito ou mais ideias?

📚 Fonte: FGV, apostila sobre internacionalização das empresas e gestão de pessoas (orientações etnocêntrica, policêntrica, regiocêntrica e geocêntrica).

#Liderança #Diversidade #EquipesGlobais #GestãoDePessoas #LMConsultoria

### #21 · 2026-12-03 · Talento cresce quando serve à estratégia. 

Talento cresce quando serve à estratégia.

Muita gente competente se sente invisível no trabalho. Entrega bem, se esforça, estuda, mas não vê a carreira avançar.

Muitas vezes, o que falta não é talento. É alinhamento.

A apostila de Cargos, Carreiras e Remuneração da FGV mostra que as organizações definem as competências organizacionais de que precisam para executar a sua estratégia, e desdobram essas competências em cargos, critérios de avaliação e trilhas de carreira. Quem entende essa lógica consegue direcionar o próprio crescimento:

1️⃣ Conheça a estratégia
Para onde a empresa está indo? Que desafios ela vai enfrentar nos próximos anos? Sem essa resposta, é difícil saber onde a sua contribuição faz mais diferença.

2️⃣ Encontre a ponte
Compare as suas competências com as que a organização mais valoriza. Onde elas se encontram está o seu maior potencial de crescimento. Onde não se encontram, está o seu plano de desenvolvimento.

3️⃣ Mostre o impacto
Traduza o seu trabalho em resultado: para o cliente, para o negócio e para as pessoas. Tarefas descrevem o que você faz; impacto mostra por que isso importa.

Crescer na carreira é, no fundo, encontrar a melhor forma de servir: colocar o que você tem de melhor onde ele é mais necessário.

💬 Você sabe quais competências a sua empresa mais vai precisar nos próximos dois anos?

📚 Fonte: FGV, apostila Cargos, Carreiras e Remuneração (competências e competências organizacionais).

#Carreira #Competências #DesenvolvimentoProfissional #Estratégia #LMConsultoria

### #22 · 2026-12-04 · Clima bom se constrói todo dia. 

Clima bom se constrói todo dia.

Duas equipes podem ter o mesmo salário, os mesmos benefícios e as mesmas metas, e ainda assim viver experiências completamente diferentes. A diferença costuma estar no clima.

A apostila de Gestão de Pessoas e Liderança da FGV trata o clima organizacional como a percepção que as pessoas têm do ambiente em que trabalham. E percepção não muda com um evento anual. Muda com atitudes repetidas:

1️⃣ Meça o clima
Pesquisas de clima e conversas individuais regulares mostram o que a equipe realmente sente: o que motiva, o que incomoda, o que ninguém fala em reunião.

2️⃣ Responda
Pesquisa sem retorno gera descrença. Devolva os resultados à equipe, escolha poucas prioridades e mostre o que vai mudar, e quando.

3️⃣ Cuide
Reconhecimento sincero, respeito, clareza sobre o que se espera e a disposição de ajudar pesam mais no clima do que qualquer festa de fim de ano.

Cuidar do clima é uma forma de servir: é criar um lugar onde as pessoas querem estar e conseguem dar o seu melhor.

💬 Qual pequena atitude do líder mais melhora o clima da sua equipe?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 3: Clima Organizacional e Gestão de Conflitos).

#ClimaOrganizacional #Liderança #GestãoDePessoas #Engajamento #LMConsultoria

### #23 · 2026-12-05 · Sua história convence quando mostra resultado. 

Sua história convence quando mostra resultado.

"Sou proativo, comunicativo e trabalho bem em equipe." Quase todo currículo e quase toda entrevista têm uma frase assim. E justamente por isso ela não diferencia ninguém.

Na mentoria de carreira, no projeto do Currículo Comportamental, trabalhamos uma forma simples de transformar adjetivos em evidências: contar cada experiência em três partes. A mesma lógica aparece na apostila de Gestão de Desempenho da FGV, que recomenda avaliações e feedbacks baseados em fatos que realmente aconteceram.

1️⃣ Situação
Qual era o contexto e qual era o desafio? Em poucas frases, para quem ouve entender o tamanho do problema.

2️⃣ Ação
O que você fez, de fato. Não o que a equipe fez, nem o que deveria ter sido feito: as suas escolhas, e por que você as fez.

3️⃣ Resultado
O que mudou depois da sua ação, com números sempre que possível: prazo reduzido, custo evitado, cliente retido, processo simplificado.

Quem conta a própria história com fatos ajuda quem está do outro lado a decidir melhor. Isso também é uma forma de servir.

💬 Qual é a experiência da sua carreira que você mais gostaria de contar nesse formato?

📚 Fonte: FGV, apostila Gestão de Desempenho (feedback baseado em fatos, p. 86), e o projeto Currículo Comportamental da mentoria de carreira (respostas Situação → Ação → Resultado).

#Carreira #Entrevista #CurrículoComportamental #DesenvolvimentoProfissional #LMConsultoria

### #24 · 2026-12-06 · Autoridade se recebe. Influência se conquista. 

Autoridade se recebe. Influência se conquista.

Todo líder recebe, junto com o cargo, uma dose de poder formal: aprovar, decidir, distribuir tarefas. É importante. Mas não é suficiente.

A apostila de Gestão de Pessoas e Liderança da FGV abre com uma unidade sobre organização, cultura e poder, e mostra que o poder nas organizações tem várias fontes. Para quem quer liderar servindo, três delas fazem toda a diferença:

1️⃣ Poder do cargo
É o que vem com a posição. Define decisões e abre portas, mas sozinho gera obediência, não compromisso. As pessoas fazem porque precisam, e não porque acreditam.

2️⃣ Poder do conhecimento
Quem domina o assunto, e sobretudo quem compartilha o que sabe, ganha respeito. A equipe confia em quem a ajuda a resolver problemas reais.

3️⃣ Poder do exemplo
Coerência entre o que se diz e o que se faz é a forma mais sólida de influência. Pontualidade, respeito e entrega começam pelo líder.

O cargo pode ser tirado de um dia para o outro. A influência construída servindo as pessoas permanece.

💬 Pense no líder que mais influenciou a sua carreira: de onde vinha o poder dele?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 1: Organização, Cultura, Cultura Organizacional e Poder).

#Liderança #Influência #GestãoDePessoas #LiderançaServidora #LMConsultoria

### #25 · 2026-12-07 · Motivação nasce dentro. O líder cuida do terreno. 

Motivação nasce dentro. O líder cuida do terreno.

"Como eu motivo a minha equipe?" é uma das perguntas que mais ouço de líderes.

A resposta honesta é: ninguém motiva ninguém à força. A motivação é interna, pessoal, ligada à história e aos valores de cada um. Mas o líder tem um papel enorme: ele cria, ou destrói, as condições para que essa motivação apareça.

A apostila de Gestão de Pessoas e Liderança da FGV percorre as principais teorias da motivação, das correntes clássicas às estratégias contemporâneas. Na prática do dia a dia, três condições fazem a diferença:

1️⃣ Autonomia
Combine com clareza o resultado esperado e confie no caminho de quem executa. Controle excessivo apaga a iniciativa.

2️⃣ Reconhecimento
Diga, com fatos e no momento certo, o que foi bem feito e por que aquilo importou. Reconhecimento genérico vira ruído; reconhecimento específico vira combustível.

3️⃣ Propósito
Mostre como cada tarefa, mesmo a mais simples, se conecta a algo maior: um cliente atendido, um problema resolvido, uma pessoa ajudada.

Cuidar do terreno é uma forma de servir: é preparar o ambiente para que cada pessoa floresça do seu jeito.

💬 Das três condições, qual mais faz falta na sua rotina de trabalho hoje?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 2: Motivação, correntes teóricas clássicas e estratégias contemporâneas).

#Motivação #Liderança #GestãoDePessoas #Engajamento #LMConsultoria

### #26 · 2026-12-08 · O líder abre o caminho até a meta. 

O líder abre o caminho até a meta.

Muitas equipes sabem exatamente aonde precisam chegar. O que falta é caminho: informação, recursos, apoio, decisões que não chegam, obstáculos que ninguém remove.

A apostila de Gestão de Pessoas e Liderança da FGV apresenta a teoria do caminho-objetivo, que vê o líder justamente como quem facilita a trajetória da equipe até os resultados. Ela descreve quatro estilos, usados conforme a situação e as pessoas:

1️⃣ Diretivo
O líder orienta com clareza o que se espera e como chegar lá, para que o desempenho atinja o padrão desejado.

2️⃣ De apoio
O líder se preocupa com o bem-estar de quem está fazendo o trabalho, especialmente quando a tarefa é difícil ou desgastante.

3️⃣ Participativo
As decisões se apoiam nas opiniões da equipe, que é incentivada a participar do processo.

4️⃣ Orientado à realização
O líder propõe desafios, define responsabilidades e demonstra confiança de que a equipe vai alcançar os objetivos.

Em todos eles, a lógica é a mesma: o líder existe para tornar o caminho da equipe mais claro e mais possível. Liderar, aqui, é servir.

💬 Qual obstáculo você poderia remover hoje do caminho da sua equipe?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (teoria do caminho-objetivo, p. 46).

#Liderança #GestãoDeEquipes #LiderançaServidora #GestãoDePessoas #LMConsultoria

### #27 · 2026-12-09 · Clareza cabe em uma página. 

Clareza cabe em uma página.

Muitos projetos começam com um documento de 40 páginas que ninguém lê, ou com nenhum documento. Nos dois casos, cada pessoa da equipe sai da reunião de abertura com uma ideia diferente do que vai ser feito.

A apostila de Gestão de Projetos da FGV apresenta o Canvas de projeto: um quadro de uma página que reúne, de forma visual, tudo o que a equipe precisa entender antes de começar. Ele responde a três grandes perguntas:

1️⃣ Por quê
Qual é a justificativa do projeto, qual objetivo ele persegue e que benefícios deve gerar. Se essa parte não estiver clara, o resto não se sustenta.

2️⃣ O quê
Qual é o produto final, quais requisitos ele precisa atender, quais entregas intermediárias existem e quais restrições precisam ser respeitadas.

3️⃣ Quem e como
Quais são as partes interessadas, quem forma a equipe, quais riscos existem e quais são as premissas de prazo e custo.

Montar o Canvas junto com a equipe é uma forma de servir: todos enxergam o mesmo projeto e sabem como contribuir.

💬 O seu projeto atual caberia em uma página? Se não, o que está faltando ficar claro?

📚 Fonte: FGV, apostila Gestão de Projetos (Canvas de projeto).

#GestãoDeProjetos #Canvas #Planejamento #Liderança #LMConsultoria

### #28 · 2026-12-10 · Quem entende culturas constrói pontes. 

Quem entende culturas constrói pontes.

Um profissional questiona abertamente a decisão do gestor na reunião. Outro, igualmente competente, jamais faria isso. Um quer reconhecimento individual; outro se incomoda quando é destacado do grupo. Um pede regras detalhadas; outro prefere liberdade para improvisar.

Nem sempre é questão de personalidade. Muitas vezes é cultura.

Na mentoria de carreira, estudamos as dimensões culturais de Geert Hofstede, tema que o material da FGV sobre comportamento organizacional ajuda a aprofundar. Três delas aparecem no dia a dia de qualquer equipe:

1️⃣ Hierarquia
A chamada distância do poder: o quanto as pessoas aceitam, ou questionam, as diferenças de autoridade.

2️⃣ Indivíduo e grupo
Individualismo e coletivismo: se o mérito e a responsabilidade são vistos como pessoais ou compartilhados.

3️⃣ Incerteza
A aversão à incerteza: o quanto as pessoas precisam de regras claras e previsibilidade para se sentirem seguras.

Nenhum desses jeitos é certo ou errado. O líder que serve aprende a reconhecê-los e ajusta a forma de comunicar, reconhecer e decidir, para que cada pessoa possa contribuir do seu melhor jeito.

💬 Qual dessas diferenças você mais percebe na sua equipe?

📚 Fonte: FGV, apostila Comportamento Organizacional, e a aula de liderança situacional e Hofstede da mentoria de carreira.

#CulturaOrganizacional #Liderança #Diversidade #GestãoDePessoas #LMConsultoria

### #29 · 2026-12-11 · Quem conhece seu público fala ao coração. 

Quem conhece seu público fala ao coração.

"Nosso público são empresas de médio porte." "Nosso cliente é quem precisa de tecnologia." Descrições assim cabem em qualquer apresentação, e justamente por isso não ajudam ninguém a decidir nada.

A apostila de Comportamento do Consumidor da FGV apresenta a persona: uma representação concreta de quem você quer servir, construída a partir de dados e conversas reais. Ela vale para produtos, para projetos e até para a própria carreira, quando você pensa em quem vai contratar o seu trabalho. Uma boa persona responde a três perguntas:

1️⃣ Quem é
Perfil, rotina e contexto. Que cargo ocupa, como é o seu dia, que pressões enfrenta.

2️⃣ O que precisa
As dores, os objetivos e o que tira o sono dessa pessoa. É aqui que mora a oportunidade de ajudar de verdade.

3️⃣ Como decide
Quais critérios pesam, quem influencia a escolha e que caminho ela percorre até decidir.

Quando a equipe enxerga uma pessoa real do outro lado, as decisões ficam mais simples, a comunicação mais clara e o serviço mais humano.

💬 Se você tivesse que descrever em três linhas a pessoa a quem o seu trabalho serve, o que escreveria?

📚 Fonte: FGV, apostila Comportamento do Consumidor (persona e processo de decisão).

#Persona #Estratégia #Marketing #Carreira #LMConsultoria

### #30 · 2026-12-12 · Remuneração justa é estratégia. 

Remuneração justa é estratégia.

Muitas empresas tratam a folha de pagamento apenas como custo a ser controlado. Mas a forma como uma organização remunera as pessoas comunica, todos os dias, o que ela realmente valoriza.

A apostila de Cargos, Carreiras e Remuneração da FGV abre justamente com remuneração e competitividade. Para que a remuneração trabalhe a favor da estratégia, três princípios ajudam:

1️⃣ Equilíbrio interno
Cargos de peso e responsabilidade semelhantes precisam ser remunerados de forma coerente. Diferenças sem explicação corroem a confiança mais rápido do que qualquer outro fator.

2️⃣ Competitividade
A remuneração precisa acompanhar o mercado para atrair e reter as pessoas certas. Ficar muito abaixo custa caro em rotatividade; ficar muito acima sem critério pesa no caixa.

3️⃣ Reconhecimento
Uma parte variável, ligada a metas claras, premia o desempenho que faz diferença e mostra que o esforço extra é visto.

Remunerar com justiça e transparência é uma forma de servir: é dizer às pessoas, com clareza, que o trabalho delas tem valor.

💬 Na sua empresa, as pessoas entendem como a remuneração delas é definida?

📚 Fonte: FGV, apostila Cargos, Carreiras e Remuneração (remuneração e competitividade nos novos cenários).

#Remuneração #GestãoDePessoas #Carreira #Estratégia #LMConsultoria

### #31 · 2026-12-13 · Papel claro liberta a equipe. 

Papel claro liberta a equipe.

Muita gente associa descrição de cargo a burocracia: um documento esquecido em uma pasta do RH, que ninguém lê e que não reflete o trabalho real.

Mas, quando bem feita, a descrição de cargo faz o contrário de engessar. A apostila de Cargos, Carreiras e Remuneração da FGV dedica uma unidade inteira à análise e descrição de cargos, e mostra como ela sustenta a seleção, a avaliação, a remuneração e a carreira. Para o dia a dia de quem lidera, três respostas fazem diferença:

1️⃣ Para que o cargo existe
A missão do papel e as entregas principais, em poucas linhas. Quem sabe para que está ali consegue priorizar sozinho.

2️⃣ Como o resultado é medido
Os indicadores que mostram se o papel foi bem cumprido. Sem isso, a avaliação vira opinião.

3️⃣ O que é preciso para crescer
As competências que levam ao próximo passo. É aqui que a descrição de cargo encontra o plano de carreira.

Dar clareza de papel é uma forma de servir: é tirar das pessoas a angústia de não saber o que se espera delas.

💬 Se você perguntasse hoje a cada pessoa da sua equipe "para que o seu cargo existe?", as respostas seriam parecidas com a sua?

📚 Fonte: FGV, apostila Cargos, Carreiras e Remuneração (Unidade 2: Análise e Descrição de Cargos).

#GestãoDePessoas #Carreira #Liderança #DescriçãoDeCargos #LMConsultoria

### #32 · 2026-12-14 · Desempenho se cuida o ano inteiro. 

Desempenho se cuida o ano inteiro.

Em muitas empresas, a avaliação de desempenho acontece uma vez por ano. Nesse dia, o líder tenta lembrar doze meses de trabalho, o colaborador ouve pela primeira vez críticas sobre fatos de meses atrás, e os dois saem frustrados.

A apostila de Gestão de Pessoas e Liderança da FGV, na unidade sobre programas de avaliação do desempenho, trata da avaliação contínua e do diálogo entre avaliadores e avaliados. Na prática, três hábitos transformam a avaliação em acompanhamento:

1️⃣ Converse
Encontros individuais curtos e regulares com cada pessoa: como está, o que está travando, como o líder pode ajudar.

2️⃣ Registre fatos
Anote entregas, conquistas e situações ao longo de todo o ciclo. No fim do período, a avaliação vira um resumo do que já foi conversado.

3️⃣ Ajuste a rota
Corrija e reconheça no momento certo, enquanto ainda faz diferença. Feedback de seis meses atrás não muda mais nada.

Acompanhar de perto, sem controlar, é uma forma de servir: é caminhar junto em vez de apenas julgar no final.

💬 Com que frequência você conversa individualmente com cada pessoa da sua equipe?

📚 Fonte: FGV, apostila Gestão de Pessoas e Liderança (Unidade 7: Programas de Avaliação do Desempenho, avaliação contínua).

#GestãoDeDesempenho #Feedback #Liderança #GestãoDePessoas #LMConsultoria

### #33 · 2026-12-15 · Quem tem missão escolhe melhor. 

Quem tem missão escolhe melhor. 🧭

Toda carreira acumula convites: um novo cargo, uma mudança de empresa, um projeto que parece imperdível. Sem um critério claro, cada escolha vira um impulso. Com uma missão pessoal escrita, ela se torna uma decisão.

Na mentoria de carreira, trabalhamos a missão como uma bússola, construída a partir de três perguntas:

1️⃣ Valores: o que é inegociável para você, em qualquer cargo ou empresa?
2️⃣ Talentos: o que você faz bem e com energia, mesmo nos dias difíceis?
3️⃣ Contribuição: quem você quer servir, e que diferença quer deixar?

A missão não prende a sua carreira a um único caminho. Ela dá a você liberdade para dizer sim ao que importa e não ao que dispersa. O plano de carreira ganha direção quando nasce desse ponto de partida.

E você, já colocou a sua missão no papel? Ela tem guiado as suas últimas escolhas?

📚 Fonte: apostila FGV, Cargos, Carreiras e Remuneração (tema do plano de carreira), e o material da Mentoria de Carreira (exercício "missão de vida"). Os três eixos acima são uma síntese minha para este post.

#Carreira #MissãoPessoal #PlanoDeCarreira #DesenvolvimentoProfissional #MentoriaDeCarreira #Liderança #LMConsultoria

### #34 · 2026-12-16 · Para avançar, solte o freio. 

Para avançar, solte o freio. 🔓

Toda mudança, seja de carreira, de equipe ou de empresa, vive um cabo de guerra. De um lado estão as forças que empurram; do outro, as que seguram. Kurt Lewin chamou esse equilíbrio de campo de forças, e é uma das ferramentas que usamos na mentoria de carreira.

1️⃣ Forças motrizes: propósito, oportunidade, apoio de quem caminha com você. São elas que empurram para frente.
2️⃣ Forças restritivas: medo, hábito, falta de tempo ou de recursos. São elas que seguram.
3️⃣ A chave: quando só aumentamos a pressão, a resistência costuma crescer junto. Muitas vezes o movimento mais eficaz é afrouxar o que trava.

Para quem lidera, isso é serviço na prática: ouvir o que está segurando a equipe e remover os obstáculos do caminho, em vez de apenas cobrar mais velocidade.

E você, qual é hoje a força que mais segura a sua próxima mudança?

📚 Fonte: apostila FGV, Pessoas e Internacionalização (tema forças motrizes e restritivas), e o material da Mentoria de Carreira (ferramenta campo de forças de Lewin). Os exemplos de cada força são uma síntese minha para este post.

#GestãoDaMudança #Liderança #Carreira #DesenvolvimentoProfissional #MentoriaDeCarreira #GestãoDePessoas #LMConsultoria

### #35 · 2026-12-17 · Feedback amplia a visão. 

Feedback amplia a visão. 🪟

Ninguém se enxerga por inteiro sozinho. A Janela de Johari, ferramenta que trabalhamos na mentoria de carreira, mostra que parte de quem somos só aparece no olhar do outro:

1️⃣ Área aberta: o que você e as pessoas ao redor conhecem de você.
2️⃣ Ponto cego: o que os outros percebem e você ainda não vê.
3️⃣ Área oculta: o que só você sabe e pode escolher compartilhar.

(Existe ainda uma quarta área, a desconhecida: o que nem você nem os outros conhecem ainda.)

Crescer é ampliar a área aberta. Isso acontece por dois caminhos: pedir feedback, que ilumina o ponto cego, e compartilhar com confiança, que reduz a área oculta. Quando o feedback é bem feito, com hora marcada, baseado em fatos e terminando com um plano de ação conjunto, ele deixa de ser uma ameaça e vira um presente.

Para quem lidera, o exemplo começa em casa: o líder que pede feedback à equipe abre espaço para que todos façam o mesmo.

E você, quando foi a última vez que perguntou a alguém "o que eu poderia fazer melhor"?

📚 Fonte: apostila FGV, Gestão de Desempenho (p. 86, feedback), e o material da Mentoria de Carreira (ferramenta Janela de Johari). A ligação entre as duas é uma síntese minha para este post.

#Feedback #Autoconhecimento #Carreira #Liderança #DesenvolvimentoProfissional #MentoriaDeCarreira #LMConsultoria

## 9. Carrossel: aula inaugural Serratec

Começou! 🚀

Aconteceu a aula inaugural da disciplina Mentoria de Carreira na Residência em TIC e na Residência em Dados do Serratec.

Foram 75 participantes conectados, câmeras abertas e muita disposição para uma conversa que, no fundo, é sobre cada um: que profissional eu quero ser, e qual o caminho até lá?

Comecei com uma ideia que vai nos acompanhar até o fim da disciplina: carreira não é escada, é plano. As organizações estão mais enxutas, as carreiras mais horizontais, e a tecnologia muda o mercado a cada ano. Nesse cenário, o diferencial está nas competências humanas: comunicação, liderança, capacidade de decidir e de aprender sempre.

Nas próximas aulas, vamos trabalhar juntos:
🔹 Mentalidade empreendedora: enxergar dores reais e propor soluções
🔹 Competências: o que eu sei, o que eu faço e o que eu quero fazer
🔹 Currículo comportamental: contar a própria história com fatos e resultados
🔹 PDI: transformar intenção em um plano com metas, ações e acompanhamento

Obrigado ao Serratec pela parceria e pela confiança. E obrigado a cada residente pela presença e pela energia logo no primeiro encontro. Que esta jornada seja de crescimento para todos nós.

Maior é o que serve. 💛

#MentoriaDeCarreira #Serratec #ResidênciaEmTIC #ResidênciaEmDados #DesenvolvimentoProfissional
