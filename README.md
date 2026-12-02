# Web Bucin — Untuk Aurelia Xaviera Jann

## Isi folder
- `index.html` — struktur halaman
- `style.css` — tampilan, responsif, animasi
- `script.js` — gerbang pembuka, timer, surat, alasan sayang, kupon WhatsApp, musik ambient

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` di browser. Tidak perlu instalasi.
3. Pastikan internet aktif untuk Google Fonts, Tailwind CDN, dan foto placeholder Unsplash.

## Pengaturan personal
Buka `script.js`, lalu edit objek `CONFIG` di bagian paling atas:
- `anniversary`: tanggal jadian dalam format `YYYY-MM-DDT00:00:00`
- `secretCode`: kode gerbang, format angka `DDMMYYYY`
- `whatsappNumber`: nomor WhatsApp tujuan dengan kode negara, tanpa `+` atau spasi
- `senderName` dan `partnerName`: nama pengirim dan pasangan

Catatan: tanggal yang dipakai saat ini adalah 30 Oktober 2026 dan kode gerbang `30102026`. Nomor WhatsApp disetel ke nomor yang diberikan dalam permintaan awal. Silakan pastikan nomor tersebut benar sebelum dibagikan.

## Mengganti foto kenangan
Di `index.html`, cari tiga tag `<img>` dengan URL `images.unsplash.com`. Ganti nilai `src` dengan URL foto milik kalian. Jika memakai foto lokal, buat folder `images`, simpan foto misalnya `kenangan-1.jpg`, lalu ubah `src` menjadi `images/kenangan-1.jpg`. Ganti juga `alt` agar sesuai dengan foto.

Untuk mengubah cerita saat foto diklik, edit atribut `data-title` dan `data-story` pada tombol `.memory-card`.

## Mengubah isi surat dan alasan sayang
- Surat: edit paragraf di elemen `<article id="letterContent">` pada `index.html`.
- Alasan sayang: edit array `reasons` pada `script.js`.
- Kupon: edit kartu `.voucher` pada `index.html`.

## Musik latar
Musik dibuat langsung oleh Web Audio API sebagai melodi ambient sederhana, jadi tidak memerlukan file MP3 eksternal. Browser hanya mengizinkan audio setelah tombol musik ditekan oleh pengunjung.

## Online gratis
### GitHub Pages
1. Buat repository GitHub baru.
2. Upload seluruh isi folder ini (index.html, style.css, script.js).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih `main` dan folder `/root`, lalu Save.
5. Tunggu proses selesai; GitHub akan memberikan URL website.

### Netlify
1. Buka Netlify dan login.
2. Pilih **Add new site → Deploy manually**.
3. Drag-and-drop folder hasil ekstrak ke area deploy.
4. Netlify akan memberikan URL publik yang bisa dibagikan.

### Vercel
1. Upload folder ke repository GitHub.
2. Login ke Vercel, pilih **Add New → Project**, lalu import repository tersebut.
3. Untuk website statis ini, tidak perlu build command; output directory bisa dibiarkan default/root.
4. Deploy dan salin URL yang diberikan.

## Privasi dan catatan
- Klaim kupon disimpan di `localStorage` pada browser/perangkat yang digunakan. Status tidak otomatis tersinkron antarperangkat.
- Tombol klaim membuka WhatsApp dengan teks yang sudah terisi; pengunjung tetap perlu menekan tombol kirim di WhatsApp.
- Website ini tidak memiliki backend atau login. Jangan menaruh informasi pribadi sensitif di dalamnya.
