# Firebot Controller

Aplikasi pengendali robot pemadam api (**Firebot**) berbasis **Flutter**. Aplikasi terhubung ke broker **MQTT** melalui koneksi TLS, lalu mengirim perintah gerak (D-Pad) dan aksi (kipas & klakson) dalam format JSON ke robot.

![Flutter](https://img.shields.io/badge/Flutter-Dart%20%5E3.8.1-02569B?logo=flutter&logoColor=white)
![MQTT](https://img.shields.io/badge/MQTT-mqtt__client-660066?logo=mqtt&logoColor=white)
![Android](https://img.shields.io/badge/Android-Controller-3DDC84?logo=android&logoColor=white)

## Fitur Utama

- **Koneksi MQTT**: form *Broker Address*, *Port*, *Username*, *Password*, dengan tombol *Connect* / *Disconnect* dan status koneksi (*Disconnected* / *Connecting...* / *Connected*).
- **TLS**: koneksi `secure = true` memakai `SecurityContext.defaultContext`, cocok untuk broker cloud (mis. port 8883).
- **D-Pad**: tombol maju, mundur, kiri, dan kanan. Perintah dikirim saat tombol ditekan, `idle` dikirim saat dilepas, dan perintah yang sama tidak dikirim berulang.
- **Tombol aksi**: *Fan* (kipas pemadam) dan *Honk* (buzzer) bersifat toggle on/off.
- **Navigasi bawah**: dua tab, *Connection* dan *DPad*.
- Notifikasi toast (`fluttertoast`).

## Protokol MQTT

Semua pesan di-*publish* dengan QoS 1 (*at least once*).

| Topik | Payload | Keterangan |
| --- | --- | --- |
| `topic/movement` | `{"movement": "forward"}` | Nilai: `forward`, `backward`, `left`, `right`, `idle` |
| `topic/action` | `{"action": "fan"}` | Nilai: `fan`, `fanOff`, `buzz`, `buzzOff` |

Firmware robot harus *subscribe* ke kedua topik di atas dan mengurai JSON-nya.

## Tech Stack

- Flutter / Dart SDK `^3.8.1`
- [`mqtt_client`](https://pub.dev/packages/mqtt_client) `^10.2.1`
- [`fluttertoast`](https://pub.dev/packages/fluttertoast) `^8.2.6`
- `flutter_launcher_icons` (ikon dari `assets/images/icon.png`)

## Struktur Proyek

Kode aplikasi berada di `Downloads/ArchBackup/flutterapp/firebot/`:

```text
Downloads/
├── ArchBackup/flutterapp/firebot/      # Aplikasi Flutter Firebot Controller
│   ├── lib/
│   │   ├── main.dart
│   │   ├── infrastructure/
│   │   │   └── mqtt_service.dart       # Koneksi, status & publish MQTT
│   │   └── presentation/screens/
│   │       ├── main_screen.dart        # Scaffold + bottom navigation
│   │       ├── mqtt_connection_screen.dart  # Form koneksi broker
│   │       └── dpad_screen.dart        # D-Pad & tombol Fan/Honk
│   ├── assets/images/icon.png
│   ├── android/ ios/ web/ linux/ macos/ windows/
│   └── pubspec.yaml
└── quiz-app/                           # Proyek terpisah: aplikasi kuis Next.js (lihat bawah)
```

## Prasyarat

- Flutter SDK (Dart `^3.8.1`)
- Android Studio / VS Code dan perangkat atau emulator Android
- Broker MQTT dengan TLS beserta kredensialnya

## Instalasi & Menjalankan

```bash
git clone https://github.com/Alifferdiansyah334/firebot-controller.git
cd firebot-controller/Downloads/ArchBackup/flutterapp/firebot
flutter pub get
flutter run
```

Di tab **Connection**, isi alamat broker, port, username, dan password, lalu tekan **Connect**. Setelah status menjadi *Connected*, buka tab **DPad** untuk mengendalikan robot.

## Build

```bash
flutter build apk --release
dart run flutter_launcher_icons   # buat ulang ikon aplikasi
```

## Proyek Tambahan: `Downloads/quiz-app`

Repositori ini juga berisi aplikasi kuis web berbasis **Next.js 16 + React 19 + Tailwind CSS 4 + TypeScript**. Soal diunggah dari file CSV.

- Alur: *Upload* CSV → *Preview* soal → *Quiz* → *Result* (dengan confetti untuk skor ≥ 50).
- Mode permainan: `CLASSIC`, `SURVIVAL` (3 nyawa), `TIME_ATTACK` (15 detik per soal), `HIDDEN_BOMB`.
- Jika CSV tidak punya kolom jawaban, kuis berjalan sebagai mode latihan.
- Format CSV (pemisah koma), contohnya ada di `example-csv/soal_kelas6_pemrograman_60.csv`:

  ```csv
  id,kategori,pertanyaan,pilihan_a,pilihan_b,pilihan_c,jawaban
  1,Variabel,Apa itu variabel dalam pemrograman?,Kotak untuk menyimpan data,Tombol untuk menyalakan komputer,Gambar di layar,A
  ```

- Halaman upload menyediakan contoh CSV dan *master prompt* JSON untuk membuat soal dengan AI.

Menjalankan:

```bash
cd Downloads/quiz-app
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Kontribusi

Silakan buka *issue* atau *pull request*.

## Penulis

**Muhammad Alif Ferdyansyah** ([@Alifferdiansyah334](https://github.com/Alifferdiansyah334))
