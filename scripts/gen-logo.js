/**
 * Gera o logo do site e os ícones (favicon) a partir da arte oficial
 * `scripts/logo-babydog-original.jpg` (logo horizontal em JPG, fundo branco).
 *
 * Saídas:
 *   public/logo-babydog.png  logo horizontal com fundo transparente (header, rodapé, OG)
 *   app/icon.png             favicon 512×512, só a cabeça do cachorro, transparente
 *   app/apple-icon.png       ícone iOS 180×180, cabeça sobre fundo branco
 *   app/favicon.ico          16/32/48 px, cabeça do cachorro
 *
 * Rodar à mão: `node scripts/gen-logo.js` (usa `sharp`, que vem como
 * dependência opcional do Next.js).
 *
 * Como funciona a transparência: o JPG tem fundo branco sólido. Marcamos como
 * fundo (1) o branco ligado às bordas da imagem e (2) os miolos brancos das
 * letras (B, a, b, D, o), que são ilhas de branco dentro do texto. Os brancos
 * do mascote (X da orelha, brilho dos olhos) e o rosto creme ficam intactos.
 * Nas bordas dos traços, o branco misturado pelo antialiasing é removido
 * (recupera cor e alpha), para não sobrar um halo claro.
 */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..");
const ORIGEM = path.join(__dirname, "logo-babydog-original.jpg");
const LIMITE_BRANCO = 238; // R, G e B acima disso = branco de fundo
const X_FIM_MASCOTE = 650; // à direita disso começa o texto "BabyDog"
const LARGURA_LOGO = 900;

async function removerFundo() {
  const { data, info } = await sharp(ORIGEM)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const N = W * H;

  const branco = (p) =>
    data[p * 4] >= LIMITE_BRANCO &&
    data[p * 4 + 1] >= LIMITE_BRANCO &&
    data[p * 4 + 2] >= LIMITE_BRANCO;

  // Componentes conectados de pixels brancos.
  const visitado = new Uint8Array(N);
  const fundo = new Uint8Array(N);
  const pilha = new Int32Array(N);

  for (let inicio = 0; inicio < N; inicio++) {
    if (visitado[inicio] || !branco(inicio)) continue;

    let topo = 0;
    pilha[topo++] = inicio;
    visitado[inicio] = 1;
    const membros = [];
    let tocaBorda = false;
    let somaX = 0;

    while (topo > 0) {
      const p = pilha[--topo];
      membros.push(p);
      const x = p % W;
      const y = (p - x) / W;
      somaX += x;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) tocaBorda = true;

      const vizinhos = [];
      if (x > 0) vizinhos.push(p - 1);
      if (x < W - 1) vizinhos.push(p + 1);
      if (y > 0) vizinhos.push(p - W);
      if (y < H - 1) vizinhos.push(p + W);
      for (const v of vizinhos) {
        if (!visitado[v] && branco(v)) {
          visitado[v] = 1;
          pilha[topo++] = v;
        }
      }
    }

    const centroX = somaX / membros.length;
    if (tocaBorda || centroX > X_FIM_MASCOTE) {
      for (const p of membros) fundo[p] = 1;
    }
  }

  // Anel de 2 px ao redor do fundo: remove o branco misturado nas bordas.
  let atual = fundo;
  const anel = new Uint8Array(N);
  for (let passo = 0; passo < 2; passo++) {
    const proximo = new Uint8Array(atual);
    for (let p = 0; p < N; p++) {
      if (atual[p]) continue;
      const x = p % W;
      const y = (p - x) / W;
      const perto =
        (x > 0 && atual[p - 1]) ||
        (x < W - 1 && atual[p + 1]) ||
        (y > 0 && atual[p - W]) ||
        (y < H - 1 && atual[p + W]);
      if (perto) {
        anel[p] = 1;
        proximo[p] = 1;
      }
    }
    atual = proximo;
  }

  const out = Buffer.alloc(N * 4);
  const FUNDO_MIN = 12; // menor canal típico das cores da marca (azul/verde)
  for (let p = 0; p < N; p++) {
    const r = data[p * 4];
    const g = data[p * 4 + 1];
    const b = data[p * 4 + 2];
    if (fundo[p]) {
      out[p * 4 + 3] = 0;
      continue;
    }
    if (anel[p]) {
      const minimo = Math.min(r, g, b);
      const a = Math.max(0, Math.min(1, (255 - minimo) / (255 - FUNDO_MIN)));
      if (a < 0.99) {
        const a2 = Math.max(a, 0.001);
        const des = (c) =>
          Math.max(0, Math.min(255, Math.round((c - (1 - a2) * 255) / a2)));
        out[p * 4] = des(r);
        out[p * 4 + 1] = des(g);
        out[p * 4 + 2] = des(b);
        out[p * 4 + 3] = Math.round(a * 255);
        continue;
      }
    }
    out[p * 4] = r;
    out[p * 4 + 1] = g;
    out[p * 4 + 2] = b;
    out[p * 4 + 3] = 255;
  }

  return { buffer: out, W, H };
}

/** Caixa que envolve os pixels visíveis (alpha > 8) dentro de `limiteX`. */
function caixaVisivel(buffer, W, H, limiteX = W) {
  let minX = W, minY = H, maxX = -1, maxY = -1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < Math.min(W, limiteX); x++) {
      if (buffer[(y * W + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

function montarIco(entradas) {
  const cab = Buffer.alloc(6);
  cab.writeUInt16LE(0, 0);
  cab.writeUInt16LE(1, 2);
  cab.writeUInt16LE(entradas.length, 4);

  let deslocamento = 6 + entradas.length * 16;
  const dir = [];
  for (const { tamanho, png } of entradas) {
    const e = Buffer.alloc(16);
    e.writeUInt8(tamanho >= 256 ? 0 : tamanho, 0);
    e.writeUInt8(tamanho >= 256 ? 0 : tamanho, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(deslocamento, 12);
    deslocamento += png.length;
    dir.push(e);
  }
  return Buffer.concat([cab, ...dir, ...entradas.map((e) => e.png)]);
}

async function main() {
  const { buffer, W, H } = await removerFundo();
  const bruto = { raw: { width: W, height: H, channels: 4 } };

  // --- Logo horizontal ---------------------------------------------------
  const caixaLogo = caixaVisivel(buffer, W, H);
  const logo = await sharp(buffer, bruto)
    .extract(caixaLogo)
    .resize({ width: LARGURA_LOGO })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(RAIZ, "public", "logo-babydog.png"), logo);
  const metaLogo = await sharp(logo).metadata();
  console.log(`public/logo-babydog.png ${metaLogo.width}x${metaLogo.height}`);

  // --- Cabeça do cachorro (favicon) -------------------------------------
  const caixaCabeca = caixaVisivel(buffer, W, H, X_FIM_MASCOTE);
  const cabeca = await sharp(buffer, bruto).extract(caixaCabeca).png().toBuffer();

  async function quadrado(tamanho, fundo) {
    const margem = Math.round(tamanho * 0.06);
    const area = tamanho - margem * 2;
    const miolo = await sharp(cabeca)
      .resize({ width: area, height: area, fit: "inside" })
      .toBuffer();
    const m = await sharp(miolo).metadata();
    return sharp({
      create: { width: tamanho, height: tamanho, channels: 4, background: fundo },
    })
      .composite([
        {
          input: miolo,
          left: Math.round((tamanho - m.width) / 2),
          top: Math.round((tamanho - m.height) / 2),
        },
      ])
      .png({ compressionLevel: 9 })
      .toBuffer();
  }

  const transparente = { r: 0, g: 0, b: 0, alpha: 0 };
  const branco = { r: 255, g: 255, b: 255, alpha: 1 };

  fs.writeFileSync(path.join(RAIZ, "app", "icon.png"), await quadrado(512, transparente));
  fs.writeFileSync(path.join(RAIZ, "app", "apple-icon.png"), await quadrado(180, branco));
  console.log("app/icon.png 512x512, app/apple-icon.png 180x180");

  const entradas = [];
  for (const tamanho of [16, 32, 48]) {
    entradas.push({ tamanho, png: await quadrado(tamanho, transparente) });
  }
  fs.writeFileSync(path.join(RAIZ, "app", "favicon.ico"), montarIco(entradas));
  console.log("app/favicon.ico 16/32/48");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
