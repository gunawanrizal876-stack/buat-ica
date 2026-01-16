<script>
    // 1. PIN Rahasia
    const PIN = "1234"; 
    const START = new Date("2024-02-14"); // Ganti tanggal jadian kalian

    function checkPin() {
        if(document.getElementById('pinField').value === PIN) {
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('main-app').style.display = 'block';
            document.getElementById('mySong').play(); // Putar musik
        } else {
            alert("PIN Salah, Rizal!");
        }
    }

    // 2. Fungsi Ganti Lagu (Untuk Playlist)
    function changeMusic(fileName, songTitle) {
        const audio = document.getElementById('mySong');
        const source = document.getElementById('music-source');
        source.src = fileName;
        audio.load();
        audio.play();
        alert("Sekarang memutar: " + songTitle);
    }
</script>
