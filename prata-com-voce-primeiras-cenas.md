# PRATA COM VOCÊ — PRIMEIRAS CENAS
## Direção visual e instruções para implementação

## 1. OBJETIVO DESTA ETAPA

Criar somente as 3 primeiras cenas da apresentação comercial **Prata com Você**.

A proposta deve parecer uma apresentação premium de produto, não uma landing page tradicional.

Nesta etapa, o objetivo principal é definir a linguagem visual que servirá de base para o restante da experiência.

**Não avançar além da Cena 03.**

---

## 2. IDENTIDADE VISUAL GERAL

A experiência deve transmitir:

- tecnologia;
- sofisticação;
- medicina de alto nível;
- confiança;
- continuidade do cuidado;
- produto digital premium.

Evitar aparência de:

- template SaaS genérico;
- site médico comum;
- apresentação PowerPoint;
- dashboard corporativo nesta etapa;
- excesso de elementos simultâneos.

### Linguagem visual

Usar com equilíbrio:

- bastante espaço negativo;
- gradientes suaves e profundos;
- sombras difusas;
- bordas muito sutis;
- chips arredondados;
- superfícies translúcidas pontuais;
- blobs ou halos de luz discretos;
- elementos em diferentes planos;
- microanimações;
- movimentos lentos de fundo;
- transições suaves entre claro e escuro;
- hierarquia tipográfica forte.

Não transformar tudo em cards.

A composição deve alternar entre áreas livres, tipografia grande, elementos flutuantes e pequenos blocos de interface.

---

## 3. TIPOGRAFIA

Usar duas funções tipográficas:

**Fonte principal**
- limpa;
- contemporânea;
- excelente leitura;
- usada em textos, labels e interfaces.

**Fonte editorial**
- elegante;
- usada pontualmente em títulos, frases-chave ou palavras específicas.

A alternância deve ser sofisticada e discreta.

Não usar fonte serifada em excesso.

---

## 4. LOGO

O arquivo oficial está na raiz do projeto:

`logoprata.png`

Usar esse arquivo.

Não recriar o logo em texto.

Não alterar proporção.

Aplicar com bastante respiro visual.

---

# CENA 01 — CAPA

## Objetivo

Criar uma abertura extremamente limpa e sofisticada.

A primeira impressão deve comunicar que estamos apresentando um produto de alto valor.

## Conteúdo

Logo:

`logoprata.png`

Título:

**PRATA COM VOCÊ**

Subtítulo:

**Cuidado além da consulta.**

Texto secundário discreto:

**Uma nova camada de acompanhamento entre a Prata Oftalmologia e seus pacientes.**

## Direção visual

A cena deve ocupar aproximadamente uma viewport.

Não criar hero tradicional dividido em duas colunas.

Preferir composição central ou levemente assimétrica.

Pode utilizar:

- gradiente de fundo muito suave;
- halo de luz;
- blob abstrato desfocado;
- textura quase imperceptível;
- pequena linha editorial;
- profundidade por camadas.

O logo pode aparecer primeiro e os textos entrarem em sequência.

## Movimento

Entrada lenta e elegante:

1. logo;
2. título;
3. subtítulo;
4. texto secundário.

Usar `opacity`, `transform` e pequenos deslocamentos.

Nada deve “voar” pela tela.

Adicionar movimento ambiente muito sutil no fundo.

## Transição

Ao iniciar o scroll, a capa deve desaparecer com suavidade e preparar a mudança de atmosfera da Cena 02.

Sem scroll vazio.

---

# CENA 02 — A PERGUNTA

## Objetivo

Dar forma visual ao espaço existente entre consulta e retorno.

A atmosfera pode ficar mais escura e introspectiva que a capa.

## Conteúdo principal

**A consulta terminou. O cuidado, não.**

Depois:

**O que acontece entre hoje e o próximo retorno?**

## Elementos secundários

Criar pequenos chips ou fragmentos visuais representando informações dispersas, por exemplo:

- Horário do colírio
- Dúvidas
- WhatsApp
- Orientações
- Papel
- Próxima consulta
- Cuidados
- Memória

Esses elementos NÃO devem aparecer organizados em uma grade.

Eles devem parecer levemente fragmentados e espalhados no espaço.

## Direção visual

Fundo mais profundo, com contraste maior.

A tipografia é protagonista.

Os chips podem ter:

- transparência;
- blur;
- borda sutil;
- sombra leve;
- diferentes escalas;
- diferentes profundidades.

Pode existir um ponto ou halo central sugerindo um vazio entre os elementos.

Não usar ilustrações óbvias de médico ou paciente.

## Movimento

Durante a entrada:

- frase principal surge;
- pergunta aparece depois;
- chips surgem progressivamente em posições diferentes;
- pequenos movimentos lentos mantêm a cena viva.

O movimento deve comunicar fragmentação, não caos exagerado.

## Transição para Cena 03

Essa transição é importante.

Ao sair da Cena 02, os elementos dispersos começam a:

- reduzir movimento;
- aproximar-se;
- ganhar alinhamento;
- perder aparência fragmentada.

A próxima cena deve parecer consequência da anterior.

---

# CENA 03 — A RESPOSTA

## Objetivo

Transformar visualmente fragmentação em organização.

Apresentar **Prata com Você** como a ponte que estrutura a jornada entre consulta e retorno.

## Conteúdo

Eyebrow discreto:

**UMA NOVA CAMADA DE CUIDADO**

Título:

**Prata com Você**

Frase principal:

**A jornada do paciente continua em casa.**

Texto curto:

**Orientação, medicação, conteúdo, acompanhamento e retorno reunidos em uma experiência única.**

## Elementos

Os conceitos anteriormente dispersos devem agora aparecer organizados:

- Orientação
- Medicação
- Conteúdo
- Acompanhamento
- Retorno

Podem aparecer como chips premium ou pequenos módulos conectados visualmente.

Não criar um dashboard.

Não criar o aplicativo ainda.

Esta cena apresenta apenas a lógica do produto.

## Direção visual

A atmosfera deve voltar a ganhar luz.

Usar uma transição visual de:

**fragmentação → clareza**

Pode existir um elemento central elegante representando o produto, com os cinco conceitos orbitando ou convergindo para ele.

Priorizar:

- organização;
- equilíbrio;
- profundidade;
- sensação de tecnologia silenciosa;
- acabamento premium.

## Movimento

Os elementos da cena anterior podem ser reaproveitados visualmente na animação de transição, reorganizando-se nos cinco conceitos principais.

A animação deve ser curta.

Evitar prender o usuário em centenas de pixels de scroll apenas para concluir a transição.

---

# 5. REGRAS DE SCROLL

Estas três cenas devem servir como teste do comportamento definitivo da apresentação.

Priorizar:

- `min-height: 100vh`;
- altura natural quando necessário;
- transições curtas;
- ausência de grandes áreas vazias;
- scroll fluido.

Evitar:

- `height: 250vh`;
- `height: 300vh`;
- scroll artificial excessivo;
- longos períodos sem conteúdo visível.

A experiência deve ser:

**cena → leitura → movimento → próxima cena.**

---

# 6. ANIMAÇÕES

Nesta etapa usar apenas:

- CSS transitions;
- CSS transforms;
- CSS keyframes;
- IntersectionObserver;
- JavaScript vanilla quando necessário.

Não instalar biblioteca de animação apenas para estas três cenas.

Respeitar `prefers-reduced-motion`.

---

# 7. RESPONSIVIDADE

Desktop é importante para a apresentação comercial, mas as cenas também devem funcionar corretamente em mobile.

No mobile:

- preservar hierarquia;
- reduzir quantidade de elementos decorativos;
- reorganizar chips sem sobreposição;
- manter textos legíveis;
- evitar animações que dependam de precisão de posição absoluta.

---

# 8. ENTREGA DESTA ETAPA

Implementar apenas:

1. Cena 01 — Capa;
2. Cena 02 — A Pergunta;
3. Cena 03 — A Resposta.

Depois parar.

Quero avaliar:

- identidade visual;
- tipografia;
- paleta;
- profundidade;
- sombras;
- chips;
- gradientes;
- movimento;
- transições;
- duração das cenas;
- comportamento do scroll.

**Não avançar para “Como funciona”, Maria Helena, aplicativo ou dashboard até aprovação destas três cenas.**
