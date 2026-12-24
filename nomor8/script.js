const hargaRumah = {
    ALAMANDA: 120000000,
    MAWAR: 130000000
};

const form = document.getElementById("form");
const hasil = document.getElementById("hasil");
const jadwal = document.getElementById("jadwal");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const jenis = document.getElementById("jenis").value;
    const lama = Number(document.getElementById("lama").value);
    const harga = hargaRumah[jenis];
    const uangMuka = harga * 0.20;
    const sisa = harga - uangMuka;
    const angsuran = sisa / lama;

    document.getElementById("h_jenis").textContent = jenis;
    document.getElementById("h_harga").textContent = harga;
    document.getElementById("h_muka").textContent = uangMuka;
    document.getElementById("h_sisa").textContent = sisa;
    document.getElementById("h_lama").textContent = lama;
    document.getElementById("h_angsuran").textContent = Math.round(angsuran);

    jadwal.replaceChildren();
    for (let bulan = 1; bulan <= lama; bulan++) {
        const row = jadwal.insertRow();
        const sisaBulan = Math.max(0, Math.round(sisa - angsuran * bulan));
        [bulan, Math.round(angsuran), sisaBulan].forEach((nilai) => {
            row.insertCell().textContent = nilai;
        });
    }
    hasil.hidden = false;
});

form.addEventListener("reset", () => {
    hasil.hidden = true;
    jadwal.replaceChildren();
});
