---
title: "Ankora Linux 5.0.7 ve Devuan Excalibur geçişi"
description: "Ankora Linux 5.0.7 sürümünde Devuan 6 Excalibur tabanı, Tauri 2.0 ve SysVinit üzerine kısa teknik notlar."
date: "2026-12-16"
tag: "Linux"
readTime: "2 dk"
---

Ankora Linux'un 5.0.x serisiyle birlikte tabanı Devuan 6 (Excalibur) üzerine taşıdık. Açılışta hâlâ SysVinit kullanıyoruz; hedef, eski donanımlarda ve okul tahtalarında öngörülebilir bir açılış süreci korumak.

## Ayaz DE ve bellek yönetimi

Masaüstü ortamı Ayaz DE, Rust ve WebKitGTK 4.1 (Tauri 2.0) üzerinde çalışıyor. Kapatılan pencerelerin DOM'dan çıkarılmasıyla boşta bellek kullanımı ~750 MB civarında kalıyor. 4 GB altı sistemlerde açılışta ZRAM (`zstd`/`lz4`) devreye giriyor.

## Paketleme ve güncelleme

Mağaza şu an 561 paket (506 `.deb`, 52 Flatpak, 2 sistem eylemi, 1 harici bağlantı) içeriyor. Kurulu sistemler yeniden ISO yazmadan, GitHub Releases üzerinden yayımlanan `.deb` paketiyle içeriden güncellenebiliyor.
