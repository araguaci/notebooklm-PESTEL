# Configuração PWA - Análise PESTEL

Este projeto está configurado como Progressive Web App (PWA).

## Ícones Necessários

Para completar a configuração PWA, você precisa gerar os seguintes ícones PNG a partir do arquivo `public/icon.svg`:

- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`

## Como Gerar os Ícones

### Opção 1: Usando ferramenta online (Recomendado)
1. Acesse: https://realfavicongenerator.net/
2. Faça upload do arquivo `public/icon.svg`
3. Configure os tamanhos necessários
4. Baixe e coloque os arquivos na pasta `public/`

### Opção 2: Usando ImageMagick
```bash
for size in 72 96 128 144 152 192 384 512; do
  convert public/icon.svg -resize ${size}x${size} public/icon-${size}x${size}.png
done
```

### Opção 3: Usando Node.js com sharp
```bash
npm install sharp --save-dev
node scripts/generate-icons.js
```

## Arquivos PWA Criados

- ✅ `public/manifest.json` - Manifesto do PWA
- ✅ `public/sw.js` - Service Worker
- ✅ `public/icon.svg` - Ícone SVG base
- ✅ `public/favicon.svg` - Favicon SVG
- ✅ `app/sw-register.tsx` - Registro do Service Worker

## Testando o PWA

1. Execute o build de produção:
   ```bash
   npm run build
   npm start
   ```

2. Abra o DevTools do Chrome
3. Vá para a aba "Application" > "Service Workers"
4. Verifique se o service worker está registrado
5. Teste a instalação do PWA no dispositivo móvel

## Funcionalidades PWA

- ✅ Instalável em dispositivos móveis
- ✅ Funciona offline (cache básico)
- ✅ Ícones e splash screen
- ✅ Tema personalizado
- ✅ Modo standalone

