#  Reset Mekanizması

## Amaç
Sistemdeki tüm verileri tek işlemle silerek uygulamayı demo için tekrar hazır hale getirmek.

## Yaklaşım

Bu projede veri temizleme yerine:

 Tüm veriler tamamen silinir (HARD RESET)

## Reset Edilen Veriler

- Products
- Cart
- Orders

## Reset Sonrası Durum

- Sistem boş olur
- Grafik sıfırlanır
- Kullanıcı yeniden veri üretir

## Backend Implementasyonu

products = []
cart = []
orders = []

## API

POST /admin/reset

## UI Tetikleme

- Admin panel butonu
veya
- Gizli buton (örn: Ctrl + Shift + R)

## Demo Akışı

1. Veri üret
2. Kullan (cart + order)
3. Grafiği göster
4. Reset yap
5. Sistem sıfırdan başlar