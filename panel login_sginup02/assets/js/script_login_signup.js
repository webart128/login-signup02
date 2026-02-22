const phoneForm = document.querySelector('.step-phone');
const codeForm = document.querySelector('.step-code');
const successStep = document.querySelector('.step-success');

const phoneInput = phoneForm.querySelector('#phone');
const phoneBtn = phoneForm.querySelector('.btn-auth');

const otpInputs = codeForm.querySelectorAll('.otp-group input');
const codeBtn = codeForm.querySelector('.btn-auth');

// اعتبارسنجی شماره ایران
function isValidIranPhone(number) {
  const phoneRegex = /^09\d{9}$/;
  return phoneRegex.test(number);
}

// فعال/غیرفعال دکمه شماره
phoneInput.addEventListener('input', () => {
  phoneInput.value = phoneInput.value.replace(/[^0-9]/g,'');
  phoneBtn.disabled = !isValidIranPhone(phoneInput.value);
});

// ارسال شماره → رفتن به Step بعدی
phoneForm.addEventListener('submit', e => {
  e.preventDefault();
  phoneForm.classList.remove('active');
  codeForm.classList.add('active');
  otpInputs[0].focus();
});
const timerEl = document.getElementById('timer');
const resendBtn = document.getElementById('resend');
let timerInterval;

function startOtpTimer(duration = 120) { // 120 ثانیه = 2 دقیقه
    let time = duration;
    resendBtn.disabled = true;
  
    // نمایش اولیه
    const minutesInit = String(Math.floor(time/60)).padStart(2,'0');
    const secondsInit = String(time % 60).padStart(2,'0');
    timerEl.textContent = `${minutesInit}:${secondsInit}`;
  
    clearInterval(timerInterval); // پاک کردن تایمر قبلی
    timerInterval = setInterval(() => {
      const minutes = String(Math.floor(time/60)).padStart(2,'0');
      const seconds = String(time % 60).padStart(2,'0');
      timerEl.textContent = `${minutes}:${seconds}`;
      time--;
  
      if(time < 0){
        clearInterval(timerInterval);
        timerEl.textContent = '00:00';
        resendBtn.disabled = false;
      }
    }, 1000);
}
  

// وقتی Step OTP فعال شد، تایمر شروع بشه
phoneForm.addEventListener('submit', e => {
  e.preventDefault();
  phoneForm.classList.remove('active');
  codeForm.classList.add('active');
  otpInputs[0].focus();
  startOtpTimer(); // شروع تایمر 60 ثانیه
});

// دکمه ارسال دوباره
resendBtn.addEventListener('click', () => {
  otpInputs.forEach(i => i.value='');
  otpInputs[0].focus();
  codeBtn.disabled = true;
  startOtpTimer();
  // اینجا می‌تونی فانکشن ارسال دوباره کد واقعی رو هم صدا بزنی
});

// OTP: حرکت خودکار و فعال کردن دکمه
otpInputs.forEach((input, idx) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^0-9]/g, '');
    if(input.value && idx < otpInputs.length -1) otpInputs[idx+1].focus();
    codeBtn.disabled = ![...otpInputs].every(i=>i.value.length===1);
  });

  input.addEventListener('keydown', e => {
    if(e.key==='Backspace' && !input.value && idx>0) otpInputs[idx-1].focus();
  });
});

// ارسال OTP → موفقیت
codeForm.addEventListener('submit', e => {
  e.preventDefault();
  codeForm.classList.remove('active');
  successStep.classList.add('active');
  setTimeout(() => {
    window.location="webart.html"
  }, 3000);
});