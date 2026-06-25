const apiUrl = "http://localhost:3000/articles";

const form = document.getElementById("formArtikel");
const judul = document.getElementById("judul");
const isi = document.getElementById("isi");
const listArtikel = document.getElementById("listArtikel");

let editId = null;

async function tampilkanArtikel() {

  const response = await fetch(apiUrl);
  const data = await response.json();

  if (data.length === 0) {

    listArtikel.innerHTML = `
      <div class="artikel-card">
        <h3>Belum Ada Artikel</h3>
        <p>Artikel yang disimpan akan tampil di sini.</p>
      </div>
    `;

    return;
  }

  listArtikel.innerHTML = "";

  data.forEach((item) => {

    const div = document.createElement("div");

    div.classList.add("artikel-card");

    div.innerHTML = `
      <h3>${item.title}</h3>

      <p>${item.content}</p>

      <div style="margin-top:15px; display:flex; gap:10px;">

        <button onclick="editArtikel(${item.id}, '${item.title}', '${item.content}')">
          Edit
        </button>

        <button onclick="hapusArtikel(${item.id})">
          Hapus
        </button>

      </div>
    `;

    listArtikel.appendChild(div);

  });

}
form.addEventListener("submit", async function(e) {

  e.preventDefault();

  if (
    judul.value.trim() === "" ||
    isi.value.trim() === ""
  ) {
    alert("Judul dan isi tidak boleh kosong!");
    return;
  }

  if (editId === null) {

    await fetch(apiUrl, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: judul.value,
        content: isi.value
      })

    });

    alert("Artikel berhasil ditambahkan");

  } else {

    await fetch(`${apiUrl}/${editId}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: judul.value,
        content: isi.value
      })

    });

    alert("Artikel berhasil diupdate");

    editId = null;

    document.querySelector("#formArtikel button")
      .textContent = "Simpan";
  }

  form.reset();

  tampilkanArtikel();

});

function editArtikel(id, title, content) {

  editId = id;

  judul.value = title;

  isi.value = content;

  document.querySelector("#formArtikel button")
    .textContent = "Update Artikel";

}

async function hapusArtikel(id) {

  if (confirm("Yakin mau hapus artikel ini?")) {

    await fetch(`${apiUrl}/${id}`, {
      method: "DELETE"
    });

    tampilkanArtikel();

  }

}

tampilkanArtikel();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(() => console.log('Service Worker berhasil'))
      .catch(err => console.log(err));
  });
}