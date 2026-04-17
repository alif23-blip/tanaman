# Hijau Nusantara — Panduan Setup Google Sheets

## Struktur File
```
├── index.html
├── style.css
├── script.js   ← konfigurasi ada di sini
└── README.md
```

---

## Langkah 1: Buat Google Spreadsheet

Buat spreadsheet baru di [Google Sheets](https://sheets.google.com) dengan **2 sheet**:

### Sheet 1: `Produk`
| Nama | Kategori | Harga | Stok | Deskripsi | Gambar |
|------|----------|-------|------|-----------|--------|
| Monstera Deliciosa | hias | 185000 | 15 | Tanaman hias populer... | https://... |
| Lidah Buaya | obat | 35000 | 40 | Tanaman serbaguna... | https://... |

Kategori yang valid: `hias`, `obat`, `buah`, `kaktus`

### Sheet 2: `Pesanan`
| Timestamp | Nama | Telepon | Alamat | Catatan | Item | Total | Status |
|-----------|------|---------|--------|---------|------|-------|--------|
*(baris ini akan diisi otomatis)*

---

## Langkah 2: Ambil Spreadsheet ID

URL spreadsheet Anda:
```
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_ADA_DI_SINI/edit
```
Salin bagian `SPREADSHEET_ID_ADA_DI_SINI`.

---

## Langkah 3: Publish Spreadsheet (untuk baca produk)

1. Buka spreadsheet → **File → Share → Publish to web**
2. Pilih sheet `Produk` → format `Web page` → klik **Publish**

---

## Langkah 4: Buat Google Apps Script (untuk simpan pesanan)

1. Di spreadsheet, buka **Extensions → Apps Script**
2. Hapus kode default, paste kode berikut:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('Pesanan');
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.timestamp,
    data.name,
    data.phone,
    data.address,
    data.note,
    data.items,
    data.total,
    data.status
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Klik **Deploy → New deployment**
4. Pilih type: **Web app**
5. Execute as: **Me**, Who has access: **Anyone**
6. Klik **Deploy** → salin URL yang muncul

---

## Langkah 5: Update `script.js`

Buka `script.js` dan update bagian CONFIG:

```javascript
const CONFIG = {
  SPREADSHEET_ID: 'ISI_SPREADSHEET_ID_ANDA',   // dari Langkah 2
  PRODUCTS_SHEET: 'Produk',
  ORDERS_SHEET: 'Pesanan',
  WHATSAPP_NUMBER: '628XXXXXXXXXX',              // nomor WA tanpa +
};
```

Dan update juga:
```javascript
const APPS_SCRIPT_URL = 'ISI_URL_APPS_SCRIPT_ANDA'; // dari Langkah 4
```

---

## Catatan

- Tanpa konfigurasi, website tetap berjalan dengan data contoh bawaan
- Pesanan selalu dikirim via WhatsApp sebagai backup
- Gambar produk bisa menggunakan URL dari Google Drive (pastikan public) atau Unsplash
