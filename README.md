# Sakura Denia

Tema Claude Code bernuansa sakura dengan Denia di latar taman wisteria. Ekspresinya berubah mengikuti kerja Claude: berpikir, bersemangat saat memakai tool, tertawa saat selesai, dan sedih saat ada error. Klik latarnya untuk membuatnya malu, mengedip, atau tertawa.

Tampil di aplikasi Claude desktop dan mobile, mode terang dan gelap. Terminal dan VS Code tidak menggambar tema ini.

## Pasang

Di aplikasi desktop: klik **+** di samping kotak pesan, lalu **Plugins**, **Add marketplace** dengan `Aarontzk/claude-theme-sakura-denia`, lalu **Add plugin**.

Di prompt Claude Code terminal:

```
/plugin install sakura-denia --marketplace Aarontzk/claude-theme-sakura-denia
```

Atau dari shell:

```bash
claude plugin install sakura-denia --marketplace Aarontzk/claude-theme-sakura-denia
```

Repo ini privat, jadi komputer yang memasangnya harus sudah masuk ke GitHub dengan akun yang punya akses.

## Mengubah

- `hooks/scene.ts`: posisi (`.place`), ekspresi, dan animasi
- `hooks/register.tsx`: warna, dan kapan ekspresi berganti
- `hooks/art.ts`: gambar hasil trace, jangan diedit manual

## Kredit

Render Denia (Wuthering Waves) oleh Kabasara. Gambar Denia dan latarnya milik pembuat masing-masing dan dipakai di sini untuk keperluan pribadi. Minta izin sebelum membagikannya ke publik.
