// controller.js
import users from "./data.js";

// Fungsi untuk menampilkan data
const index = () => {
    const dataHTML = users.map((user, index) => {
        return `
            <div class="user-item">
                <h3>Data ${index + 1}</h3>
                <p>Nama: ${user.nama}</p>
                <p>Umur: ${user.umur}</p>
                <p>Alamat: ${user.alamat}</p>
                <p>Email: ${user.email}</p>
            </div>
        `;
    }).join('');
    document.getElementById("dataList").innerHTML = dataHTML;
}

// Fungsi untuk menambahkan data
const store = (user) => {
    users.push(user);
    index();
}

// Fungsi untuk menghapus data berdasarkan index
const destroy = (index) => {
    if (index >= 0 && index < users.length) {
        users.splice(index, 1);
        index();
    }
}

export { index, store, destroy };