// Tahun di footer selalu tahun berjalan.
document.getElementById("tahun").textContent = new Date().getFullYear();

// Bagian halaman muncul pelan saat masuk layar.
// Kelas js ditambah dari sini, jadi tanpa JS isi tetap tampil semua.
document.documentElement.classList.add("js");
const pengamat = new IntersectionObserver(
  (entri) => {
    for (const e of entri) {
      if (e.isIntersecting) {
        e.target.classList.add("tampil");
        pengamat.unobserve(e.target);
      }
    }
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".hero, section").forEach((el) => pengamat.observe(el));
