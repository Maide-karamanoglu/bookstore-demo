# Bookstore Demo Project

## Amaç

Bu proje, sistemde oluşabilecek bozuk veya demo için uygun olmayan tüm verileri tek bir işlem ile tamamen silerek sistemi tekrar pazarlama demosuna hazır hale getirir.

## Özellikler

- Login sistemi
- Kitap listeleme (fake data)
- Sepete ekleme
- Sipariş oluşturma
- Siparişlere göre kazanç grafiği
- Tüm verileri sıfırlayan admin mekanizması
- Rastgele veri üretme

## Reset Mekanizması (ANA KISIM)

Bu projede veri temizleme şu şekilde yapılır:

Tüm veriler tamamen silinir (hard reset)

Silinen veriler:

- Products
- Cart
- Orders
- Stats

Reset sonrası:

- Sistem tamamen boş hale gelir
- Yeni veri üretilerek tekrar kullanılabilir

## Çalıştırma

### Backend

```bash
npm install
npm run start:dev
```
