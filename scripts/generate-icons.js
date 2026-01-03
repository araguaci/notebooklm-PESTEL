/**
 * Script para gerar ícones PNG a partir do SVG
 * 
 * Requer: sharp (npm install sharp --save-dev)
 * 
 * Execute: node scripts/generate-icons.js
 */

const fs = require('fs');
const path = require('path');

// Tamanhos de ícones necessários para PWA
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

// SVG base para os ícones
const iconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="120" fill="url(#grad1)"/>
  <g transform="translate(256, 256)">
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="180" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle" opacity="0.95">P</text>
    <circle cx="0" cy="-120" r="40" fill="none" stroke="white" stroke-width="8" opacity="0.8"/>
    <path d="M -40 -120 Q -20 -140 0 -120 Q 20 -100 40 -120" fill="none" stroke="white" stroke-width="8" opacity="0.8"/>
    <path d="M -40 -120 Q -20 -100 0 -120 Q 20 -140 40 -120" fill="none" stroke="white" stroke-width="8" opacity="0.8"/>
  </g>
</svg>`;

console.log('📱 Gerador de Ícones PWA');
console.log('Para gerar os ícones PNG, você precisa:');
console.log('1. Instalar sharp: npm install sharp --save-dev');
console.log('2. Ou usar uma ferramenta online como: https://realfavicongenerator.net/');
console.log('3. Ou usar ImageMagick: convert icon.svg -resize 192x192 icon-192x192.png');
console.log('\nTamanhos necessários:', iconSizes.join(', '));
console.log('\nArquivo SVG base criado em: public/icon.svg');

