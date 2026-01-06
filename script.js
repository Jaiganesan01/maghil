function login() {
  const role = document.getElementById("role").value;
  if (role === "student") location.href = "student.html";
  else if (role === "faculty") location.href = "faculty.html";
  else alert("Select role");
}

function startExam() {
  location.href = "exam.html";
}

function submitExam() {
  alert("Assessment submitted");
  location.href = "student.html";
}

function sendOTP() {
  alert("OTP sent (Firebase demo)");
}

function verifyOTP() {
  alert("OTP verified");
}

// Anti-cheating
let submitted = false;

function autoSubmit(reason) {
  if (!submitted) {
    submitted = true;
    alert("Auto submitted: " + reason);
    location.href = "student.html";
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) autoSubmit("Tab switch");
});

window.addEventListener("blur", () => autoSubmit("Window minimized"));

// Timer
let time = 300;
setInterval(() => {
  const t = document.getElementById("timer");
  if (!t) return;

  if (time <= 0) autoSubmit("Time over");
  let m = Math.floor(time/60);
  let s = time%60;
  t.innerText = `${m}:${s<10?'0'+s:s}`;
  time--;
}, 1000);
