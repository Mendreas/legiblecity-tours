# Interpretar Lisboa Caminhando — site das visitas da Cristina Leal

Site estático (HTML/CSS/JS puro, sem necessidade de build) com:

- Página principal com os 5 passeios em cartões
- Uma página por passeio, com texto, fotos e ponto de encontro
- Modal de "Condições da Visita" (acessível a partir de qualquer página)
- Seletor de idioma: Português (default), Inglês, Francês, Espanhol,
  Neerlandês, Alemão, Italiano, Sueco — troca instantânea, sem recarregar
  a página, e a escolha fica guardada no browser do visitante

## Estrutura de ficheiros

```
site/
├── index.html              → página principal
├── 404.html                → página de erro
├── netlify.toml             → configuração do Netlify
├── tours/
│   ├── cercavelha.html
│   ├── saborosa.html
│   ├── africana.html
│   ├── imperio.html
│   └── judiarias.html
└── assets/
    ├── css/style.css
    ├── js/i18n.js           → TODOS os textos, nas 8 línguas
    ├── js/main.js            → comportamento do site
    └── img/                  → fotos e logótipo (extraídos dos PDFs)
```

## Passo a passo: colocar no GitHub

1. Crie um repositório novo em https://github.com/new (ex.: `legiblecity-tours`).
   Não adicione ficheiros iniciais (README, .gitignore, etc.).
2. No seu computador, abra uma pasta e copie para lá o conteúdo da pasta `site/`
   que lhe entrego (ou descarregue o ficheiro `.zip` que anexo e extraia-o).
3. Abra um terminal dentro dessa pasta e execute:
   ```
   git init
   git add .
   git commit -m "Site inicial das visitas guiadas"
   git branch -M main
   git remote add origin https://github.com/SEU-UTILIZADOR/legiblecity-tours.git
   git push -u origin main
   ```

## Passo a passo: publicar no Netlify

**Opção A — ligar ao GitHub (recomendado, atualiza sozinho a cada alteração):**

1. Entre em https://app.netlify.com e clique em "Add new site" → "Import an existing project".
2. Escolha "Deploy with GitHub" e autorize o Netlify a aceder à sua conta.
3. Selecione o repositório `legiblecity-tours`.
4. Em "Build settings" deixe tudo em branco (não há build a fazer) — o
   "Publish directory" deve ficar como `.` (a raiz), que já está definido
   no ficheiro `netlify.toml`.
5. Clique em "Deploy site". Em menos de um minuto o site fica no ar
   com um endereço do tipo `nome-aleatorio.netlify.app`.
6. Em "Site settings" → "Change site name" pode escolher um nome mais
   simpático (ex.: `legiblecity-tours.netlify.app`), e em "Domain settings"
   pode depois ligar um domínio próprio, se tiver um.

**Opção B — arrastar a pasta diretamente (mais rápido, mas não atualiza sozinho):**

1. Entre em https://app.netlify.com/drop
2. Arraste a pasta `site/` completa para a página.
3. O site fica no ar de imediato.
4. Para qualquer alteração futura, terá de arrastar a pasta novamente.

Com a Opção A, sempre que eu (ou o Paulo) fizer `git push` de uma alteração,
o Netlify publica-a automaticamente — é a forma mais prática de manter o
site.

## Como atualizar textos ou traduções

Todos os textos do site (títulos, descrições, condições, botões) estão num
único ficheiro: `assets/js/i18n.js`. Cada bloco de idioma está claramente
identificado (`"pt": {...}`, `"en": {...}`, etc.). Para corrigir um texto,
basta editar a linha correspondente nesse ficheiro — não é preciso mexer
no HTML.

## Como adicionar/trocar fotos

As fotos de cada passeio estão em `assets/img/`. Os nomes de ficheiro
usados por cada passeio estão definidos no início de `assets/js/main.js`,
no objeto `TOUR_META`. Basta substituir o ficheiro de imagem (mantendo o
mesmo nome) ou editar esse objeto para apontar para um novo nome de
ficheiro.

## Notas importantes

- **Secção COVID-19 do PDF de condições**: o documento original incluía
  regras de máscara/DGS de 2021, que já não fazem sentido em 2026.
  Substituí essa secção por uma recomendação sanitária genérica e atual
  ("Recomendações" — calçado, água, proteção solar, seguir as
  recomendações em vigor). Se preferir outro texto, está em
  `assets/js/i18n.js`, secção `CONDITIONS`, item "Recomendações"
  (em cada idioma).
- **Preço e datas**: por indicação sua, não incluí preços nem datas nas
  páginas de cada passeio (ficam apenas nas Condições, de forma genérica,
  sem valores específicos por passeio). Se quiser voltar a mostrar o
  preço por pessoa em cada passeio, é uma alteração simples a pedir-me.
- **Outras fotos livres**: tentei complementar as fotos dos PDFs com
  imagens adicionais de bancos de imagens gratuitos, mas a ferramenta de
  pesquisa de imagens não devolveu resultados nesta sessão. O site usa,
  por isso, apenas as fotos extraídas dos PDFs — que já dão uma boa
  cobertura visual de cada passeio. Se quiser, posso tentar de novo mais
  tarde ou pode enviar-me fotos adicionais para eu incluir.
