const filters = document.querySelector('.filters');
const room = document.querySelector('#room');
const activity = document.querySelector('#activity');
const cards = [...document.querySelectorAll('.sessions article')];
const slots = document.querySelectorAll('.slot');
function addOptions(select, values) {
  for (const value of new Set(values)) select.add(new Option(value, value));
}
addOptions(room, cards.map(card => card.dataset.room));
addOptions(activity, cards.flatMap(card => card.dataset.type.split(' ')));
function filterSchedule() {
  let count = 0;
  for (const card of cards) {
    const matchesRoom = !room.value || room.value === card.dataset.room;
    const matchesActivity = !activity.value || card.dataset.type.split(' ').includes(activity.value);
    card.hidden = !(matchesRoom && matchesActivity);
    if (!card.hidden) count++;
  }
  for (const slot of slots) slot.hidden = !slot.querySelector('article:not([hidden])');
  document.querySelector('#status').textContent = count ? count + (count === 1 ? ' atividade na grade.' : ' atividades na grade.') : 'Nenhuma atividade para esta combinação.';
}
filters.addEventListener('change', filterSchedule);
filters.hidden = false;
filterSchedule();
