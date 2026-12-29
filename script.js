const KUNCI = 'tugasku';
const formulir = document.getElementById('form-tugas');
const inputJudul = document.getElementById('judul');
const inputMatkul = document.getElementById('matkul');
const tombolSimpan = document.getElementById('tombol-simpan');
const pesan = document.getElementById('pesan');
const isiTabel = document.getElementById('daftar-tugas');

let daftarTugas = muatData();
// -1 artinya mode tambah baru, angka >= 0 menandakan indeks baris yang sedang diubah
let indeksUbah = -1;

// Ambil data tersimpan dari Local Storage saat halaman dibuka
function muatData() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI)) || [];
  } catch {
    tampilPesan('Gagal membaca data dari browser.', true);
    return [];
  }
}

// Ubah array menjadi teks JSON karena Local Storage hanya menyimpan string
function simpanData() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(daftarTugas));
    return true;
  } catch {
    tampilPesan('Gagal menyimpan data ke Local Storage.', true);
    return false;
  }
}

function tampilPesan(teks, galat = false) {
  pesan.textContent = teks;
  pesan.className = galat ? 'pesan galat' : 'pesan';
}

// Bangun ulang baris tabel dengan textContent agar input tidak diproses sebagai HTML
function tampilkanDaftar() {
  isiTabel.innerHTML = '';

  if (daftarTugas.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.className = 'kosong';
    td.textContent = 'Belum ada tugas. Isi formulir di atas untuk menambahkan tugas pertama.';
    tr.appendChild(td);
    isiTabel.appendChild(tr);
    return;
  }

  daftarTugas.forEach((item, i) => {
    const tr = document.createElement('tr');

    const tdNo = document.createElement('td');
    tdNo.textContent = i + 1;

    const tdJudul = document.createElement('td');
    tdJudul.textContent = item.judul;

    const tdMatkul = document.createElement('td');
    tdMatkul.textContent = item.matkul;

    const tdAksi = document.createElement('td');
    const bungkus = document.createElement('div');
    bungkus.className = 'aksi';

    const tombolUbah = document.createElement('button');
    tombolUbah.type = 'button';
    tombolUbah.className = 'tombol-ubah';
    tombolUbah.textContent = 'Ubah';
    tombolUbah.addEventListener('click', () => ubahTugas(i));

    const tombolHapus = document.createElement('button');
    tombolHapus.type = 'button';
    tombolHapus.className = 'tombol-hapus';
    tombolHapus.textContent = 'Hapus';
    tombolHapus.addEventListener('click', () => hapusTugas(i));

    bungkus.append(tombolUbah, tombolHapus);
    tdAksi.appendChild(bungkus);
    tr.append(tdNo, tdJudul, tdMatkul, tdAksi);
    isiTabel.appendChild(tr);
  });
}

// Masukkan data baris terpilih ke formulir untuk diubah
function ubahTugas(i) {
  inputJudul.value = daftarTugas[i].judul;
  inputMatkul.value = daftarTugas[i].matkul;
  indeksUbah = i;
  tombolSimpan.textContent = 'Perbarui';
  tampilPesan('Mode ubah aktif. Klik Perbarui untuk menyimpan perubahan.');
  inputJudul.focus();
}

function hapusTugas(i) {
  daftarTugas.splice(i, 1);

  // Jaga indeksUbah tetap sinkron jika baris yang sedang diubah ikut terhapus
  if (indeksUbah === i) {
    formulir.reset();
    indeksUbah = -1;
    tombolSimpan.textContent = 'Simpan';
  } else if (indeksUbah > i) {
    indeksUbah -= 1;
  }

  if (simpanData()) {
    tampilPesan('Tugas berhasil dihapus.');
  }
  tampilkanDaftar();
}

// Tangani tambah data baru dan perbarui data lama dalam satu formulir
formulir.addEventListener('submit', (e) => {
  e.preventDefault();
  const judul = inputJudul.value.trim();
  const matkul = inputMatkul.value.trim();

  if (!judul || !matkul) {
    tampilPesan('Judul tugas dan mata kuliah wajib diisi.', true);
    (!judul ? inputJudul : inputMatkul).focus();
    return;
  }

  if (indeksUbah === -1) {
    daftarTugas.push({ judul, matkul });
    if (simpanData()) tampilPesan('Tugas berhasil ditambahkan.');
  } else {
    daftarTugas[indeksUbah] = { judul, matkul };
    indeksUbah = -1;
    tombolSimpan.textContent = 'Simpan';
    if (simpanData()) tampilPesan('Tugas berhasil diperbarui.');
  }

  formulir.reset();
  tampilkanDaftar();
});

tampilkanDaftar();
