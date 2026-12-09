# Quest Map — Visual Style Reference

**Status: visual direction wajib diikuti.** Dokumen ini mencatat referensi gambar yang diberikan pemilik proyek pada 2026-12-08. Jika implementasi atau ide visual sebelumnya berbeda, ikuti dokumen ini dan gambar referensi pemilik proyek.

## Bentuk dan sudut pandang

- Gunakan **isometric diorama islands**: pulau kecil mengambang dilihat dari sudut isometrik tiga perempat, bukan peta datar dari atas dan bukan side-scroller.
- Setiap pulau berdiri di atas alas/platform tebal dengan sudut membulat atau tepi organik yang jelas terlihat.
- Tampilkan lapisan tanah/tebing pada sisi platform. Alas memiliki beberapa bidang warna horizontal yang membedakan permukaan atas, lapisan tengah, dan bagian bawah.
- Pertahankan sudut kamera, skala, arah cahaya, dan proporsi platform yang konsisten di seluruh pulau.

## Bahasa bentuk

- Gunakan geometri **low-poly faceted**: bidang-bidang poligon tegas dengan perubahan warna yang membentuk volume.
- Gunung, tebing, batu, reruntuhan, pohon, kaktus, dan semak dibuat dari bentuk sederhana yang bersegi; jangan memakai bentuk organik realistis atau tekstur foto.
- Siluet objek harus mudah dikenali saat ukuran tampilan diperkecil.
- Kedalaman datang dari bentuk 3D isometrik dan bidang warna, bukan dari blur, glow, bevel UI, atau efek realistis.

## Palet dan lingkungan

Referensi menunjukkan pulau petualangan yang cerah dan hangat:
- Hijau limau/olive dan pasir untuk pulau padang rumput/gurun.
- Biru cyan/turquoise untuk air laut, dengan garis pantai pasir yang berlapis.
- Cokelat, ochre, terracotta, dan oranye untuk gunung, tebing, serta reruntuhan.
- Hijau/kuning zaitun untuk vegetasi sederhana.
- Salju putih kebiruan hanya pada puncak gunung tinggi bila sesuai dengan bioma.

Setiap modul boleh memiliki bioma berbeda (misalnya gurun/kaktus, gunung berbatu, pulau pantai tropis, atau reruntuhan), tetapi semuanya harus terasa berasal dari satu dunia visual dan memakai konstruksi diorama yang sama. Warna tetap harus harmonis dengan empat theme gemstone aplikasi; theme UI tidak boleh mengubah geometri, kamera, atau identitas bioma pulau.

## Penerapan pada Quest Map

- Pulau adalah **lingkungan utama**; node/topik ditempatkan di atas jalur atau area pulau dengan ukuran yang terbaca. Jangan mengganti pulau dengan kumpulan kartu, lingkaran besar, atau tombol generik.
- Jalur quest harus mengikuti kontur pulau dan menghubungkan node secara berurutan. Node adalah penanda progres di dalam dunia pulau, bukan pengganti ilustrasi pulaunya.
- Untuk Scratch Forest, pertahankan satu pulau dengan 16 node yang tersambung sesuai aturan produk. Jumlah node mengikuti topik modul, bukan jumlah seluruh modul enrollment siswa.
- Modul lain memakai pulau/bioma tersendiri dengan bahasa visual yang sama; jangan menampilkan peta Scratch Forest generik untuk semua modul.
- Status Locked, Available, In Progress, dan Completed harus terbaca melalui penanda node yang konsisten. Jangan mengubah status/aturan akses demi dekorasi.
- Pulau dan dekorasi boleh menggunakan SVG/CSS ringan atau aset ilustrasi yang dioptimalkan. Hindari model 3D berat, tekstur resolusi tinggi, animasi terus-menerus, dan efek blur yang mahal.

## Yang tidak boleh dilakukan

- Jangan menafsirkan “low-poly” sebagai ikon datar 2D, flat vector landscape, atau sekadar polygon acak tanpa volume isometrik.
- Jangan membuat pulau berupa kotak datar tipis tanpa sisi/lapisan tebing.
- Jangan mengganti diorama dengan peta gelap, dark fantasy, neon sci-fi, atau gaya realistis.
- Jangan menambahkan elemen dekoratif yang menghalangi keterbacaan node dan jalur.
- Jangan mengambil watermark, logo, atau nama situs dari gambar referensi sebagai elemen UI produk. Gambar hanya menjadi acuan gaya, bukan aset yang ditempel langsung.

## Acceptance checklist visual

Sebelum menyatakan Quest Map selesai, periksa:
1. Pulau terbaca sebagai diorama isometrik tiga dimensi dengan alas tebal dan sisi berlapis.
2. Objek memiliki bidang low-poly faceted yang jelas, bukan ilustrasi datar.
3. Bioma memiliki palet cerah yang sesuai dengan contoh referensi.
4. Semua pulau konsisten dalam sudut kamera, skala, pencahayaan, dan konstruksi.
5. Jalur dan node terlihat menyatu dengan pulau serta tetap mudah dibaca.
6. Tampilan tetap ringan dan responsif pada desktop maupun mobile.

**Sumber visual:** gambar contoh “isometric” yang diunggah pemilik proyek dalam percakapan 2026-12-08. Gambar asli tidak ditempel sebagai aset produk; uraian ini menjadi kontrak visual tertulis untuk semua AI dan kontributor.


## Arsitektur peta kepulauan — keputusan 2026-12-08

- **Satu topik = satu pulau.** Modul 16 topik membentuk 16 pulau tersendiri yang saling terhubung di atas laut.
- Pulau harus tetap berupa diorama isometrik tiga perempat dengan platform tebal, lapisan tebing, permukaan bioma, dan bentuk low-poly flat-shaded.
- Gunakan bidang warna solid dan geometri poligon yang ringkas. Hindari tekstur foto, efek blur/glow, model 3D runtime, serta animasi kontinu.
- Tata pulau mengikuti urutan topik dalam jalur berkelok (serpentine); garis penghubung berada di belakang pulau, bukan menutupi ilustrasi.
- Variasikan bioma antarpulau (hutan, bukit batu, gurun, kristal, salju, reruntuhan, gunung berapi, benteng) dengan bahasa bentuk dan sudut kamera yang konsisten.
- Label dan status topik berada dekat pulau dan tetap terbaca di desktop maupun mobile.
- Untuk modul dengan jumlah topik selain 16, render satu pulau per topik yang tersedia; jangan membuat pulau dekoratif yang tidak mewakili topik.


## Penyempurnaan peta bajak laut — 2026-12-08

- Komposisi pulau tidak boleh terasa seperti grid atau jalur zig-zag matematis. Gunakan koordinat yang tersebar organik dengan variasi jarak, ukuran, dan rotasi kecil yang terkontrol; urutan topik tetap jelas.
- Jalur mengalir sebagai kurva petualangan yang menghubungkan pulau berurutan dan berada di belakang pulau.
- Tingkatkan volume melalui platform tebal, lapisan tebing yang kontras, facet poligonal pada permukaan, highlight arah cahaya, dan bayangan jatuh yang tegas.
- Laut boleh memiliki kontur arus, variasi warna, dan ornamen peta bajak laut yang halus. Jangan sampai dekorasi mengganggu node, label, atau keterbacaan.
- Tetap cerah, ramah anak, low-poly flat-shaded, ringan, dan konsisten dengan style diorama isometrik tiga perempat.


## Koreksi visual wajib — flat-shaded low-poly 3D (2026-12-08)

- Istilah yang benar adalah **flat-shaded low-poly isometric diorama**, bukan pixel art, voxel art, 8-bit, atau ikon vektor datar.
- Setiap pulau harus memperlihatkan platform isometrik dengan permukaan atas poligonal, dua sisi tebing yang berbeda arah cahaya, lapisan tanah tebal, dan bayangan jatuh sederhana.
- Objek bioma dibangun dari facet poligon solid yang saling membentuk volume: gunung bersudut, pohon bertingkat, kaktus, air terjun, salju, lava, reruntuhan, dan bangunan. Tidak memakai pixel grid, outline pixel, atau tekstur raster.
- Gunakan satu sudut kamera 3/4, arah cahaya, proporsi alas, dan skala objek yang konsisten untuk seluruh kepulauan.
- Posisi 16 pulau boleh tersebar asimetris dan organik, tetapi urutan nomor dan jalur antar topik harus tetap mudah diikuti.
- Implementasi ringan berbasis SVG polygon dan CSS solid fills; hindari model 3D runtime, foto tekstur, blur/glow berlebihan, dan animasi terus-menerus.
