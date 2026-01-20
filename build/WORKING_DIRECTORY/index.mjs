// mengambil value atau nilai dari env, atau dengan default nya kita buat dengan nilai 10;
let nilai = process.env.NILAI ?? 10;

function hitung(nilai) {
  console.log(`nilai yang anda masukan ${nilai}`);
  // let index = 1;

  for (let index = 1; index <= nilai; index++) {
    console.log(index);
    if (index == nilai) {
      console.log("terima kasih");
    }
  }
}

hitung(nilai);
