
// =====================================================
// DATA DUMMY AUDIT APD & HAND HYGIENE
// =====================================================

function muatDataDummy() {

    // Mencegah data dummy dimuat lebih dari satu kali
    if (window.__dataDummySudahDimuat) return;
    window.__dataDummySudahDimuat = true;

    const daftarKegiatanDummy = [
        "Pemeriksaan pasien",
        "Pemberian tindakan keperawatan",
        "Perawatan luka",
        "Pemasangan infus",
        "Pemberian obat",
        "Pengambilan sampel"
    ];

    const pilihanAPD = [
        "Ya",
        "Ya",
        "Ya",
        "Tidak",
        "NA"
    ];

    const pilihanHH = [
        "Sesuai",
        "Sesuai",
        "Tidak Sesuai",
    ];

    // Membuat tanggal selama 20 hari terakhir
    function tanggalDummy(index) {

        const tanggal = new Date();

        tanggal.setHours(12, 0, 0, 0);

        tanggal.setDate(
            tanggal.getDate() - (19 - index)
        );

        const tahun = tanggal.getFullYear();

        const bulan = String(
            tanggal.getMonth() + 1
        ).padStart(2, "0");

        const hari = String(
            tanggal.getDate()
        ).padStart(2, "0");

        return `${tahun}-${bulan}-${hari}`;
    }


    // =================================================
    // 20 DATA DUMMY APD
    // =================================================

    for (let i = 0; i < 5; i++) {

        const unit = daftarUnit[
            i % daftarUnit.length
        ];

        const tanggal = tanggalDummy(i);

       
        const kategoriAPD = [
            { nama: "Sarung Tangan", mulai: 0, selesai: 16 },
            { nama: "Apron / Gaun Pelindung", mulai: 16, selesai: 29 },
            { nama: "Masker Bedah & Masker Respirator", mulai: 29, selesai: 41 },
            { nama: "Pelindung Mata / Wajah", mulai: 41, selesai: 46 },
            { nama: "Sepatu Boot", mulai: 46, selesai: 48 },
            { nama: "Penutup Kepala / Topi", mulai: 48, selesai: indikatorAPD.length }
        ];

        const kategoriDipilih = kategoriAPD.map(k => k.nama);

        const jawaban = indikatorAPD.map((indikator, index) => {
            const kategori = kategoriAPD.find(
                k => index >= k.mulai && index < k.selesai
            );

            return {
                kategori: kategori ? kategori.nama : "",
                indikator: indikator,
                jawaban: pilihanAPD[
                    (i + index * 2) % pilihanAPD.length
                ]
            };
        });

        const data = {
            tanggal: tanggal,
            unit: unit,
            namaPenilai: "Kasmi",
            jenis: "APD",
            kategoriDipilih: kategoriDipilih,
            jawaban: jawaban
        };


        dataAPD.push(data);

        aktivitasTerbaru.push({
            tanggal: tanggal,
            jenis: "APD",
            unit: unit,
            namaPenilai: "Kasmi",
        });

    }


    // =================================================
    // 20 DATA DUMMY HAND HYGIENE
    // =================================================

    for (let i = 0; i < 20; i++) {

        const unit = daftarUnit[
            (i + 2) % daftarUnit.length
        ];

        const daftarNama = daftarStafPerUnit[unit] || [];

        const staf = daftarNama[
            i % daftarNama.length
        ];

        const tanggal = tanggalDummy(i);

        // Setiap data memiliki 2 sampai 5 moment
        const jumlahMoment = 2 + (i % 4);

        const momentsTerpilih = [];

        for (let j = 0; j < jumlahMoment; j++) {

            const momentIndex = (i + j) % moments.length;

            const gunakanHandWash = (i + j) % 2 === 0;

            const nilai = pilihanHH[
                (i + j * 2) % pilihanHH.length
            ];

            momentsTerpilih.push({

                moment: moments[momentIndex],

                handWash: gunakanHandWash
                    ? nilai
                    : null,

                handRub: gunakanHandWash
                    ? null
                    : nilai

            });

        }

        const data = {

            tanggal: tanggal,

            unit: unit,

            staf: staf,
            namaPenilai: "Kasmi",

            kegiatan: kegiatanHH[
                i % kegiatanHH.length
            ],

            jenis: "Hand Hygiene",

            moments: momentsTerpilih

        };

        dataHandHygiene.push(data);

        aktivitasTerbaru.push({

            tanggal: tanggal,

            jenis: "Hand Hygiene",

            unit: unit,
            namaPenilai: "Kasmi",

            staf: staf

        });

    }


    // =================================================
    // HITUNG TOTAL STAF
    // =================================================

    totalStaf = new Set(

        dataHandHygiene
            .map(item => item.staf)
            .filter(Boolean)

    ).size;


    // Urutkan aktivitas berdasarkan tanggal
    aktivitasTerbaru.sort((a, b) => {

        return a.tanggal.localeCompare(b.tanggal);

    });

}
