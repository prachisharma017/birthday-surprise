let messages = [
"Happy Birthday my love ❤️ you are truly the most beautiful blessing in my life, aapke hone se meri duniya complete lagti hai ✨ happy birthday love ❤️",
"I still can’t believe ki mujhe aap jaise caring aur pure heart wale insaan mile 🥺 you make everything feel so safe and warm 💞 happy birthday love ❤️",
"Aapka pyaar, aapki care aur aapka soft way of talking… sab kuch itna special hai mere liye 🫶🏻 I’m so lucky to have you 💖 happy birthday love ❤️",
"Itni achievements ke baad bhi aapka humble rehna is what I admire the most 🥹 aap sach me one of a kind ho ❤️ happy birthday love ❤️",
"The way aap mujhe roz pyar se sulate ho and talk so gently… it melts my heart every time 💕 I love you endlessly 💫 happy birthday love ❤️",
"I’m so proud of you my doctor 🩺✨ aap jo bhi karte ho usme shine karte ho, aur aapko aur bhi success mile bas yahi dua hai 🙏🏻 happy birthday love ❤️",
"Aap meri life ka sabse peaceful aur happiest part ho 🌸 aapke saath har moment beautiful lagta hai 💞 happy birthday love ❤️",
"Main bas yahi chahti hoon ki aap hamesha khush rahe, smile karte rahe aur sabki life me light ban kar rahe 🌟 happy birthday love ❤️",
"No matter what happens, I’ll always be there for you loving you, supporting you and respecting you forever 💖 aap mere sab kuch ho 🧿 happy birthday love ❤️"
];

function yesClick() {
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
}

function noClick() {
    document.getElementById("noText").innerText = "Very chalak haiiiiiiii 😏";
}

function showMessage(index) {
    let pieces = document.querySelectorAll(".piece");
    pieces.forEach(p => p.classList.remove("active"));

    pieces[index].classList.add("active");

    document.getElementById("messageText").innerText = messages[index];
    document.getElementById("messageBox").classList.remove("hidden");
}

function closeMessage() {
    document.getElementById("messageBox").classList.add("hidden");
    document.querySelectorAll(".piece").forEach(p => p.classList.remove("active"));
}