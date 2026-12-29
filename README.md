# TugasKu

TugasKu adalah aplikasi daftar tugas kuliah berbasis browser yang dibuat dengan HTML, CSS, JavaScript murni, dan Local Storage.

Demo langsung: https://tugasku-pemweb.vercel.app

- Mendukung operasi CRUD lengkap (tambah, tampil, ubah, dan hapus tugas) dengan dua kolom input: `Judul Tugas` dan `Mata Kuliah`.
- Menyimpan data secara otomatis di `localStorage` browser dengan kunci `'tugasku'` tanpa memerlukan server atau basis data tambahan.
- Menampilkan data menggunakan `textContent` agar aman dari injeksi HTML, mendukung navigasi keyboard, dan responsif di layar ponsel.

## Cara Menjalankan

Buka berkas langsung di browser:

```bash
xdg-open index.html
```

Atau jalankan lewat server lokal:

```bash
python3 -m http.server 8000
```
