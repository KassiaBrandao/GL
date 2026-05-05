# gl.werse — React (Vite)

Versão React do landing page `glwerse`. O HTML foi quebrado em componentes; o `styles.css` original foi copiado sem alterações para preservar o layout exato.

## Rodar

```bash
cd glwerse-react
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  main.jsx              # entry
  App.jsx               # monta seções + hooks de scroll/reveal
  styles.css            # CSS original (não alterado)
  hooks.js              # smooth scroll, nav scrolled, IntersectionObservers, rating cycle
  components/
    Notice.jsx
    Nav.jsx
    Hero.jsx
    WhatItIs.jsx
    Bento.jsx
    Empathy.jsx
    Origin.jsx
    Rules.jsx
    Community.jsx
    Waitlist.jsx
    Footer.jsx
  tweaks/
    TweaksPanel.jsx     # shell + controles (porta de tweaks-panel.jsx para ESM)
    Tweaks.jsx          # configuração específica do gl.werse (mood/motion/album)
  assets/               # logos copiados de /assets
```

## Notas

- O painel **Tweaks** só aparece quando o iframe-host envia a mensagem `__activate_edit_mode`. Em uso normal (rodando localmente), ele fica oculto — comportamento idêntico ao original.
- O atributo `data-mood`, `data-motion`, `data-album` no `<body>` é controlado pelo `Tweaks.jsx` via `useEffect`.
