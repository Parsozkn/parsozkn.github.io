---
title: "Çok ajanlı sistemlerde yetki sınırı ve beyaz liste"
description: "Multi-Agent Systems (MAS) ve DevSecOps hatlarında ajan yetkilerini beyaz liste ve insan onayı ile sınırlama."
date: "2026-12-10"
tag: "MAS · DevSecOps"
readTime: "2 dk"
---

Tek bir modele tüm sistem yetkilerini vermek yerine, işi küçük rollere bölmek hata yüzeyini daraltır. Planlayıcı, derleyici, güvenlik tarayıcı ve onay mekanizması ayrı çalıştığında hangi adımın neye dokunduğu netleşir.

## Beyaz liste yaklaşımı

Ajanların çalıştırabileceği komutlar önceden tanımlı bir beyaz liste ile sınırlandırılır. Örneğin ağdan doğrudan betik indirip çalıştıran bir komut (`curl ... | sh`) politika katmanında durdurulur.

## İnsan onayı

Sürüm yayımlama, imza atma veya sistem yapılandırmasını kalıcı değiştirme gibi adımlar otomatik geçilmez; son karar her zaman operatör onayına bırakılır ve tüm adımlar loglanır.
