import './styles/main.css';
import { initNavigation } from './js/navigation.js';
import { initVideo } from './js/video.js';
import { initArticleModal } from './js/article-modal.js';
import { initForms } from './js/forms.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initVideo();
  initArticleModal();
  initForms();

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
});
