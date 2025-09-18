document.addEventListener('DOMContentLoaded', function() {
    const inputKerko = document.querySelector('.search');
    const butoniKerko = document.querySelector('.search-btn');
    const shporta = document.getElementById('shporta');
    const listaProdukteve = document.getElementById('lista-e-produkteve');
    const totaliSpan = document.getElementById('totali');
    const blejBtn = document.getElementById('blejBtn');
    const vazhdoBtn = document.getElementById('vazhdoBtn');
    const mbyllShportaBtn = document.getElementById('mbyllShporta');
    const shportaIcon = document.querySelector('.sepet-a[href="#"]'); // Sepet ikonuna tıklayınca açılır

    let shportaProdukte = [];
    let totali = 0;

    const kategorite = [
        {keywords: ['kozmetik', 'kozmetikë', 'kozmetike'], url: 'kozmetik.html'},
        {keywords: ['elektronik', 'elektronike', 'elektronika'], url: 'elektronik.html'},
        {keywords: ['veshje', 'veshjet', 'veshje & modë'], url: 'veshje.html'},
        {keywords: ['aksesorë', 'aksesor', 'aksesore'], url: 'aksesor.html'},
        {keywords: ['vegla', 'stëpie', 'shtëpie'], url: 'vegla.html'},
        {keywords: ['proteina', 'protein'], url: 'protein.html'},
        {keywords: ['kujdesi personal', 'kujdes personal', 'kujdesi'], url: 'kujdesi.html'}
    ];

    function drejtoSipasKerko(kerko) {
        kerko = kerko.toLowerCase().trim();
        for (let kategori of kategorite) {
            for (let fjala of kategori.keywords) {
                if (kerko.includes(fjala)) {
                    window.location.href = kategori.url;
                    return;
                }
            }
        }
        alert('Nuk u gjet asnjë kategori për: ' + kerko);
    }

    // Arama butonuna tıklama
    butoniKerko.addEventListener('click', function() {
        const kerko = inputKerko.value;
        if (kerko.length > 0) {
            drejtoSipasKerko(kerko);
        }
    });

    // Enter tuşu ile arama
    inputKerko.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const kerko = inputKerko.value;
            if (kerko.length > 0) {
                drejtoSipasKerko(kerko);
            }
        }
    });

    // Ürün sepete ekleme ve sepeti açma
    const butonatShto = document.querySelectorAll('.btn-urun');
    butonatShto.forEach((btn) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const produkti = btn.closest('.urunler-a');
            const emri = produkti.querySelector('.urun-title1').textContent.trim();
            const dyqani = produkti.querySelector('.dyqani').textContent.trim();
            const cmimiTek = produkti.querySelector('.urun-price').textContent.trim();
            const cmimiNum = parseFloat(cmimiTek.replace(',', '.').replace('€', '').trim());
            shtoNeShporte({emri, dyqani, cmimi: cmimiNum});
            hapShporten();
        });
    });

    function shtoNeShporte(produkti) {
        shportaProdukte.push(produkti);
        totali += produkti.cmimi;
        azhurnoShporten();
        alert(`Produkti "${produkti.emri}" u shtua në shportë!`);
    }

    function azhurnoShporten() {
        const shportaNumri = document.querySelector('.sepet-0');
        shportaNumri.textContent = shportaProdukte.length;

        listaProdukteve.innerHTML = '';
        shportaProdukte.forEach((p, index) => {
            const li = document.createElement('li');
            li.style.borderBottom = '1px solid #ccc';
            li.style.padding = '5px 0';
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';

            const infoDiv = document.createElement('div');
            infoDiv.textContent = `${p.emri} - ${p.cmimi.toFixed(2)} €`;

            const btnHiq = document.createElement('button');
            btnHiq.textContent = 'Hiq';
            btnHiq.style.marginLeft = '10px';
            btnHiq.style.cursor = 'pointer';
            btnHiq.style.backgroundColor = '#EC6E00';
            btnHiq.style.color = 'white';
            btnHiq.style.border = 'none';
            btnHiq.style.borderRadius = '4px';
            btnHiq.style.padding = '2px 6px';
            btnHiq.addEventListener('click', () => {
                heqProdukt(index);
            });

            li.appendChild(infoDiv);
            li.appendChild(btnHiq);
            listaProdukteve.appendChild(li);
        });

        totaliSpan.textContent = totali.toFixed(2) + ' €';
    }

    function heqProdukt(index) {
        totali -= shportaProdukte[index].cmimi;
        shportaProdukte.splice(index, 1);
        azhurnoShporten();
    }

    // Sepet ikonuna tıklayınca aç/kapa
    shportaIcon.addEventListener('click', function(e) {
        e.preventDefault();
        if (shporta.style.display === 'none' || shporta.style.display === '') {
            shporta.style.display = 'block';
        } else {
            shporta.style.display = 'none';
        }
    });

    mbyllShportaBtn.addEventListener('click', function() {
        shporta.style.display = 'none';
    });

    blejBtn.addEventListener('click', function() {
        if (shportaProdukte.length === 0) {
            alert('Shporta është bosh!');
            return;
        }
        alert(`Faleminderit për blerjen! Totali është ${totali.toFixed(2)} €`);
        // Burada satın alma sonrası işlemler yapılabilir
        // Örneğin ödeme sayfasına yönlendirme:
        // window.location.href = 'pages/checkout.html';

        // Sepeti temizle
        shportaProdukte = [];
        totali = 0;
        azhurnoShporten();
        shporta.style.display = 'none';
    });

    vazhdoBtn.addEventListener('click', function() {
        alert('Vazhdo me blerjen ose shiko produktet e tjera.');
        // Burada sonraki adımlara yönlendirme yapılabilir
        // Örnek: window.location.href = 'pages/products.html';
    });

    function hapShporten() {
        shporta.style.display = 'block';
    }
});







// SLIDER COD JS/ 
 // JavaScript olmadan çalışması için CSS animation kullanıldı
        // Ancak daha iyi kullanıcı deneyimi için basit JS ekleyelim
        document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelector('.slides');
            const radios = document.querySelectorAll('.slider-nav');
            const labels = document.querySelectorAll('.slider-label');
            
            // Otomatik geçişi durdur ve radio butonları ile senkronize et
            slides.style.animation = 'none';
            
            radios.forEach((radio, index) => {
                radio.addEventListener('change', function() {
                    // Tüm labelları sıfırla
                    labels.forEach(label => {
                        label.style.transform = '';
                        label.style.background = 'var(--muted)';
                        label.style.borderColor = 'var(--border)';
                    });

                    // Aktif label'ı vurgula
                    if (this.checked) {
                        const activeLabel = document.querySelector(`label[for="slide${index + 1}"]`);
                        activeLabel.style.background = 'var(--primary)';
                        activeLabel.style.borderColor = 'var(--primary)';
                        activeLabel.style.transform = 'scale(1.2)';
                    }
                });
            });

             // İlk slide'ı aktif yap
            radios[0].checked = true;
            labels[0].style.background = 'var(--primary)';
            labels[0].style.borderColor = 'var(--primary)';
            labels[0].style.transform = 'scale(1.2)';
            
            // Ok tuşları için basit navigasyon
            const arrows = document.querySelectorAll('.arrow');
            arrows.forEach(arrow => {
                arrow.addEventListener('click', function() {
                    const target = this.getAttribute('for');
                    document.getElementById(target).checked = true;
                    document.getElementById(target).dispatchEvent(new Event('change'));
                });
            });
        });








