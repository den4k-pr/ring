document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".submitForm");
  const ring = document.getElementById("ring");
  const link = document.querySelector(".link");

  // Масив призів
  const prizes = [
    { title: "7-Day Free Trial", value: 20 },
    { title: "14-Day Free Trial", value: 85 },
    { title: "5% OFF Any Course", value: 102 },
    { title: "10% OFF Bundle", value: 159 },
    { title: "21-Day Free Trial", value: 215 },
    { title: "Free PDF Guide", value: 255 },
    { title: "Try Again!", value: 285 },
    { title: "3-Day Free Trial", value: 320 },
  ];

  let currentRotation = 0;
  let isSpinning = false;

  // Основна функція для обертання
  function spinWheel(auto = false) {
    if (isSpinning) return;
    isSpinning = true;

    // Приховуємо лінк перед кожним обертанням
    link.classList.remove("visible");

    // Випадковий приз
    const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
    const spinRounds = 5 * 360;
    const targetRotation = currentRotation + spinRounds + randomPrize.value;

    ring.style.transition = "transform 4.5s cubic-bezier(0.1, 0.7, 0.1, 1)";
    ring.style.transform = `rotate(${targetRotation}deg)`;

    ring.addEventListener(
      "transitionend",
      () => {
        isSpinning = false;
        currentRotation = targetRotation % 360;
        ring.style.transition = "none";
        ring.style.transform = `rotate(${currentRotation}deg)`;

        if (randomPrize.title === "Try Again!") {
          // Автоматично крутиться ще раз після короткої паузи
          setTimeout(() => spinWheel(true), 1200);
        } else {
          // Показуємо результат
          alert(`🎉 Ви виграли: ${randomPrize.title}!`);
          // Робимо лінк видимим
          link.classList.add("visible");
        }
      },
      { once: true }
    );
  }

  // Запуск при сабміті форми
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    spinWheel();
  });
});
