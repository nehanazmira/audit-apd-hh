
// ==========================================
// DATA GLOBAL
// ==========================================

const dynamicContent = document.getElementById("dynamic-content");

let dataAPD = [];
let dataHandHygiene = [];
let aktivitasTerbaru = [];

// ==========================================
// FIREBASE DATABASE
// ==========================================

let firebaseSiap = false;

async function muatDataFirebase() {
    try {
        const [hasilAPD, hasilHH] = await Promise.all([
            db.collection("audit_apd").get(),
            db.collection("audit_hand_hygiene").get()
        ]);

        dataAPD = hasilAPD.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        dataHandHygiene = hasilHH.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        firebaseSiap = true;

        return true;

    } catch (error) {
        console.error("Gagal mengambil data Firebase:", error);
        tampilkanAlert("Gagal mengambil data dari Firebase.", "danger");
        return false;
    }
}


// Daftar unit
const daftarUnit = [
    "IGD",
    "ICU",
    "NICU/PICU",
    "OT",
    "Delivery",
    "Hemodialisa",
    "Fisioterapi",
    "1 West",
    "2 West",
    "2 East",
    "3 West",
    "3 East",
    "Poliklinik",
    "Laboratorium",
    "CSSD",
    "Laundry",
    "Gizi",
    "Farmasi",
    "Radiologi",
    "Sanitasi",
    "Cleaning Service",
    "Pemulasaraan Jenazah",
    "Ambulance",
    "Dokter"
];

// Daftar staf berdasarkan unit
const daftarStafPerUnit = {

    "IGD": [
        "Wahyu Mauliate Siagian",
        "Moraintan Purba, AMK",
        "Dewi Nelvarida Sipayung, S.Kep, Ns",
        "Dosma Setia M.Banjarnahor",
        "Daniel Sibarani",
        "Novita Dita Lestari Ginting",
        "Ira Agustyne Damanik",
        "Angga Wirananda",
        "Olivia Zefanya Marla Ezer Panjaitan",
        "Melisa Fitri Sihotang",
        "Livia Irawita Pasaribu",
        "Febrina Asapani Aritonang",
        "Gilbert Estomihi Simatupang",
        "Desi Noviyanti Hutabarat, AMK",
        "Herdayanti",
        "Siti Halimah Siregar",
        "Sona Harahap",

    ],

    "ICU": [
        "Elvi Juliana Simangunsong, AMK",
        "Melva Pasaribu",
        "Emmylia Dwita Anggraini",
        "Lasminta Manurung",
        "Cucen Doreslina Simanullang",
        "Adryan Situmeang",
        "Tiomsa Rusniati Lubis",
        "Wanda",
        "Ghadati Fildzah Girsang",
        "Vivi Dhea Pertiwi",
        "Erpanto Januari Manurung",
        "Ande Faskah Giovanni Siahaan",
        "Yuni Sarah Panjaitan",

    ],

    "NICU/PICU": [
        "Rika Patikasari Ramadhani",
        "Eka Rysanti Silalahi",
        "Dewita Sihombing, AMK",
        "Anna Maria Sopiana Siregar, AMK",
        "Indah Lestari, AMd.Keb",
        "Lestina Silitonga, AMK",
        "Dian Armayuwinda Afni, AMK",
        "Irna Martina Damanik",
        "Rita Herdianti Nainggolan",

    ],

    "1 West": [
        "Rismauli Siahaan",
        "Cindy Kasih Sibarani",
        "Sri Larasati Reka Pertiwi",
        "Citra Agustriani",
        "Almida Karina Purba",
        "Damenti Butar-butar, AMK",
        "Veni Rayi sekar Sari",
        "Lidya Arni Januarita Simbolon",
        "Ulfa Agnes Sihombing",
        "Lusi Putri Sari Siregar",

    ],

    "2 West": [
        "Margaret Zigler Hasugian",
        "Lisda  Rohani Purba",
        "Dwi Kartika Ginting",
        "Cantika Ulina Simanungkalit",
        "Dina Rafika Sianturi",
        "Meta Risky Ani Pardede",
        "Afrisyah Rani",
        "Elly Vera Ginting",
        "Lidya Feronika Hutabarat",
        "Livin Siska Pandiangan",
        "Irma Nopita Sari Sipahutar",
        "Wita Imelda",
        "Tasya Claudia Silitonga",
        "Vida Valina Sihombing",
        "Rani Oktavia Gultom",
        "Glorya Rosalina S",
    ],

    "2 East": [
        "Elmi Yulfani Sinaga",
        "Nur Panca Adelina Nasution",
        "Angeli M.Simanjuntak",
        "Suriani Megawati Rajagukguk",
        "Jeremi F.A Siburian",
        "Sri Yeni Siburian",
        "Novi Yanti Sinaga",
        "Estauli Manurung",
        "Shella Triwandila",
        "Aina Hadisty Rangkuti",
        "Erlin Putri Marpaung",
        "Aprida Veronika Haloho",
        "Kiki Andriani Manurung",
    ],

    "3 West": [
        "Antonius Saragi",
        "Tris Januarita Siregar, AMK",
        "Emma Ulina Pangaribuan, S.Kep,Ns",
        "Yusnidar Sianturi",
        "Miranda Helty Parapat",
        "Sisilia Margarenta Mahulae",
        "Siti Nawira",
        "Hana Cristin Noraida Pangaribuan",
        "Noventina Marbun",
        "Desi Natalia Nababan",
        "Melin Samosir",
        "Nadia Ronauli Sipangkar",
        "Divani Mandasari",
        "Indri Y.P Simatupang",
        "Samsi Julia Astuti Sirait",
        "Brenda Marissa Chrisanty Peranginangin",

    ],

    "3 East": [
        "Aprilia Habeahan",
        "Kristy Veronika Situmeang",
        "Lidia Purba",
        "Tresia Ebenia Ezra Purba",
        "Yunita Sukmawanti Saragih",
        "Asima IP Sihombing",
        "Erika Sri Aginta Ginting",
        "Nova Natasya Peranginangin",
        "Elisa Afpriani Simanungkalit",
        "Marselina Ronauli Simanjuntak",
        "Larssaty Syahrunisa",
        "Yosi Meichi Sianturi",
        "Tri Wahyuni Munthe",
        "Wita Sion Rosenni Sinaga",
        "Nur Anggraini",
        "Kathrin Abella Saragih",
        "Gomgom",
    ],

    "Poliklinik": [
        "Jenni Sela Sihombing, S.Kep,Ns",
        "Lorimba Winata Bakkara, S.Kep, Ns",
        "Devi Widyastuti Nasution",
        "Juniar Roria Pane, AMK",
        "Rohaya Batubara, AMK",
        "Nurlela Siregar, AMK",
        "Nurliana Petra Marbun, AMK",
        "Natalina Ramayana Purba, AMKG",
        "Nursinta Purba, AMK",
        "Yanti Alfrida Napitupulu, AMd.Keb",
        "Eka Malini Sinaga, AMK",
        "Marsella Fitri Astuti Turnip",
        "Maria Gustiana Mariati",
        "Zuhtriana Nirwani",

    ],

    "Laboratorium": [
        "Sumarni Saragih, AMAK",
        "Efransia Simangunsong",
        "Indra Salomo Silaban",        
        "Putri Ayu Risito Sitorus",
        "Darliana Siregar",
        "Immanuel Bevin Silalahi",
        "Nabila Rizki S",
        "Sinta Marito Sianipar",
        
    ],

    "CSSD": [
        "Juliana Astuti Damanik, AMK",
        "Muhammad Hafidh",
        "Regina Br Sembiring",
    ],

    "Laundry": [
        "Kristina Siregar",
        "Epi Suyanti Girsang",
        "Supiani",
        "Hotmaliana Saragih",
        "Kriston Syahputra Sitorus",
        "Yosefin Tiurma R. Tampubolon",

    ],

    "Gizi":[
        "Leny",
        "Susanti",
        "Eva Dasma Saragih",
        "Herawati",
        "Vivi Heriyani Purba",
        "Murni Manihuruk",
        "Rohni Dearmaulina Sinaga",
        "Julinar Sastrawati Saragih",
        "James Martien Wahono",
        "Rujulin Pardosi",
        "Junus Arianto Simanungkalit",
        "Riski Dandi",
        "Agita Azura Silalahi",
        "Dewi Rospitasari Saragih",
        "Dwi Hasanah",
        "Chandra Marchelino Sinaga",

    ],

    "Farmasi":[
        "apt. Osmi Jenny Romauli Sianturi, S.Farm",
        "Novalina Silalahi",
        "Hotnida Sipayung",
        "Hendra Noris Juanly Purba",
        "Syahni Roida Purba",
        "Santi Elyna Panjaitan",
        "Lian Pebriana Situmorang",
        "Riski Nurhajijah",
        "Asri Wahyuni Lubis",
        "Lailan Thowila",
        "Putri Nur Thania",
        "Cristian Silalahi",
        "Erika Tasya ",
        "Bonanza Sahat Tua Simbolon",
        "Susi Sentia Siagian",
        "Dian Meitri Purba",
        "Sri Natalia Saragih",
        "Aulia Nurlaisya Fira",
        "Devi Esri Valerina Turnip",

    ],

    "OT":[
        "Ignatius Harlinton Zainald Gilbert Sirait",
        "Syahvaz Rosalfi Azra",
        "Jenny Vivian Sagala, AMK",
        "Daniel Gunawan Siregar, AMK",
        "Melfaria Hutabarat, AMK",
        "Lasmina Girsang, AMK",
        "Markus Pramudia Anantatur Aruan",
        "Jhon Fidril Try Putra Sitinjak",
        "Roygen Panjaitan",
        "Agy Riska Olivia Tarigan",
        "Thorn Wesly Parningotan Simamora",
        "Abhet Bernauli Sihombing",
        "Ivanberes Ompusunggu",
        "Ricky Johannes Eka Putra Tarihoran",
        "Debora Aspita Sitinjak",
    ],

    "Delivery":[
        "Rosita Saragih, AMd.Keb",
        "Yunitha Saragih, AMd.Keb",
        "Dasawati Rohana Pandiangan, AMd.Keb",
        "Helen Kristina Manik, AMd.Keb",
        "Okta Meliana Tampubolon, AMd.Keb",
        "Riani Mira Nova Purba, AMd.Keb",
        "Imeli Ruth Thifani Sianturi, AMd.Keb",
        "Irna Ima Wardhani",
        "Juspina Apriyanti Siahaan",
        "Ester Sitorus",
        "Regita Aulia",
    ],

    "Hemodialisa":[
        "Ermi Samdiana Purba, AMd. Kep",
        "Martina Saragih, Amd. Kep",
        "Candra Jatmiko, S.Kep, Ns",
        "Rivaldi, S.Kep, Ns",
        "Neni Yunita Panjaitan, S.Kep,Ns",
        "Siti Aminah, Amd. Kep",
        "Ari Irawan, Amd. Kep",
        "Riris Artha Dhita Purba, Amd. Kep",
        "Doni Hutagalung, Amd. Kep",
        "Adinda Annisyah Putri",
        "Indah Syah Putri",
    ],

    "Fisioterapi":[
        "Sarmayasni Girsang,S.Tr.Ftr",
        "Yolanda Ariesta Purba",
        "Martiolo Afriani Siburian",
        "Sauri Naura Manalu",
        "Raja Mangihut Pangihutan Manalu",
        "Rolasti Sitanggang",
        "Yuniarta Andriani Naibaho",

    ],

    "Radiologi":[
        "Yosi Daniel, AMK",
        "Maslinda Adelina Sinambela, AMR",
        "Andre Jesaya Sitompul, AMd.Rad",
        "Nova Dewi Siregar, AMR",
        "Rafael Sydney Olympic Saragih",
        "Dita Winanda",
        "Christine Dear Hara Saragih",
    ],

    "Sanitasi":[
        "Cindy Avrilta Sembiring, SKM",
        "Yun Patriomi Sidabutar",
    ],

    "Cleaning Service":[
        "",
    ],

};


// Daftar 5 Moments Hand Hygiene
const moments = [
    "Before patient",
    "Before aseptic",
    "After body fluid",
    "After patient",
    "After patient surroundings"
];

// kegiatan Hand Hygiene
const kegiatanHH = [
    "Melakukan pemeriksaan tanda-tanda vital",
    "Menyentuh atau memeriksa pasien",
    "Membantu pasien makan/minum",
    "Membantu pasien mobilisasi",
    "Memasang infus",
    "Memberikan injeksi",
    "Melakukan perawatan luka",
    "Memasang kateter urine",
    "Melakukan pengisapan lendir (suction)",
    "Mengambil sampel darah",
    "Mengganti balutan luka",
    "Menangani darah atau cairan tubuh",
    "Membersihkan urine atau feses pasien",
    "Melepas sarung tangan setelah tindakan",
    "Melakukan pemeriksaan fisik pasien",
    "Memberikan injeksi atau tindakan kepada pasien",
    "Membantu pasien mandi atau personal hygiene",
    "Setelah membantu pasien berpindah tempat",
    "Setelah menyentuh pagar tempat tidur pasien",
    "Merapikan tempat tidur pasien",
    "Menyentuh meja atau lemari pasien",
    "Menyentuh peralatan di sekitar pasien",
    "Pemeriksaan tanda-tanda vital",
    "Pemasangan dan perawatan infus",
    "Pemberian obat injeksi",
    "Perawatan luka",
    "Pemasangan kateter",
    "Pengambilan darah",
    "Perawatan personal hygiene pasien",
    "Penggantian linen tempat tidur",
    "Suction",
    "Kontak dengan lingkungan sekitar pasien"
];

// Daftar indikator audit APD

const indikatorAPD = [

    "Menggunakan jenis APD sesuai risiko pajanan",
    "Menggunakan APD dengan cara yang benar",
    "Melakukan kebersihan tangan sebelum memakai APD",
    "Melepas APD dengan teknik yang benar",
    "Melakukan kebersihan tangan setelah melepas APD",
    "Membuang atau mengelola APD sesuai ketentuan",
   
];

const kegiatanAPD = [
    "Pengambilan sampel darah vena",
    "Pemasangan infus",
    "Pemberian injeksi",
    "Perawatan luka",
    "Pemasangan kateter urin",
    "Pemasangan NGT",
    "Suction ETT/trakeostomi",
    "Intubasi pasien",
    "Resusitasi jantung paru",
    "Tindakan operasi",
    "Tindakan persalinan",
    "Penanganan plasenta",
    "Pemasangan dan pelepasan akses HD",
    "Penanganan spesimen darah",
    "Penanganan spesimen sputum",
    "Dekontaminasi instrumen kotor",
    "Pembersihan kamar isolasi",
    "Penanganan tumpahan darah",
    "Pengumpulan linen infeksius",
    "Pengumpulan dan pengangkutan limbah medis",
];



// ==========================================
// NAVIGASI SIDEBAR
// ==========================================
document.addEventListener("DOMContentLoaded", function () {

    auth.onAuthStateChanged(async function (user) {

        if (!user) return;

        const berhasil = await muatDataFirebase();

        tampilkanDashboard();
    
    // Navigasi halaman
    document.querySelectorAll("[data-page]").forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const halaman = this.dataset.page;

            document.querySelectorAll("[data-page]").forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            switch (halaman) {

                case "dashboard":
                    tampilkanDashboard();
                    break;

                case "apd":
                    tampilkanAPD();
                    break;

                case "hand-hygiene":
                    tampilkanHandHygiene();
                    break;

                case "tarik-data":
                    tampilkanTarikData();
                    break;

                case "laporan":
                    tampilkanLaporan();
                    break;

                case "pengaturan":
                    tampilkanPengaturan();
                    break;

            }

        });

    });

    // Toggle sidebar
    const toggleSidebar = document.getElementById("toggleSidebar");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    if (toggleSidebar && sidebar) {

        toggleSidebar.addEventListener("click", function () {
            sidebar.classList.toggle("show");

            if (overlay) {
                overlay.classList.toggle("show");
            }
        });

    }

    if (overlay) {
        overlay.addEventListener("click", function () {
            sidebar.classList.remove("show");
            overlay.classList.remove("show");
        });
    }
        });

});

// ==========================================
// FUNGSI UMUM
// ==========================================

function showDynamicContent() {
    dynamicContent.innerHTML = "";
    window.scrollTo(0, 0);
}

function formatTanggal(tanggal) {

    if (!tanggal) return "-";

    return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

}

// Format tanggal khusus untuk Excel: MM/DD/YYYY
function formatTanggalExcel(tanggal) {

    if (!tanggal) return "-";

    const [tahun, bulan, hari] = String(tanggal)
        .slice(0, 10)
        .split("-");

    if (!tahun || !bulan || !hari) return tanggal;

    return `${bulan}/${hari}/${tahun}`;

}

function pilihanUnit(id = "unit") {

    return `
        <select class="form-select" id="${id}" required>
            <option value="">Pilih Unit</option>

            ${daftarUnit.map(unit => `
                <option value="${unit}">${unit}</option>
            `).join("")}

        </select>
    `;

}

function pilihanPenilaian(name) {

    return `
        <div class="d-flex gap-3 justify-content-center">

            <label>
                <input type="radio" name="${name}" value="Ya" required>
                Ya
            </label>

            <label>
                <input type="radio" name="${name}" value="Tidak">
                Tidak
            </label>

            <label>
                <input type="radio" name="${name}" value="NA">
                NA
            </label>

        </div>
    `;

}


function tampilkanAlert(pesan, jenis = "success") {

    // Tambahkan CSS notifikasi satu kali saja
    if (!document.getElementById("toastStyle")) {
        const style = document.createElement("style");
        style.id = "toastStyle";

        style.textContent = `
            #toastContainer {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 99999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                width: 320px;
                max-width: calc(100vw - 40px);
            }

            .toast-notifikasi {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 14px 16px;
                background: #fff;
                border-radius: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.15);
                border-left: 4px solid;
                animation: toastMasuk 0.3s ease;
                font-size: 14px;
            }

            .toast-notifikasi.success {
                border-color: #198754;
            }

            .toast-notifikasi.warning {
                border-color: #ffc107;
            }

            .toast-notifikasi.danger {
                border-color: #dc3545;
            }

            .toast-notifikasi.info {
                border-color: #0dcaf0;
            }

            .toast-notifikasi .toast-icon {
                font-size: 21px;
                flex-shrink: 0;
            }

            .toast-notifikasi.success .toast-icon {
                color: #198754;
            }

            .toast-notifikasi.warning .toast-icon {
                color: #d39e00;
            }

            .toast-notifikasi.danger .toast-icon {
                color: #dc3545;
            }

            .toast-notifikasi.info .toast-icon {
                color: #0dcaf0;
            }

            .toast-pesan {
                flex: 1;
                color: #333;
            }

            .toast-tutup {
                border: none;
                background: none;
                color: #999;
                font-size: 18px;
                cursor: pointer;
            }

            @keyframes toastMasuk {
                from {
                    opacity: 0;
                    transform: translateX(30px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes toastKeluar {
                to {
                    opacity: 0;
                    transform: translateX(30px);
                }
            }
        `;

        document.head.appendChild(style);
    }

    // Buat container notifikasi
    let container = document.getElementById("toastContainer");

    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        document.body.appendChild(container);
    }

    // Tentukan ikon berdasarkan jenis pesan
    const ikon = {
        success: "bi-check-circle-fill",
        warning: "bi-exclamation-triangle-fill",
        danger: "bi-x-circle-fill",
        info: "bi-info-circle-fill"
    };

    const tipe = ikon[jenis] ? jenis : "info";

    // Buat notifikasi
    const toast = document.createElement("div");
    toast.className = `toast-notifikasi ${tipe}`;
    toast.setAttribute("role", "alert");

    const icon = document.createElement("i");
    icon.className = `bi ${ikon[tipe]} toast-icon`;

    const teks = document.createElement("div");
    teks.className = "toast-pesan";
    teks.textContent = pesan;

    const tombolTutup = document.createElement("button");
    tombolTutup.className = "toast-tutup";
    tombolTutup.innerHTML = "&times;";
    tombolTutup.setAttribute("aria-label", "Tutup");

    toast.append(icon, teks, tombolTutup);
    container.appendChild(toast);

    // Fungsi menutup notifikasi
    function tutupToast() {
        if (!toast.isConnected) return;

        toast.style.animation = "toastKeluar 0.3s ease forwards";

        setTimeout(() => {
            toast.remove();
        }, 300);
    }

    tombolTutup.addEventListener("click", tutupToast);

    // Hilang otomatis setelah 3,5 detik
    setTimeout(tutupToast, 3500);
}



// ==========================================
// DASHBOARD
// ==========================================

function tampilkanDashboard() {

    showDynamicContent();

    const totalAPD = dataAPD.length;
    const totalHH = dataHandHygiene.length;

    const totalPenilaian = totalAPD + totalHH;
    // Gabungkan seluruh aktivitas APD dan Hand Hygiene
    const semuaAktivitas = [
        ...dataAPD.map(item => ({
            tanggal: item.tanggal,
            jenis: "APD",
            unit: item.unit,
            staf: item.staf || item.namaYangDinilai || "-"
        })),

        ...dataHandHygiene.map(item => ({
            tanggal: item.tanggal,
            jenis: "Hand Hygiene",
            unit: item.unit,
            staf: item.staf || "-"
        }))
    ];

    // Urutkan berdasarkan tanggal terbaru
    semuaAktivitas.sort((a, b) => {
        return new Date(b.tanggal) - new Date(a.tanggal);
    });

    // Ambil  aktivitas terbaru
    const aktivitasDashboard = semuaAktivitas.slice(0, 15);

    dynamicContent.innerHTML = `

        <div class="mb-4">

            <h4 class="fw-bold mb-1">
                Dashboard Audit MTHI
            </h4>

            <p class="text-secondary">
                Selamat datang di Sistem Penilaian Audit MTHI.
            </p>

        </div>


        <!-- STATISTIK -->

        <div class="row g-3 mb-4">


            <div class="col-md-6 col-xl-4">

                <div class="card dashboard-card">
                    <div class="card-body">

                        <div class="d-flex justify-content-between">

                            <div>
                                <p class="text-secondary mb-2">
                                    Total Penilaian
                                </p>

                                <h3 class="fw-bold">
                                    ${totalPenilaian}
                                </h3>
                            </div>

                            <i class="bi bi-clipboard-check fs-1 text-success"></i>

                        </div>

                    </div>
                </div>

            </div>


            <div class="col-md-6 col-xl-4">

                <div class="card dashboard-card">
                    <div class="card-body">

                        <div class="d-flex justify-content-between">

                            <div>
                                <p class="text-secondary mb-2">
                                    Audit APD
                                </p>

                                <h3 class="fw-bold">
                                    ${totalAPD}
                                </h3>
                            </div>

                            <i class="bi bi-shield-check fs-1 text-warning"></i>

                        </div>

                    </div>
                </div>

            </div>


            <div class="col-md-6 col-xl-4">

                <div class="card dashboard-card">
                    <div class="card-body">

                        <div class="d-flex justify-content-between">

                            <div>
                                <p class="text-secondary mb-2">
                                    Hand Hygiene
                                </p>

                                <h3 class="fw-bold">
                                    ${totalHH}
                                </h3>
                            </div>

                            <i class="bi bi-droplet fs-1 text-info"></i>

                        </div>

                    </div>
                </div>

            </div>

        </div>

        <!-- AKTIVITAS TERBARU -->

        <div class="card dashboard-card">

            <div class="card-body p-4">

                <h5 class="fw-bold mb-3">
                    Aktivitas Terbaru
                </h5>

                <div class="table-responsive">

                    <table class="table table-hover">

                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Tanggal</th>
                                <th>Jenis Audit</th>
                                <th>Unit</th>
                                <th>Nama yang Dinilai</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${
                                aktivitasDashboard.length === 0
                                ?
                                `<tr>
                                    <td colspan="5" class="text-center text-secondary">
                                        Belum ada aktivitas penilaian.
                                    </td>
                                </tr>`
                                :
                                aktivitasDashboard.map((item, index) => `
                                    <tr>
                                        <td>${index + 1}</td>
                                        <td>${formatTanggal(item.tanggal)}</td>
                                        <td>${item.jenis}</td>
                                        <td>${item.unit || "-"}</td>
                                        <td>${item.staf || "-"}</td>
                                    </tr>
                                `).join("")
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;

}


// ==========================================
// HALAMAN AUDIT APD
// ==========================================

function tampilkanAPD() {
    showDynamicContent();

    dynamicContent.innerHTML = `
        <div class="mb-4">
            <h4 class="fw-bold">Audit Alat Pelindung Diri (APD)</h4>
            <p class="text-secondary">
                Formulir Penilaian APD.
            </p>
        </div>

        <div class="card dashboard-card mb-4">
            <div class="card-body p-4">

                <form id="formAPD">

                    <h6 class="fw-bold mb-3">Identitas Penilaian</h6>

                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label">Tanggal Penilaian</label>
                            <input type="date"
                                class="form-control"
                                id="tanggalAPD"
                                value="${new Date().toLocaleDateString("en-CA")}"
                                required>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Unit</label>
                            ${pilihanUnit("unitAPD")}
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Kegiatan</label>

                            <select class="form-select" id="kegiatanAPD" required>
                                <option value="">Pilih kegiatan</option>

                                ${kegiatanAPD.map(kegiatan => `
                                    <option value="${kegiatan}">
                                        ${kegiatan}
                                    </option>
                                `).join('')}

                            </select>
                        </div>
                    </div>

                    <hr class="my-4">

                
                    <!-- TABEL PENILAIAN -->

                    <h6 class="fw-bold mb-3">
                        Formulir Penilaian APD
                    </h6>

                    <div class="table-responsive">

                        <table class="table table-bordered">

                            <thead>
                                <tr>
                                    <th width="6%">No</th>
                                    <th>Indikator Penilaian</th>
                                    <th class="text-center ">Ya</th>
                                    <th class="text-center">Tidak</th>
                                    <th class="text-center">NA</th>
                                </tr>
                            </thead>

                           
                        <tbody>
                            ${indikatorAPD.map((item, index) => {

                                // Baris pembatas kategori
                                let kategori = "";

                                return `
                                    ${kategori}

                                    <tr>
                                        <td>${index + 1}</td>
                                        <td>${item}</td>

                                        ${["Ya", "Tidak", "NA"].map(nilai => `
                                            <td class="text-center">
                                                <input
                                                    type="radio"
                                                    name="apd_${index}"
                                                    value="${nilai}"
                                                    >
                                            </td>
                                        `).join("")}

                                    </tr>
                                `;

                            }).join("")}
                        </tbody>


                        </table>

                    </div>


                    <div class="d-flex justify-content-end gap-2 mt-4">
                        <button type="reset"
                            class="btn btn-outline-secondary">
                            Reset
                        </button>

                        <button type="submit"
                            class="btn btn-primary">
                            <i class="bi bi-save me-1"></i>
                            Simpan Penilaian
                        </button>
                    </div>

                </form>
            </div>
        </div>
    `;


    // ==========================================
    // RESET FORM
    // ==========================================

    document.getElementById("formAPD")
        .addEventListener("reset", function() {
            setTimeout(renderIndikatorAPD, 0);
        });

    // ==========================================
    // SIMPAN DATA APD
    // ==========================================

    document.getElementById("formAPD").addEventListener("submit", async function(e) {

        e.preventDefault();

        const tanggal = document.getElementById("tanggalAPD").value;
        const unit = document.getElementById("unitAPD").value;
        const kegiatan = document.getElementById("kegiatanAPD").value;

        // Ambil jawaban setiap indikator
        const jawaban = [];

        for (let index = 0; index < indikatorAPD.length; index++) {

            const selected = document.querySelector(
                `input[name="apd_${index}"]:checked`
            );

            // Pastikan semua indikator sudah dijawab
            if (!selected) {
                tampilkanAlert(
                    `Indikator belum diisi.`,
                    "warning"
                );
                return;
            }

            jawaban.push({
                indikator: indikatorAPD[index],
                jawaban: selected.value
            });
        }

        // Siapkan data
        const data = {
            tanggal: tanggal,
            unit: unit,
            kegiatan: kegiatan,
            namaPenilai: "Kasmi",
            jenis: "APD",
            jawaban: jawaban
        };

       // Simpan ke Firebase
try {

    const tombolSimpan = document.querySelector(
        '#formAPD button[type="submit"]'
    );

    tombolSimpan.disabled = true;
    tombolSimpan.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Menyimpan...
    `;

    const hasilSimpan = await db.collection("audit_apd").add({
        ...data,
        dibuatPada: firebase.firestore.FieldValue.serverTimestamp()
    });

    // Masukkan data yang berhasil disimpan ke array
    dataAPD.push({
        id: hasilSimpan.id,
        ...data
    });

    aktivitasTerbaru.push({
        tanggal: tanggal,
        namaPenilai: "Kasmi",
        jenis: "APD",
        unit: unit,
        kegiatan: kegiatan
    });

    tampilkanAPD();

    tampilkanAlert(
        "Penilaian APD berhasil disimpan ke Firebase."
    );

} catch (error) {
    console.error("ERROR FIREBASE APD:", error);
    console.error("Kode error:", error.code);
    console.error("Pesan error:", error.message);

    alert(
        "Gagal menyimpan data APD!\n\n" +
        "Kode: " + (error.code || "Tidak diketahui") +
        "\nPesan: " + (error.message || "Tidak diketahui")
    );

    const tombolSimpan = document.querySelector('#formAPD button[type="submit"]');

    if (tombolSimpan) {
        tombolSimpan.disabled = false;
        tombolSimpan.innerHTML = `<i class="bi bi-save me-1"></i> Simpan Penilaian`;
    }
}

    });

    }


// ==========================================
// HALAMAN HAND HYGIENE
// ==========================================

function tampilkanHandHygiene() {

    showDynamicContent();

    dynamicContent.innerHTML = `

        <div class="mb-4">

            <h4 class="fw-bold">
                Audit Hand Hygiene
            </h4>

            <p class="text-secondary">
                Formulir penilaian kepatuhan kebersihan tangan berdasarkan 5 Moments.
            </p>

        </div>


        <!-- IDENTITAS -->

        <div class="card dashboard-card mb-4">

            <div class="card-body p-4">

                <h6 class="fw-bold mb-3">
                    Identitas Penilaian
                </h6>

                <form id="formHandHygiene">

                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="form-label">
                                Tanggal
                            </label>

                            <input type="date"
                                class="form-control"
                                id="tanggalHH"
                                value="${new Date().toLocaleDateString("en-CA")}"
                                required>

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Unit
                            </label>

                            ${pilihanUnit("unitHH")}

                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Nama yang Dinilai</label>
                            <select class="form-select selectpicker"
                                    id="stafHH"
                                    data-live-search="true"
                                    title="Pilih Nama yang dinilai"
                        
                                    required>
                            </select>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Kegiatan</label>

                            <select class="form-select" id="kegiatanHH" required>
                                <option value="">Pilih kegiatan</option>

                                ${kegiatanHH.map(kegiatan => `
                                    <option value="${kegiatan}">
                                        ${kegiatan}
                                    </option>
                                `).join('')}

                            </select>
                        </div>

                    </div>


                    <hr class="my-4">


                    <!-- CHECKLIST 5 MOMENTS -->

                    <h6 class="fw-bold mb-2">
                        Pilih Moments yang Akan Dinilai
                    </h6>

                    <p class="text-secondary small">
                        Centang moment yang akan dilakukan penilaian.
                    </p>


                    <div class="row g-2 mb-4">

                        ${moments.map((moment, index) => `

                            <div class="col-md-6">

                                <div class="border rounded p-3">

                                    <div class="form-check">

                                        <input
                                            class="form-check-input checkbox-moment"
                                            type="checkbox"
                                            id="moment_${index}"
                                            value="${index}">

                                        <label class="form-check-label fw-semibold"
                                            for="moment_${index}">

                                            ${moment}

                                      

                                        </label>

                                    </div>

                                </div>

                            </div>

                        `).join("")}

                    </div>


                    <hr class="my-4">


                    <!-- TABEL HAND HYGIENE -->

                    <h6 class="fw-bold mb-3">
                        Tabel Penilaian Hand Hygiene
                    </h6>


                    <div class="table-responsive">

                        <table class="table table-bordered" id="tabelHH">
                        <thead>
                            <tr>
                                <th rowspan="2" class="text-center align-middle">No</th>
                                <th rowspan="2" class="align-middle">5 Moments</th>
                                <th colspan="2" class="text-center">Hand Wash (HW)</th>
                                <th colspan="2" class="text-center">Hand Rub (HR)</th>
                                <th rowspan="2" class="text-center align-middle">NA</th>
                            </tr>
                            <tr>
                                <th class="text-center">Sesuai</th>
                                <th class="text-center">Tidak Sesuai</th>
                                <th class="text-center">Sesuai</th>
                                <th class="text-center">Tidak Sesuai</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${moments.map((moment, index) => `
                                <tr id="rowMoment_${index}" class="moment-disabled">
                                    <td class="text-center">${index + 1}</td>
                                    <td><strong>${moment}</strong></td>

                                    ${["Sesuai", "Tidak Sesuai"].map(nilai => `
                                        <td class="text-center">
                                            <input
                                                type="radio"
                                                name="wash_${index}"
                                                value="${nilai}"
                                                disabled>
                                        </td>
                                    `).join("")}

                                    ${["Sesuai", "Tidak Sesuai"].map(nilai => `
                                        <td class="text-center">
                                            <input
                                                type="radio"
                                                name="rub_${index}"
                                                value="${nilai}"
                                                disabled>
                                        </td>
                                    `).join("")}

                                    <td class="text-center">
                                        <input
                                            type="radio"
                                            name="na_${index}"
                                            value="NA"
                                            disabled>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>

                    </div>


                    <!-- TOMBOL -->

                    <div class="d-flex justify-content-end gap-2 mt-4">

                        <button type="reset"
                            class="btn btn-outline-secondary">
                            Reset
                        </button>

                        <button type="submit"
                            class="btn btn-primary">

                            <i class="bi bi-save me-1"></i>
                            Simpan Penilaian

                        </button>

                    </div>

                </form>

            </div>

        </div>


    `;

        // ==========================================
        // DROPDOWN STAF HAND HYGIENE
        // ==========================================

        const unitHH = document.getElementById("unitHH");
        const stafHH = document.getElementById("stafHH");

        unitHH.addEventListener("change", function () {
            const unit = this.value;
            const daftar = daftarStafPerUnit[unit] || [];

            stafHH.innerHTML = "";

            daftar.forEach(nama => {
                const option = document.createElement("option");
                option.value = nama;
                option.textContent = nama;
                stafHH.appendChild(option);
            });

            stafHH.disabled = !unit;

            // Refresh Bootstrap Select
            if (typeof $ !== "undefined") {
                $(stafHH).selectpicker("refresh");
            }
        });


// ==========================================
// CHECKBOX 5 MOMENTS
// ==========================================

document.querySelectorAll(".checkbox-moment").forEach(checkbox => {

    checkbox.addEventListener("change", function () {

        const index = this.value;
        const row = document.getElementById(`rowMoment_${index}`);
        const inputs = row.querySelectorAll("input[type='radio']");

        if (this.checked) {

            row.classList.remove("moment-disabled");

            inputs.forEach(input => {
                input.disabled = false;
            });

        } else {

            row.classList.add("moment-disabled");

            inputs.forEach(input => {
                input.disabled = true;
                input.checked = false;
            });

        }

    });

});


// ==========================================
// PILIH HW, HR, NA
// ==========================================

document.querySelectorAll("#tabelHH input[type='radio']").forEach(radio => {

    radio.addEventListener("change", function () {

        const index = this.name.split("_")[1];

        const wash = document.querySelectorAll(
            `input[name="wash_${index}"]`
        );

        const rub = document.querySelectorAll(
            `input[name="rub_${index}"]`
        );

        const na = document.querySelector(
            `input[name="na_${index}"]`
        );

        if (this.name.startsWith("wash_")) {

            rub.forEach(input => input.checked = false);
            if (na) na.checked = false;

        } else if (this.name.startsWith("rub_")) {

            wash.forEach(input => input.checked = false);
            if (na) na.checked = false;

        } else if (this.name.startsWith("na_")) {

            wash.forEach(input => input.checked = false);
            rub.forEach(input => input.checked = false);

        }

    });

});



    // --------------------------------------
    // RESET FORM HAND HYGIENE
    // --------------------------------------

    document.getElementById("formHandHygiene")
        .addEventListener("reset", function() {

        // Tunggu sampai proses reset bawaan HTML selesai
        setTimeout(() => {

            // Sembunyikan kembali nama staf jika diperlukan
            const staf = document.getElementById("stafHH");

            staf.value = "";
            
            // Kembalikan semua checkbox 5 Moments
            document.querySelectorAll(".checkbox-moment")
                .forEach(checkbox => {
                    checkbox.checked = false;
                });

            // Kembalikan semua baris menjadi disabled
            moments.forEach((moment, index) => {

                const row = document.getElementById(`rowMoment_${index}`);

                row.classList.add("moment-disabled");

                const radios = row.querySelectorAll(
                    "input[type='radio']"
                );

                radios.forEach(radio => {
                    radio.disabled = true;
                    radio.checked = false;
                });

            });

        }, 0);

    });


// ==========================================
// SIMPAN HAND HYGIENE
// ==========================================

document.getElementById("formHandHygiene")
    .addEventListener("submit", async function (e) {

    e.preventDefault();

    const momentDipilih = [];

    const checkboxDipilih = document.querySelectorAll(
        ".checkbox-moment:checked"
    );

    if (checkboxDipilih.length === 0) {

        tampilkanAlert(
            "Silakan pilih minimal satu moment yang akan dinilai.",
            "warning"
        );

        return;
    }

    for (const checkbox of checkboxDipilih) {

        const index = Number(checkbox.value);

        const wash = document.querySelector(
            `input[name="wash_${index}"]:checked`
        );

        const rub = document.querySelector(
            `input[name="rub_${index}"]:checked`
        );

        const na = document.querySelector(
            `input[name="na_${index}"]:checked`
        );

        if (!wash && !rub && !na) {

            tampilkanAlert(
                `Silakan isi HW, HR, atau NA pada Moment ${index + 1}.`,
                "warning"
            );

            return;
        }

        momentDipilih.push({
            moment: moments[index],
            handWash: wash ? wash.value : null,
            handRub: rub ? rub.value : null,
            na: na ? na.value : null
        });

    }

    const tanggal = document.getElementById("tanggalHH").value;
    const unit = document.getElementById("unitHH").value;
    const staf = document.getElementById("stafHH").value;
    const kegiatan = document.getElementById("kegiatanHH").value;

    const data = {
        tanggal,
        unit,
        staf,
        namaPenilai: "Kasmi",
        kegiatan,
        jenis: "Hand Hygiene",
        moments: momentDipilih
    };

    // Simpan ke Firebase
try {

    const tombolSimpan = document.querySelector(
        '#formHandHygiene button[type="submit"]'
    );

    tombolSimpan.disabled = true;
    tombolSimpan.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Menyimpan...
    `;

    const hasilSimpan = await db.collection("audit_hand_hygiene").add({
        ...data,
        dibuatPada: firebase.firestore.FieldValue.serverTimestamp()
    });

    // Masukkan data yang berhasil disimpan ke array
    dataHandHygiene.push({
        id: hasilSimpan.id,
        ...data
    });

    aktivitasTerbaru.push({
        tanggal,
        jenis: "Hand Hygiene",
        unit,
        staf,
        namaPenilai: "Kasmi"
    });

    tampilkanHandHygiene();

    tampilkanAlert(
        "Penilaian Hand Hygiene berhasil disimpan ke Firebase."
    );

} catch (error) {

    console.error("Gagal menyimpan data Hand Hygiene:", error);

    tampilkanAlert(
        "Gagal menyimpan data Hand Hygiene. Periksa koneksi dan pengaturan Firebase.",
        "danger"
    );

    const tombolSimpan = document.querySelector(
        '#formHandHygiene button[type="submit"]'
    );

    if (tombolSimpan) {
        tombolSimpan.disabled = false;
        tombolSimpan.innerHTML = `
            <i class="bi bi-save me-1"></i>
            Simpan Penilaian
        `;
    }

}

});

}


// ==========================================
// HALAMAN TARIK DATA
// ==========================================




function tampilkanTarikData() {

    showDynamicContent();

    dynamicContent.innerHTML = `
        <div class="mb-4">
            <h4 class="fw-bold">Tarik Data Penilaian</h4>
            <p class="text-secondary">
                Menampilkan data formulir audit APD dan Hand Hygiene.
            </p>
        </div>

        <div class="card dashboard-card mb-4">
            <div class="card-body p-4">
                <h6 class="fw-bold mb-3">Filter Data</h6>

                <div class="row g-3">

                    <div class="col-md-4">
                        <label class="form-label">Jenis Audit</label>
                        <select class="form-select" id="filterTarikJenis">
                            <option value="APD">Audit APD</option>
                            <option value="Hand Hygiene">Hand Hygiene</option>
                        </select>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label">Tanggal Mulai</label>
                        <input type="date" class="form-control"
                               id="filterTarikMulai">
                    </div>

                    <div class="col-md-4">
                        <label class="form-label">Tanggal Akhir</label>
                        <input type="date" class="form-control"
                               id="filterTarikAkhir">
                    </div>

                </div>

                <div class="d-flex justify-content-end gap-2 mt-3">

                    <button class="btn btn-outline-secondary"
                            id="resetFilterTarik">
                        <i class="bi bi-arrow-counterclockwise me-1"></i>
                        Reset Filter
                    </button>

                    <button class="btn btn-success"
                            id="exportExcelTarik">
                        <i class="bi bi-file-earmark-excel me-1"></i>
                        Export Excel
                    </button>

                </div>
            </div>
        </div>

        <div class="card dashboard-card">
            <div class="card-body p-4">

                <h5 class="fw-bold mb-3">Data Formulir</h5>

                <div class="table-responsive">
                    <table class="table table-bordered table-hover align-middle">

                        <thead class="table-light" id="theadTarikData"></thead>

                        <tbody id="tabelTarikDataBody"></tbody>

                    </table>
                </div>

                <p class="text-secondary small mb-0"
                   id="jumlahBarisTarik">
                    Menampilkan 0 formulir.
                </p>

            </div>
        </div>
    `;


    // =====================================
    // AMBIL DATA
    // =====================================

    function ambilDataTarik() {

        const jenis = document.getElementById('filterTarikJenis').value;
        const mulai = document.getElementById('filterTarikMulai').value;
        const akhir = document.getElementById('filterTarikAkhir').value;

        let hasil = [];

        if (jenis === 'Semua' || jenis === 'APD') {

            hasil.push(
                ...(Array.isArray(dataAPD) ? dataAPD : []).map(item => ({
                    ...item,
                    jenis: 'APD'
                }))
            );

        }

        if (jenis === 'Semua' || jenis === 'Hand Hygiene') {

            hasil.push(
                ...(Array.isArray(dataHandHygiene) ? dataHandHygiene : []).map(item => ({
                    ...item,
                    jenis: 'Hand Hygiene'
                }))
            );

        }

        return hasil.filter(item => {

            if (mulai && item.tanggal < mulai) return false;

            if (akhir && item.tanggal > akhir) return false;

            return true;

        }).sort((a, b) => {

            return (a.tanggal || '').localeCompare(b.tanggal || '');

        });

    }


    // =====================================
    // HITUNG NILAI APD
    // =====================================

    function hitungNilaiAPD(item) {

        const jawaban = item.jawaban || [];

        const totalPertanyaan = indikatorAPD.length;

        if (totalPertanyaan === 0) return 0;

        const jumlahYa = jawaban.filter(j =>
            j.jawaban === 'Ya'
        ).length;

        return (jumlahYa / totalPertanyaan) * 100;

    }


    // =====================================
    // HITUNG NILAI HAND HYGIENE
    // =====================================

    function hitungNilaiHH(item) {

    const momentDipilih = item.moments || [];

    const opportunity = momentDipilih.length;

    const action = momentDipilih.filter(moment => {

        return moment.handWash === "Sesuai" ||
               moment.handRub === "Sesuai";

    }).length;

    if (opportunity === 0) return 0;

    return (action / opportunity) * 100;

}


// ==========================================
// DETAIL HAND HYGIENE
// ==========================================

function detailFormulirHH(item) {

    return (item.moments || []).map(m => {

        const wash = m.handWash
            ? `Hand Wash: ${m.handWash}`
            : "";

        const rub = m.handRub
            ? `Hand Rub: ${m.handRub}`
            : "";

        return `${m.moment} (${[wash, rub].filter(Boolean).join(", ") || "-"})`;

    }).join(" | ") || "-";

}


    // =====================================
    // TAMPILKAN TABEL
    // =====================================

    function renderTarikData() {

        const data = ambilDataTarik();

        const jenis = document.getElementById('filterTarikJenis').value;

        const thead = document.getElementById('theadTarikData');

        const tbody = document.getElementById('tabelTarikDataBody');

        document.getElementById('jumlahBarisTarik').textContent =
            `Menampilkan ${data.length} formulir.`;
       
        
        // =================================
        // TAMPILAN APD
        // =================================

        if (jenis === 'APD') {

            thead.innerHTML = `
                <tr>
                    <th>No</th>
                    <th>Tanggal</th>
                    <th>Unit</th>
                    <th>Nama Penilai</th>
                    <th>Kegiatan</th>

                </tr>
            `;

            if (!data.length) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center text-secondary py-4">
                            Tidak ada data APD.
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = data.map((item, index) => {

                return `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${formatTanggal(item.tanggal)}</td>
                        <td>${item.unit || '-'}</td>
                        <td>${item.namaPenilai || 'Kasmi'}</td>
                        <td>${item.kegiatan || '-'}</td>
                    </tr>
                `;

            }).join('');

            return;
        }




        // =================================
        // TAMPILAN HAND HYGIENE
        // =================================

        if (jenis === 'Hand Hygiene') {

            thead.innerHTML = `
                <tr>
                    <th>No</th>
                    <th>Tanggal</th>
                    <th>Unit</th>
                    <th>Nama yang Dinilai</th>
                    <th>Nama Penilai</th>
                    <th>Kegiatan</th>
                    <th>Hasil</th>
                </tr>
            `;

            if (!data.length) {

                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center text-secondary py-4">
                            Tidak ada data Hand Hygiene.
                        </td>
                    </tr>
                `;

                return;
            }

            tbody.innerHTML = data.map((item, i) => {

                const hasil = hitungNilaiHH(item);

                return `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${formatTanggal(item.tanggal)}</td>
                        <td>${item.unit || '-'}</td>
                        <td>${item.staf || '-'}</td>
                        <td>${item.namaPenilai || 'Kasmi'}</td>
                        <td>${item.kegiatan || '-'}</td>
                        <td>
                            <span class="fw-bold">
                                ${hasil.toFixed(2)}%
                            </span>
                        </td>
                    </tr>
                `;

            }).join('');

            return;

        }


        // =================================
        // TAMPILAN SEMUA AUDIT
        // =================================

        thead.innerHTML = `
            <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Unit</th>
                <th>Nama yang Dinilai</th>
                <th>Nama Penilai</th>
                <th>Jenis Audit</th>
                <th>Hasil</th>
            </tr>
        `;

        if (!data.length) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-secondary py-4">
                        Tidak ada data formulir.
                    </td>
                </tr>
            `;

            return;
        }

                tbody.innerHTML = data.map((item, i) => {
            const hasil = hitungNilaiHH(item);

            return `
                <tr>
                    <td>${i + 1}</td>
                    <td>${formatTanggal(item.tanggal)}</td>
                    <td>${item.unit || '-'}</td>
                    <td>${item.namaPenilai || 'Kasmi'}</td>
                    <td>${item.staf || '-'}</td>
                    <td>${item.kegiatan || '-'}</td>
                    <td>
                        <span class="fw-bold">
                            ${hasil.toFixed(2)}%
                        </span>
                    </td>
                </tr>
            `;
        }).join('');

        return;

    }


    // =====================================
    // EVENT FILTER
    // =====================================

    document.getElementById('filterTarikJenis')
        .addEventListener('change', renderTarikData);

    document.getElementById('filterTarikMulai')
        .addEventListener('change', renderTarikData);

    document.getElementById('filterTarikAkhir')
        .addEventListener('change', renderTarikData);


    // =====================================
    // RESET FILTER
    // =====================================

    document.getElementById('resetFilterTarik')
        .addEventListener('click', () => {

            document.getElementById('filterTarikJenis').value = 'Semua';

            document.getElementById('filterTarikMulai').value = '';

            document.getElementById('filterTarikAkhir').value = '';

            renderTarikData();

        });


    // =====================================
    // EXPORT EXCEL
    // =====================================


document.getElementById('exportExcelTarik')
    .addEventListener('click', () => {

        if (typeof XLSX === 'undefined') {
            tampilkanAlert(
                'Library Excel belum dimuat. Periksa script XLSX di HTML.',
                'danger'
            );
            return;
        }

        const data = ambilDataTarik();

        if (!data.length) {
            tampilkanAlert(
                'Tidak ada data untuk diekspor.',
                'warning'
            );
            return;
        }

        const jenis = document.getElementById('filterTarikJenis').value;

        // =================================
        // EXPORT APD
        // =================================

        if (jenis === 'APD' || jenis === 'Semua') {

            const dataAPDExport = data.filter(item =>
                item.jenis === 'APD'
            );

            if (dataAPDExport.length) {

                const headers = [
                    'Tanggal',
                    'Unit',
                    'Nama Penilai',
                    'Kegiatan'
                ];

                indikatorAPD.forEach((indikator, index) => {
                    headers.push(
                        `Pertanyaan ${index + 1}`,
                        `Jawaban ${index + 1}`
                    );
                });

                const rows = dataAPDExport.map(item => {

                    const jawabanItem = Array.isArray(item.jawaban)
                        ? item.jawaban
                        : [];

                    const row = [
                        formatTanggalExcel(item.tanggal),
                        item.unit || '-',
                        item.namaPenilai || '-',
                        item.kegiatan || '-'
                    ];

                    indikatorAPD.forEach(indikator => {

                        const jawaban = jawabanItem.find(j =>
                            j.indikator === indikator
                        );

                        row.push(
                            indikator,
                            jawaban ? jawaban.jawaban : '-'
                        );

                    });

                    return row;
                });

                const worksheet = XLSX.utils.aoa_to_sheet([
                    headers,
                    ...rows
                ]);

                aturStyleExcel(worksheet, headers);

                const workbook = XLSX.utils.book_new();

                XLSX.utils.book_append_sheet(
                    workbook,
                    worksheet,
                    'Data APD'
                );

                XLSX.writeFile(
                    workbook,
                    `Data_Audit_APD_${new Date().toISOString().slice(0, 10)}.xlsx`
                );
            }
        }

        if (jenis === 'APD') return;

        // =================================
        // EXPORT HAND HYGIENE
        // =================================

    if (jenis === 'Hand Hygiene' || jenis === 'Semua') {

        const dataHHExport = data.filter(item =>
            item.jenis === 'Hand Hygiene'
        );

        if (dataHHExport.length) {

            // Ambil hanya moment yang sudah memiliki jawaban
            const ambilMomentTerisi = (item) => {

                return (item.moments || []).filter(m => {

                    return (
                        m.handWash === 'Sesuai' ||
                        m.handWash === 'Tidak Sesuai' ||
                        m.handRub === 'Sesuai' ||
                        m.handRub === 'Tidak Sesuai' ||
                        m.na === 'NA'
                    );

                });

            };

            // Cari jumlah moment terbanyak dari seluruh data
            const maxMoment = Math.max(
                ...dataHHExport.map(item =>
                    ambilMomentTerisi(item).length
                )
            );

            // Header Excel
            const headers = [
                'Tanggal',
                'Nama Penilai',
                'Unit',
                'Nama yang Dinilai',
                'Kegiatan'
            ];

            // Header moment dibuat secara dinamis
            for (let i = 1; i <= maxMoment; i++) {

                headers.push(
                    `Moment ${i}`,
                    `Jawaban ${i}`,
                    `Nilai ${i}`
                );

            }

            // Isi data Excel
            const rows = dataHHExport.map(item => {

                const row = [
                    formatTanggalExcel(item.tanggal),
                    item.namaPenilai || 'Kasmi',
                    item.unit || '-',
                    item.staf || '-',
                    item.kegiatan || '-'
                ];

                const momentTerisi = ambilMomentTerisi(item);

                momentTerisi.forEach(m => {

                    let jawaban = '';
                    let nilai = '';

                    if (m.na === 'NA') {

                        jawaban = '-';
                        nilai = 'NA';

                    } else if (
                        m.handWash === 'Sesuai' ||
                        m.handWash === 'Tidak Sesuai'
                    ) {

                        jawaban = 'Hand Wash';
                        nilai = m.handWash;

                    } else if (
                        m.handRub === 'Sesuai' ||
                        m.handRub === 'Tidak Sesuai'
                    ) {

                        jawaban = 'Hand Rub';
                        nilai = m.handRub;

                    }

                    row.push(
                        m.moment || '-',
                        jawaban,
                        nilai
                    );

                });

                // Tambahkan kolom kosong jika jumlah moment lebih sedikit
                const sisaMoment = maxMoment - momentTerisi.length;

                for (let i = 0; i < sisaMoment; i++) {
                    row.push('', '', '');
                }

                return row;

            });

            // Buat worksheet
            const worksheet = XLSX.utils.aoa_to_sheet([
                headers,
                ...rows
            ]);

            // Atur lebar kolom
            worksheet['!cols'] = headers.map((header, index) => {

                if (index === 0) return { wch: 15 };
                if (index === 1) return { wch: 20 };
                if (index === 2) return { wch: 20 };
                if (index === 3) return { wch: 25 };
                if (index === 4) return { wch: 20 };

                if (header.startsWith('Moment')) return { wch: 30 };
                if (header.startsWith('Jawaban')) return { wch: 15 };
                if (header.startsWith('Nilai')) return { wch: 20 };

                return { wch: 15 };

            });

            aturStyleExcel(worksheet, headers);

            // Buat workbook
            const workbook = XLSX.utils.book_new();

            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                'Data Hand Hygiene'
            );

            // Download Excel
            XLSX.writeFile(
                workbook,
                `Data_Hand_Hygiene_${new Date().toISOString().slice(0, 10)}.xlsx`
            );

        }

        if (jenis === 'Hand Hygiene') return;

    }
        // =================================
        // EXPORT SEMUA AUDIT
        // =================================

        if (jenis === 'Semua') {
            tampilkanAlert(
                'Data APD dan Hand Hygiene berhasil diproses secara terpisah.',
                'info'
            );
        }

    });



    // =====================================
    // STYLE EXCEL
    // =====================================

    function aturStyleExcel(worksheet, headers) {

        headers.forEach((header, index) => {

            const cell = XLSX.utils.encode_cell({
                r: 0,
                c: index
            });

            if (!worksheet[cell]) return;

            worksheet[cell].s = {

                font: {
                    bold: true,
                    color: { rgb: '000000' }
                },

                alignment: {
                    horizontal: 'center',
                    vertical: 'center',
                    wrapText: true
                },

                fill: {
                    fgColor: { rgb: 'D9EAF7' }
                },

                border: {
                    top: { style: 'thin', color: { rgb: '000000' } },
                    bottom: { style: 'thin', color: { rgb: '000000' } },
                    left: { style: 'thin', color: { rgb: '000000' } },
                    right: { style: 'thin', color: { rgb: '000000' } }
                }

            };

        });

        worksheet['!rows'] = [
            { hpt: 30 }
        ];

        worksheet['!cols'] = headers.map((header, index) => {

            if (index === 0) return { wch: 15 };

            if (index === 1) return { wch: 20 };

            if (header.startsWith('Pertanyaan')) return { wch: 40 };

            if (header.startsWith('Moment')) return { wch: 25 };

            return { wch: 20 };

        });

        const lastColumn = XLSX.utils.encode_col(headers.length - 1);

        const lastRow = worksheet['!ref']
            ? XLSX.utils.decode_range(worksheet['!ref']).e.r + 1
            : 1;

        worksheet['!autofilter'] = {
            ref: `A1:${lastColumn}${lastRow}`
        };

    }


    // =====================================
    // TAMPILKAN DATA AWAL
    // =====================================

    renderTarikData();

}




// ==========================================
// HALAMAN LAPORAN PENILAIAN APD & HH
// ==========================================

function tampilkanLaporan() {

    showDynamicContent();

    dynamicContent.innerHTML = `
        <div class="mb-4">
            <h4 class="fw-bold">Laporan Penilaian</h4>
            <p class="text-secondary">
                Rekapitulasi hasil audit APD dan Hand Hygiene.
            </p>
        </div>

        <div class="card dashboard-card mb-4">
            <div class="card-body p-4">

                <h6 class="fw-bold mb-3">Filter Laporan</h6>

                <div class="row g-3">

                    <div class="col-md-4">
                        <label class="form-label">Jenis Laporan</label>
                        <select class="form-select" id="filterJenisLaporan">
                            <option value="unitAPD">Laporan Unit-APD</option>
                            <option value="unitHH">Laporan Unit-HH</option>
                            <option value="pertanyaan">Laporan Pertanyaan</option>
                        </select>
                    </div>


                    <div class="col-md-4">
                        <label class="form-label">Tanggal Mulai</label>
                        <input type="date" class="form-control"
                            id="filterMulai">
                    </div>

                    <div class="col-md-4">
                        <label class="form-label">Tanggal Akhir</label>
                        <input type="date" class="form-control"
                            id="filterAkhir">
                    </div>

                </div>

                <div class="d-flex justify-content-end gap-2 mt-3">

                    <button class="btn btn-outline-secondary"
                        id="resetFilter">
                        Reset Filter
                    </button>

                    <button class="btn btn-success"
                        id="exportExcel">
                        <i class="bi bi-file-earmark-excel me-1"></i>
                        Export Excel
                    </button>

                </div>

            </div>
        </div>

        <div class="card dashboard-card">
            <div class="card-body p-4">

                <h6 class="fw-bold mb-3"
                    id="judulTabelLaporan">
                    Rekap Unit
                </h6>

                <div class="table-responsive">
                    <table class="table table-bordered table-hover
                        table-striped align-middle text-center">

                        <thead class="table-light"
                            id="headerLaporan">
                        </thead>

                        <tbody id="tabelLaporan">
                        </tbody>

                    </table>
                </div>

            </div>
        </div>
    `;

    renderTabelLaporan();

    document.getElementById("filterJenisLaporan")
        .addEventListener("change", renderTabelLaporan);

    document.getElementById("filterMulai")
        .addEventListener("change", renderTabelLaporan);

    document.getElementById("filterAkhir")
        .addEventListener("change", renderTabelLaporan);

    document.getElementById("resetFilter")
        .addEventListener("click", function() {

            document.getElementById("filterJenisLaporan").value = "unitAPD";
            document.getElementById("filterMulai").value = "";
            document.getElementById("filterAkhir").value = "";

            renderTabelLaporan();
        });

    document.getElementById("exportExcel")
        .addEventListener("click", exportLaporanExcel);
}


// ==========================================
// NORMALISASI JAWABAN
// ==========================================

function normalisasiJawaban(nilai) {

    const jawaban = String(nilai || "").trim().toLowerCase();

    if (jawaban === "ya" || jawaban === "sesuai") {
        return "sesuai";
    }

    if (
        jawaban === "tidak" ||
        jawaban === "tidak sesuai"
    ) {
        return "tidakSesuai";
    }

    if (jawaban === "na" || jawaban === "n/a") {
        return "na";
    }

    return null;
}


// ==========================================
// AMBIL SEMUA DATA APD DAN HH
// ==========================================

function ambilSemuaDataLaporan() {

    const dataAPDList = (dataAPD || []).map(item => ({
        ...item,
        jenisPenilaian: "APD"
    }));

    const dataHHList = (dataHandHygiene || []).map(item => ({
        ...item,
        jenisPenilaian: "HH"
    }));

    return [
        ...dataAPDList,
        ...dataHHList
    ];
}


// ==========================================
// FILTER DATA LAPORAN
// ==========================================

function ambilDataLaporanFilter() {

    const mulai = document.getElementById("filterMulai").value;
    const akhir = document.getElementById("filterAkhir").value;

    return ambilSemuaDataLaporan().filter(item => {

        if (mulai && item.tanggal < mulai) {
            return false;
        }

        if (akhir && item.tanggal > akhir) {
            return false;
        }

        return true;
    });
}


// ==========================================
// HITUNG JAWABAN APD
// ==========================================

function hitungJawabanAPD(item) {

    const hasil = {
        jumlahKriteria: 0,
        sesuai: 0,
        tidakSesuai: 0,
        na: 0
    };

    (item.jawaban || []).forEach(jawaban => {

        hasil.jumlahKriteria++;

        const status = normalisasiJawaban(jawaban.jawaban);

        if (status) {
            hasil[status]++;
        }

    });

    return hasil;
}


// ==========================================
// HITUNG JAWABAN HH
// ==========================================

function hitungJawabanHH(item) {

    const hasil = {
        jumlahKriteria: 0,
        sesuai: 0,
        tidakSesuai: 0,
        na: 0
    };

    (item.moments || []).forEach(moment => {

        // Setiap moment yang dipilih dihitung satu kriteria.
        // Hand Wash atau Hand Rub hanya dihitung jika diisi.

        const handWash = moment.handWash;
        const handRub = moment.handRub;

        const nilai = handWash || handRub;

        if (!nilai) return;

        hasil.jumlahKriteria++;

        const status = normalisasiJawaban(nilai);

        if (status) {
            hasil[status]++;
        }

    });

    return hasil;
}


// ==========================================
// HITUNG HASIL PERSENTASE
// ==========================================

function hitungPersentase(sesuai, jumlahKriteria) {

    if (jumlahKriteria === 0) {
        return 0;
    }

    return (sesuai / jumlahKriteria) * 100;
}


// ==========================================
// REKAP UNIT
// ==========================================

// ==========================================
// REKAP UNIT APD
// ==========================================

function hitungRekapUnitAPD(data) {

    return data
        .filter(item => item.jenisPenilaian === "APD")
        .map(item => {

            const hasil = hitungJawabanAPD(item);

            return {
                tanggal: item.tanggal || "",
                unit: item.unit || "",
                jumlahKriteria: hasil.jumlahKriteria,
                sesuai: hasil.sesuai,
                tidakSesuai: hasil.tidakSesuai,
                na: hasil.na,
                hasil: hitungPersentase(
                    hasil.sesuai,
                    hasil.jumlahKriteria
                )
            };
        });
}


// ==========================================
// REKAP UNIT HAND HYGIENE
// ==========================================

function hitungRekapUnitHH(data) {

    return data
        .filter(item => item.jenisPenilaian === "HH")
        .map(item => {

            const hasil = {
                hwSesuai: 0,
                hwTidak: 0,
                hrSesuai: 0,
                hrTidak: 0,
                na: 0
            };

            (item.moments || []).forEach(moment => {

                // HAND WASH
                if (moment.handWash) {

                    const statusHW = normalisasiJawaban(
                        moment.handWash
                    );

                    if (statusHW === "sesuai") {
                        hasil.hwSesuai++;
                    } else if (statusHW === "tidakSesuai") {
                        hasil.hwTidak++;
                    }

                }

                // HAND RUB
                if (moment.handRub) {

                    const statusHR = normalisasiJawaban(
                        moment.handRub
                    );

                    if (statusHR === "sesuai") {
                        hasil.hrSesuai++;
                    } else if (statusHR === "tidakSesuai") {
                        hasil.hrTidak++;
                    }

                }

                // NA BERSAMA
                const statusNA = normalisasiJawaban(moment.na);
                const statusHWLegacy = normalisasiJawaban(moment.handWash);
                const statusHRLegacy = normalisasiJawaban(moment.handRub);

                if (
                    statusNA === "na" ||
                    statusHWLegacy === "na" ||
                    statusHRLegacy === "na"
                ) {
                    hasil.na++;
                }

            });

            const jumlahSesuai =
                hasil.hwSesuai + hasil.hrSesuai;

            const jumlahPenilaian =
                hasil.hwSesuai +
                hasil.hwTidak +
                hasil.hrSesuai +
                hasil.hrTidak +
                hasil.na;

            return {
                tanggal: item.tanggal || "",
                unit: item.unit || "",
                ...hasil,

                hasil: hitungPersentase(
                    jumlahSesuai,
                    jumlahPenilaian
                )
            };

        });

}


// ==========================================
// REKAP PERTANYAAN APD
// ==========================================

function hitungRekapPertanyaanAPD(data) {

    const rekap = {};

    (indikatorAPD || []).forEach(indikator => {

        rekap[indikator] = {
            pertanyaan: indikator,
            jenisPenilaian: "APD",
            jumlahKriteria: 0,
            sesuai: 0,
            tidakSesuai: 0,
            na: 0
        };

    });

    data.filter(item => item.jenisPenilaian === "APD")
        .forEach(item => {

            (item.jawaban || []).forEach(jawaban => {

                const nama = jawaban.indikator;

                if (!rekap[nama]) {

                    rekap[nama] = {
                        pertanyaan: nama,
                        jenisPenilaian: "APD",
                        jumlahKriteria: 0,
                        sesuai: 0,
                        tidakSesuai: 0,
                        na: 0
                    };

                }

                rekap[nama].jumlahKriteria++;

                const status = normalisasiJawaban(jawaban.jawaban);

                if (status) {
                    rekap[nama][status]++;
                }

            });

        });

    return Object.values(rekap).map(item => ({
        ...item,
        hasil: hitungPersentase(
            item.sesuai,
            item.jumlahKriteria
        )
    }));
}



// ==========================================
// REKAP PERTANYAAN HH
// ==========================================

function hitungRekapPertanyaanHH(data) {

    const rekap = {};

    data.filter(item => item.jenisPenilaian === "HH")
        .forEach(item => {

            (item.moments || []).forEach(moment => {

                const nama = moment.moment;

                if (!nama) return;

                const nilai = moment.handWash || moment.handRub;

                if (!nilai) return;

                if (!rekap[nama]) {

                    rekap[nama] = {
                        pertanyaan: nama,
                        jenisPenilaian: "HH",
                        jumlahKriteria: 0,
                        sesuai: 0,
                        tidakSesuai: 0,
                        na: 0
                    };

                }

                rekap[nama].jumlahKriteria++;

                const status = normalisasiJawaban(nilai);

                if (status) {
                    rekap[nama][status]++;
                }

            });

        });

    return Object.values(rekap).map(item => ({
        ...item,
        hasil: hitungPersentase(
            item.sesuai,
            item.jumlahKriteria
        )
    }));
}


// ==========================================
// GABUNG REKAP PERTANYAAN
// ==========================================

function hitungRekapPertanyaan(data) {

    return [
        ...hitungRekapPertanyaanAPD(data),
        ...hitungRekapPertanyaanHH(data)
    ];
}


// ==========================================
// TAMPILKAN TABEL LAPORAN
// ==========================================

// ==========================================
// TAMPILKAN TABEL LAPORAN
// ==========================================

function renderTabelLaporan() {

    const data = ambilDataLaporanFilter();

    const jenis = document.getElementById(
        "filterJenisLaporan"
    ).value;

    const header = document.getElementById("headerLaporan");
    const tabel = document.getElementById("tabelLaporan");
    const judul = document.getElementById("judulTabelLaporan");

    // ======================================
    // REKAP UNIT APD
    // ======================================

    if (jenis === "unitAPD") {

        judul.textContent = "Rekap Unit APD";

        header.innerHTML = `
            <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Unit</th>
                <th>Sesuai</th>
                <th>Tidak Sesuai</th>
                <th>NA</th>
                <th>Hasil</th>
            </tr>
        `;

        const hasil = hitungRekapUnitAPD(data);

        if (hasil.length === 0) {
            tabel.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-muted py-4">
                        Belum ada data penilaian APD.
                    </td>
                </tr>
            `;
            return;
        }

        tabel.innerHTML = hasil.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.tanggal}</td>
                <td>${item.unit}</td>
                <td>${item.sesuai}</td>
                <td>${item.tidakSesuai}</td>
                <td>${item.na}</td>
                <td class="fw-bold">
                    ${item.hasil.toFixed(2)}%
                </td>
            </tr>
        `).join("");

    }

    // ======================================
    // REKAP UNIT HH
    // ======================================

 else if (jenis === "unitHH") {

    judul.textContent = "Rekap Unit Hand Hygiene";

    header.innerHTML = `
        <tr>
            <th>No</th>
            <th>Tanggal</th>
            <th>Unit</th>
            <th>HW Sesuai</th>
            <th>HW Tidak</th>
            <th>HR Sesuai</th>
            <th>HR Tidak</th>
            <th>NA</th>
            <th>Hasil</th>
        </tr>
    `;

    const hasil = hitungRekapUnitHH(data);

    if (hasil.length === 0) {

        tabel.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-muted py-4">
                    Belum ada data penilaian Hand Hygiene.
                </td>
            </tr>
        `;

        return;
    }

    tabel.innerHTML = hasil.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.tanggal}</td>
            <td>${item.unit}</td>
            <td>${item.hwSesuai}</td>
            <td>${item.hwTidak}</td>
            <td>${item.hrSesuai}</td>
            <td>${item.hrTidak}</td>
            <td>${item.na}</td>
            <td class="fw-bold">
                ${item.hasil.toFixed(2)}%
            </td>
        </tr>
    `).join("");

}

    // ======================================
    // REKAP PERTANYAAN
    // ======================================

    else {

        judul.textContent = "Rekap Pertanyaan";

        header.innerHTML = `
            <tr>
                <th>No</th>
                <th>Jenis Penilaian</th>
                <th>Pertanyaan / Kriteria</th>
                <th>Jumlah Penilaian</th>
                <th>Sesuai</th>
                <th>Tidak Sesuai</th>
                <th>NA</th>
                <th>Hasil</th>
            </tr>
        `;

        const hasil = hitungRekapPertanyaan(data);

        if (hasil.length === 0) {
            tabel.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-muted py-4">
                        Belum ada data penilaian.
                    </td>
                </tr>
            `;
            return;
        }

        tabel.innerHTML = hasil.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <span class="badge ${
                        item.jenisPenilaian === "APD"
                            ? "bg-primary"
                            : "bg-success"
                    }">
                        ${item.jenisPenilaian}
                    </span>
                </td>
                <td class="text-start">${item.pertanyaan}</td>
                <td>${item.jumlahKriteria}</td>
                <td>${item.sesuai}</td>
                <td>${item.tidakSesuai}</td>
                <td>${item.na}</td>
                <td class="fw-bold">
                    ${item.hasil.toFixed(2)}%
                </td>
            </tr>
        `).join("");

    }

}


// ==========================================
// EXPORT EXCEL
// ==========================================

// ==========================================
// EXPORT LAPORAN EXCEL
// ==========================================

function exportLaporanExcel() {

    if (typeof XLSX === "undefined") {
        tampilkanAlert(
            "Library Excel belum dimuat.",
            "warning"
        );
        return;
    }

    const jenis = document.getElementById(
        "filterJenisLaporan"
    ).value;

    const data = ambilDataLaporanFilter();

    let dataExcel = [];
    let namaSheet = "";
    let namaFile = "";

    // ======================================
    // EXPORT REKAP UNIT APD
    // ======================================

    if (jenis === "unitAPD") {

        dataExcel = hitungRekapUnitAPD(data).map((item, index) => ({

            "No": index + 1,
            "Tanggal": formatTanggalExcel(item.tanggal),
            "Unit": item.unit,
            "Sesuai": item.sesuai,
            "Tidak Sesuai": item.tidakSesuai,
            "NA": item.na,
            "Hasil": item.hasil.toFixed(2) + "%"

        }));

        namaSheet = "Rekap Unit APD";
        namaFile = "Laporan_Rekap_Unit_APD.xlsx";

    }

    // ======================================
    // EXPORT REKAP UNIT HH
    // ======================================

    else if (jenis === "unitHH") {

        dataExcel = hitungRekapUnitHH(data).map((item, index) => ({

            "No": index + 1,
            "Tanggal": formatTanggalExcel(item.tanggal),
            "Unit": item.unit,

            "HW Sesuai": item.hwSesuai,
            "HW Tidak": item.hwTidak,
            "HW NA": item.hwNA,

            "HR Sesuai": item.hrSesuai,
            "HR Tidak": item.hrTidak,
            "HR NA": item.hrNA,

            "Hasil": item.hasil.toFixed(2) + "%"

        }));

        namaSheet = "Rekap Unit HH";
        namaFile = "Laporan_Rekap_Unit_HH.xlsx";

    }

    // ======================================
    // EXPORT REKAP PERTANYAAN
    // ======================================

    else {

        dataExcel = hitungRekapPertanyaan(data).map((item, index) => ({

            "No": index + 1,
            "Jenis Penilaian": item.jenisPenilaian,
            "Pertanyaan/Kriteria": item.pertanyaan,
            "Jumlah Penilaian": item.jumlahKriteria,
            "Sesuai": item.sesuai,
            "Tidak Sesuai": item.tidakSesuai,
            "NA": item.na,
            "Hasil": item.hasil.toFixed(2) + "%"

        }));

        namaSheet = "Rekap Pertanyaan";
        namaFile = "Laporan_Rekap_Pertanyaan.xlsx";

    }

    // ======================================
    // CEK DATA
    // ======================================

    if (dataExcel.length === 0) {

        tampilkanAlert(
            "Tidak ada data untuk diexport.",
            "warning"
        );

        return;
    }

    // ======================================
    // BUAT WORKBOOK
    // ======================================

    const worksheet = XLSX.utils.json_to_sheet(dataExcel);

    const workbook = XLSX.utils.book_new();

    worksheet["!cols"] = dataExcel.length > 0
        ? Object.keys(dataExcel[0]).map(header => ({
            wch: header.length < 15 ? 15 : header.length + 5
        }))
        : [];

    worksheet["!autofilter"] = {
        ref: worksheet["!ref"]
    };

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        namaSheet
    );

    XLSX.writeFile(
        workbook,
        namaFile
    );

    tampilkanAlert("Laporan berhasil diexport.");

}






// ==========================================
// HALAMAN PENGATURAN
// ==========================================

function tampilkanPengaturan() {

    showDynamicContent();

    dynamicContent.innerHTML = `

        <div class="mb-4">

            <h4 class="fw-bold">
                Maintenance
            </h4>

            <p class="text-secondary">
                Pemeliharaan sistem audit staf.
            </p>

        </div>


        <div class="card dashboard-card">

            <div class="card-body p-4">

              

            </div>

        </div>

    `;

}
