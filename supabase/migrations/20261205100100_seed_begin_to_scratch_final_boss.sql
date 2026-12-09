-- Seed the approved 20-question Final Boss for the 16-topic Begin to Scratch module.
do $seed$
declare v_module_id bigint;v_assessment_id integer;v_count integer;
begin
  select id into v_module_id from public.modules where id=11 and title='Begin to Scratch' and is_active is true;
  if v_module_id is null then raise exception 'Expected active Begin to Scratch module (id 11) was not found';end if;
  select id into v_assessment_id from public.module_assessments where id=2 and module_id=v_module_id and title='Ujian Modul Begin to Scratch';
  if v_assessment_id is null then raise exception 'Expected Begin to Scratch Final Boss assessment (id 2) was not found';end if;
  select count(*) into v_count from public.module_assessment_questions where assessment_id=v_assessment_id;
  if v_count=20 then
    if (select count(distinct order_index) from public.module_assessment_questions where assessment_id=v_assessment_id)<>20
       or (select min(order_index) from public.module_assessment_questions where assessment_id=v_assessment_id)<>1
       or (select max(order_index) from public.module_assessment_questions where assessment_id=v_assessment_id)<>20 then
      raise exception 'Existing Final Boss question order must be exactly 1 through 20';
    end if;
    return;
  elsif v_count<>0 then
    raise exception 'Assessment contains % questions; expected either 0 or exactly 20. Refusing to overwrite partial content.',v_count;
  end if;
  insert into public.module_assessment_questions(assessment_id,question_text,option_a,option_b,option_c,option_d,correct_option,order_index) values
  (v_assessment_id,'Di Scratch, apa yang dimaksud dengan Sprite?','Objek atau karakter yang dapat diberi kode','Gambar latar belakang panggung','Daftar semua blok kode','Tempat menyimpan proyek','A',1),
  (v_assessment_id,'Blok apa yang biasanya digunakan untuk memulai program saat bendera hijau diklik?','gerak 10 langkah','ketika bendera hijau diklik','tunggu 1 detik','hentikan semua','B',2),
  (v_assessment_id,'Apa fungsi blok gerak “ubah x sebesar 10”?','Mengubah ukuran Sprite','Mengubah arah suara','Menggerakkan Sprite ke kanan pada sumbu x','Mengganti kostum','C',3),
  (v_assessment_id,'Apa fungsi Costume pada sebuah Sprite?','Mengatur bentuk atau tampilan Sprite','Mengatur koneksi internet','Menyimpan skor pemain','Menghapus panggung','A',4),
  (v_assessment_id,'Blok “ulangi 10 kali” berguna untuk apa?','Menghapus 10 Sprite','Menjalankan perintah berulang sebanyak 10 kali','Menunggu selama 10 detik','Mengganti latar 10 kali otomatis','B',5),
  (v_assessment_id,'Apa perbedaan utama blok “selamanya” dengan “ulangi 10 kali”?','Keduanya hanya berjalan satu kali','Selamanya hanya untuk suara','Ulangi 10 kali tidak dapat berisi gerakan','Selamanya terus mengulang selama program berjalan','D',6),
  (v_assessment_id,'Bagaimana cara membuat Sprite bereaksi ketika menyentuh tepi labirin?','Gunakan kondisi “jika menyentuh tepi”','Gunakan blok ganti nama proyek','Gunakan blok tampilkan variabel','Gunakan blok putar suara saja','A',7),
  (v_assessment_id,'Untuk memberi tahu Sprite lain bahwa adegan harus berganti, fitur apa yang tepat?','Kostum acak','Variabel skor','Broadcast atau siarkan pesan','Ukuran Sprite','C',8),
  (v_assessment_id,'Apa kegunaan variabel “Skor” dalam sebuah game?','Mengubah warna editor','Menyimpan nilai yang dapat berubah selama permainan','Mempercepat koneksi','Menghapus semua kostum','B',9),
  (v_assessment_id,'Kondisi “jika skor lebih besar dari 5” menggunakan operator apa?','Penjumlahan','Pengurangan','Penggabungan teks','Perbandingan lebih besar dari','D',10),
  (v_assessment_id,'Mengapa blok “reset timer” diletakkan saat permainan dimulai?','Agar waktu permainan mulai dihitung dari nol','Agar Sprite menghilang','Agar skor langsung menjadi 100','Agar musik berhenti selamanya','A',11),
  (v_assessment_id,'Jika pemain kehilangan satu nyawa, perubahan variabel yang tepat adalah...','Tambah nyawa sebanyak 10','Ubah nama variabel','Kurangi nilai nyawa sebanyak 1','Hapus variabel skor','C',12),
  (v_assessment_id,'Apa manfaat membuat level berikutnya semakin sulit?','Agar pemain tidak dapat menang','Memberi tantangan bertahap setelah pemain menguasai level sebelumnya','Menghapus progres pemain','Membuat game selalu berhenti','B',13),
  (v_assessment_id,'Bagaimana pesan broadcast membantu pergantian level?','Menghapus seluruh kode','Mengubah ukuran layar komputer','Mengganti nama pemain','Mengirim pesan agar Sprite atau panggung menjalankan aksi level berikutnya','D',14),
  (v_assessment_id,'Kapan efek suara paling tepat dimainkan dalam game?','Saat peristiwa terjadi, misalnya pemain mendapat poin','Setiap kali editor dibuka','Hanya ketika proyek disimpan','Sebelum Sprite dibuat','A',15),
  (v_assessment_id,'Apa yang sebaiknya terjadi ketika jumlah nyawa pemain mencapai 0?','Pemain mendapat nyawa tanpa batas','Permainan menambah level secara acak','Permainan menampilkan kondisi Game Over dan berhenti','Skor dihapus dari semua proyek','C',16),
  (v_assessment_id,'Untuk membuat posisi apel muncul di tempat berbeda, blok apa yang membantu?','atur ukuran ke 100','pilih angka acak untuk koordinat x dan y','ganti nama Sprite','sembunyikan variabel','B',17),
  (v_assessment_id,'Jika gerakan game tidak sesuai harapan, langkah awal debugging yang baik adalah...','Menghapus seluruh proyek','Mengganti semua Sprite sekaligus','Menambahkan blok sebanyak mungkin','Memeriksa urutan blok dan menguji bagian kecil satu per satu','D',18),
  (v_assessment_id,'Mengapa skor perlu diatur kembali ke 0 saat permainan baru dimulai?','Agar setiap permainan dimulai dari kondisi yang adil','Agar Sprite berpindah ke panggung','Agar suara menjadi lebih keras','Agar level langsung selesai','A',19),
  (v_assessment_id,'Saat karakter menyentuh apel, urutan aksi game yang masuk akal adalah...','Menghentikan komputer','Menghapus semua level','Menambah skor lalu memindahkan apel ke posisi acak','Mengubah semua tombol menjadi nonaktif','C',20);
  select count(*) into v_count from public.module_assessment_questions where assessment_id=v_assessment_id;
  if v_count<>20 then raise exception 'Final Boss seed verification failed: expected 20 questions, found %',v_count;end if;
end;
$seed$;
