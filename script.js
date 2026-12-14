function hitungBMI() {

    // Mengambil data dari formulir
    const usia = Number(document.getElementById("usia").value);
    const bulan = Number(document.getElementById("bulan").value);
    const gender = document.getElementById("gender").value;
    const berat = Number(document.getElementById("berat").value);
    const tinggi = Number(document.getElementById("tinggi").value);

    // Mengambil tempat untuk menampilkan hasil
    const nilai = document.getElementById("nilai");
    const kategori = document.getElementById("kategori");
    const pesan = document.getElementById("pesan");
    const catatan = document.getElementById("catatan");

    // Memeriksa data
    if (
        !Number.isInteger(usia) ||
        !Number.isInteger(bulan) ||
        usia < 0 || usia > 120 ||
        bulan < 0 || bulan > 11 ||
        !gender ||
        berat <= 0 || berat > 500 ||
        tinggi <= 0 || tinggi > 250
    ) {
        alert("Periksa kembali semua data yang dimasukkan!");
        return;
    }

    const usiaTotal = usia + bulan / 12;

    // Menampilkan data pengguna
    document.getElementById("hasilUsia").innerHTML =
        usia + " th " + bulan + " bln";

    document.getElementById("hasilBerat").innerHTML =
        berat + " kg";

    document.getElementById("hasilTinggi").innerHTML =
        tinggi + " cm";

    // Penilaian bayi di bawah 2 tahun
    if (usiaTotal < 2) {

        nilai.innerHTML = "--";
        kategori.innerHTML = "Penilaian pertumbuhan bayi";

        pesan.innerHTML =
            "Untuk usia di bawah 2 tahun, penilaian menggunakan berat badan menurut panjang badan, bukan kategori BMI dewasa.";

        catatan.innerHTML =
            "Gunakan standar pertumbuhan WHO dan konsultasikan hasil pengukuran dengan tenaga kesehatan.";

        return;
    }

    // Menghitung BMI
    const tinggiMeter = tinggi / 100;
    const bmi = berat / (tinggiMeter * tinggiMeter);

    nilai.innerHTML = bmi.toFixed(1);

    // Penilaian anak dan remaja
    if (usiaTotal < 20) {

        kategori.innerHTML = "BMI berdasarkan usia";

        pesan.innerHTML =
            "Angka BMI berhasil dihitung. Kategorinya belum ditentukan karena anak dan remaja membutuhkan perbandingan dengan kurva BMI menurut usia dan jenis kelamin.";

        catatan.innerHTML =
            "Silakan gunakan standar pertumbuhan WHO BMI-for-age untuk penilaian lebih lanjut. Jangan gunakan batas kategori BMI dewasa.";

        return;
    }

    // Kategori BMI untuk orang dewasa
    if (bmi < 18.5) {

        kategori.innerHTML = "Di bawah rentang normal";

        pesan.innerHTML =
            "Hasil BMI berada di bawah rentang normal dewasa.";

        catatan.innerHTML =
            "BMI bukan diagnosis. Konsultasikan kondisi kesehatan jika memiliki kekhawatiran.";

    } else if (bmi < 25) {

        kategori.innerHTML = "Rentang normal";

        pesan.innerHTML =
            "Hasil BMI berada dalam rentang normal dewasa.";

        catatan.innerHTML =
            "Tetap perhatikan pola makan, aktivitas fisik, dan kesehatan secara keseluruhan.";

    } else if (bmi < 30) {

        kategori.innerHTML = "Berat badan berlebih";

        pesan.innerHTML =
            "Hasil BMI berada pada kategori berat badan berlebih menurut klasifikasi dewasa.";

        catatan.innerHTML =
            "BMI merupakan alat skrining dan perlu dilihat bersama faktor kesehatan lainnya.";

    } else {

        kategori.innerHTML = "Obesitas";

        pesan.innerHTML =
            "Hasil BMI berada pada kategori obesitas menurut klasifikasi dewasa.";

        catatan.innerHTML =
            "Pertimbangkan pemeriksaan dan konsultasi dengan tenaga kesehatan.";
    }
}

// Fungsi menghapus data
function resetBMI() {

    document.getElementById("usia").value = "";
    document.getElementById("bulan").value = "0";
    document.getElementById("gender").value = "";
    document.getElementById("berat").value = "";
    document.getElementById("tinggi").value = "";

    document.getElementById("nilai").innerHTML = "--";

    document.getElementById("kategori").innerHTML =
        "Hasil BMI";

    document.getElementById("pesan").innerHTML =
        "Hasil perhitungan akan ditampilkan di sini.";

    document.getElementById("hasilUsia").innerHTML = "--";
    document.getElementById("hasilBerat").innerHTML = "--";
    document.getElementById("hasilTinggi").innerHTML = "--";

    document.getElementById("catatan").innerHTML =
        "BMI merupakan alat skrining, bukan diagnosis medis.";
}
