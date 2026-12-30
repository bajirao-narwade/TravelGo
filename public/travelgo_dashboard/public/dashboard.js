const form = document.getElementById('bookingForm');
const fromCity = document.getElementById('fromCity');
const toCity = document.getElementById('toCity');
const departDate = document.getElementById('departDate');
const returnDate = document.getElementById('returnDate');
const tripType = document.getElementById('tripType');
const results = document.getElementById('results');
const tabs = [...document.querySelectorAll('.mode-tab')];
let currentMode = 'bus';

const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
departDate.min = today;
returnDate.min = today;
departDate.value = today;

departDate.addEventListener('change', () => {
  returnDate.min = departDate.value || today;
  if (returnDate.value && returnDate.value < returnDate.min) returnDate.value = '';
});

tabs.forEach(tab => tab.addEventListener('click', () => {
  currentMode = tab.dataset.mode;
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  document.getElementById('formTitle').textContent = currentMode === 'bus' ? 'Book bus tickets' : currentMode === 'train' ? 'Plan your train journey' : 'Make your trip';
  document.getElementById('searchLabel').textContent = currentMode === 'bus' ? 'SEARCH BUSES' : currentMode === 'train' ? 'SEARCH TRAINS' : 'CREATE MY TRIP';
  document.querySelector('.return-field').hidden = currentMode === 'trip';
  document.querySelector('.triptype-field').hidden = currentMode !== 'trip';
  tripType.required = currentMode === 'trip';
  results.hidden = true;
}));

document.getElementById('swapBtn').addEventListener('click', () => {
  const temp = fromCity.value;
  fromCity.value = toCity.value;
  toCity.value = temp;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const from = fromCity.value.trim();
  const to = toCity.value.trim();
  if (from.toLowerCase() === to.toLowerCase()) {
    alert('Please choose different From and To cities.');
    toCity.focus();
    return;
  }
  if (returnDate.value && returnDate.value < departDate.value) {
    alert('Return date must be on or after the departure date.');
    returnDate.focus();
    return;
  }
  const niceDate = value => value ? new Date(value + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }) : 'Not selected';
  const modeText = currentMode === 'bus' ? 'Bus journey' : currentMode === 'train' ? 'Train journey' : 'Custom trip';
  const tripLine = currentMode === 'trip' ? `<p><strong>Trip type:</strong> ${escapeHTML(tripType.value)}</p>` : '';
  results.innerHTML = `<h3>✓ Your ${modeText.toLowerCase()} details</h3><p><strong>Route:</strong> ${escapeHTML(from)} → ${escapeHTML(to)}</p><p><strong>Departure:</strong> ${niceDate(departDate.value)}${currentMode !== 'trip' && returnDate.value ? ` &nbsp; <strong>Return:</strong> ${niceDate(returnDate.value)}` : ''}</p><p><strong>Travellers:</strong> ${escapeHTML(document.getElementById('travellers').value)}</p>${tripLine}<p class="notice">This is a TravelGo demo interface. Live bus/train schedules, prices, seat selection and ticket purchases are not connected yet.</p>`;
  results.hidden = false;
  results.scrollIntoView({ behavior:'smooth', block:'center' });
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

document.querySelectorAll('.destination-card').forEach(card => card.addEventListener('click', () => {
  toCity.value = card.dataset.city;
  document.querySelector('.booking-panel').scrollIntoView({ behavior:'smooth', block:'center' });
  toCity.focus({ preventScroll:true });
}));

document.getElementById('logoutBtn').addEventListener('click', () => {
  // Demo logout. Replace with Firebase signOut when Firebase Authentication is connected.
  window.location.href = 'login.html';
});

// Display a saved username if the existing demo auth stores one in localStorage.
try {
  const username = localStorage.getItem('travelgoUsername') || localStorage.getItem('username');
  if (username) document.getElementById('welcomeText').textContent = `Welcome, ${username}`;
} catch (_) {}
