const KEY = 'tugasku';
const form = document.getElementById('form-tugas');
const inputJudul = document.getElementById('judul');
const inputMatkul = document.getElementById('matkul');
const btnSimpan = document.getElementById('btn-simpan');
const pesan = document.getElementById('pesan');
const tbody = document.getElementById('daftar-tugas');

let daftar = load();
let editIndex = -1;

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    tampilPesan('Gagal membaca data dari browser.', true);
    return [];
  }
}

function simpan() {
  try {
    localStorage.setItem(KEY, JSON.stringify(daftar));
    return true;
  } catch {
    tampilPesan('Gagal menyimpan data ke Local Storage.', true);
    return false;
  }
}

function tampilPesan(teks, isError = false) {
  pesan.textContent = teks;
  pesan.className = isError ? 'pesan error' : 'pesan';
}

function render() {
  tbody.innerHTML = '';

  if (daftar.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.className = 'kosong';
    td.textContent = 'Belum ada tugas. Isi formulir di atas untuk menambahkan tugas pertama.';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  daftar.forEach((item, i) => {
    const tr = document.createElement('tr');

    const tdNo = document.createElement('td');
    tdNo.textContent = i + 1;

    const tdJudul = document.createElement('td');
    tdJudul.textContent = item.judul;

    const tdMatkul = document.createElement('td');
    tdMatkul.textContent = item.matkul;

    const tdAksi = document.createElement('td');
    const wrap = document.createElement('div');
    wrap.className = 'aksi';

    const btnEdit = document.createElement('button');
    btnEdit.type = 'button';
    btnEdit.className = 'btn-edit';
    btnEdit.textContent = 'Edit';
    btnEdit.addEventListener('click', () => editTugas(i));

    const btnHapus = document.createElement('button');
    btnHapus.type = 'button';
    btnHapus.className = 'btn-hapus';
    btnHapus.textContent = 'Hapus';
    btnHapus.addEventListener('click', () => hapusTugas(i));

    wrap.append(btnEdit, btnHapus);
    tdAksi.appendChild(wrap);
    tr.append(tdNo, tdJudul, tdMatkul, tdAksi);
    tbody.appendChild(tr);
  });
}

function editTugas(i) {
  inputJudul.value = daftar[i].judul;
  inputMatkul.value = daftar[i].matkul;
  editIndex = i;
  btnSimpan.textContent = 'Perbarui';
  tampilPesan('Mode ubah aktif. Klik Perbarui untuk menyimpan perubahan.');
  inputJudul.focus();
}

function hapusTugas(i) {
  daftar.splice(i, 1);

  if (editIndex === i) {
    form.reset();
    editIndex = -1;
    btnSimpan.textContent = 'Simpan';
  } else if (editIndex > i) {
    editIndex -= 1;
  }

  if (simpan()) {
    tampilPesan('Tugas berhasil dihapus.');
  }
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const judul = inputJudul.value.trim();
  const matkul = inputMatkul.value.trim();

  if (!judul || !matkul) {
    tampilPesan('Judul tugas dan mata kuliah wajib diisi.', true);
    (!judul ? inputJudul : inputMatkul).focus();
    return;
  }

  if (editIndex === -1) {
    daftar.push({ judul, matkul });
    if (simpan()) tampilPesan('Tugas berhasil ditambahkan.');
  } else {
    daftar[editIndex] = { judul, matkul };
    editIndex = -1;
    btnSimpan.textContent = 'Simpan';
    if (simpan()) tampilPesan('Tugas berhasil diperbarui.');
  }

  form.reset();
  render();
});

render();
