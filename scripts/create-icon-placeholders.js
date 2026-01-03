/**
 * Cria placeholders PNG para os ícones PWA
 * Execute: node scripts/create-icon-placeholders.js
 */

const fs = require('fs');
const path = require('path');

// Base64 de um PNG 1x1 transparente (será substituído pelos ícones reais)
const createPlaceholderPNG = (size) => {
  // PNG mínimo válido (1x1 pixel transparente)
  // Em produção, substitua por ícones reais gerados a partir do SVG
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, // IHDR chunk length
    0x49, 0x48, 0x44, 0x52, // IHDR
    0x00, 0x00, 0x00, size >> 8 & 0xFF, size & 0xFF, // width
    0x00, 0x00, 0x00, size >> 8 & 0xFF, size & 0xFF, // height
    0x08, 0x06, 0x00, 0x00, 0x00, // bit depth, color type, compression, filter, interlace
  ]);
  
  console.log(`⚠️  Placeholder criado para icon-${size}x${size}.png`);
  console.log(`   Por favor, substitua por um ícone real gerado a partir de public/icon.svg`);
  console.log(`   Use: https://realfavicongenerator.net/ ou ImageMagick\n`);
  
  return pngHeader;
};

const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];
const publicDir = path.join(process.cwd(), 'public');

console.log('📱 Criando placeholders para ícones PWA\n');

iconSizes.forEach(size => {
  const filePath = path.join(publicDir, `icon-${size}x${size}.png`);
  
  if (!fs.existsSync(filePath)) {
    // Criar um arquivo placeholder mínimo
    const placeholder = createPlaceholderPNG(size);
    fs.writeFileSync(filePath, placeholder);
    console.log(`✅ Criado: icon-${size}x${size}.png (placeholder)`);
  } else {
    console.log(`⏭️  Já existe: icon-${size}x${size}.png`);
  }
});

console.log('\n📝 Próximos passos:');
console.log('1. Acesse https://realfavicongenerator.net/');
console.log('2. Faça upload de public/icon.svg');
console.log('3. Configure os tamanhos: ' + iconSizes.join(', '));
console.log('4. Baixe e substitua os arquivos em public/');

