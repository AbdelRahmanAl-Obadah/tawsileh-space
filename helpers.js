// ===================================================
// helpers.js - General Utility Functions
// ===================================================

// ===== Format Date (Arabic) =====
export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ar-JO', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
}

// ===== Format Time =====
export function formatTime(timeStr) {
  if (!timeStr) return '';
  try {
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'م' : 'ص';
    const displayHour = hour > 12 ? hour - 12 : hour || 12;
    return `${displayHour}:${m} ${ampm}`;
  } catch {
    return timeStr;
  }
}

// ===== Format Firestore Timestamp =====
export function formatTimestamp(ts) {
  if (!ts) return '';
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  return date.toLocaleDateString('ar-JO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// ===== Gender Label =====
export function genderLabel(type) {
  const labels = {
    male: 'شباب فقط',
    female: 'بنات فقط',
    mixed: 'مختلط'
  };
  return labels[type] || type;
}

// ===== Gender Badge Class =====
export function genderClass(type) {
  return { male: 'badge-male', female: 'badge-female', mixed: 'badge-mixed' }[type] || '';
}

// ===== Seats Progress =====
export function seatsText(current, max) {
  return `${current}/${max} مقعد`;
}

// ===== Price Format =====
export function priceFormat(price) {
  return `${price} د.أ`;
}

// ===== Smoking Label =====
export function smokingLabel(allowed) {
  return allowed ? 'التدخين مسموح' : 'لا تدخين';
}

// ===== Validate Phone (Jordan) =====
export function validatePhone(phone) {
  return /^07[789]\d{7}$/.test(phone.replace(/\s/g, ''));
}

// ===== Validate Email =====
export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== Validate National ID (Jordan: 10 digits) =====
export function validateNationalId(nationalId) {
  const cleaned = String(nationalId || '').replace(/\D/g, '');
  return /^\d{10}$/.test(cleaned);
}

// ===== Basic Input Sanitizer =====
export function sanitizeText(value, max = 120) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, max);
}

// ===== Debounce =====
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ===== Stars Rating =====
export function starsHTML(rating) {
  const full = Math.floor(rating);
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="${i <= full ? 'star-full' : 'star-empty'}">★</span>`;
  }
  return html;
}

// ===== Popular Routes =====
export const POPULAR_ROUTES = [
  { from: 'إربد - دوار الرئيس', to: 'جامعة اليرموك' },
  { from: 'إربد - المركز', to: 'جامعة العلوم والتكنولوجيا' },
  { from: 'إربد - حي الجامعة', to: 'عمان - الدوار السابع' },
  { from: 'الرمثا', to: 'إربد - المركز' },
  { from: 'إربد', to: 'المفرق' },
  { from: 'إربد - بئر اليتيم', to: 'جامعة اليرموك' }
];

// ===== Jordan Cities =====
export const JORDAN_CITIES = [
  'إربد - دوار الرئيس',
  'إربد - المركز',
  'إربد - حي الجامعة',
  'إربد - بئر اليتيم',
  'إربد - الحي الجنوبي',
  'جامعة اليرموك',
  'جامعة العلوم والتكنولوجيا',
  'الجامعة الأردنية',
  'عمان - الدوار السابع',
  'عمان - الشميساني',
  'عمان - الجاردنز',
  'الزرقاء',
  'الرمثا',
  'المفرق',
  'عجلون',
  'جرش',
  'الكرك',
  'العقبة'
];

// ===== Auto-complete Input =====
export function setupAutocomplete(inputEl, suggestions, onSelect) {
  const wrapper = document.createElement('div');
  wrapper.className = 'autocomplete-wrapper';
  inputEl.parentNode.insertBefore(wrapper, inputEl);
  wrapper.appendChild(inputEl);

  const dropdown = document.createElement('ul');
  dropdown.className = 'autocomplete-dropdown';
  wrapper.appendChild(dropdown);

  inputEl.addEventListener('input', () => {
    const val = inputEl.value.trim().toLowerCase();
    dropdown.innerHTML = '';
    if (!val) { dropdown.style.display = 'none'; return; }

    const filtered = suggestions.filter(s => s.toLowerCase().includes(val));
    if (!filtered.length) { dropdown.style.display = 'none'; return; }

    filtered.slice(0, 6).forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      li.addEventListener('click', () => {
        inputEl.value = s;
        dropdown.style.display = 'none';
        if (onSelect) onSelect(s);
      });
      dropdown.appendChild(li);
    });
    dropdown.style.display = 'block';
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) dropdown.style.display = 'none';
  });
}
