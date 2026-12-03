const form = document.getElementById('feedbackForm');
const steps = [...document.querySelectorAll('.form-step')];
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const errorMessage = document.getElementById('errorMessage');
const progressBar = document.getElementById('progressBar');
const progressPercent = document.getElementById('progressPercent');
const stepLabel = document.getElementById('stepLabel');
const successPanel = document.getElementById('successPanel');
const labels = ['Client details','Nature of service','Satisfaction rating','Additional comments'];
const criteria = [
  'Responsiveness to Initial Enquiry',
  'Clarity and Timeliness of Quotation',
  'Communication Throughout the Assignment',
  'Timeliness of Service Delivery and Report Submission',
  'Quality, Accuracy and Completeness of Report / Deliverables',
  'Responsiveness to Queries and Clarifications',
  "Overall Satisfaction with Navium Maritime's Services"
];
const ratingRows = document.getElementById('ratingRows');
let currentStep = 0;
let latestResponse = null;

criteria.forEach((criterion, i) => {
  const row = document.createElement('div');
  row.className = 'rating-row';
  const name = document.createElement('div');
  name.className = 'rating-name';
  name.textContent = criterion;
  row.appendChild(name);
  ['1','2','3','4','5','N/A'].forEach((value, j) => {
    const cell = document.createElement('label');
    cell.className = 'rating-cell';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `rating_${i}`;
    input.value = value;
    input.setAttribute('aria-label', `${criterion}: ${value}`);
    cell.appendChild(input);
    row.appendChild(cell);
  });
  ratingRows.appendChild(row);
});

function updateStep() {
  steps.forEach((step, i) => step.classList.toggle('active', i === currentStep));
  const percent = Math.round(((currentStep + 1) / steps.length) * 100);
  progressBar.style.width = `${percent}%`;
  progressPercent.textContent = `${percent}%`;
  stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length} · ${labels[currentStep]}`;
  document.querySelectorAll('.step-dots span').forEach((dot, i) => dot.classList.toggle('active', i <= currentStep));
  backBtn.disabled = currentStep === 0;
  nextBtn.hidden = currentStep === steps.length - 1;
  submitBtn.hidden = currentStep !== steps.length - 1;
  errorMessage.textContent = '';
  document.querySelector('.form-card').scrollIntoView({behavior:'smooth',block:'start'});
}

function validateStep() {
  if (currentStep === 0) {
    const required = [...steps[0].querySelectorAll('[required]')];
    for (const input of required) {
      if (!input.value.trim() || (input.type === 'email' && !input.validity.valid)) {
        input.focus();
        errorMessage.textContent = input.type === 'email' && input.value ? 'Please enter a valid email address.' : 'Please complete all mandatory fields before continuing.';
        return false;
      }
    }
  }
  if (currentStep === 1 && !document.querySelector('input[name="services"]:checked')) {
    errorMessage.textContent = 'Please select at least one service to continue.';
    return false;
  }
  return true;
}

nextBtn.addEventListener('click', () => {
  if (!validateStep()) return;
  currentStep = Math.min(currentStep + 1, steps.length - 1);
  updateStep();
});
backBtn.addEventListener('click', () => {
  currentStep = Math.max(currentStep - 1, 0);
  updateStep();
});

document.querySelectorAll('input[name="services"]').forEach(input => {
  input.addEventListener('change', () => {
    const otherSelected = [...document.querySelectorAll('input[name="services"]:checked')].some(x => x.value === 'Other');
    document.getElementById('otherWrap').classList.toggle('show', otherSelected);
  });
});

function collectData() {
  const data = Object.fromEntries(new FormData(form).entries());
  data.services = [...document.querySelectorAll('input[name="services"]:checked')].map(x => x.value);
  data.ratings = criteria.map((criterion, i) => ({
    criterion,
    rating: document.querySelector(`input[name="rating_${i}"]:checked`)?.value || 'Not answered'
  }));
  data.submittedAt = new Date().toISOString();
  return data;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!document.querySelector('input[name="future"]:checked')) {
    errorMessage.textContent = 'Please answer whether you would consider engaging Navium Maritime again.';
    return;
  }
  latestResponse = collectData();
  try {
    const saved = JSON.parse(localStorage.getItem('naviumFeedbackResponses') || '[]');
    saved.push(latestResponse);
    localStorage.setItem('naviumFeedbackResponses', JSON.stringify(saved));
  } catch (e) {
    errorMessage.textContent = 'Browser storage is unavailable. Please allow local storage and try again.';
    return;
  }

  // Optional Google Sheets connection:
  // Add your deployed Google Apps Script Web App URL below.
  const GOOGLE_SCRIPT_URL = '';
  if (GOOGLE_SCRIPT_URL) {
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(latestResponse)
      });
    } catch (e) {
      console.warn('Could not send to Google Sheets. A browser copy has been saved.', e);
    }
  }

  form.hidden = true;
  document.querySelector('.progress-area').hidden = true;
  successPanel.hidden = false;
  document.querySelector('.form-card').scrollIntoView({behavior:'smooth',block:'start'});
});

function downloadResponse() {
  if (!latestResponse) return;
  const blob = new Blob([JSON.stringify(latestResponse, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `navium-feedback-${new Date().toISOString().slice(0,10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
document.getElementById('downloadBtn').addEventListener('click', downloadResponse);
document.getElementById('newResponseBtn').addEventListener('click', () => location.reload());
updateStep();
