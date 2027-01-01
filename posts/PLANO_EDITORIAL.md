# Plano Editorial — Pílulas de Conhecimento LM Consultoria

Postagem diária no LinkedIn, com uma arte de 1080x1350 e uma legenda. Entrega às 17h (horário de Brasília).

## Fontes de conteúdo
- `documentario_ewander.html`: posicionamento, voz e áreas de expertise do Ewander / LM Consultoria.
- **`posts/CONTEXTO_MENTORIA_FGV.md` (FONTE OBRIGATÓRIA EM TODOS OS DIAS):** as 17 aulas da mentoria de carreira, as ferramentas e o banco de conceitos das 13 apostilas FGV, com páginas. Cada pílula deve partir de um conceito desse banco, aplicado à prática do líder ou profissional, e citar a apostila FGV como fonte na arte e na legenda.

## Voz
Consultor sênior falando com executivos e líderes: direto, reflexivo e prático. Frases curtas. Sem jargão vazio. Fecha sempre com uma pergunta para gerar conversa. 3 a 5 hashtags.

**Preferência do Ewander (feedback da #04):** o título da arte deve ser uma frase-chave curta, afirmativa e inspiradora (ex.: "Maior é o que serve"), e não uma construção do tipo "não existe X certo". A liderança é tratada como serviço: ouvir, discernir e servir a equipe. Os conceitos da FGV entram como base, não como protagonista.

## Pilares (rodízio pela ordem, um por dia)
1. Liderança e decisão sob pressão
2. Carreira e desenvolvimento executivo (mentoria de carreira)
3. Estratégia e gestão (conteúdo FGV: estratégia, finanças, governança)
4. Finanças e regulação (análise financeira, cenários, reforma tributária)
5. Pessoas e cultura (equipes, comunicação, propósito, coaching)
6. Estrutura e processos (redesenho organizacional, escala, modelo de negócio)
7. Facilitação e comunicação (storytelling com dados, design thinking, ágil)

## Identidade visual: cada dia diferente
Tom sóbrio e corporativo, mas a arte nunca repete o visual do dia anterior. O post.json define:
- `layout`:
  - `classic`: faixa de cards com borda
  - `editorial`: claro, estilo revista, com fios finos
  - `photo`: imagem no topo e painel embaixo
  - `quote`: frase central com aspas e 3 colunas
  - `band`: faixa lateral com `keyword` vertical
  - `cards`: grade de cartões numerados
- `theme`:
  - `navy`: azul-marinho e dourado
  - `ivory`: marfim e verde-floresta
  - `burgundy`: vinho e creme
  - `graphite`: grafite e cobre
  - `teal`: petróleo e areia
  - `cobalt`: branco e azul-cobalto
  - `slate`: cinza e bordô
  - `plum`: ameixa e champanhe
- `photo` (opcional): arquivo de imagem na pasta do post, por exemplo `foto.jpg`. Usado nos layouts `photo` e `band`. Sem foto, o layout `photo` gera uma arte geométrica nas cores do tema.
- `keyword` (layout `band`): uma palavra-chave em maiúsculas, por exemplo SERVIR.

**Regras de rodízio:**
- Não repetir o `layout` nem o `theme` usados nos 3 posts anteriores (consulte as colunas do registro).
- Alternar fundos claros (`ivory`, `cobalt`, `slate`) com fundos escuros.
- Fotos: pessoas em ambiente de trabalho, arquitetura corporativa, mãos e reuniões, sempre com tom sóbrio. Buscar em bancos com licença de uso livre (Unsplash, Pexels) e registrar o crédito do fotógrafo na legenda.

## Formato da arte (`post.json`)
- `tag`: nome do pilar, por exemplo "Pílula de Carreira"
- `num`: número sequencial (#01, #02…)
- `title`: frase de impacto. Use `<em>` no trecho que deve ficar em dourado.
- `titleSize` (opcional): tamanho do título em px, para frases curtas de destaque (padrão 68; a #04 usa 120)
- `lead`: 1 a 2 frases
- `items`: exatamente 3 itens `{h, p}`, com `p` de até cerca de 90 caracteres
- `cta`: chamada curta

Para gerar a arte: `node posts/render.js posts/AAAA-MM-DD/post.json`

## Registro de postagens (não repetir temas)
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
| 36 | 2026-12-18 | Carreira (mentoria SWOT pessoal + FGV en) | Estratégia começa em você: olhar para dentro, para fora e cruzar | quote/plum |
| 37 | 2026-12-19 | Estratégia (FGV gd, BSC) | Resultado começa nas pessoas: aprendizado, processos e clientes, financeiro | cards/cobalt |
| 38 | 2026-12-20 | Carreira (mentoria roda de competências + FGV pl U9) | Quem se avalia evolui com rumo: mapear, pontuar, priorizar | band/teal |
| 39 | 2026-12-21 | Estratégia e gestão (FGV pi, miopia gerencial) | Quem olha longe decide melhor: ampliar o mapa, ouvir a ponta, pensar o amanhã | editorial/ivory |
| 40 | 2026-12-22 | Pessoas (mentoria negociação por interesses + FGV pl U3) | Acordo bom serve aos dois lados: pessoas, interesses, opções | photo/burgundy |
| 41 | 2026-12-23 | Pessoas (mentoria autocuidado + FGV pl U4) | Quem se cuida cuida melhor: corpo, mente, vínculos | quote/slate |
| 42 | 2026-12-24 | Liderança (FGV pl p46–47, situacional) | Cada pessoa pede o líder do seu momento: direção, orientação e apoio, delegação | band/navy |
| 43 | 2026-12-25 | Empreendedorismo (mentoria autossustentabilidade + FGV emp) | Ideia forte se sustenta: custo inicial, custo fixo, rentabilidade | cards/ivory |
| 44 | 2026-12-26 | Facilitação e comunicação (mentoria pitch + FGV ec) | Ideia clara abre portas: dor, solução, pedido | classic/graphite |
| 45 | 2026-12-27 | Liderança (FGV pl U7, valor agregado) | Esforço conta. Valor transforma: do fazer ao mudar, valor para quem, reconhecer | editorial/cobalt |
| 46 | 2026-12-28 | Facilitação e comunicação (FGV ec p12–16, não verbal) | Presença comunica antes da palavra: olhar, postura, tom de voz | quote/navy |
| 47 | 2026-12-29 | Liderança (FGV pl U5, competências essenciais do líder) | Liderar se aprende todo dia: dar direção, desenvolver pessoas, ser exemplo | band/slate |
| 48 | 2026-12-30 | Carreira (FGV gd p86–87, PDI: análise de situação) | Revisar o ano prepara o novo: celebrar, aprender, ajustar | photo/teal |
| 49 | 2026-12-31 | Liderança (FGV gd p33, planejamento conjunto) | Líder que pergunta abre caminhos: o que alcançar, o que atrapalha, como ajudar | classic/cobalt |
| 50 | 2027-01-01 | Estratégia e gestão (FGV pj p40, OKR desdobramento) | Meta alinhada move todos juntos: empresa, equipe, projeto | cards/plum |

Próximas sugestões do banco: três atitudes empreendedoras. Evitar PRINCE2 gerenciar por exceção (já coberto na #08), liderança situacional E1–E4.
