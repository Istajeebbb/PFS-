// Menjalankan script setelah seluruh dokumen siap
$(document).ready(function(){

  // 1️⃣ Event handler click() untuk mengubah warna latar belakang
  $("#ubahWarna").click(function(){
    $("body").css("background-color", "#d9f7f2"); // Metode css()
    $("#judul").css("color", "#00796b");
  });

  // 2️⃣ Event handler hover() untuk menampilkan efek pada nama
  $("#nama").hover(
    function(){
      $(this).css("color", "#e91e63"); // Saat mouse masuk
    },
    function(){
      $(this).css("color", "black"); // Saat mouse keluar
    }
  );

  // 3️⃣ Menampilkan biodata tambahan menggunakan html() dan slideDown()
  $("#tampilkanBio").click(function(){
    if($("#bio").length === 0){
      $(".profil").append("<p id='bio'><b>Hobi:</b> Desain & Pemrograman Web</p>");
      $("#bio").hide().slideDown(800); // Efek transisi slideDown()
    } else {
      $("#bio").fadeToggle(600); // Efek animasi fadeToggle()
    }
  });

  // 4️⃣ Menyembunyikan atau menampilkan foto menggunakan toggle()
  $("#sembunyikanFoto").click(function(){
    $("#foto").toggle(700); // Metode toggle()
  });

  // 5️⃣ Efek animasi saat halaman dibuka
  $("#judul").hide().fadeIn(1200); // Metode fadeIn()
});
