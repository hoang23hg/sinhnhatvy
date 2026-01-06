document.addEventListener('DOMContentLoaded', () => {
    // 1. AOS Init
    AOS.init({ duration: 1000, once: false, mirror: true });

    // 2. Swiper Init
    const swiper = new Swiper(".mySwiper", {
        effect: "cards",
        grabCursor: true,
        autoplay: { delay: 3000, disableOnInteraction: false }, // Chậm lại chút để xem ảnh
        pagination: { el: ".swiper-pagination", clickable: true },
    });
    // 3. TẠO BLURRED BACKGROUND & LIGHTBOX CHO SLIDE
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    document.querySelectorAll('.swiper-slide').forEach(slide => {
        const img = slide.querySelector('img');
        if(img) {
            // A. Gán ảnh làm nền mờ (Blurred Background)
            slide.style.setProperty('--bg-image', `url(${img.src})`);

            // B. Sự kiện Click để phóng to (Lightbox)
            slide.addEventListener('click', () => {
                lightbox.style.display = "flex";
                lightboxImg.src = img.src; // Lấy src ảnh hiện tại gán cho lightbox
                swiper.autoplay.stop(); // Tạm dừng slide khi xem ảnh
            });
        }
    });

    // Đóng Lightbox
    lightboxClose.addEventListener('click', () => {
        lightbox.style.display = "none";
        swiper.autoplay.start();
    });

    lightbox.addEventListener('click', (e) => {
        if(e.target !== lightboxImg) {
            lightbox.style.display = "none";
            swiper.autoplay.start();
        }
    });

    // 4. Music Control
    const overlay = document.getElementById('welcome-overlay');
    const btnEnter = document.getElementById('btn-enter');
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const icon = musicBtn.querySelector('i');
    let isPlaying = false;

    // Khi nhấn nút "Mở quà" -> Ẩn overlay & Phát nhạc ngay lập tức
    btnEnter.addEventListener('click', () => {
        bgMusic.play().then(() => {
            isPlaying = true;
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        }).catch(err => console.log("Lỗi phát nhạc:", err));

        // Ẩn màn hình chào
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
            // Kích hoạt animation chữ sau khi vào
            document.querySelector('.header-section h1').style.animationPlayState = 'running';
        }, 800);
    });

    // 5. Floating Hearts (Tối ưu)
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.style.left = Math.random() * 100 + 'vw';
        const size = Math.random() * 15 + 10; 
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 8000); 
    }
    setInterval(createFloatingHeart, 600); // 0.6s tạo 1 tim

    // 6. Gift Box & Fireworks
    const giftBox = document.getElementById('giftBox');
    const modal = document.getElementById('qrModal');
    const closeBtn = document.querySelector('.close-btn');

    giftBox.addEventListener('click', () => {
        // Hiệu ứng biến mất bùng nổ
        giftBox.style.transition = "all 0.5s ease";
        giftBox.style.transform = "scale(3) rotate(15deg)";
        giftBox.style.opacity = "0";
        
        triggerFireworks();
        
        setTimeout(() => {
            modal.style.display = 'flex';
        }, 500);
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
        }
    });

    function triggerFireworks() {
        var duration = 3 * 1000;
        var end = Date.now() + duration;
        (function frame() {
            confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, zIndex: 10002 });
            confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, zIndex: 10002 });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }
    
    // Fireworks footer
    const footer = document.getElementById('footer');
    let footerFireworksTriggered = false;
    window.addEventListener('scroll', () => {
        const position = footer.getBoundingClientRect();
        if(position.top < window.innerHeight && !footerFireworksTriggered) {
            footerFireworksTriggered = true;
            triggerFireworks();
        }
    });
});