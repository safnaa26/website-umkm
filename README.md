# Website Profil UMKM - Kopi Ku

Website statis untuk memperkenalkan profil, produk, galeri, dan kontak Kopi Ku, UMKM kopi di Pekalongan, Jawa Tengah.

> Seluruh data pada website ini bersifat dummy untuk kebutuhan pembelajaran.

## Halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Hero, tombol promo, produk unggulan, jam buka, lokasi, tautan WhatsApp |
| Tentang Kami | `tentang.html` | Cerita usaha dan nilai yang dibawa |
| Produk | `produk.html` | Produk terbaru, katalog dengan filter, daftar harga, FAQ |
| Galeri | `galeri.html` | Foto kedai, proses seduh, kemasan, dan audio suasana |
| Kontak | `kontak.html` | Formulir kontak, preferensi kontak, preview data, newsletter |

## Fitur

- HTML semantik, tautan "Lewati ke konten utama", fokus keyboard yang terlihat, dan atribut ARIA.
- Tampilan responsif dengan CSS custom properties dan menu hamburger di layar kecil.
- Bootstrap 5.3.8 dan Bootstrap Icons 1.11.3 (lewat CDN) pada halaman Produk.
- Katalog produk dinamis dari `data/products.json`.
- Filter kategori: Semua, Kopi, Non-Kopi, Bundling, dan Aksesori.
- Label stok otomatis: **Tersedia** (lebih dari 5), **Stok terbatas** (1-5), dan **Habis** (0).
- Validasi formulir kontak dan preview data sebelum dikirim. Data tidak dikirim ke server.
- Preferensi kontak dan email newsletter disimpan di `localStorage`.

## Teknologi

- HTML5
- CSS3
- JavaScript (tanpa framework)
- Bootstrap 5

## Struktur Folder

```text
.
├── index.html
├── tentang.html
├── produk.html
├── galeri.html
├── kontak.html
├── css/
│   └── style.css
├── js/
│   ├── app.js           # Latihan render produk dari array
│   ├── script.js        # Tombol promo di beranda
│   ├── catalog-api.js   # Katalog dan filter produk
│   ├── form.js          # Validasi form dan preferensi kontak
│   └── newsletter.js    # Pendaftaran newsletter
├── data/
│   └── products.json
└── assets/
    ├── images/
    └── audio/
```

## Cara Menjalankan

1. Buka folder proyek di Visual Studio Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Alternatif dengan Python:

```bash
python -m http.server 5500
```

Lalu buka `http://localhost:5500`.

> Jangan membuka file langsung dengan klik dua kali. Katalog produk memakai `fetch` dan JavaScript module, sehingga tidak berjalan melalui `file://`.

Koneksi internet diperlukan agar Bootstrap dari CDN termuat.

## Mengubah Data Produk

Edit `data/products.json`. Contoh satu produk:

```json
{
  "id": "americano",
  "name": "Americano",
  "category": "Kopi",
  "price": 15000,
  "stock": 20,
  "featured": false,
  "description": "Deskripsi singkat produk.",
  "image": "assets/images/americano.jpeg",
  "imageAlt": "Secangkir Americano"
}
```

Properti `badge` bersifat opsional. Tabel harga di `produk.html` dan produk di beranda ditulis manual, jadi perlu diperbarui juga.

## Live URL

Belum diisi. Format GitHub Pages: `https://<username>.github.io/<nama-repo>/`

## Catatan QA

- [ ] Console: tidak ada error dari kode proyek.
- [ ] Network: CSS, JS, gambar, audio, dan JSON termuat.
- [ ] Responsif: diuji di layar ponsel, tablet, dan desktop.
- [ ] Keyboard: menu, filter, FAQ, dan formulir bisa dipakai.
- [ ] Lighthouse:

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| - | - | - | - |
