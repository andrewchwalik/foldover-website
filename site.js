// Sample content, laid out to match MomentumRoot in the released native app.
const currentTasks = [['Call the dentist', false], ['Read 10 pages', false, true], ['Walk the dog', false], ['Plan the weekend', false], ['Drink a glass of water', true]];
const pastTasks = [['Plan the week', true], ['Clear my desk', true], ['Read a chapter', 'past'], ['Make time for a walk', 'past']];
const settingsIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="15" cy="6" r="2" fill="#f2f2f0"/><circle cx="8" cy="12" r="2" fill="#f2f2f0"/><circle cx="15" cy="18" r="2" fill="#f2f2f0"/></svg>';
for (const el of document.querySelectorAll('[data-screen]')) {
  const history = el.dataset.screen === 'history';
  const names = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
  el.setAttribute('role','img');
  el.setAttribute('aria-label', `Foldover ${history ? 'Monday history, November 23. Two of four tasks completed.' : 'weekly planner'} layout with sample tasks`);
  const days = names.map((day, index) => {
    const expanded = index === (history ? 0 : 1);
    const tasks = history ? pastTasks : currentTasks;
    const rows = expanded ? `<div class="native-tasks">${tasks.map(([title, state, recurring]) => `<div class="native-task ${state === true ? 'done' : state === 'past' ? 'past' : ''}"><i>${state === true ? '✓' : state === 'past' ? '−' : ''}</i><div><span>${title}</span>${state === 'past' ? '<small>Not completed</small>' : ''}</div>${recurring ? '<b class="repeat">⇄</b>' : ''}${history ? '' : '<b class="edit">╱</b>'}</div>`).join('')}</div>` : '';
    return `<div class="native-day ${expanded ? 'expanded' : ''}"><div class="native-day-heading"><strong>${day}</strong><small>Nov. ${23+index}</small><em>${expanded ? (history ? '2/4' : '1/5') : '0/2'}</em></div>${rows}</div>`;
  }).join('');
  el.innerHTML = `<div class="screen native-screen"><div class="status"><b>9:41</b><span>▮▮▮ ▰</span></div><div class="island"></div><div class="native-brand">${history ? '<img src="assets/foldover-header.png" alt="">' : '<img src="assets/foldover.png" alt="">Foldover'}<span>${settingsIcon}</span></div><div class="native-input"><b>＋</b>Add for ${history ? 'Monday' : 'Tuesday'}…</div><div class="native-week">${days}</div><div class="home-bar"></div></div>`;
}
const reviews = Array.from(document.querySelectorAll('.story-cards .story'));
let firstReview = 0;

function moveReviews(offset) {
  firstReview = (firstReview + reviews.length + offset) % reviews.length;
  const container = reviews[0].parentElement;
  for (let index = 0; index < reviews.length; index++) {
    const review = reviews[(firstReview + index) % reviews.length];
    review.hidden = index >= 2;
    container.append(review);
  }
}

const reviewPanel = document.querySelector('.story-cards');
if (reviewPanel && reviews.length > 2) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  window.setInterval(() => {
    if (document.hidden || reviewPanel.matches(':hover, :focus-within')) return;
    moveReviews(2);
  }, reducedMotion.matches ? 18000 : 9000);
}
