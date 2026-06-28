document.addEventListener('DOMContentLoaded', () => {
    const song = document.getElementById('wedding-song');
    const hero = document.getElementById('hero');
    const heartShape = document.getElementById('heart-shape'); // Убедитесь, что ID совпадает с HTML
    const playOverlay = document.getElementById('play-overlay');
    const startBtn = document.getElementById('start-btn');
    const slideshowContainer = document.querySelector('.slideshow-container');
    const modalEl = document.getElementById('love-modal');

    // Проверка на существование модального окна Bootstrap
    const modal = modalEl ? new bootstrap.Modal(modalEl) : null;

    const romanticMessage = document.getElementById('romantic-message');
    const nextBtn = document.getElementById('next-confession-btn');

    const photos = [
        '/images/photo_2026-01-09_13-11-39.jpg',
        '/images/photo_2026-01-09_13-11-40.jpg',
        '/images/photo_2026-06-28_16-18-41.jpg',
        '/images/photo_2026-01-09_13-12-48.jpg',
        '/images/photo_2026-01-09_13-12-48 (2).jpg',
        '/images/photo_2026-01-09_13-12-47.jpg',
        '/images/photo_2026-01-09_13-12-44.jpg'
    ];

    let currentSlide = 0;
    let slideInterval;
    let isInitialized = false;

    startBtn.addEventListener('click', () => {
        song.volume = 0.5;
        song.play().then(() => {
            console.log('Аудио запущено');
            playOverlay.classList.add('hidden');
            hero.style.pointerEvents = 'auto';

            if (!isInitialized) {
                initSlideshow();
                setupConfessions();
                isInitialized = true;
            }
        }).catch(error => {
            console.error('Ошибка аудио:', error);
            alert('Не удалось запустить аудио. Проверьте файл в папке wwwroot/audio/');
        });
    });

    function initSlideshow() {
        if (photos.length === 0) return;

        photos.forEach((src, index) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = `Slide \${index + 1}`; // Исправлено экранирование
            img.className = 'slide-image';

            img.onerror = (e) => {
                console.warn(`Фото не найдено: \${src}`);
                img.style.display = 'none';

                const placeholder = document.createElement('div');
                placeholder.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(50,50,50,0.8);color:#fff;display:flex;justify-content:center;align-items:center;font-family:sans-serif;z-index:10;";
                placeholder.innerText = `Фото не найдено: \${src.split('/').pop()}`;
                slideshowContainer.appendChild(placeholder);
            };

            if (index === 0) img.classList.add('active');
            slideshowContainer.appendChild(img);
        });

        function changeSlide() {
            const images = document.querySelectorAll('.slide-image');
            if (images.length === 0) return;

            const currentImg = images[currentSlide];
            currentSlide = (currentSlide + 1) % images.length;
            const nextImg = images[currentSlide];

            currentImg.classList.add('pixelated-effect');

            setTimeout(() => {
                currentImg.classList.remove('active', 'pixelated-effect');
                nextImg.classList.add('active');
            }, 1000);
        }

        slideInterval = setInterval(changeSlide, 5000);
    }

    function setupConfessions() {
        const confessions = [
            `Эта строка кода — самое честное, что я могу написать: return "I love you". Потому что моя любовь к тебе — это не переменная, а константа.`,
            `Ты — мой главный алгоритм счастья. С тобой даже самые сложные задачи решаются легко.`,
            `Пусть наша история будет долгой, без критических ошибок и с бесконечным количеством счастливых релизов.`
        ];

        let currentConfessionIndex = 0;

        // Проверка существования элемента перед навешиванием события
        if (heartShape) {
            heartShape.addEventListener('click', () => {
                if (modal) {
                    modal.show();
                    updateMessage(confessions[currentConfessionIndex]);
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentConfessionIndex = (currentConfessionIndex + 1) % confessions.length;
                updateMessage(confessions[currentConfessionIndex]);
            });
        }

        function updateMessage(text) {
            if (!romanticMessage) return;

            romanticMessage.style.opacity = '0';
            romanticMessage.style.transform = 'translateY(10px)';

            setTimeout(() => {
                romanticMessage.textContent = text;
                romanticMessage.style.opacity = '1';
                romanticMessage.style.transform = 'translateY(0)';
            }, 300);
        }
    }
});
