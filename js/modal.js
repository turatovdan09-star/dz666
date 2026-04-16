const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.modal_close');
const nextBtn = document.querySelector('#next');

const timer = setTimeout(openModal, 10000);
function openModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 

    window.removeEventListener('scroll', showByScroll);
    clearTimeout(timer); 
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

setInterval(() => {
    nextBtn.click();
}, 5000);
function showByScroll() {
    if (window.pageYOffset + document.documentElement.clientHeight >= document.documentElement.scrollHeight) {
        openModal();
    }
}
window.addEventListener('scroll', showByScroll);
modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
});
closeBtn.onclick = closeModal;

