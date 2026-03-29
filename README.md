# 🚀 AP UPLOADER v1.0.0

### High Performance CDN & File Hosting Solution

**Developed by AP & Z**

------------------------------------------------------------------------

## 🎨 Overview

**AP Uploader** adalah platform hosting file mandiri (CDN) dengan desain
**Neobrutalism**.\
Menggunakan **GitHub API** sebagai storage dan **Vercel** sebagai
serverless proxy agar link tetap clean (custom domain).

------------------------------------------------------------------------

## ⚡ Features

-   📤 Upload file via dashboard
-   🔗 Clean URL (tanpa GitHub link)
-   ☁️ Storage via GitHub Repo
-   🚀 Serverless backend (Vercel)
-   🎨 UI modern & bold

------------------------------------------------------------------------

## 📂 Struktur Proyek

``` bash
ap-uploader/
├── public/
│   ├── index.html
│   └── docs.html
├── server.js
├── vercel.json
├── package.json
└── .env.example
```

------------------------------------------------------------------------

## ⚠️ Peringatan

Gunakan akun GitHub cadangan untuk menghindari suspend akibat trafik
tinggi.

------------------------------------------------------------------------

## 🛠️ Setup Local (Termux / PC)

### 1. Clone Project

``` bash
git clone https://github.com/AP-update/AP-UPLOADER
cd AP-UPLOADER
```

### 2. Install Dependency

``` bash
npm install
```

### 3. Buat file `.env`

``` bash
nano .env
```

Isi:

``` env
PORT=3000
BASE_URL=https://domainanda.com
GITHUB_TOKEN=ghp_xxxxxx
GITHUB_OWNER=username
GITHUB_REPO=repo-name
TELEGRAM_BOT_TOKEN=token
TELEGRAM_CHAT_ID=id
```

Simpan: - CTRL + X - Y - ENTER

------------------------------------------------------------------------

### 4. Jalankan Server

``` bash
node server.js
```

------------------------------------------------------------------------

## ☁️ Setup di Vercel

### 1. Masuk Dashboard Vercel

https://vercel.com/dashboard

### 2. Pilih Project → Settings → Environment Variables

### 3. Tambahkan:

  | Key | Value |
|-----|------|
| PORT | 3000 |
| BASE_URL | https://domainanda.com |
| GITHUB_TOKEN | ghp_xxxxxx |
| GITHUB_OWNER | username |
| GITHUB_REPO | repo-name |
| TELEGRAM_BOT_TOKEN | token_bot |
| TELEGRAM_CHAT_ID | chat_id |

------------------------------------------------------------------------

### 4. Redeploy (WAJIB)

-   Masuk Deployments
-   Klik ⋮
-   Redeploy

------------------------------------------------------------------------

## ❗ Troubleshooting

Jika upload gagal: - ENV belum dimasukkan - Token salah - Repo tidak
ada - Belum redeploy

------------------------------------------------------------------------
