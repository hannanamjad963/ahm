let nextBtn = document.querySelector('.next');
let prevBtn = document.querySelector('.prev');

let slider = document.querySelector('.slider');
let sliderList = slider.querySelector('.slider .list');

const AUTOPLAY_INTERVAL = 8000 // ms
let autoplayId = null
let isAnimating = false

nextBtn.addEventListener('click', () => {
    moveSlider('next', false)
})
prevBtn.addEventListener('click', () => {
    moveSlider('prev', false)
})

function startAutoplay() {
    stopAutoplay()
    autoplayId = setInterval(() => {
        moveSlider('next', true)
    }, AUTOPLAY_INTERVAL)
}

function stopAutoplay() {
    if (autoplayId !== null) {
        clearInterval(autoplayId)
        autoplayId = null
    }
}
function moveSlider(direction, fromAutoplay = false) {

    if (isAnimating) return
    isAnimating = true
    nextBtn.disabled = true
    prevBtn.disabled = true

    let sliderItems = sliderList.querySelectorAll('.item')
    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0])
        slider.classList.add('next')
    } else {
        sliderList.prepend(sliderItems[sliderItems.length - 1])
        slider.classList.add('prev')
    }

    slider.addEventListener('animationend', function handler() {
        if (direction === 'next') slider.classList.remove('next')
        else slider.classList.remove('prev')

        isAnimating = false
        nextBtn.disabled = false
        prevBtn.disabled = false

        if (!fromAutoplay) {
            startAutoplay()
        }

        slider.removeEventListener('animationend', handler)
    }, { once: true })
}
startAutoplay()
