RADJASPIN - SITEMAP OTOMATIS

File dalam paket:
1. scripts/generate-sitemap.mjs
2. .github/workflows/update-sitemap.yml

CARA PASANG MELALUI WEBSITE GITHUB:
1. Buka repository wpradjaspin/buktijepe.
2. Upload file generate-sitemap.mjs ke folder scripts/ (buat folder scripts jika belum ada).
3. Upload update-sitemap.yml ke folder .github/workflows/ (buat folder .github lalu workflows jika belum ada).
4. Pastikan nama file persis seperti di atas.
5. Commit kedua file ke branch main.
6. Buka tab Actions di repository GitHub.
7. Pilih workflow "Update RADJASPIN sitemap".
8. Klik Run workflow lalu Run workflow lagi untuk menjalankan pertama kali.
9. Tunggu sampai workflow berstatus hijau.
10. Buka https://wpradjaspin.github.io/buktijepe/sitemap.xml
11. Jika XML tampil, masukkan sitemap.xml ke Google Search Console.

CATATAN:
- Script hanya memasukkan artikel dengan status Published.
- Draft tidak dimasukkan.
- Halaman beranda, empat kategori, dan halaman contact juga dimasukkan.
- Sitemap diperbarui otomatis setiap hari pukul 09:15 WIB, serta bisa dijalankan manual.
- Tidak perlu mengubah Code.gs, Cloudflare Worker, atau file homepage untuk pemasangan ini.
- Jika folder/file dengan nama sama sudah ada, jangan menimpa sebelum memeriksa isinya.
