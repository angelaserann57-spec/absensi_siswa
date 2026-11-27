
/* ============================================
   SISTEM INFORMASI AKADEMIK ABSENSI SISWA
   JAVASCRIPT
============================================ */


/* ============================================
   1. PENYIMPANAN DATA
============================================ */

// Mengambil data siswa dari localStorage
let siswa = JSON.parse(localStorage.getItem("dataSiswa")) || [

    {
        nis: "001",
        nama: "Angel",
        kelas: "X RPL",
        jk: "Perempuan"
    },

    {
        nis: "002",
        nama: "Budi",
        kelas: "XI TKJ",
        jk: "Laki-laki"
    },

    {
        nis: "003",
        nama: "Sinta",
        kelas: "XII MM",
        jk: "Perempuan"
    },

    {
        nis: "004",
        nama: "Andi",
        kelas: "X RPL",
        jk: "Laki-laki"
    },

    {
        nis: "005",
        nama: "Rina",
        kelas: "XI AKL",
        jk: "Perempuan"
    }

];

// Mengambil data absensi
let absensi = JSON.parse(localStorage.getItem("dataAbsensi")) || [];


// ============================================
// 2. FUNGSI TANGGAL
// ============================================

function tanggalLokal() {

    let sekarang = new Date();

    let tahun = sekarang.getFullYear();

    let bulan = String(sekarang.getMonth() + 1).padStart(2, "0");

    let hari = String(sekarang.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;

}

let tanggalHariIni = tanggalLokal();


// ============================================
// 3. FUNGSI MENYIMPAN DATA
// ============================================

function simpanData() {

    localStorage.setItem(
        "dataSiswa",
        JSON.stringify(siswa)
    );

    localStorage.setItem(
        "dataAbsensi",
        JSON.stringify(absensi)
    );

}


// ============================================
// 4. FUNGSI KEAMANAN TAMPILAN DATA
// ============================================

function aman(teks) {

    return String(teks).replace(/[&<>"']/g, function(huruf) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[huruf];

    });

}


// ============================================
// 5. HALAMAN LOGIN
// ============================================

// Akun untuk percobaan
const usernameBenar = "admin";
const passwordBenar = "12345";

const formLogin = document.getElementById("formLogin");

const halamanLogin = document.getElementById("halamanLogin");

const aplikasi = document.getElementById("aplikasi");


// Proses Login
formLogin.addEventListener("submit", function(e) {

    e.preventDefault();

    let username = document.getElementById("username").value.trim();

    let password = document.getElementById("password").value;

    let pesan = document.getElementById("pesanLogin");


    if (
        username === usernameBenar &&
        password === passwordBenar
    ) {

        // Menyembunyikan halaman login
        halamanLogin.style.display = "none";

        // Menampilkan dashboard
        aplikasi.hidden = false;

        pesan.textContent = "";

        // Mengosongkan form login
        formLogin.reset();

        // Memperbarui dashboard
        updateDashboard();

        // Menampilkan halaman dashboard
        bukaHalaman(
            "dashboard",
            document.querySelector(".sidebar nav a")
        );

        alert("Login berhasil! Selamat datang di Sistem Absensi Siswa.");

    } else {

        pesan.textContent =
            "Username atau password yang Anda masukkan salah!";

    }

});


// ============================================
// 6. FUNGSI LOGOUT
// ============================================

function logout() {

    let konfirmasi = confirm(
        "Apakah Anda yakin ingin keluar dari sistem?"
    );

    if (konfirmasi) {

        // Menyembunyikan dashboard
        aplikasi.hidden = true;

        // Menampilkan halaman login
        halamanLogin.style.display = "flex";

        // Mengosongkan form
        formLogin.reset();

        document.getElementById("pesanLogin").textContent = "";

        alert("Anda berhasil keluar dari sistem.");

    }

}


// ============================================
// 7. MENAMPILKAN TANGGAL
// ============================================

document.getElementById("tanggal").textContent =

    new Date().toLocaleDateString("id-ID", {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    });


// Mengisi tanggal absensi dan laporan
document.getElementById("tanggalAbsensi").value = tanggalHariIni;

document.getElementById("tanggalLaporan").value = tanggalHariIni;


// ============================================
// 8. FUNGSI MEMBUKA MENU HALAMAN
// ============================================

function bukaHalaman(nama, elemen) {

    // Menyembunyikan semua halaman
    document.querySelectorAll(".halaman").forEach(function(halaman) {

        halaman.hidden = true;

    });


    // Menampilkan halaman yang dipilih
    document.getElementById(nama).hidden = false;


    // Mengubah judul halaman
    document.getElementById("judulHalaman").textContent =

        nama.charAt(0).toUpperCase() + nama.slice(1);


    // Mengubah warna menu aktif
    document.querySelectorAll(".sidebar nav a").forEach(function(link) {

        link.classList.remove("active");

    });

    if (elemen) {

        elemen.classList.add("active");

    }


    // Memperbarui tampilan berdasarkan menu
    if (nama === "dashboard") {

        updateDashboard();

    }

    if (nama === "siswa") {

        tampilkanSiswa();

    }

    if (nama === "absensi") {

        tampilkanAbsensi();

    }

    if (nama === "laporan") {

        tampilkanLaporan();

    }

}


// ============================================
// 9. MENAMBAHKAN DATA SISWA
// ============================================

document.getElementById("formSiswa").addEventListener("submit", function(e) {

    e.preventDefault();


    // Mengambil nilai input
    let nis = document.getElementById("nis").value.trim();

    let nama = document.getElementById("nama").value.trim();

    let kelas = document.getElementById("kelas").value;

    let jk = document.getElementById("jenisKelamin").value;


    // Memeriksa NIS
    if (siswa.some(s => s.nis === nis)) {

        alert("NIS sudah terdaftar!");

        return;

    }


    // Menambahkan data siswa
    siswa.push({

        nis: nis,
        nama: nama,
        kelas: kelas,
        jk: jk

    });


    // Menyimpan data
    simpanData();


    alert("Data siswa berhasil ditambahkan!");


    // Mengosongkan form
    this.reset();


    // Memperbarui tabel dan dashboard
    tampilkanSiswa();

    updateDashboard();

});


// ============================================
// 10. MENAMPILKAN DATA SISWA
// ============================================

function tampilkanSiswa() {

    let tabel = document.getElementById("tabelSiswa");

    let cari = document.getElementById("cariSiswa").value.toLowerCase();

    tabel.innerHTML = "";


    // Mencari siswa
    let hasil = siswa.filter(function(s) {

        return s.nama.toLowerCase().includes(cari) ||

            s.nis.toLowerCase().includes(cari);

    });


    // Menampilkan data
    hasil.forEach(function(s, index) {

        tabel.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${aman(s.nis)}</td>

                <td>${aman(s.nama)}</td>

                <td>${aman(s.kelas)}</td>

                <td>${aman(s.jk)}</td>

                <td>

                    <button
                        class="btn-hapus"
                        onclick="hapusSiswa('${encodeURIComponent(s.nis)}')">

                        Hapus

                    </button>

                </td>

            </tr>

        `;

    });


    if (hasil.length === 0) {

        tabel.innerHTML = `

            <tr>

                <td colspan="6">

                    Data siswa tidak ditemukan.

                </td>

            </tr>

        `;

    }

}


// ============================================
// 11. MENGHAPUS DATA SISWA
// ============================================

function hapusSiswa(nis) {

    nis = decodeURIComponent(nis);


    let konfirmasi = confirm(

        "Apakah Anda yakin ingin menghapus data siswa ini?"

    );


    if (konfirmasi) {

        // Menghapus data siswa
        siswa = siswa.filter(function(s) {

            return s.nis !== nis;

        });


        // Menghapus riwayat absensi siswa tersebut
        absensi = absensi.filter(function(a) {

            return a.nis !== nis;

        });


        // Menyimpan perubahan
        simpanData();


        // Memperbarui tampilan
        tampilkanSiswa();

        updateDashboard();


        alert("Data siswa berhasil dihapus!");

    }

}


// ============================================
// 12. MENAMPILKAN FORM ABSENSI
// ============================================

function tampilkanAbsensi() {

    let tabel = document.getElementById("tabelAbsensi");

    let kelas = document.getElementById("filterKelas").value;

    let tanggal = document.getElementById("tanggalAbsensi").value;


    tabel.innerHTML = "";


    // Memilih siswa berdasarkan kelas
    let hasil = siswa.filter(function(s) {

        return kelas === "" || s.kelas === kelas;

    });


    // Menampilkan daftar siswa
    hasil.forEach(function(s, index) {

        // Memeriksa data absensi sebelumnya
        let dataLama = absensi.find(function(a) {

            return a.nis === s.nis && a.tanggal === tanggal;

        });


        let status = dataLama ? dataLama.status : "Hadir";


        tabel.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${aman(s.nis)}</td>

                <td>${aman(s.nama)}</td>

                <td>${aman(s.kelas)}</td>

                <td>

                    <select
                        class="pilihan-status"
                        data-nis="${aman(s.nis)}">

                        <option value="Hadir" ${status === "Hadir" ? "selected" : ""}>
                            Hadir
                        </option>

                        <option value="Sakit" ${status === "Sakit" ? "selected" : ""}>
                            Sakit
                        </option>

                        <option value="Izin" ${status === "Izin" ? "selected" : ""}>
                            Izin
                        </option>

                        <option value="Alpha" ${status === "Alpha" ? "selected" : ""}>
                            Alpha
                        </option>

                    </select>

                </td>

            </tr>

        `;

    });


    if (hasil.length === 0) {

        tabel.innerHTML = `

            <tr>

                <td colspan="5">

                    Belum ada data siswa.

                </td>

            </tr>

        `;

    }

}


// ============================================
// 13. MENYIMPAN DATA ABSENSI
// ============================================

function simpanAbsensi() {

    let tanggal = document.getElementById("tanggalAbsensi").value;


    if (!tanggal) {

        alert("Silakan pilih tanggal absensi!");

        return;

    }


    let pilihan = document.querySelectorAll(".pilihan-status");


    if (pilihan.length === 0) {

        alert("Tidak ada data siswa untuk diabsen!");

        return;

    }


    // Menyimpan setiap status siswa
    pilihan.forEach(function(pilih) {

        let nis = pilih.dataset.nis;

        let status = pilih.value;


        // Mencari data absensi lama
        let dataLama = absensi.find(function(a) {

            return a.nis === nis && a.tanggal === tanggal;

        });


        if (dataLama) {

            // Memperbarui data
            dataLama.status = status;

        } else {

            // Menambahkan data baru
            absensi.push({

                nis: nis,
                tanggal: tanggal,
                status: status

            });

        }

    });


    // Menyimpan ke localStorage
    simpanData();


    alert("Data absensi berhasil disimpan!");


    // Memperbarui dashboard
    updateDashboard();

}


// ============================================
// 14. MENAMPILKAN LAPORAN ABSENSI
// ============================================

function tampilkanLaporan() {

    let tabel = document.getElementById("tabelLaporan");

    let tanggal = document.getElementById("tanggalLaporan").value;

    let kelas = document.getElementById("kelasLaporan").value;


    tabel.innerHTML = "";


    // Memilih data sesuai tanggal dan kelas
    let hasil = absensi.filter(function(a) {

        let dataSiswa = siswa.find(function(s) {

            return s.nis === a.nis;

        });


        return a.tanggal === tanggal &&

            dataSiswa &&

            (kelas === "" || dataSiswa.kelas === kelas);

    });


    // Menampilkan laporan
    hasil.forEach(function(a, index) {

        let dataSiswa = siswa.find(function(s) {

            return s.nis === a.nis;

        });


        tabel.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${aman(dataSiswa.nis)}</td>

                <td>${aman(dataSiswa.nama)}</td>

                <td>${aman(dataSiswa.kelas)}</td>

                <td>${aman(a.tanggal)}</td>

                <td class="status">${aman(a.status)}</td>

            </tr>

        `;

    });


    if (hasil.length === 0) {

        tabel.innerHTML = `

            <tr>

                <td colspan="6">

                    Belum ada laporan absensi pada tanggal ini.

                </td>

            </tr>

        `;

    }

}


// ============================================
// 15. MEMPERBARUI DASHBOARD
// ============================================

function updateDashboard() {

    // Mengambil data absensi hari ini
    let dataHariIni = absensi.filter(function(a) {

        return a.tanggal === tanggalLokal() &&

            siswa.some(s => s.nis === a.nis);

    });


    // Total seluruh siswa
    document.getElementById("totalSiswa").textContent =

        siswa.length;


    // Jumlah siswa hadir
    document.getElementById("totalHadir").textContent =

        dataHariIni.filter(a => a.status === "Hadir").length;


    // Jumlah siswa sakit
    document.getElementById("totalSakit").textContent =

        dataHariIni.filter(a => a.status === "Sakit").length;


    // Jumlah siswa izin
    document.getElementById("totalIzin").textContent =

        dataHariIni.filter(a => a.status === "Izin").length;


    // Jumlah siswa alpha
    document.getElementById("totalAlpha").textContent =

        dataHariIni.filter(a => a.status === "Alpha").length;

}


// ============================================
// 16. EVENT PERUBAHAN TANGGAL DAN KELAS
// ============================================

// Jika tanggal absensi berubah
document.getElementById("tanggalAbsensi").addEventListener(

    "change",

    tampilkanAbsensi

);


// Jika tanggal laporan berubah
document.getElementById("tanggalLaporan").addEventListener(

    "change",

    tampilkanLaporan

);


// Jika kelas laporan berubah
document.getElementById("kelasLaporan").addEventListener(

    "change",

    tampilkanLaporan

);


// ============================================
// 17. INISIALISASI SISTEM
// ============================================

// Menyimpan data awal
simpanData();

// Menampilkan data siswa
tampilkanSiswa();

// Menampilkan form absensi
tampilkanAbsensi();

// Menampilkan laporan
tampilkanLaporan();

// Memperbarui dashboard
updateDashboard();


// Pesan sistem
console.log(
    "Sistem Informasi Akademik Absensi Siswa berhasil dijalankan."
);
