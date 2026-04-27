
#  Sistem Gereksinimleri

## 1. Product
- id
- title
- author
- price
- image

## 2. Cart
- ürün ekleme

## 3. Order
- cart → order dönüşümü
- toplam fiyat hesaplama

## 4. Stats
- siparişlerden toplam kazanç hesaplama
- grafik verisi üretme

## 5. Admin Features

### 5.1 Generate Data
- faker ile kitap üret
- minimum 100 kayıt

### 5.2 Reset System (KRİTİK)

Sistem aşağıdaki tüm verileri tamamen silmelidir:

- products = []
- cart = []
- orders = []

Bu işlem:
- geri alınamaz
- sistemi tamamen temizler

 Veri düzeltme YOK
 Filtreleme YOK
 Sadece tam sıfırlama var

## 6. Login
- basit auth yeterli