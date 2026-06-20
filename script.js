// 🎈 صدای ترکیدن بادکنک
const popSound = new Audio("sound.wav");

// 📚 سوالات
const questions = {

  1: [
    "کامپیوتر چیست؟",
    "موس کامپیوتر سخت افزار است یا نرم افزار؟",
    "چند نوع کامپیوتر وجود دارد؟",
    "اجزای اصلی کامپیوتر چیستند؟",
    "کامپیوتر در کجاها استفاده می‌شود؟",
    "تفاوت انسان و کامپیوتر در چیست؟"
  ],

  2: [
    "برنامه Paint چیست؟",
    "Save چیست؟",
    "Print چیست؟",
    "Tools به چه معناست؟",
    "یک شکل دایره رسم کن.",
    "یک شکل مثلث رسم کن."
  ],

  3: [
    "منوی استارت را نشان بده.",
    "ماشین حساب را باز کن.",
    "یک پوشه ایجاد کن.",
    "یک فایل را کاپی کن.",
    "Bold یعنی چه؟",
    "ماوس چیست؟"
  ]

};

// عناصر صفحه
const balloons = document.querySelectorAll(".balloon");
const question = document.getElementById("question");
const classSelect = document.getElementById("classSelect");
const resetBtn = document.getElementById("resetBtn");

// کلیک روی بادکنک
balloons.forEach(balloon => {

    balloon.addEventListener("click", () => {

        // اگر قبلاً انتخاب شده باشد
        if (balloon.classList.contains("used")) {
            return;
        }

        // پخش صدا
        popSound.currentTime = 0;
        popSound.play().catch(error => {
            console.log("صدا پخش نشد:", error);
        });

        // ترکیدن بادکنک
        balloon.classList.add("used");
        balloon.classList.add("pop");

        // صنف انتخاب شده
        const selectedClass = classSelect.value;

        // سوال تصادفی
        const randomQuestion =
            questions[selectedClass][
                Math.floor(
                    Math.random() *
                    questions[selectedClass].length
                )
            ];

        // نمایش سوال
        question.innerHTML =
            "🎉 سوال شما:<br><br>" +
            randomQuestion;

    });

});

// دکمه شروع دوباره
resetBtn.addEventListener("click", () => {

    balloons.forEach(balloon => {

        balloon.classList.remove("used");
        balloon.classList.remove("pop");

    });

    question.innerHTML =
        "روی یک بادکنک کلیک کنید";

});