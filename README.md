# CV dan portofolio Rizky

Buka `index.html` langsung dari root repositori. Halaman memakai jalur relatif agar bisa dibuka dari GitHub Pages maupun server statis lain.

## GitHub Pages

Pilih **Settings → Pages → Source → GitHub Actions**. Setiap push ke `main` akan menyalin `index.html`, `style.css`, `app.js`, dan `assets/` ke folder sementara untuk publikasi. Alamat proyek adalah [rizkydn-personal.github.io/mycv/](https://rizkydn-personal.github.io/mycv/).

## Perbarui isi

- Edit profil, pengalaman, proyek, dan tautan kontak di `index.html`. Periksa juga atribut `href` untuk email dan telepon.
- Ganti `assets/CV-Rizky.pdf` saat data CV berubah. Isi PDF dan halaman web diperbarui secara terpisah.
- Ubah tampilan di `style.css`. Ganti ilustrasi dengan berkas WebP di `assets/ilustrasi.webp` dan sesuaikan teks alternatif serta dimensi gambar di HTML.
- Navigasi seluler dan penanda bagian aktif ada di `app.js`. Pertahankan jalur aset relatif agar tautan berfungsi pada alamat proyek GitHub Pages.
- Font DM Sans disertakan dengan lisensi SIL Open Font License di `assets/OFL.txt`.

[Dokumentasi resmi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
