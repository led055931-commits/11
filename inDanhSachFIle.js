const fs = require('node:fs/promises');

async function InDanhSach() {
  const entries = await fs.readdir(process.cwd(), { withFileTypes: true });
  console.log('Danh sach tai CWD:', entries.map((e) => e.name));
}

module.exports = { InDanhSach };