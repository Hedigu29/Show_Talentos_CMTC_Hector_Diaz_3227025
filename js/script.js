document.addEventListener('DOMContentLoaded', () => {
    initLightbox();
});


function initLightbox() {

    const lightboxModal = document.createElement('div');
    lightboxModal.id = 'lightbox-modal';

    Object.assign(lightboxModal.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(30, 37, 43, 0.95)',
        display: 'none',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '1000',
        opacity: '0',
        transition: 'opacity 0.3s ease',
        cursor: 'zoom-out'
    });

    const lightboxImg = document.createElement('img');
    Object.assign(lightboxImg.style, {
        maxWidth: '90%',
        maxHeight: '85%',
        borderRadius: '6px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        cursor: 'default',
        transform: 'scale(0.95)',
        transition: 'transform 0.3s ease'
    });

    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    Object.assign(closeBtn.style, {
        position: 'absolute',
        top: '20px',
        right: '30px',
        color: '#ffffff',
        fontSize: '40px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'color 0.2s ease'
    });
    

    closeBtn.addEventListener('mouseenter', () => closeBtn.style.color = '#39A900');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.color = '#ffffff');

    lightboxModal.appendChild(closeBtn);
    lightboxModal.appendChild(lightboxImg);
    document.body.appendChild(lightboxModal);


    const galleryImages = document.querySelectorAll('.media-grid .media-item img');

    galleryImages.forEach(image => {
        image.style.cursor = 'zoom-in';
        
        image.addEventListener('click', (e) => {
            e.stopPropagation();
            const src = image.getAttribute('src');
            const alt = image.getAttribute('alt');

            lightboxImg.setAttribute('src', src);
            lightboxImg.setAttribute('alt', alt);

            lightboxModal.style.display = 'flex';
            setTimeout(() => {
                lightboxModal.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            }, 10);
        });
    });


    const closeModal = () => {
        lightboxModal.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.95)';
        setTimeout(() => {
            lightboxModal.style.display = 'none';
        }, 300);
    };


    closeBtn.addEventListener('click', closeModal);
    lightboxModal.addEventListener('click', closeModal);
    

    lightboxImg.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.style.display === 'flex') {
            closeModal();
        }
    });
}