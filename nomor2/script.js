// Persentase tunjangan anak sebesar 10% dari gaji per anak
const CHILD_ALLOWANCE_RATE = 0.1;
// Maksimal jumlah anak yang mendapatkan tunjangan
const MAX_CHILD_LIMIT = 3;

const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Mengambil nilai input dan mengubahnya menjadi angka
    const workingHour = Number(document.getElementById("jam").value);
    const wage = Number(document.getElementById("upah").value);
    const child = Number(document.getElementById("anak").value);

    const salary = workingHour * wage;
    document.getElementById("gaji").value = salary.toFixed(2);
    const total = hitungTunjanganAnak(salary, child);
    document.getElementById("totalgaji").value = total.toFixed(2);
});

// Fungsi untuk menghitung tunjangan anak
function hitungTunjanganAnak(gaji, jumlahAnak) {
    // Membatasi jumlah anak penerima tunjangan maksimal 3 anak
    const anakDitanggung = Math.min(jumlahAnak, MAX_CHILD_LIMIT);
    // Menghitung tunjangan berdasarkan gaji dan jumlah anak
    const allowance = gaji * CHILD_ALLOWANCE_RATE * anakDitanggung;
    // Menampilkan hasil tunjangan anak
    document.getElementById("tunjangan").value = allowance.toFixed(2);
    // Menghitung total gaji ditambah tunjangan
    return gaji + allowance;
}