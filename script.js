// ==========================================
//  Event Horizon – script.js
// ==========================================

// Set footer year dynamically
document.getElementById('year').textContent = new Date().getFullYear();

// ==========================================
//  INITIAL EVENTS DATA (predefined array)
// ==========================================
let events = [
  {
    id: Date.now() + 1,
    name: "Annual Tech Summit 2026",
    date: "2026-08-15",
    description: "A premier gathering of technology leaders, innovators, and developers exploring the future of AI, cloud computing, and open-source ecosystems."
  },
  {
    id: Date.now() + 2,
    name: "UX Design Workshop",
    date: "2026-07-04",
    description: "Hands-on workshop covering user research methodologies, wireframing, and interactive prototyping using Figma and modern design tools."
  },
  {
    id: Date.now() + 3,
    name: "Web Dev Bootcamp",
    date: "2025-11-20",
    description: "An intensive 3-day bootcamp introducing participants to HTML, CSS, JavaScript, and deployment workflows using GitHub Pages."
  },
  {
    id: Date.now() + 4,
    name: "Startup Networking Night",
    date: "2025-09-10",
    description: "Connect with fellow entrepreneurs, investors, and mentors in an informal setting designed to spark new collaborations and ideas."
  },
  {
    id: Date.now() + 5,
    name: "Open Source Hackathon",
    date: "2026-09-22",
    description: "48-hour coding marathon where teams collaborate to solve real-world problems and contribute to open-source projects worldwide."
  },
];

// ==========================================
//  HELPERS
// ==========================================

/** Returns today's date as YYYY-MM-DD */
function todayStr() {
  return new Date().toISOString().split('T')[0];
}

/** Checks whether an event date is in the past */
function isPast(dateStr) {
  return dateStr < todayStr();
}

/** Formats a YYYY-MM-DD string into a readable date */
function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
}

/** Sorts events array by date ascending (in place) */
function sortByDate() {
  events.sort((a, b) => a.date.localeCompare(b.date));
}

// ==========================================
//  RENDER EVENTS
// ==========================================
function renderEvents(list) {
  const container = document.getElementById('eventsContainer');
  const noResults = document.getElementById('noResults');
  container.innerHTML = '';

  if (list.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  list.forEach(event => {
    const past = isPast(event.date);
    const card = document.createElement('div');
    card.className = `event-card ${past ? 'past' : 'upcoming'}`;
    card.setAttribute('data-id', event.id);

    card.innerHTML = `
      <div class="event-card-header">
        <span class="event-name">${escapeHTML(event.name)}</span>
        <span class="status-badge ${past ? 'past' : 'upcoming'}">${past ? 'Past' : 'Upcoming'}</span>
      </div>
      <div class="event-date">📅 ${formatDate(event.date)}</div>
      <p class="event-desc">${escapeHTML(event.description)}</p>
      <button class="delete-btn" onclick="deleteEvent(${event.id})">✕ Delete</button>
    `;

    container.appendChild(card);
  });
}

/** Prevents XSS when inserting user-provided text */
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==========================================
//  ADD EVENT
// ==========================================
function addEvent() {
  const nameEl = document.getElementById('eventName');
  const dateEl = document.getElementById('eventDate');
  const descEl = document.getElementById('eventDesc');
  const warning = document.getElementById('formWarning');

  const name = nameEl.value.trim();
  const date = dateEl.value.trim();
  const description = descEl.value.trim();

  // Validation – all fields required
  if (!name || !date || !description) {
    warning.classList.remove('hidden');
    return;
  }
  warning.classList.add('hidden');

  const newEvent = {
    id: Date.now(),
    name,
    date,
    description
  };

  events.push(newEvent);
  sortByDate();

  // Clear form
  nameEl.value = '';
  dateEl.value = '';
  descEl.value = '';

  // Re-render, respecting active search
  const query = document.getElementById('searchInput').value.trim();
  renderEvents(query ? getFiltered(query) : events);
}

// ==========================================
//  DELETE EVENT
// ==========================================
function deleteEvent(id) {
  events = events.filter(e => e.id !== id);
  const query = document.getElementById('searchInput').value.trim();
  renderEvents(query ? getFiltered(query) : events);
}

// ==========================================
//  SEARCH / FILTER
// ==========================================
function getFiltered(query) {
  const q = query.toLowerCase();
  return events.filter(e =>
    e.name.toLowerCase().includes(q) ||
    e.date.includes(q) ||
    formatDate(e.date).toLowerCase().includes(q)
  );
}

function filterEvents() {
  const query = document.getElementById('searchInput').value.trim();
  renderEvents(query ? getFiltered(query) : events);
}

// ==========================================
//  INIT
// ==========================================
sortByDate();
renderEvents(events);