const topLink = document.querySelector('.to-top');
function updateTopLink() {
  topLink.classList.toggle('visible', window.scrollY > 350);
}
window.addEventListener('scroll', updateTopLink, {passive:true});
updateTopLink();
