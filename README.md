# CV dan portofolio Rizky

Buka `dist/index.html` di browser untuk melihat situs secara lokal. Situs ini memakai HTML, CSS, dan JavaScript biasa. Semua aset tersedia di dalam folder `dist`.

## Terbitkan ke GitHub Pages

1. Ekstrak ZIP dan buat repositori GitHub kosong dengan cabang utama `main`. Periksa kontak di halaman web dan PDF sebelum membagikannya. Jika situs atau repositori dapat diakses publik, pengunjung dapat melihat nomor telepon dan alamat email.
2. Masukkan folder `dist`, folder tersembunyi `.github`, dan berkas ini langsung di tingkat teratas repositori. Pastikan `.github/workflows/pages.yml` ikut terkirim. Jika memakai browser dan folder tersembunyi tidak terlihat, gunakan **Add file → Create new file**, isi nama lengkap `.github/workflows/pages.yml`, lalu salin isi berkas tersebut dari ZIP.
3. Buka **Settings → Pages → Build and deployment → Source** dan pilih **GitHub Actions**.
4. Buka **Actions → Publikasikan CV ke GitHub Pages → Run workflow**. Pilih `main` dan jalankan. Langkah ini juga bisa dipakai jika proses pertama berjalan sebelum Pages diaktifkan.
5. Setelah berhasil, buka URL di bagian **deploy**. Setiap push berikutnya ke `main` memperbarui situs secara otomatis.

Jika memakai Git, jalankan perintah berikut dari folder hasil ekstraksi. Ganti NAMA-AKUN dan NAMA-REPO dengan akun dan repositori kosong milik Anda.

```sh
git init -b main
git add .github dist README.md
git commit -m "Tambahkan CV dan portofolio"
git remote add origin https://github.com/NAMA-AKUN/NAMA-REPO.git
git push -u origin main
```

## Perbarui isi

- Edit profil, pengalaman, proyek, dan tautan kontak di `dist/index.html`. Periksa juga atribut `href` untuk email dan telepon.
- Ganti `dist/assets/CV-Rizky.pdf` saat data CV berubah. Isi PDF dan halaman web diperbarui secara terpisah.
- Ubah tampilan di `dist/style.css`. Ganti ilustrasi dengan berkas WebP di `dist/assets/ilustrasi.webp` dan sesuaikan teks alternatif serta dimensi gambar di HTML.
- Navigasi seluler dan penanda bagian aktif ada di `dist/app.js`. Pertahankan jalur aset relatif agar tautan berfungsi pada alamat proyek GitHub Pages.
- Font DM Sans disertakan dengan lisensi SIL Open Font License di `dist/assets/OFL.txt`.

[Dokumentasi resmi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
