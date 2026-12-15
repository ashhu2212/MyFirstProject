'use strict';

const courses = [
  { id: 'design-systems', title: 'The Complete UI/UX Design Bootcamp', category: 'Design', instructor: 'Maya Chen', price: 64.99, originalPrice: 119.99, rating: 4.9, reviews: 2840, students: 18300, duration: '18h 24m', lessons: 42, level: 'All levels', label: 'BESTSELLER', art: '✳', bg: '#e5ead7', color: '#597a58' },
  { id: 'javascript', title: 'JavaScript: From Zero to Your First App', category: 'Development', instructor: 'Jordan Lee', price: 54.99, originalPrice: 89.99, rating: 4.8, reviews: 1920, students: 12600, duration: '21h 10m', lessons: 56, level: 'Beginner', label: 'TOP RATED', art: 'JS', bg: '#f2e7c9', color: '#a77b27' },
  { id: 'brand-story', title: 'Build a Brand People Remember', category: 'Business', instructor: 'Nina Alvarez', price: 44.99, originalPrice: 79.99, rating: 4.9, reviews: 978, students: 8400, duration: '12h 05m', lessons: 31, level: 'All levels', label: 'NEW', art: '✦', bg: '#f3ddd4', color: '#bd6d50' },
  { id: 'photography', title: 'Everyday Photography: Find Your Frame', category: 'Photography', instructor: 'Theo Williams', price: 39.99, originalPrice: 69.99, rating: 4.7, reviews: 754, students: 5900, duration: '9h 42m', lessons: 28, level: 'Beginner', label: '', art: '◉', bg: '#dce9e7', color: '#4b827b' },
  { id: 'data-storytelling', title: 'Data Storytelling with Python', category: 'Development', instructor: 'Amir Patel', price: 59.99, originalPrice: 99.99, rating: 4.8, reviews: 1320, students: 9700, duration: '16h 30m', lessons: 38, level: 'Intermediate', label: '', art: '{ }', bg: '#e3e3f0', color: '#62638f' },
  { id: 'illustration', title: 'Illustration for the Joy of It', category: 'Design', instructor: 'Sofia Martin', price: 34.99, originalPrice: 59.99, rating: 4.9, reviews: 1105, students: 7200, duration: '8h 15m', lessons: 26, level: 'All levels', label: 'STUDENT PICK', art: '✿', bg: '#f0dfe8', color: '#a75d82' },
  { id: 'mindful-work', title: 'A More Mindful Way to Work', category: 'Personal Growth', instructor: 'Elena Brooks', price: 29.99, originalPrice: 49.99, rating: 4.8, reviews: 863, students: 6800, duration: '6h 50m', lessons: 22, level: 'All levels', label: '', art: '☼', bg: '#e6e9d8', color: '#75834f' },
  { id: 'creative-writing', title: 'Write Stories That Stay With Us', category: 'Lifestyle', instructor: 'Rory James', price: 42.99, originalPrice: 74.99, rating: 4.7, reviews: 697, students: 5100, duration: '10h 20m', lessons: 30, level: 'Beginner', label: '', art: 'Aa', bg: '#e8e1d9', color: '#8b7157' }
];

const categories = [
  { name: 'Design', icon: '✳', tint: '#edf2e6', count: '120+ courses' },
  { name: 'Development', icon: '</>', tint: '#e9edf4', count: '95+ courses' },
  { name: 'Business', icon: '↗', tint: '#f5ebe1', count: '80+ courses' },
  { name: 'Photography', icon: '◉', tint: '#e6f0ee', count: '65+ courses' },
  { name: 'Personal Growth', icon: '☼', tint: '#f0f0e2', count: '70+ courses' },
  { name: 'Lifestyle', icon: '✿', tint: '#f3e8ec', count: '55+ courses' }
];

const reviews = [
  { quote: 'I came for a weekend course and left with the confidence to completely change my career. The lessons felt like having a brilliant friend in my corner.', name: 'Priya S.', detail: 'UX designer · Design Bootcamp', initials: 'PS', tint: '#8b9b81' },
  { quote: 'The best part is how practical everything is. I built a project I could actually show in an interview, and landed my first developer role two months later.', name: 'Marcus T.', detail: 'Frontend developer · JavaScript', initials: 'MT', tint: '#8a7795' },
  { quote: 'A genuinely lovely way to learn. I can fit a lesson into my lunch break, and I keep coming back because the instructors make even tricky things feel possible.', name: 'Elise R.', detail: 'Freelance illustrator · Illustration', initials: 'ER', tint: '#bd8268' }
];

const STORAGE = { cart: 'upskill-cart', user: 'upskill-user', learning: 'upskill-learning', saved: 'upskill-saved' };
const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from localStorage.`, error);
    return fallback;
  }
};
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save ${key} to localStorage.`, error);
    showToast('Your browser could not save this change.');
  }
};
let cart = readStore(STORAGE.cart, []);
let learner = readStore(STORAGE.user, null);
let learning = readStore(STORAGE.learning, []);
let savedCourses = readStore(STORAGE.saved, []);
let activeCategory = 'All courses';
let searchTerm = '';
let activeReview = 0;
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const money = amount => `$${amount.toFixed(2)}`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const getCourse = id => courses.find(course => course.id === id);

function renderCategories() {
  $('#category-grid').innerHTML = categories.map(category => `
    <button class="category-card" type="button" data-category="${escapeHTML(category.name)}" style="--category-bg:${category.tint}">
      <span class="category-emoji">${escapeHTML(category.icon)}</span>
      <span><span class="category-name">${escapeHTML(category.name)}</span><span class="category-count">${escapeHTML(category.count)}</span></span>
    </button>`).join('');
  $('#filter-pills').innerHTML = ['All courses', ...categories.map(category => category.name)].map(name => `
    <button class="filter-pill${name === activeCategory ? ' active' : ''}" type="button" data-filter="${escapeHTML(name)}">${escapeHTML(name)}</button>`).join('');
}

function getVisibleCourses() {
  const query = searchTerm.trim().toLowerCase();
  let visible = courses.filter(course => {
    const categoryMatches = activeCategory === 'All courses' || course.category === activeCategory;
    const queryMatches = !query || [course.title, course.category, course.instructor, course.level].some(value => value.toLowerCase().includes(query));
    return categoryMatches && queryMatches;
  });
  const sort = $('#sort-courses').value;
  if (sort === 'rating') visible.sort((a, b) => b.rating - a.rating);
  if (sort === 'price-low') visible.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') visible.sort((a, b) => b.price - a.price);
  if (sort === 'popular') visible.sort((a, b) => b.students - a.students);
  return visible;
}

function renderCourses() {
  const visible = getVisibleCourses();
  $('#course-grid').innerHTML = visible.map(course => `
    <article class="course-card">
      <div class="course-image" role="button" tabindex="0" data-detail="${course.id}" aria-label="View ${escapeHTML(course.title)}" style="--course-bg:${course.bg};--art-color:${course.color}">
        ${course.label ? `<span class="course-label">${escapeHTML(course.label)}</span>` : ''}
        <button class="save-button${savedCourses.includes(course.id) ? ' saved' : ''}" type="button" data-save="${course.id}" aria-label="${savedCourses.includes(course.id) ? 'Remove from saved' : 'Save course'}">${savedCourses.includes(course.id) ? '♥' : '♡'}</button>
        <span class="course-art"><span>${escapeHTML(course.art)}</span></span>
      </div>
      <div class="course-content">
        <span class="course-category">${escapeHTML(course.category)}</span>
        <h3 class="course-title" role="button" tabindex="0" data-detail="${course.id}">${escapeHTML(course.title)}</h3>
        <p class="course-instructor">by ${escapeHTML(course.instructor)}</p>
        <div class="course-meta"><span class="course-rating">${course.rating.toFixed(1)}</span><span class="stars">★★★★★</span><span>(${course.reviews.toLocaleString()})</span><span class="meta-dot">·</span><span>${escapeHTML(course.duration)}</span></div>
        <div class="course-bottom"><span class="course-price">${money(course.price)} <del>${money(course.originalPrice)}</del></span><button class="add-course" type="button" data-add="${course.id}" aria-label="Add ${escapeHTML(course.title)} to cart">+</button></div>
      </div>
    </article>`).join('');
  $('#empty-state').hidden = visible.length > 0;
}

function renderCart() {
  cart = cart.filter((id, index) => getCourse(id) && cart.indexOf(id) === index);
  writeStore(STORAGE.cart, cart);
  const items = cart.map(getCourse);
  const count = items.length;
  $('#cart-count').textContent = count;
  $('#cart-title-count').textContent = `(${count})`;
  $('#cart-items').innerHTML = items.map(course => `
    <article class="cart-item">
      <div class="cart-thumb" style="--course-bg:${course.bg};--art-color:${course.color}">${escapeHTML(course.art)}</div>
      <div><h3>${escapeHTML(course.title)}</h3><p>${escapeHTML(course.instructor)}</p><button class="remove-item" type="button" data-remove="${course.id}">Remove</button></div>
      <strong class="cart-item-price">${money(course.price)}</strong>
    </article>`).join('');
  $('#cart-subtotal').textContent = money(items.reduce((sum, course) => sum + course.price, 0));
  $('#cart-empty').classList.toggle('visible', count === 0);
  $('#cart-summary').classList.toggle('hidden', count === 0);
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function addToCart(id, openCheckout = false) {
  if (learning.some(item => item.courseId === id)) {
    showToast('You already own this course — find it in My learning.');
    if (openCheckout) showLearning();
    return;
  }
  if (!cart.includes(id)) {
    cart.push(id);
    writeStore(STORAGE.cart, cart);
    renderCart();
    showToast('Added to your cart.');
  } else {
    showToast('That course is already in your cart.');
  }
  if (openCheckout) showCheckout();
}

function openCart() {
  $('#overlay').hidden = false;
  requestAnimationFrame(() => $('#cart-panel').classList.add('open'));
  $('#cart-panel').setAttribute('aria-hidden', 'false');
  document.body.classList.add('panel-open');
}

function closePanels() {
  $('#cart-panel').classList.remove('open');
  $('#cart-panel').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
  document.body.classList.remove('panel-open');
}

function openDialog(html) {
  const dialog = $('#app-dialog');
  $('#dialog-content').innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeDialog() {
  const dialog = $('#app-dialog');
  if (dialog.open) dialog.close();
  document.body.classList.remove('dialog-open');
}

function showAuth(mode = 'register') {
  const isRegister = mode === 'register';
  openDialog(`
    <div class="dialog-eyebrow">YOUR NEXT CHAPTER</div>
    <h2 class="dialog-title" id="dialog-title">${isRegister ? 'Start learning today.' : 'Welcome back.'}</h2>
    <p class="dialog-subtitle">${isRegister ? 'Create your free UpSkill account and keep all your learning in one place.' : 'Sign in to pick up right where you left off.'}</p>
    <div class="auth-tabs"><button type="button" class="auth-tab${isRegister ? ' active' : ''}" data-auth-mode="register">Create account</button><button type="button" class="auth-tab${!isRegister ? ' active' : ''}" data-auth-mode="login">Log in</button></div>
    <form id="auth-form" data-mode="${mode}">
      ${isRegister ? '<label class="form-field">Your name<input name="name" autocomplete="name" required minlength="2" placeholder="Alex Morgan"></label>' : ''}
      <label class="form-field">Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label class="form-field">Password<input name="password" type="password" autocomplete="${isRegister ? 'new-password' : 'current-password'}" required minlength="6" placeholder="At least 6 characters"></label>
      <p class="form-error" id="form-error" aria-live="polite"></p>
      <button class="button button-dark button-full" type="submit">${isRegister ? 'Create my account' : 'Log in'} <span>→</span></button>
    </form>
    <p class="dialog-subtitle" style="margin:15px 0 0;font-size:9px">Demo account experience. Your password is never stored or sent anywhere.</p>`);
}

function showCourseDetail(id) {
  const course = getCourse(id);
  if (!course) return;
  const lessonNames = ['Getting started and setting your goals', 'The foundations you need to know', 'Build your first project together', 'Make it your own: practical exercises', 'What comes next? Keep your momentum'];
  openDialog(`
    <div class="detail-visual" style="--course-bg:${course.bg};--art-color:${course.color}"><span>${escapeHTML(course.art)}</span></div>
    <div class="dialog-eyebrow">${escapeHTML(course.category)} · ${escapeHTML(course.level)}</div>
    <h2 class="dialog-title" id="dialog-title">${escapeHTML(course.title)}</h2>
    <p class="dialog-subtitle">A practical, thoughtfully paced course from ${escapeHTML(course.instructor)}. Build confidence with hands-on lessons you can put to work right away.</p>
    <div class="detail-stats"><span><strong>★ ${course.rating.toFixed(1)}</strong> (${course.reviews.toLocaleString()} reviews)</span><span>${course.students.toLocaleString()} students</span><span>${escapeHTML(course.duration)}</span></div>
    <div class="curriculum"><h3>What you'll learn · ${course.lessons} lessons</h3>${lessonNames.map((lesson, index) => `<div class="lesson-row"><span>${index + 1}. ${escapeHTML(lesson)}</span><span>${index + 1}–${index + 2} lessons</span></div>`).join('')}</div>
    <div class="dialog-actions"><span class="dialog-price">${money(course.price)} <del>${money(course.originalPrice)}</del></span><div><button class="button button-outline" type="button" data-add="${course.id}" data-close-dialog>＋ Add to cart</button> <button class="button button-dark" type="button" data-buy="${course.id}">Buy now →</button></div></div>`);
}

function showLearning() {
  const items = learning.map(item => ({ ...item, course: getCourse(item.courseId) })).filter(item => item.course);
  const content = items.length ? items.map(item => {
    const progress = Math.max(0, Math.min(100, Number(item.progress) || 0));
    return `<article class="learning-card">
      <div class="learning-card-top"><div class="learning-thumb" style="--course-bg:${item.course.bg};--art-color:${item.course.color}">${escapeHTML(item.course.art)}</div><div><h3>${escapeHTML(item.course.title)}</h3><p>Instructor: ${escapeHTML(item.course.instructor)}</p></div></div>
      <div class="progress-track" aria-label="Course progress"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="learning-controls"><span>${progress}% complete</span>${progress < 100 ? `<button type="button" data-progress="${item.courseId}">Complete next lesson +</button>` : '<span>✓ Course complete</span>'}</div>
    </article>`;
  }).join('') : `<div class="cart-empty visible" style="padding:35px 0"><span>✳</span><h3>Your learning journey starts here</h3><p>Enroll in a course and it’ll be waiting for you here.</p><button class="button button-dark" type="button" data-action="dialog-explore">Explore courses</button></div>`;
  openDialog(`
    <div class="dialog-eyebrow">${learner ? `HELLO, ${escapeHTML(learner.name || learner.email.split('@')[0]).toUpperCase()}` : 'YOUR PERSONAL LEARNING SPACE'}</div>
    <h2 class="dialog-title" id="dialog-title">My learning</h2>
    <p class="dialog-subtitle">${items.length ? `You've got ${items.length} course${items.length === 1 ? '' : 's'} in progress. Keep your momentum going.` : 'Your enrolled courses and progress will show up here.'}</p>
    <div class="learning-list">${content}</div>`);
}

function showCheckout() {
  closePanels();
  const items = cart.map(getCourse).filter(Boolean);
  if (!items.length) {
    showToast('Your cart is empty.');
    return;
  }
  const subtotal = items.reduce((sum, course) => sum + course.price, 0);
  openDialog(`
    <div class="dialog-eyebrow">ALMOST YOURS</div>
    <h2 class="dialog-title" id="dialog-title">Complete your order.</h2>
    <p class="dialog-subtitle">This is a demo checkout. No payment will be taken.</p>
    <div class="checkout-summary">${items.map(course => `<div class="checkout-line"><span>${escapeHTML(course.title)}</span><strong>${money(course.price)}</strong></div>`).join('')}<div class="checkout-line total"><span>Total today</span><span>${money(subtotal)}</span></div></div>
    <form id="checkout-form">
      <label class="form-field">Full name<input name="name" autocomplete="name" required value="${learner ? escapeHTML(learner.name || '') : ''}" placeholder="Alex Morgan"></label>
      <label class="form-field">Email address<input name="email" type="email" autocomplete="email" required value="${learner ? escapeHTML(learner.email) : ''}" placeholder="you@example.com"></label>
      <p class="form-error" id="form-error" aria-live="polite"></p>
      <button class="button button-dark button-full" type="submit">Place demo order · ${money(subtotal)} <span>→</span></button>
    </form>`);
}

function showOrderSuccess(count) {
  openDialog(`
    <div class="order-success"><div class="success-mark">✓</div><div class="dialog-eyebrow">YOU'RE IN</div><h2 id="dialog-title">Your next chapter starts now.</h2><p>${count} course${count === 1 ? '' : 's'} added to My learning. Your progress will be saved on this device.</p><button class="button button-dark" type="button" data-action="success-learning">Go to My learning <span>→</span></button></div>`);
}

function renderReview() {
  const review = reviews[activeReview];
  $('#testimonial-card').innerHTML = `<div class="testimonial-stars">★★★★★</div><blockquote class="testimonial-quote">“${escapeHTML(review.quote)}”</blockquote><div class="review-person"><span class="review-avatar" style="background:${review.tint}">${escapeHTML(review.initials)}</span><span><strong>${escapeHTML(review.name)}</strong><small>${escapeHTML(review.detail)}</small></span></div>`;
}

function setCategory(category) {
  activeCategory = category;
  renderCategories();
  renderCourses();
  $('#courses').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-action], [data-add], [data-buy], [data-detail], [data-filter], [data-category], [data-remove], [data-save], [data-auth-mode], [data-progress]');
  if (!target) return;

  if (target.dataset.action === 'cart') openCart();
  if (target.dataset.action === 'close') closePanels();
  if (target.dataset.action === 'auth') showAuth('register');
  if (target.dataset.action === 'login') showAuth('login');
  if (target.dataset.action === 'learning') showLearning();
  if (target.dataset.action === 'checkout') showCheckout();
  if (target.dataset.action === 'dialog-close') closeDialog();
  if (target.dataset.action === 'dialog-explore') { closeDialog(); $('#courses').scrollIntoView({ behavior: 'smooth' }); }
  if (target.dataset.action === 'success-learning') { closeDialog(); showLearning(); }
  if (target.dataset.authMode) showAuth(target.dataset.authMode);
  if (target.dataset.filter) setCategory(target.dataset.filter);
  if (target.dataset.category) setCategory(target.dataset.category);
  if (target.dataset.detail) showCourseDetail(target.dataset.detail);
  if (target.dataset.add) {
    addToCart(target.dataset.add);
    if (target.hasAttribute('data-close-dialog')) closeDialog();
  }
  if (target.dataset.buy) {
    const id = target.dataset.buy;
    closeDialog();
    addToCart(id, true);
  }
  if (target.dataset.remove) {
    cart = cart.filter(id => id !== target.dataset.remove);
    writeStore(STORAGE.cart, cart);
    renderCart();
  }
  if (target.dataset.save) {
    const id = target.dataset.save;
    savedCourses = savedCourses.includes(id) ? savedCourses.filter(item => item !== id) : [...savedCourses, id];
    writeStore(STORAGE.saved, savedCourses);
    renderCourses();
  }
  if (target.dataset.progress) {
    const item = learning.find(course => course.courseId === target.dataset.progress);
    if (item) {
      item.progress = Math.min(100, (Number(item.progress) || 0) + 20);
      writeStore(STORAGE.learning, learning);
      showLearning();
      showToast(item.progress === 100 ? 'Course completed — nicely done!' : 'Progress saved. Keep it up!');
    }
  }
});

document.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-detail]')) {
    event.preventDefault();
    showCourseDetail(event.target.dataset.detail);
  }
  if (event.key === 'Escape') closePanels();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    $('#global-search').focus();
  }
});

$('#overlay').addEventListener('click', closePanels);
$('#app-dialog').addEventListener('click', event => {
  if (event.target === $('#app-dialog')) closeDialog();
});
$('#app-dialog').addEventListener('close', () => document.body.classList.remove('dialog-open'));
$('#global-search').addEventListener('input', event => {
  searchTerm = event.target.value;
  renderCourses();
  if (searchTerm) $('#courses').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#sort-courses').addEventListener('change', renderCourses);
$('#clear-filters').addEventListener('click', event => {
  event.preventDefault();
  activeCategory = 'All courses';
  searchTerm = '';
  $('#global-search').value = '';
  renderCategories();
  renderCourses();
});
$('#prev-review').addEventListener('click', () => {
  activeReview = (activeReview + reviews.length - 1) % reviews.length;
  renderReview();
});
$('#next-review').addEventListener('click', () => {
  activeReview = (activeReview + 1) % reviews.length;
  renderReview();
});
$('.menu-toggle').addEventListener('click', event => {
  const nav = $('.main-nav');
  const isOpen = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});
$('.main-nav').addEventListener('click', event => {
  if (event.target.closest('a')) {
    $('.main-nav').classList.remove('open');
    $('.menu-toggle').setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('submit', event => {
  if (event.target.id === 'auth-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = String(formData.get('email')).trim().toLowerCase();
    const name = event.target.dataset.mode === 'register' ? String(formData.get('name')).trim() : email.split('@')[0];
    learner = { name, email };
    writeStore(STORAGE.user, learner);
    closeDialog();
    showToast(`Welcome${name ? `, ${name.split(' ')[0]}` : ''}! Your learning space is ready.`);
  }
  if (event.target.id === 'checkout-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = String(formData.get('name')).trim();
    const email = String(formData.get('email')).trim().toLowerCase();
    const purchased = cart.map(getCourse).filter(Boolean);
    const alreadyEnrolled = new Set(learning.map(item => item.courseId));
    purchased.forEach(course => {
      if (!alreadyEnrolled.has(course.id)) learning.push({ courseId: course.id, progress: 0 });
    });
    learner = { name, email };
    writeStore(STORAGE.user, learner);
    writeStore(STORAGE.learning, learning);
    cart = [];
    writeStore(STORAGE.cart, cart);
    renderCart();
    showOrderSuccess(purchased.length);
  }
  if (event.target.id === 'newsletter-form') {
    event.preventDefault();
    $('#newsletter-message').textContent = 'You’re on the list! Watch your inbox for something good.';
    $('#newsletter-message').classList.add('success');
    event.target.reset();
  }
});

renderCategories();
renderCourses();
renderCart();
renderReview();
