function Slider(containerSelector, config) {
    this.container = document.querySelector(containerSelector);

    this.config = Object.assign({
        slides: [],
        autoPlay: true,
        autoPlayInterval: 3000,
        showIndicators: true
    }, config);

    this.currentIndex = 0;
    this.intervalId = null;

    this.init();
}

Slider.prototype.init = function () {
    this.createSlides();
    this.createControls();
    if (this.config.showIndicators) this.createIndicators();
    this.update();
    this.addMouseScroll();
    if (this.config.autoPlay) this.startAutoPlay();
};

Slider.prototype.createSlides = function () {
    this.container.innerHTML = '';

    this.config.slides.forEach(text => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.textContent = text;
        this.container.appendChild(slide);
    });

    this.slides = this.container.querySelectorAll('.slide');
};

Slider.prototype.createControls = function () {
    const controls = document.createElement('div');
    controls.className = 'slider-controls';

    this.previousButton = this.createButton('Previous', () => this.prev());
    this.nextButton = this.createButton('Next', () => this.next());
    this.pauseButton = this.createButton('Pause', () => this.toggleAutoplay());

    controls.appendChild(this.previousButton);
    controls.appendChild(this.pauseButton);
    controls.appendChild(this.nextButton);
    this.container.appendChild(controls);
};

Slider.prototype.createIndicators = function () {
    this.indicators = document.createElement('div');
    this.indicators.className = 'slider-indicators';

    this.dots = [];

    this.slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = 'indicator';
        dot.addEventListener('click', () => this.goTo(index));
        this.indicators.appendChild(dot);
        this.dots.push(dot);
    });

    this.container.appendChild(this.indicators);
};

Slider.prototype.createButton = function (text, action) {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.addEventListener('click', action);
    return btn;
};

Slider.prototype.update = function () {
    this.slides.forEach(slide => slide.style.display = 'none');
    this.slides[this.currentIndex].style.display = 'block';

    if (this.config.showIndicators) {
        this.dots.forEach(dot => dot.classList.remove('active'));
        this.dots[this.currentIndex].classList.add('active');
    }
};

Slider.prototype.next = function () {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.update();
};

Slider.prototype.prev = function () {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.update();
};

Slider.prototype.goTo = function (index) {
    this.currentIndex = index;
    this.update();
};

Slider.prototype.startAutoPlay = function () {
    this.intervalId = setInterval(() => this.next(), this.config.autoPlayInterval);
};

Slider.prototype.stopAutoPlay = function () {
    clearInterval(this.intervalId);
    this.intervalId = null;
};

Slider.prototype.toggleAutoplay = function () {
    if (this.intervalId) {
        this.stopAutoPlay();
        this.pauseButton.textContent = 'Start';
    } else {
        this.startAutoPlay();
        this.pauseButton.textContent = 'Pause';
    }
};

Slider.prototype.addMouseScroll = function () {
    this.container.addEventListener('wheel', (e) => {
        e.deltaY > 0 ? this.next() : this.prev();
    });
};

// Run slider
new Slider('#slider', {
    slides: ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5'],
    autoPlay: true,
    autoPlayInterval: 4000,
    showIndicators: true
});
