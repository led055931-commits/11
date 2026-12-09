const readline = require('node:readline');
const { SoNguyenTo } = require('./kiemtradieukien');
const { InDanhSach } = require('./inDanhSachFIle');
const { InNoiDung } = require('./InNoiDungFile');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Nhap so muon chon: ', async (so) => {
  const trimmed = so.trim();
  const num = Number(trimmed);

  if (trimmed === '' || !Number.isInteger(num) || num <= 0) {
    console.log('So khong hop le');
    rl.close();
    return ;
  }

  console.log('So hop le');
  if (SoNguyenTo(num)) {
    await InDanhSach();
  } else {
    await InNoiDung();
  }

  rl.close();
});