const fs = require('node:fs/promises');
const path = require('node:path');

async function InNoiDung() {
  const parentDir = path.resolve(process.cwd(), '..');
  const entries = await fs.readdir(parentDir, { withFileTypes: true });
  const firstFile = entries.find((e) => e.isFile());

  if (!firstFile) {
    console.log('Thu Muc Cha Rong.');
    return;
  }

  const content = await fs.readFile(path.join(parentDir, firstFile.name), 'utf8');
  console.log(` file ${firstFile.name} o thu muc cha:\n${content}`);
}

module.exports = { InNoiDung };
