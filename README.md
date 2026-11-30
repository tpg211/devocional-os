# Devocional OS

> Um sistema devocional completo para o seu dia a dia com Deus — mobile-first, offline-first, sem conta, sem servidor.

**[→ Deploy grátis no Vercel em 1 minuto](#deploy)**

---

## O que é

Um app devocional pessoal com 5 módulos integrados, construído em React puro e zero dependências externas. Tudo roda no navegador e é salvo localmente.

| Aba | O que faz |
|---|---|
| 🌅 **Hoje** | Versículo do dia rotativo + reflexão diária + 3 gratidões + intenção espiritual |
| 🙏 **Oração** | Lista de pedidos com status (pedindo / em andamento / respondido) + histórico de respostas |
| 📖 **Plano** | 6 planos de leitura bíblica com progresso visual (NT em 90 dias, Bíblia em 1 ano, Salmos, Provérbios, Evangelhos, Proféticos) |
| 🗺️ **Temas** | 100+ versículos organizados em 10 temas — com campo de reflexão por versículo |
| 📔 **Diário** | Histórico completo das suas reflexões diárias ordenado por data |

---

## Versículos incluídos

10 temas com 10 versículos cada (100 ao total), rotação automática pelo dia do ano:

✝️ **Fé** · 💪 **Força** · 🕊️ **Paz** · ❤️ **Amor** · 🌿 **Ansiedade** · 🎯 **Propósito** · 🙏 **Gratidão** · 🌅 **Renovação** · 📖 **Sabedoria** · 🌾 **Provisão**

---

## Por que usar

- **Offline-first** — funciona sem internet após o primeiro carregamento
- **Sem conta** — seus dados ficam no seu dispositivo via localStorage
- **Mobile-first** — projetado para usar no celular, todo dia
- **Zero ads, zero rastreamento** — código aberto e transparente
- **Fácil de personalizar** — adicione seus próprios versículos e temas em minutos

---

## Setup local

```bash
git clone https://github.com/thaynarapeixoto/devocional-os.git
cd devocional-os
npm install
npm run dev
```

Abra `http://localhost:5173`

## Deploy

### Vercel (recomendado — grátis)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# arraste a pasta dist/ para netlify.com/drop
```

### GitHub Pages
```bash
npm run build
# configure Pages para servir a pasta dist/
```

---

## Personalização

Edite `devocional.jsx` para fazer o app seu:

**Adicionar versículos:**
```js
const VERSICULOS = {
  fe: [
    { v:"Seu versículo aqui.", r:"Livro 0:0" },
    // ...
  ],
  // ...
}
```

**Criar novo tema:**
```js
const TEMAS = [
  // ...
  { key:"familia", label:"Família", emoji:"👨‍👩‍👧", color:"#5A8E6E" },
];

const VERSICULOS = {
  // ...
  familia: [
    { v:"...", r:"..." },
  ],
};
```

**Adicionar plano de leitura:**
```js
const READING_PLANS = [
  // ...
  { id:"genesis30", nome:"Gênesis em 30 dias", desc:"...", emoji:"🌍", total:30, color:"#639922" },
];
```

---

## Tech stack

- **React 19** + **Vite 6**
- **Playfair Display** (Google Fonts — tipografia serif para os versículos)
- **localStorage** (persistência local, zero servidor)
- Zero bibliotecas de UI, zero backend, zero banco de dados

---

## Contribuir

PRs bem-vindos! Ideias de contribuição:
- Novos temas de versículos (família, cura, perdão, missão...)
- Integração com [bibleapi.co](https://bibleapi.co) para versículos dinâmicos
- Modo offline com Service Worker / PWA
- Notificação diária às 7h com o versículo do dia
- Exportar diário como PDF

---

*MIT License — use, fork e adapte livremente.*
