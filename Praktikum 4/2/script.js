// f. Tulis komentar pada setiap fungsi untuk menjelaskan fungsinya. 
$(document).ready(function(){

    /* =================================
     * b. Minimal 5 Metode jQuery
     * c. Minimal 2 Event Handler (click, hover, change)
     * d. Minimal 1 Efek Animasi
     * ================================= */

    // 1. Event Handler: click() - Mengubah teks 
    $("#ubah-nama").click(function(){
        // Metode: text() - Mengubah konten teks di dalam elemen [cite: 101, 8]
        $("#nama").text("AJIB SETIAWAN (Telah diubah!)"); 
        console.log("Nama berhasil diubah.");
    });

    // 2. Event Handler: click() - Mengubah gaya (style) 
    $("#sorot-nim").click(function(){
        // Metode: css() - Mengubah properti CSS elemen [cite: 101, 9]
        $("#nim").css("color", "red");
        $("#nim").css("font-weight", "bold");
        console.log("Warna NIM diubah.");
    });
    
    // 3. Event Handler: click() - Menampilkan/Menyembunyikan 
    $("#tampilkan-info").click(function(){
        // Metode: toggle() - Menampilkan jika tersembunyi, dan menyembunyikan jika terlihat (dengan efek slide) [cite: 101, 9, 44]
        $("#info-tambahan").slideToggle(500); 
        console.log("Info tambahan di-toggle.");
    });
    
    // 4. Efek Animasi & Event Handler: click() [cite: 104, 102]
    $("#animasi-judul").click(function(){
        // Metode: animate() - Mengubah properti CSS secara bertahap (animasi) [cite: 101, 94]
        // Efek animasi: Memperbesar dan mengecilkan judul
        $("#judul-profil").animate({
            'font-size': '36px',
            'opacity': '0.7'
        }, 500, function(){
            // Callback: Kembali ke ukuran semula setelah animasi pertama selesai
            $(this).animate({
                'font-size': '28px',
                'opacity': '1'
            }, 500);
        });
        console.log("Judul dianimasikan.");
    });

    // 5. Event Handler: click() - Mengganti konten HTML 
    $("#ganti-html").click(function(){
        // Metode: html() - Mengubah konten HTML (termasuk tag) di dalam elemen [cite: 101]
        $("#jurusan").html("<span class='highlight'>Sistem Informasi</span> (Telah diubah!)"); 
        console.log("Jurusan diubah dengan html().");
    });
    
    // 6. Event Handler: hover() - Memberikan feedback visual saat kursor berada di atas elemen [cite: 102, 37]
    $("#status-display").hover(
        function() {
            // Metode: css() - Saat kursor masuk (mouseenter) [cite: 9]
            $(this).css("background-color", "#fff3cd").text("Anda sedang mengarahkan kursor di sini!");
        }, 
        function() {
            // Metode: css() - Saat kursor keluar (mouseleave) [cite: 9]
            $(this).css("background-color", "white").text("Arahkan kursor ke sini (hover)");
        }
    );
    
    // 7. Event Handler: change() - Memperbarui status/quote secara real-time dari input [cite: 102, 37]
    $("#input-status").change(function(){
        var newStatus = $(this).val();
        // Metode: text() - Mengambil nilai dari input dan menampilkannya [cite: 8]
        if (newStatus) {
            $("#hobi-status").text("Quote/Status: " + newStatus);
        } else {
            $("#hobi-status").text("Quote/Status: [Tidak ada status]");
        }
        console.log("Status diubah menggunakan event change().");
    });

});