const themeBtn = document.getElementById("themeBtn");
const calcBtn = document.getElementById("calcBtn");
const scoreInput = document.getElementById("scoreInput");
const gradeResult = document.getElementById("gradeResult");
const tipBtn = document.getElementById("tipBtn");
const tipText = document.getElementById("tipText");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

calcBtn.addEventListener("click", () => {
  const value = Number(scoreInput.value);

  if (scoreInput.value === "" || isNaN(value) || value < 0 || value > 100) {
    gradeResult.textContent = "من فضلك أدخل درجة صحيحة بين 0 و 100.";
    gradeResult.style.color = "#dc2626";
    return;
  }

  if (value >= 85) {
    gradeResult.textContent = `الدرجة: ${value}% — التقدير: ممتاز (مبروك وواصل التميز)`;
    gradeResult.style.color = "#16a34a";
  } else if (value >= 75) {
    gradeResult.textContent = `الدرجة: ${value}% — التقدير: جيد جدًا (أداء ممتاز)`;
    gradeResult.style.color = "#2563eb";
  } else if (value >= 65) {
    gradeResult.textContent = `الدرجة: ${value}% — التقدير: جيد (نتيجة كويسة وتقدر تطور أكتر)`;
    gradeResult.style.color = "#0284c7";
  } else if (value >= 50) {
    gradeResult.textContent = `الدرجة: ${value}% — التقدير: مقبول (شد حيلك في الجاي)`;
    gradeResult.style.color = "#d97706";
  } else {
    gradeResult.textContent = `الدرجة: ${value}% — التقدير: ضعيف (راجع الدروس أول بأول)`;
    gradeResult.style.color = "#dc2626";
  }
});

const tips = [
  "قسّم مذاكرتك لفترات قصيرة مع راحة قصيرة عشان تركيزك يفضل عالي.",
  "لخّص النقاط المهمة في كشكولك بخط إيدك لتثبيت المعلومة.",
  "راجع المحاضرات أول بأول بدل تراكمها قبل الامتحانات.",
  "حل أسئلة وتدريبات عملية بعد كل درس عشان تتأكد إنك فهمت."
];

let tipIndex = 0;

tipBtn.addEventListener("click", () => {
  tipText.textContent = tips[tipIndex];
  tipText.style.color = "#1d4ed8";
  tipIndex = (tipIndex + 1) % tips.length;
});