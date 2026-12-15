const progress = document.querySelector('.progress');
let pending = false;
function updateProgress() {
  const end = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = end > 0 ? Math.min(1, Math.max(0, window.scrollY / end)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
  pending = false;
}
function requestProgress() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(updateProgress);
  }
}
window.addEventListener('scroll', requestProgress, {passive:true});
window.addEventListener('resize', requestProgress, {passive:true});
window.addEventListener('load', requestProgress, {once:true});
updateProgress();
