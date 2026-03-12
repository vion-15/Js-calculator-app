const angka = document.querySelectorAll(".angka");
const display = document.getElementById("displayDefault");
const operasi = document.querySelectorAll(".operasi");
const hasil = document.getElementById("hasil");
const reset = document.getElementById("reset");


angka.forEach(nomer => {
    nomer.addEventListener('click', function() {
        display.value += this.textContent;
    });
});

operasi.forEach(hitung => {
    hitung.addEventListener("click", (e) => {
        display.value += e.target.textContent;
    });
});

hasil.addEventListener("click", () => {
    const pisah = display.value.match(/(?<!\d)-?\d+|[+*/-]/g);
    pisah.forEach((item) => {
        console.log(item)
    })
    // console.log(pisah);
    for(let i = 0; i < pisah.length; i++){

        if(pisah[i] === "*" || pisah[i] === "/"){
            let kiri = Number(pisah[i-1]);
            let kanan = Number(pisah[i+1]);
            let hasil;

            if(pisah[i] === "*"){
                hasil = kiri * kanan;
            }
            if(pisah[i] === "/"){
                hasil = kiri / kanan;
            }

            console.log(pisah.splice(i - 1, 3, hasil));

            i = 0;
        }
        
        if(pisah[i] === "+"){
            let kiri = Number(pisah[i-1]);
            let kanan = Number(pisah[i+1]);
            display.value = kiri + kanan;
        };

        if(pisah[i] === "-"){
            let kiri = Number(pisah[i-1]);
            let kanan = Number(pisah[i+1]);
            display.value = kiri - kanan;
        }
    };
});

reset.addEventListener('click', () => {
    display.value = " ";
})