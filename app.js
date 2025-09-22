// Array produk awal
let produkToko = [
  { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
  { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
  { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
  { id: 4, nama: "Monitor", harga: 1000000, stok: 7 }
];

// Fungsi untuk menambahkan produk baru
function tambahProduk(nama, harga, stok) {

  // cari id terakhir agar id baru auto increment
  let idBaru = produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;

  let produkBaru = {
    id: idBaru,
    nama: nama,
    harga: harga,
    stok: stok
  };

  produkToko.push(produkBaru);
  console.log(`Produk "${nama}" berhasil ditambahkan!`);
}

// Fungsi untuk menghapus produk berdasarkan id
function hapusProduk(id) {
  let index = produkToko.findIndex((produk) => produk.id === id);

  if (index !== -1) {
    let namaProduk = produkToko[index].nama;
    produkToko.splice(index, 1);
    console.log(`Produk "${namaProduk}" berhasil dihapus!`);
  } else {
    console.log(`Produk dengan ID ${id} tidak ditemukan.`);
  }
}


// Fungsi untuk menampilkan daftar produk
function tampilkanProduk() {
  console.log("Daftar Produk Toko:");
  produkToko.forEach((produk) => {
    console.log(
      `ID: ${produk.id}, Nama: ${produk.nama}, Harga: Rp${produk.harga.toLocaleString()}, Stok: ${produk.stok}`
    );
  });
  console.log("----------------------------");
}


tampilkanProduk();

tambahProduk("Headset", 500000, 8);
tampilkanProduk();

hapusProduk(2); // hapus produk dengan id 2 (Mouse)
tampilkanProduk();
