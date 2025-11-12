function ubahWarnaJudul() {
    const judul = document.getElementById('judul-biodata');
    if (judul.style.color === 'red') {
        judul.style.color = '#1e88e5'; 
    } else {
        judul.style.color = 'red';
    }    
    judul.textContent = "Biodata";
}

function tampilkanPesanBaru() {
    const pesanAksiElements = document.getElementsByClassName('pesan-aksi');
    if (pesanAksiElements.length < 5) {
        const container = document.getElementById('pesan-baru-container');
        const pesanBaru = document.createElement('p');
        pesanBaru.className = 'pesan-aksi'; 
        pesanBaru.textContent = `Praktikum ke-${pesanAksiElements.length + 1} ditambahkan!`;
        container.appendChild(pesanBaru);
    }
    for (let i = 0; i < pesanAksiElements.length; i++) {
        pesanAksiElements[i].style.backgroundColor = '#e3f2fd'; 
        pesanAksiElements[i].style.padding = '5px';
        pesanAksiElements[i].style.borderLeft = '3px solid #1e88e5';
    }
}

function ubahNamaElemenTag() {
    const pElements = document.getElementsByTagName('p');
    for (let i = 0; i < pElements.length; i++) {
        pElements[i].style.color = 'purple'; 
        pElements[i].style.fontWeight = 'bold';
    }
}

function ubahNilaiInputNama() {
    const inputNama = document.getElementsByName('inputNama');
        if (inputNama.length > 0) {
        inputNama[0].value = 'SEMANGAT BELAJAR JAVASCRIPT';
        inputNama[0].style.border = '2px solid green';
    }
}

function ubahSemuaElemenSekaligus() {
    const targetElements = document.querySelectorAll('.judul, .pesan-aksi');
    
    targetElements.forEach(element => {
        element.style.backgroundColor = '#ffcdd2'; 
        element.style.border = '1px solid #d32f2f'; 
        element.style.padding = '5px';
    });    
    alert('Semua elemen akan diubah sekaligus!');
}