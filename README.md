# Eksperimen Live Kamera

Demo ini memakai WebRTC untuk mengirim video langsung antara dua perangkat melalui server signaling Socket.IO.

## Menjalankan secara lokal
1. Pasang Node.js versi LTS.
2. Buka terminal di folder proyek.
3. Jalankan `npm install`.
4. Jalankan `npm start`.
5. Buka `http://localhost:3000` untuk uji coba di komputer yang sama.

## Agar bisa dipakai dari dua jaringan berbeda
- Deploy folder ini ke layanan hosting yang mendukung Node.js dan WebSocket.
- Situs wajib memakai HTTPS agar browser mengizinkan akses kamera.
- Masukkan kode ruang yang sama pada kedua perangkat.
- Pada HP kamera pilih **HP kamera**, tekan **Gabung**, lalu **Mulai kamera** dan setujui izin.
- Pada HP pemantau pilih **HP pemantau**, masukkan kode yang sama, lalu **Gabung**.
- Tombol **Mulai rekam** tersedia di HP pemantau. HP kamera akan menampilkan status bahwa pemantau sedang merekam.

## Catatan koneksi
Konfigurasi contoh memakai server STUN publik. Beberapa jaringan seluler/Wi-Fi membatasi koneksi WebRTC langsung; untuk keandalan lebih baik, tambahkan server TURN milik sendiri/penyedia tepercaya ke `rtcConfig.iceServers` di `public/index.html`.

## Privasi dan keamanan
- Gunakan hanya pada perangkat yang kamu miliki atau dengan persetujuan orang yang mengoperasikannya.
- Kamera hanya menyala setelah izin browser diberikan.
- Status rekaman diberitahukan pada perangkat kamera.
- Kode ruang bukan sistem autentikasi kuat. Jangan gunakan untuk video sensitif atau dipublikasikan tanpa perlindungan tambahan.
