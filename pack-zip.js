// 简单的项目打包脚本
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SRC = 'D:\\pony-smart-edu';
const DST = 'D:\\pony-smart-edu.zip';
const EXCLUDE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.dart_tool', '.idea', '.vscode', '.gradle', 'Pods', '.symlinks', '.dart_tool']);
const EXCLUDE_FILES = new Set(['package-lock.json', 'yarn.lock', 'pnpm-lock.yaml', 'Thumbs.db', 'ehthumbs.db', 'desktop.ini']);

// 简单的 zip 写入器（无压缩，使用 DEFLATE 由 Node Stream 自带）
// 这里使用 Node 内置的 zlib + 手动写 zip 文件结构
function crc32(buf) {
  const table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c >>> 0;
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) crc = (table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8)) >>> 0;
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function dosTime(d = new Date()) {
  const t = ((d.getHours() & 0x1F) << 11) | ((d.getMinutes() & 0x3F) << 5) | ((d.getSeconds() / 2) & 0x1F);
  const dt = (((d.getFullYear() - 1980) & 0x7F) << 9) | (((d.getMonth() + 1) & 0xF) << 5) | (d.getDate() & 0x1F);
  return { time: t, date: dt };
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(full);
    } else {
      if (EXCLUDE_FILES.has(entry.name)) continue;
      yield full;
    }
  }
}

const out = fs.openSync(DST, 'w');
const local = []; // 收集 local header
const central = []; // 收集 central dir
let offset = 0;
let count = 0;

for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(/\\/g, '/');
  const stat = fs.statSync(file);
  const data = fs.readFileSync(file);
  const compressed = zlib.deflateRawSync(data, { level: 9 });
  const useDeflate = compressed.length < data.length;
  const compData = useDeflate ? compressed : data;
  const method = useDeflate ? 8 : 0;
  const crc = crc32(data);
  const { time, date } = dosTime(stat.mtime);
  const nameBuf = Buffer.from(rel, 'utf8');

  // Local file header
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0);
  lh.writeUInt16LE(20, 4);  // version
  lh.writeUInt16LE(0, 6);   // flags
  lh.writeUInt16LE(method, 8);
  lh.writeUInt16LE(time, 10);
  lh.writeUInt16LE(date, 12);
  lh.writeUInt32LE(crc, 14);
  lh.writeUInt32LE(compData.length, 18);
  lh.writeUInt32LE(data.length, 22);
  lh.writeUInt16LE(nameBuf.length, 26);
  lh.writeUInt16LE(0, 28);
  fs.writeSync(out, lh);
  fs.writeSync(out, nameBuf);
  fs.writeSync(out, compData);

  local.push({ name: rel, crc, comp: compData.length, size: data.length, time, date, offset, method });
  offset += 30 + nameBuf.length + compData.length;
  count++;
}

// Central directory
const cdStart = offset;
for (const e of local) {
  const nameBuf = Buffer.from(e.name, 'utf8');
  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0);
  ch.writeUInt16LE(20, 4);
  ch.writeUInt16LE(20, 6);
  ch.writeUInt16LE(0, 8);
  ch.writeUInt16LE(e.method, 10);
  ch.writeUInt16LE(e.time, 12);
  ch.writeUInt16LE(e.date, 14);
  ch.writeUInt32LE(e.crc, 16);
  ch.writeUInt32LE(e.comp, 20);
  ch.writeUInt32LE(e.size, 24);
  ch.writeUInt16LE(nameBuf.length, 28);
  ch.writeUInt16LE(0, 30);
  ch.writeUInt16LE(0, 32);
  ch.writeUInt16LE(0, 34);
  ch.writeUInt16LE(0, 36);
  ch.writeUInt32LE(0, 38);
  ch.writeUInt32LE(e.offset, 42);
  fs.writeSync(out, ch);
  fs.writeSync(out, nameBuf);
  offset += 46 + nameBuf.length;
}

// End of central directory
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0);
eocd.writeUInt16LE(0, 4);
eocd.writeUInt16LE(0, 6);
eocd.writeUInt16LE(local.length, 8);
eocd.writeUInt16LE(local.length, 10);
eocd.writeUInt32LE(offset - cdStart, 12);
eocd.writeUInt32LE(cdStart, 16);
eocd.writeUInt16LE(0, 20);
fs.writeSync(out, eocd);
fs.closeSync(out);

console.log(`Packed ${count} files into ${DST}`);
console.log(`Size: ${(fs.statSync(DST).size / 1024 / 1024).toFixed(2)} MB`);