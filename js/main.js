// ============================================
// Portfolio Data
// ============================================
const portfolioData = [
    {
        id: 1,
        title: '少年创境',
        category: '3d',
        type: 'image',
        desc: '充满想象力的少年奇幻世界，融合了东方美学与现代3D技术，打造独特的视觉风格。',
        software: ['3ds Max', 'Substance Painter', 'Unreal Engine'],
        images: [
            'images/portfolio/shaonian/少年创境_1.jpeg',
            'images/portfolio/shaonian/少年创境_2.jpeg',
            'images/portfolio/shaonian/少年创境_3.jpeg',
            'images/portfolio/shaonian/少年创境_4.jpeg',
            'images/portfolio/shaonian/少年创境_5.jpeg',
            'images/portfolio/shaonian/少年创境_6.jpeg',
            'images/portfolio/shaonian/少年创境_7.jpeg',
            'images/portfolio/shaonian/少年创境_8.jpeg',
            'images/portfolio/shaonian/少年创境_9.jpeg'
        ],
        thumbnail: 'images/portfolio/shaonian/少年创境_1.jpeg'
    },
    {
        id: 2,
        title: '糖跳跳时空漫游记',
        category: '3d',
        type: 'image',
        desc: '可爱的卡通风格场景设计，充满童趣的色彩搭配和精致的细节处理。',
        software: ['Blender', 'Substance Painter', 'Photoshop'],
        images: [
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_1.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_2.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_3.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_4.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_5.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_6.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_7.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_8.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_9.jpeg',
            'images/portfolio/tiaotiao/糖跳跳时空漫游记_10.jpeg'
        ],
        thumbnail: 'images/portfolio/tiaotiao/糖跳跳时空漫游记_1.jpeg'
    },
    {
        id: 3,
        title: '车企作品',
        category: '3d',
        type: 'image',
        desc: '汽车品牌展示项目，高品质的渲染效果和精准的建模细节。',
        software: ['3ds Max', 'V-Ray', 'Photoshop'],
        images: [
            'images/portfolio/cheqi/车企作品_1.jpeg',
            'images/portfolio/cheqi/车企作品_2.jpeg',
            'images/portfolio/cheqi/车企作品_3.jpeg',
            'images/portfolio/cheqi/车企作品_4.jpeg',
            'images/portfolio/cheqi/车企作品_5.jpeg',
            'images/portfolio/cheqi/车企作品_6.jpeg',
            'images/portfolio/cheqi/车企作品_7.jpeg',
            'images/portfolio/cheqi/车企作品_8.jpeg',
            'images/portfolio/cheqi/车企作品_9.jpeg',
            'images/portfolio/cheqi/车企作品_10.jpeg',
            'images/portfolio/cheqi/车企作品_11.jpeg',
            'images/portfolio/cheqi/车企作品_12.jpeg'
        ],
        thumbnail: 'images/portfolio/cheqi/车企作品_1.jpeg'
    },
    {
        id: 4,
        title: '其他作品集锦',
        category: '3d',
        type: 'image',
        desc: '多样化的3D作品展示，包含场景、道具、角色等多种类型。',
        software: ['3ds Max', 'Maya', 'ZBrush', 'Substance Painter'],
        images: [
            'images/portfolio/other/其他作品_1.jpeg',
            'images/portfolio/other/其他作品_2.jpeg',
            'images/portfolio/other/其他作品_3.jpeg',
            'images/portfolio/other/其他作品_4.jpeg',
            'images/portfolio/other/其他作品_5.jpeg',
            'images/portfolio/other/其他作品_6.jpeg',
            'images/portfolio/other/其他作品_7.jpeg',
            'images/portfolio/other/其他作品_8.jpeg',
            'images/portfolio/other/其他作品_9.jpeg',
            'images/portfolio/other/其他作品_10.jpeg',
            'images/portfolio/other/其他作品_11.jpeg',
            'images/portfolio/other/其他作品_12.jpeg',
            'images/portfolio/other/其他作品_13.jpeg',
            'images/portfolio/other/其他作品_14.jpeg',
            'images/portfolio/other/其他作品_15.jpeg',
            'images/portfolio/other/其他作品_16.jpeg',
            'images/portfolio/other/其他作品_17.jpeg',
            'images/portfolio/other/其他作品_18.jpeg',
            'images/portfolio/other/其他作品_19.jpeg',
            'images/portfolio/other/其他作品_20.jpeg',
            'images/portfolio/other/其他作品_21.jpeg',
            'images/portfolio/other/其他作品_22.jpeg',
            'images/portfolio/other/其他作品_23.jpeg'
        ],
        thumbnail: 'images/portfolio/other/其他作品_1.jpeg'
    },
    {
        id: 5,
        title: '作品视频 1',
        category: 'video',
        type: 'video',
        desc: '动态场景展示，展现环境设计的完整流程和最终效果。',
        software: ['Unreal Engine', 'After Effects'],
        video: 'videos/portfolio/作品视频_1.mp4',
        thumbnail: 'images/thumbnails/作品视频_1_微缩图.jpg'
    },
    {
        id: 6,
        title: '作品视频 2',
        category: 'video',
        type: 'video',
        desc: '精心设计的游戏场景动态演示，包含灯光和氛围效果。',
        software: ['Unreal Engine', 'DaVinci Resolve'],
        video: 'videos/portfolio/作品视频_2.mp4',
        thumbnail: 'images/thumbnails/作品视频_2_微缩图.jpg'
    },
    {
        id: 7,
        title: '作品视频 3',
        category: 'video',
        type: 'video',
        desc: '高品质的环境艺术展示视频。',
        software: ['Unreal Engine'],
        video: 'videos/portfolio/作品视频_3.mp4',
        thumbnail: 'images/thumbnails/作品视频_3_微缩图.jpg'
    },
    {
        id: 8,
        title: '作品视频 4',
        category: 'video',
        type: 'video',
        desc: '沉浸式场景体验视频。',
        software: ['Unreal Engine', 'After Effects'],
        video: 'videos/portfolio/作品视频_4.mp4',
        thumbnail: 'images/thumbnails/作品视频_4_微缩图.jpg'
    },
    {
        id: 9,
        title: '作品视频 5',
        category: 'video',
        type: 'video',
        desc: '大型开放世界场景演示。',
        software: ['Unreal Engine'],
        video: 'videos/portfolio/作品视频_5.mp4',
        thumbnail: 'images/thumbnails/作品视频_5_微缩图.jpg'
    },
    {
        id: 10,
        title: '作品视频 6',
        category: 'video',
        type: 'video',
        desc: '精致的室内场景设计展示。',
        software: ['Unreal Engine', '3ds Max'],
        video: 'videos/portfolio/作品视频_6.mp4',
        thumbnail: 'images/thumbnails/作品视频_6_微缩图.jpg'
    }
];

// ============================================
// Cached DOM References
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinksItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
const portfolioGrid = document.getElementById('portfolioGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalGallery = document.getElementById('modalGallery');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalSoftware = document.getElementById('modalSoftware');
const backToTop = document.getElementById('backToTop');

// ============================================
// Cached Section Offsets (updated on resize)
// ============================================
let sectionOffsets = [];

function updateSectionOffsets() {
    sectionOffsets = Array.from(sections).map(section => ({
        id: section.getAttribute('id'),
        top: section.offsetTop
    }));
}

updateSectionOffsets();
window.addEventListener('resize', updateSectionOffsets);

// ============================================
// Navigation (consolidated scroll + rAF throttle)
// ============================================

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============================================
// Scroll Animations (fade-in elements)
// ============================================
function checkFadeElements() {
    const windowHeight = window.innerHeight;
    document.querySelectorAll('.fade-in:not(.visible), .fade-in-left:not(.visible), .fade-in-right:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < windowHeight - 50 && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });
}

// ============================================
// Consolidated Scroll Handler with rAF throttle
// ============================================
let scrollTicking = false;

function onScroll() {
    const scrollY = window.scrollY;

    // Navbar scroll effect
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active nav link highlight (using cached offsets)
    let current = '';
    for (const sec of sectionOffsets) {
        if (scrollY >= sec.top - 200) {
            current = sec.id;
        }
    }
    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Back to top visibility
    if (scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Fade-in animations
    checkFadeElements();

    scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        requestAnimationFrame(onScroll);
        scrollTicking = true;
    }
});

// Initial check for elements already in viewport
checkFadeElements();

// ============================================
// Portfolio Grid
// ============================================

function renderSoftwareTags(software) {
    return software.map(s => `<span class="portfolio-tag">${s}</span>`).join('');
}

function renderPortfolio(filter = 'all') {
    portfolioGrid.innerHTML = '';
    const filtered = filter === 'all'
        ? portfolioData
        : portfolioData.filter(item => item.category === filter);

    filtered.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'portfolio-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;
        card.dataset.id = item.id;

        const thumbContent = item.type === 'video'
            ? `<div class="portfolio-play">
                    <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>`
            : `<div class="portfolio-overlay">
                    <span style="color: white;">查看 ${item.images.length} 张图片</span>
                </div>`;

        card.innerHTML = `
            <div class="portfolio-thumb">
                <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
                ${thumbContent}
            </div>
            <div class="portfolio-info">
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-desc">${item.desc}</p>
                <div class="portfolio-tags">${renderSoftwareTags(item.software)}</div>
            </div>
        `;

        card.addEventListener('click', () => openModal(item));
        portfolioGrid.appendChild(card);
    });

    // Trigger fade-in for newly added cards
    requestAnimationFrame(checkFadeElements);
}

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderPortfolio(btn.dataset.filter);
    });
});

// Initial render
renderPortfolio();

// ============================================
// Modal
// ============================================
let currentGalleryIndex = 0;
let currentGalleryImages = [];

// Gallery DOM elements (created once, reused)
const galleryImg = document.createElement('img');
galleryImg.alt = 'Gallery image';
const galleryPrev = document.createElement('button');
galleryPrev.className = 'gallery-nav gallery-prev';
galleryPrev.textContent = '❮';
const galleryNext = document.createElement('button');
galleryNext.className = 'gallery-nav gallery-next';
galleryNext.textContent = '❯';
const galleryDotsContainer = document.createElement('div');
galleryDotsContainer.className = 'gallery-dots';

// Event delegation for gallery
galleryPrev.addEventListener('click', () => changeGallery(-1));
galleryNext.addEventListener('click', () => changeGallery(1));
galleryDotsContainer.addEventListener('click', (e) => {
    const dot = e.target.closest('.gallery-dot');
    if (dot) goToGallery(parseInt(dot.dataset.index));
});

function openModal(item) {
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;

    modalMeta.innerHTML = `
        <div class="modal-meta-item">
            <span class="modal-meta-icon">📁</span>
            <span>${item.type === 'video' ? '视频作品' : '图片作品'}</span>
        </div>
        <div class="modal-meta-item">
            <span class="modal-meta-icon">🖼️</span>
            <span>${item.type === 'video' ? '1 个视频' : `${item.images.length} 张图片`}</span>
        </div>
    `;

    modalSoftware.innerHTML = item.software.map(s =>
        `<span class="modal-software-tag">${s}</span>`
    ).join('');

    if (item.type === 'video') {
        modalGallery.innerHTML = `
            <video controls autoplay>
                <source src="${item.video}" type="video/mp4">
                您的浏览器不支持视频播放
            </video>
        `;
    } else {
        currentGalleryImages = item.images;
        currentGalleryIndex = 0;
        setupGallery();
        updateGallery();
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function setupGallery() {
    modalGallery.innerHTML = '';
    modalGallery.appendChild(galleryImg);
    if (currentGalleryImages.length > 1) {
        modalGallery.appendChild(galleryPrev);
        modalGallery.appendChild(galleryNext);
        modalGallery.appendChild(galleryDotsContainer);
        // Build dots once
        galleryDotsContainer.innerHTML = currentGalleryImages.map((_, i) =>
            `<div class="gallery-dot" data-index="${i}"></div>`
        ).join('');
    }
}

function updateGallery() {
    galleryImg.src = currentGalleryImages[currentGalleryIndex];
    if (currentGalleryImages.length > 1) {
        galleryDotsContainer.querySelectorAll('.gallery-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentGalleryIndex);
        });
    }
}

function changeGallery(direction) {
    currentGalleryIndex = (currentGalleryIndex + direction + currentGalleryImages.length) % currentGalleryImages.length;
    updateGallery();
}

function goToGallery(index) {
    currentGalleryIndex = index;
    updateGallery();
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    const video = modalGallery.querySelector('video');
    if (video) video.pause();
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ============================================
// Back to Top
// ============================================
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// Smooth Scroll for Safari
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});