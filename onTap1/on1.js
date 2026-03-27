// ================== DATA ==================
let songs = JSON.parse(localStorage.getItem("songs")) || []; // lấy
let editId = null;

// ================== TRUY XUẤT ==================
const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const songTable = document.getElementById("songTable");
const searchInput = document.getElementById("search");

// ================== THÊM / SỬA ==================
function addSong(e) {
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();

    if (!title || !artist) {
        alert("Không được để trống");
        return;
    }

    // ====== CẬP NHẬT ======
    if (editId !== null) {
        let index = songs.findIndex(s => s.id === editId);

        songs[index].name = title;
        songs[index].singer = artist;

        editId = null;
        formTitle.innerText = "🎵 Thêm bài hát";
        submitBtn.innerText = "Thêm";
    }
    // ====== THÊM ======
    else {
        const newSong = {
            id: songs.length ? songs[songs.length - 1].id + 1 : 1,
            name: title,
            singer: artist,
        };

        songs.push(newSong);
    }

    localStorage.setItem("songs", JSON.stringify(songs)); // lưu

    // reset form
    titleInput.value = "";
    artistInput.value = "";

    // 👉 focus lại ô đầu sau khi thêm/sửa
    titleInput.focus();

    renderSong();
}

// ================== SỬA ==================
function editSong(id) {
    let song = songs.find(s => s.id === id);

    // đổ dữ liệu
    titleInput.value = song.name;
    artistInput.value = song.singer;

    // 👉 focus + bôi đen
    titleInput.focus();
    titleInput.select();

    formTitle.innerText = "Sửa bài hát";
    submitBtn.innerText = "Cập nhật";

    editId = id;
}

// ================== HIỂN THỊ ==================
function renderSong(data = songs) {
    //giấy trắng
    songTable.innerHTML = "";

    if (data.length === 0) {
        songTable.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    Chưa có bài hát nào
                </td>
            </tr>
        `;
        return;
    }

    data.forEach((song) => {
        songTable.innerHTML += `
            <tr>
                <td>${song.id}</td>
                <td>${song.name}</td>
                <td>${song.singer}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sửa</button>
                    <button onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// ================== XOÁ ==================
function deleteSong(id) {
    if (confirm("Bạn có chắc muốn xóa bài hát này?")) {
        songs = songs.filter(song => song.id !== id);
        localStorage.setItem("songs", JSON.stringify(songs));
        renderSong(songs);
    }
}

// ================== TÌM KIẾM ==================
function searchSong() {
    let keyword = searchInput.value.toLowerCase();

    let filteredSongs = songs.filter((song) =>
        song.name.toLowerCase().includes(keyword) 
    );

    renderSong(filteredSongs);
}

// ================== LOAD ==================
renderSong();