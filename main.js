let secilenMallar = [];

function sebeteAt(ad, qiymet, endirim) {
    secilenMallar.push({ ad, qiymet, endirim });
    sebeteYaz();
}

function sebeteYaz() {
    const siyahi = document.getElementById("sebetSiyahisi");
    const say = document.getElementById("mehsulSayi");

    siyahi.innerHTML = "";
    say.innerText = secilenMallar.length;

    if (secilenMallar.length === 0) {
        siyahi.innerHTML = '<p class="empty-note">Səbət boşdur.</p>';
    }

    secilenMallar.forEach((mal, sira) => {
        const setir = document.createElement("div");
        setir.className = "basket-product";

        setir.innerHTML = `
            <div>
                <h3>${mal.ad}</h3>
                <p>${mal.endirim > 0 ? "Endirimli məhsul" : "Endirimsiz məhsul"}</p>
            </div>
            <div class="basket-price">
                <strong>${mal.qiymet - mal.endirim} AZN</strong>
                <button onclick="sebetdenSil(${sira})">Sil</button>
            </div>
        `;

        siyahi.appendChild(setir);
    });

    hesabla();
}

function sebetdenSil(sira) {
    secilenMallar.splice(sira, 1);
    sebeteYaz();
}

function hesabla() {
    let mallarinCemi = 0;
    let mallarinEndirimi = 0;

    secilenMallar.forEach(mal => {
        mallarinCemi += mal.qiymet;
        mallarinEndirimi += mal.endirim;
    });

    const endirimdenSonra = mallarinCemi - mallarinEndirimi;
    const kuponInputu = document.getElementById("kuponFaizi");
    const kuponFaizi = Math.min(Math.max(Number(kuponInputu.value) || 0, 0), 100);
    const kuponEndirimi = (endirimdenSonra * kuponFaizi) / 100;
    const odenilecekMebleg = endirimdenSonra - kuponEndirimi;

    document.getElementById("umumiMebleg").innerText = mallarinCemi.toFixed(0) + " AZN";
    document.getElementById("endirimMeblegi").innerText = "- " + (mallarinEndirimi + kuponEndirimi).toFixed(2) + " AZN";
    document.getElementById("yekunMebleg").innerText = (odenilecekMebleg < 0 ? 0 : odenilecekMebleg).toFixed(2) + " AZN";
}
