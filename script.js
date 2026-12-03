document.addEventListener("DOMContentLoaded", () => {
    // Elemen Langkah (Step)
    const step1 = document.getElementById("step-1");
    const step2 = document.getElementById("step-2");
    const step3Malas = document.getElementById("step-3-malas");
    const step4Alasan = document.getElementById("step-4-alasan");
    const stepEnd = document.getElementById("step-end");

    // Elemen Teks & Input
    const endMessage = document.getElementById("end-message");
    const inputAlasan = document.getElementById("input-alasan");

    // Fungsi pembantu untuk berpindah tampilan
    function showStep(stepToShow) {
        const allSteps = [step1, step2, step3Malas, step4Alasan, stepEnd];
        allSteps.forEach(step => step.classList.add("hidden"));
        stepToShow.classList.remove("hidden");
    }

    // Fungsi menampilkan pesan akhir (End)
    function finishFlow(message) {
        endMessage.textContent = message;
        showStep(stepEnd);
    }

    // --- Event Listeners ---

    // 1. Jawaban "Apakah hari ini Jumat?"
    document.getElementById("btn-jumat-tidak").addEventListener("click", () => {
        finishFlow("Tunggu sampai hari Jumat.");
    });

    document.getElementById("btn-jumat-ya").addEventListener("click", () => {
        showStep(step2);
    });

    // 2. Jawaban "Ayo pergi ke masjid"
    document.getElementById("btn-lets-go").addEventListener("click", () => {
        finishFlow("Selamat beribadah!");
    });

    document.getElementById("btn-malas").addEventListener("click", () => {
        showStep(step3Malas);
    });

    // 3. Opsi saat memilih "Malas"
    document.getElementById("btn-maps").addEventListener("click", () => {
        // Membuka tab baru dan langsung mengarahkan ke pencarian masjid terdekat di Google Maps
        const mapsUrl = "https://www.google.com/maps/search/masjid+terdekat/";
        window.open(mapsUrl, "_blank");
        finishFlow("Mengarahkan ke Google Maps untuk mencari masjid terdekat. Selamat beribadah!");
    });

    document.getElementById("btn-halangan").addEventListener("click", () => {
        inputAlasan.value = ""; // Bersihkan input sebelumnya
        showStep(step4Alasan);
    });

    // 4. Kirim Alasan Halangan
    document.getElementById("btn-kirim-alasan").addEventListener("click", () => {
        const alasan = inputAlasan.value.trim();
        if (alasan === "") {
            alert("Silakan isi alasan halangan terlebih dahulu.");
            return;
        }
        finishFlow("Semoga Jumat depan bisa.");
    });

    // Tombol Reset untuk mengulang dari awal
    document.getElementById("btn-reset").addEventListener("click", () => {
        showStep(step1);
    });
});