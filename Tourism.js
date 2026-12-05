
document.querySelectorAll('.more-info').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault(); // منع الانتقال إلى الرابط
        const info = link.dataset.info; // جلب المعلومات من خاصية data-info
        alert(info); 
    });
});
