# BitLoka

[Situs publik](https://mascahyo1.github.io/bitloka-editorial/) · [Sitemap](https://mascahyo1.github.io/bitloka-editorial/sitemap.xml)

Frontend Angular 22, Tailwind CSS 4, Font Awesome, dan Plus Jakarta Sans. Prerender menghasilkan tujuh dokumen HTML. Angular mengambil alih navigasi setelah halaman dimuat. Breadcrumb tersedia pada enam halaman turunan dengan lebar dan margin yang sama seperti konten utama.

## Pengembangan

Gunakan Node.js 24.15 atau lebih baru dalam seri 24. Jalankan `npm ci`, lalu `npm start`. Untuk memeriksa hasil produksi, jalankan `npm run build`, `npm test`, dan `npm run test:browser` dengan Chrome terpasang. Hasil produksi ada di `dist/bitloka/browser`. Pengujian browser mencakup lebar 390, 768, 1366, dan 1536 piksel serta dua tema.

## Simulasi WAnterprise di Beranda

Tautan `#simulasi` membuka percakapan fiktif di Toko Sore. Pengunjung bisa membalas sebagai Dina, mengalihkan pesan ke Bayu, memberi kabar pengiriman, dan mengulang. Data berada di `src/handoff.ts`. Tidak ada API WhatsApp, penyimpanan pesan, atau pengiriman data pelanggan. Tombol utama mengikuti urutan percakapan. Pada layar lebar pengunjung juga bisa memilih tahap secara langsung.

Uji Chrome memeriksa isi pesan, pergantian tema di tengah percakapan, pilihan tahap, serta pengulangan. Lihat hasil gambar di `reports/simulasi-*.jpg`. Untuk memulihkan tampilan sebelumnya gunakan tag `v1.1.1` dan jalankan kembali alur publikasi.

## Pengaturan

- `src/site.json` menyimpan URL dasar, metadata, dan kontak. Isi nomor internasional dengan awalan +62. Tautan produk wajib HTTPS. Selama kosong, kontak ditandai sebagai contoh dan tidak dapat dihubungi.
- `src/` berisi halaman Beranda, Produk, Tentang kami, Hubungi kami, Syarat dan ketentuan, Kebijakan privasi, dan Kebijakan refund. Tiga halaman informasi situs masih berupa draf untuk ditinjau pemilik sebelum penggunaan komersial.
- `public/` berisi aset merek dan tujuh ilustrasi buatan AI. Gambar menggambarkan situasi contoh.
- Untuk pindah ke bitloka.id, ubah URL dasar menjadi alamat HTTPS final dengan garis miring penutup, bangun ulang, dan atur domain di penyedia hosting. Letakkan robots.txt pada akar domain. Di GitHub Pages proyek, robots.txt dalam subfolder tidak mengatur domain utama. Kirim URL sitemap lengkap melalui Search Console setelah kepemilikan diverifikasi.

## Publikasi dan pemulihan

GitHub Pages memakai GitHub Actions pada cabang main. Workflow hanya menerbitkan artefak setelah build, uji SEO, dan pengujian Chrome berhasil. Sebelum mengganti domain, periksa ulang tautan sosial, merek, saluran kontak dan kebijakan.

Versi HTML yang mendahului migrasi tersimpan pada commit `9fe9f7a`. Untuk pemulihan, jalankan ulang workflow publikasi terakhir yang berhasil atau pulihkan versi HTML dari commit tersebut dan terbitkan dari cabang.
