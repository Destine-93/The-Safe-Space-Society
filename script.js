const events = [
  {
    title: 'Retro Game Night',
    date: 'June 10 • 6PM',
    description: 'A cozy evening of childhood favorites, mindful conversation prompts, and local wellness partners.',
    tag: 'Low-stress fun'
  },
  {
    title: 'Sunset Picnic & Journaling',
    date: 'June 17 • 5PM',
    description: 'Bring a blanket and explore gentle journaling prompts with new neighbors in a peaceful park setting.',
    tag: 'Healing outdoors'
  },
  {
    title: 'Wellness Cafe Pop-up',
    date: 'June 24 • 2PM',
    description: 'Sip tea, meet community mentors, and discover local mental health resources in a warm, welcoming space.',
    tag: 'Community support'
  }
];

const eventGrid = document.getElementById('eventGrid');
const joinButton = document.getElementById('joinButton');
const supportNotes = document.getElementById('supportNotes');
const toggleSupport = document.getElementById('toggleSupport');
const nostalgiaToggle = document.getElementById('nostalgiaToggle');

function setNostalgia(enabled) {
  if (enabled) {
    document.body.classList.add('nostalgia-mode');
    nostalgiaToggle.textContent = 'Nostalgia: On';
    localStorage.setItem('nostalgiaMode', '1');
  } else {
    document.body.classList.remove('nostalgia-mode');
    nostalgiaToggle.textContent = 'Nostalgia Mode';
    localStorage.removeItem('nostalgiaMode');
  }
}

function toggleNostalgia() {
  const enabled = document.body.classList.contains('nostalgia-mode');
  setNostalgia(!enabled);
}

function renderEvents() {
  events.forEach((event) => {
    const card = document.createElement('article');
    card.className = 'event-card';
    card.innerHTML = `
      <div class="event-top">
        <span class="event-tag">${event.tag}</span>
        <strong>${event.date}</strong>
      </div>
      <h3>${event.title}</h3>
      <p>${event.description}</p>
    `;
    eventGrid.appendChild(card);
  });
}

function handleJoin() {
  alert('Thank you for joining the Joy Revival Collective! We will reach out soon with next steps.');
}

function toggleSafeNotes() {
  supportNotes.classList.toggle('hidden');
  if (!supportNotes.classList.contains('hidden')) {
    supportNotes.innerHTML = `
      <p>Take a breath. You belong here. Our community is made for listening, creating, and healing together.</p>
      <p>Reach out, rest, and remember that small moments of joy can grow into meaningful connection.</p>
    `;
    toggleSupport.textContent = 'Hide Safe Notes';
  } else {
    toggleSupport.textContent = 'Show Safe Notes';
  }
}

joinButton.addEventListener('click', handleJoin);
toggleSupport.addEventListener('click', toggleSafeNotes);
if (nostalgiaToggle) {
  nostalgiaToggle.addEventListener('click', toggleNostalgia);
  const saved = localStorage.getItem('nostalgiaMode');
  if (saved) setNostalgia(true);
}
renderEvents();
