const quotes = [
    `Hasan al-Basriy: “Ilm – qalbning hayoti, jaholat esa uning o‘limidir.” `,
    `“Qalbni Alloh bilan band qil, g‘am seni tark etadi.”`,
    `“Shukr – mavjud narsani ko‘paytiradi.”`,
    `Ilm o‘rganish – qalbni oziqlantiradi, amal qilish esa uni yuksaltiradi.`,
    `“Prayer protects you if you protect it.”`,
    `“Sabr og‘ir, lekin mukofoti jannat.”`,
    `“Bir yaxshi so‘z – ming sadaqaga teng.”`,
    `“Alloh hech bir jonni toqatidan ortiq vazifa bilan mukallaf qilmaydi.” (Qur’on, Baqara 286)`,
    `“Eng yaxshi inson – odamlarga eng ko‘p foyda keltirganidir.”`,
    `“Olimning siyoh qalamidan oqan siyohi – shahidning qonidan ham afzaldir.”`,
    `Imom G‘azzoliy: “Ilm amal qilinsa, nur bo‘ladi; amal qilinmasa, dalil bo‘ladi.”`,
    `“Kim ilm izlash uchun yo‘lga chiqsa, Alloh unga jannat yo‘lini oson qiladi.”`,
    `Ali ibn Abu Tolib (r.a): “Ilm boylikdan yaxshiroqdir. Chunki ilm seni asraydi, boylikni esa sen asraysan.”`,
    `Pain makes you human`,
    `Knowledge is a power`,
    `“Do not wait for the perfect moment, take the moment and make it perfect.”`,
    `“Difficult roads often lead to beautiful destinations.”`,
    `“Every hardship is a hidden blessing leading you closer to Allah.”`
]

const setIndexs = new Set();
const queryElement = document.getElementById("quote")

function quoteGenerate() {
    if (setIndexs.size >= quotes.length) {
        setIndexs.clear()
    }
    let randomQuotes;
    do {
        randomQuotes = Math.floor(Math.random() * quotes.length)
    } while (setIndexs.has(randomQuotes))

    const quota = quotes[randomQuotes]
    queryElement.innerHTML = quota;
    setIndexs.add(randomQuotes)
}