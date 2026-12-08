document.documentElement.classList.add('js');
const menuToggle = document.querySelector('.menu-toggle');
const primaryNavigation = document.querySelector('#primary-navigation');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
primaryNavigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const agenda = document.querySelector('#programacao');
const controls = document.querySelector('#controls');
const slots = document.querySelector('#slots');
const timeSlots = [...slots.children];
const cards = [...slots.querySelectorAll('.activity[data-start]')];
const timeParents = cards.map(card => card.parentElement);
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: agenda.dataset.zone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

function updateIndicators() {
  const parts = Object.fromEntries(clock.formatToParts(new Date()).map(p => [p.type, p.value]));
  const today = [parts.year, parts.month, parts.day].join('-') === agenda.dataset.date;
  const now = parts.hour + ':' + parts.minute;
  const next = cards.find(card => card.dataset.start > now)?.dataset.start;
  for (const card of cards) {
    const {start, end} = card.dataset;
    const live = start <= now && (end ? now < end : now === start);
    const label = today && (live ? 'Em andamento' : start === next ? 'A seguir' : '');
    const badge = card.querySelector('.indicator');
    if (label && !badge) {
      const span = document.createElement('span');
      span.className = 'indicator';
      span.textContent = label;
      card.querySelector('.meta').after(span);
    } else if (label) {
      badge.textContent = label;
    } else {
      badge?.remove();
    }
  }
}

function makeGroup(label) {
  const section = document.createElement('section');
  section.className = 'slot';
  const heading = document.createElement('h3');
  heading.textContent = label;
  const group = document.createElement('div');
  group.className = 'sessions';
  section.append(heading, group);
  slots.append(section);
  return group;
}

function showSchedule() {
  if (controls.elements.view.value === 'time') {
    cards.forEach((card, index) => timeParents[index].append(card));
    slots.replaceChildren(...timeSlots);
    return;
  }
  slots.replaceChildren();
  const groups = new Map();
  for (const card of cards) {
    const label = card.dataset.roomName;
    if (!groups.has(label)) groups.set(label, makeGroup(label));
    groups.get(label).append(card);
  }
}

const dialog = document.querySelector('#person-dialog');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('summary[data-person], summary[data-workshop]').forEach(trigger => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      event.preventDefault();
      const person = trigger.dataset.person;
      const source = person ? document.getElementById('perfil-' + person) : trigger.closest('.activity');
      document.querySelector('#person-title').textContent = person
        ? source.querySelector('img').alt
        : source.querySelector('h4').textContent;
      const content = document.querySelector('#person-content');
      content.replaceChildren(source.querySelector('.detail-body').cloneNode(true));
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.hash.slice(1);
    dialog.close();
    document.getElementById(id)?.focus();
  });
}
controls.addEventListener('change', showSchedule);
controls.hidden = false;
showSchedule();
updateIndicators();
setInterval(updateIndicators, 15000);
