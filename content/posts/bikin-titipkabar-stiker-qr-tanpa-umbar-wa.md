---
title: 'Bikin TitipKabar: Stiker QR Tanpa Umbar WA'
date: 2026-12-30
excerpt: Catatan singkat pembuatan alat stiker QR untuk barang bawaan agar penemu bisa melapor tanpa melihat nomor WhatsApp pemiliknya.
category: teknologi
tags:
  - titipkabar
  - webdev
  - qrcode
  - privacy
  - project
---

Botol minum, *charger*, atau helm sering tertinggal di kelas maupun kafe. Menulis nomor WhatsApp langsung di stiker memang praktis, tetapi nomor pribadi jadi terbaca siapa saja. Dari situs <a href="https://titipkabar.my.id" target="_blank">TitipKabar.my.id</a> dibuat.

### 1. Cetak Tag Tanpa Akun

Pengguna langsung mengisi nama barang, catatan singkat, dan PIN minimal 4 digit tanpa mendaftar akun terlebih dulu. Setelah kode tag muncul, lembar stiker siap dipotong dan ditempel.

### 2. Laporan Terkunci PIN

Akses pesan dari penemu dipisahkan lewat kode tag serta PIN pemilik:

> *Scan kode QR di barang yang tertinggal,*
> *kirim kabar ke pemilik,*
> *dan nomor WhatsApp tetap aman.*

Pemilik cukup membuka halaman pantau lalu memasukkan kode beserta PIN tadi saat ingin membaca laporan terbaru.

### 3. Ringan di Ponsel

Tampilannya sengaja dibuat ringkas agar cepat terbuka lewat jaringan seluler ketika seseorang menemukan barang di luar rumah.

### Penutup

Proyek kecil ini dibuat untuk kebutuhan harian yang nyata: memudahkan barang kembali tanpa membuka kontak pribadi. Langsung coba lewat <a href="https://titipkabar.my.id" target="_blank">TitipKabar.my.id</a>.

### Update: Uji Coba Kontributor HCB

Alur pembuatan tag pada proyek ini juga sempat dicoba langsung oleh kontributor HCB:

<img src="[https://hackclub.com](https://cdn.hackclub.com/01a2c78b-d3c4-763d-962c-c03044cd2e58/image.png)" alt="Log uji tag HCB Test di database TitipKabar">

*Cuplikan baris `856DEC` (`HCB Test`) dari basis data dengan kolom hash PIN sudah dipotong.*
