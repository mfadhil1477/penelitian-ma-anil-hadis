const BASE_URL = "https://sheetdb.io/api/v1/05oc6xnvsq1hc";

async function cariHadis() {
  const id = document.getElementById("idHadis").value.trim();
  if (!id) {
    alert("Masukkan ID Hadis");
    return;
  }

  const hasilDiv = document.getElementById("hasil");
  hasilDiv.innerHTML = "Memuat data...";

  try {
    const res = await fetch(`${BASE_URL}/search?id_hadis=${id}`);
    const data = await res.json();

    if (data.length === 0) {
      hasilDiv.innerHTML = "Hadis tidak ditemukan.";
      return;
    }

    tampilkanHadis(data[0]);
  } catch (err) {
    hasilDiv.innerHTML = "Terjadi kesalahan.";
    console.error(err);
  }
}

function tampilkanHadis(h) {
  document.getElementById("hasil").innerHTML = `
    <div class="card">
      <div class="section">
        <h3>Identitas Hadis</h3>
        <p><b>Sumber:</b> ${h.kitab} No. ${h.nomor_hadis}</p>
        <p><b>Rawi Sahabat:</b> ${h.rawi_sahabat}</p>
      </div>

      <div class="section">
        <h3>Sanad</h3>
        <p>${h.sanad}</p>
      </div>

      <div class="section">
        <h3>Matan Hadis</h3>
        <p class="arab">${h.teks_arab}</p>
        <p>${h.terjemah}</p>
      </div>

      <div class="section">
        <h3>Tema</h3>
        <p>${h.tema}</p>
      </div>

      <div class="section">
        <h3>Lafaz Kunci</h3>
        <p>${h.lafaz_kunci}</p>
      </div>

      <div class="section">
        <h3>Analisis Lughawi</h3>
        <p>${h.analisis_lughawi}</p>
      </div>

      <div class="section">
        <h3>Analisis Kontekstual</h3>
        <p>${h.analisis_kontekstual}</p>
      </div>

      <div class="section">
        <h3>Analisis Tematika</h3>
        <p>${h.analisis_tematika}</p>
      </div>

      <div class="section">
        <h3>Ma'anil Hadis</h3>
        <p>${h.maanil_hadis}</p>
      </div>

      <div class="section">
        <h3>Implikasi Hukum</h3>
        <p>${h.implikasi_hukum}</p>
      </div>

      <div class="section">
        <h3>Relevansi Kekinian</h3>
        <p>${h.relevansi_kekinian}</p>
      </div>

      <div class="section">
      <h3>Referensi Pendukung</h3>
      <p>${h.referensi_pendukung}</p>
      </div>
    </div>
  `;
}
