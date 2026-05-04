const btn = document.getElementById("playBtn");
const audio = document.getElementById("hoverSound");

btn.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play().catch(err => {
        console.log("Audio error:", err);
    });
});









// كل الأصوات
const audios = {
    ahmed: document.getElementById("ahmedSound"),
    amr: document.getElementById("amrSound"),
    mina: document.getElementById("minaSound"),
    mado: document.getElementById("madoSound"),
    tahoon: document.getElementById("tahoonSound"),
    mazen: document.getElementById("mazenSound"),
    tefa: document.getElementById("tefaSound")
};

// دالة توقف كل الأصوات
function stopAllSounds() {
    Object.values(audios).forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
}

// أحمد
document.getElementById("ahmedBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.ahmed.play();
});

// عمرو
document.getElementById("amrBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.amr.play();
});

// مينا
document.getElementById("minaBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.mina.play();
});

// ماضو
document.getElementById("madoBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.mado.play();
});

// طاحون
document.getElementById("tahoonBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.tahoon.play();
});

// مازن
document.getElementById("mazenBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.mazen.play();
});

// تيفا
document.getElementById("tefaBtn").addEventListener("click", () => {
    stopAllSounds();
    audios.tefa.play();
});

