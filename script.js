// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Core Navigation Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Event Handlers
const handleScroll = debounce(() => {
    const navbar = document.getElementById('navbar');
    const coverSection = document.getElementById('cover');
    const coverHeight = coverSection?.offsetHeight || 0;

    // Navbar visibility
    if (window.scrollY > coverHeight * 0.8) {
        navbar?.classList.add('visible');
    } else {
        navbar?.classList.remove('visible');
    }

    // Parallax effect removed to prevent lag

    // Progress bar
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    }

    // Update active nav link
    updateActiveNavLink();
}, 16);

function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Initialization Functions
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.portfolio-card, .project-card, .contact-card, .timeline-item, .stat-item, .demo-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function initializeScrollFeatures() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Copy email to clipboard
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', e => {
            const email = link.getAttribute('href').replace('mailto:', '');

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(email).then(() => {
                    showNotification('Email copied to clipboard!');
                });
            } else {
                const textArea = document.createElement('textarea');
                textArea.value = email;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                showNotification('Email copied to clipboard!');
            }
        });
    });
}

function initializeProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--highlight-color);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
}

function initializeCardEffects() {
    const cards = document.querySelectorAll('.portfolio-card, .project-card, .contact-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Touch interactions for mobile
    if ('ontouchstart' in window) {
        cards.forEach(card => {
            card.addEventListener('touchstart', () => {
                card.style.transform = 'scale(0.98)';
            });

            card.addEventListener('touchend', () => {
                card.style.transform = 'scale(1)';
            });
        });
    }
}

// Demo Variables
let sortingArray = [];
let isSorting = false;
let sortingSpeed = 100;
let stopSorting = false;

let typingTestActive = false;
let currentText = '';
let startTime = null;
let typingInterval = null;
let currentPosition = 0;
let errors = 0;
let totalTyped = 0;

const typingTexts = {
    easy: [
        "The quick brown fox jumps over the lazy dog. This sentence is used to test typing skills.",
        "Programming is the art of telling another human what one wants the computer to do.",
        "Practice makes perfect when learning to type faster and with better accuracy.",
    ],
    medium: [
        "Software engineering is a systematic approach to the design, development, and maintenance of software systems. It combines technical knowledge with problem-solving skills.",
        "Artificial intelligence and machine learning are revolutionizing how we approach complex computational problems in various fields of technology.",
        "Data structures and algorithms form the foundation of computer science, enabling efficient storage and manipulation of information.",
    ],
    hard: [
        "Polymorphism, encapsulation, and inheritance are fundamental object-oriented programming concepts that promote code reusability, maintainability, and scalability in large software systems.",
        "The asymptotic complexity analysis, including Big O notation, provides a mathematical framework for evaluating algorithm efficiency and performance characteristics across different input sizes.",
        "Distributed systems architecture requires careful consideration of fault tolerance, consistency models, network partitions, and eventual consistency to ensure reliable operation at scale.",
    ]
};

// Sorting Algorithm Functions
function generateSortingArray() {
    sortingArray = [];
    const arraySize = 50;
    for (let i = 0; i < arraySize; i++) {
        sortingArray.push(Math.floor(Math.random() * 250) + 10);
    }
}

function updateSortingDisplay() {
    const visualizer = document.getElementById('sortingVisualizer');
    if (!visualizer) return;

    visualizer.innerHTML = '';
    sortingArray.forEach((value, index) => {
        const bar = document.createElement('div');
        bar.className = 'sorting-bar';
        bar.style.height = `${value}px`;
        bar.style.width = `${Math.max(8, (visualizer.offsetWidth - 100) / sortingArray.length - 2)}px`;
        bar.dataset.index = index;
        visualizer.appendChild(bar);
    });
}

function updateAlgorithmInfo() {
    const algorithm = document.getElementById('sortingAlgorithm')?.value;
    const currentAlgorithm = document.getElementById('currentAlgorithm');


    if (!algorithm || !currentAlgorithm) return;

    const algorithmInfo = {
        merge: { name: 'Merge Sort',},
        quick: { name: 'Quick Sort',}
    };

    currentAlgorithm.textContent = algorithmInfo[algorithm].name;
}

async function highlightComparison(index1, index2) {
    const bars = document.querySelectorAll('.sorting-bar');
    bars.forEach(bar => bar.classList.remove('comparing'));

    if (bars[index1]) bars[index1].classList.add('comparing');
    if (bars[index2]) bars[index2].classList.add('comparing');

    const comparisonsElement = document.getElementById('comparisons');
    if (comparisonsElement) {
        const current = parseInt(comparisonsElement.textContent) || 0;
        comparisonsElement.textContent = current + 1;
    }
}

async function swap(index1, index2) {
    const temp = sortingArray[index1];
    sortingArray[index1] = sortingArray[index2];
    sortingArray[index2] = temp;

    updateSortingDisplay();
    await sleep(sortingSpeed / 2);
}



async function mergeSort(left, right) {
    let comparisons = 0;

    if (left < right && !stopSorting) {
        const mid = Math.floor((left + right) / 2);
        comparisons += await mergeSort(left, mid);
        if (!stopSorting) comparisons += await mergeSort(mid + 1, right);
        if (!stopSorting) comparisons += await merge(left, mid, right);
    }

    return comparisons;
}

async function merge(left, mid, right) {
    let comparisons = 0;
    const leftArr = sortingArray.slice(left, mid + 1);
    const rightArr = sortingArray.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length && !stopSorting) {
        comparisons++;
        await highlightComparison(k, k);

        if (leftArr[i] <= rightArr[j]) {
            sortingArray[k] = leftArr[i];
            i++;
        } else {
            sortingArray[k] = rightArr[j];
            j++;
        }

        updateSortingDisplay();
        await sleep(sortingSpeed);
        k++;
    }

    while (i < leftArr.length && !stopSorting) {
        sortingArray[k] = leftArr[i];
        updateSortingDisplay();
        await sleep(sortingSpeed);
        i++;
        k++;
    }

    while (j < rightArr.length && !stopSorting) {
        sortingArray[k] = rightArr[j];
        updateSortingDisplay();
        await sleep(sortingSpeed);
        j++;
        k++;
    }

    return comparisons;
}

async function quickSort(low, high) {
    let comparisons = 0;

    if (low < high && !stopSorting) {
        const { pivotIndex, comparisonsCount } = await partition(low, high);
        comparisons += comparisonsCount;
        if (!stopSorting) comparisons += await quickSort(low, pivotIndex - 1);
        if (!stopSorting) comparisons += await quickSort(pivotIndex + 1, high);
    }

    return comparisons;
}

async function partition(low, high) {
    let comparisons = 0;
    const pivot = sortingArray[high];
    let i = low - 1;

    for (let j = low; j < high && !stopSorting; j++) {
        comparisons++;
        await highlightComparison(j, high);

        if (sortingArray[j] < pivot) {
            i++;
            await swap(i, j);
        }

        await sleep(sortingSpeed);
    }

    await swap(i + 1, high);
    return { pivotIndex: i + 1, comparisonsCount: comparisons };
}

async function startSorting() {
    if (isSorting) return;

    const algorithm = document.getElementById('sortingAlgorithm')?.value;
    const buttons = {
        start: document.getElementById('startSort'),
        stop: document.getElementById('stopSort'),
        reset: document.getElementById('resetSort')
    };

    if (buttons.start) buttons.start.disabled = true;
    if (buttons.stop) buttons.stop.disabled = false;
    if (buttons.reset) buttons.reset.disabled = true;

    isSorting = true;
    stopSorting = false;

    let comparisons = 0;

    switch (algorithm) {
        case 'merge': comparisons = await mergeSort(0, sortingArray.length - 1); break;
        case 'quick': comparisons = await quickSort(0, sortingArray.length - 1); break;
    }

    // Mark all bars as sorted
    document.querySelectorAll('.sorting-bar').forEach(bar => bar.classList.add('sorted'));
    document.getElementById('comparisons').textContent = comparisons;

    if (buttons.start) buttons.start.disabled = false;
    if (buttons.stop) buttons.stop.disabled = true;
    if (buttons.reset) buttons.reset.disabled = false;
    isSorting = false;
}

function stopSortingAnimation() {
    stopSorting = true;
    const buttons = {
        start: document.getElementById('startSort'),
        stop: document.getElementById('stopSort'),
        reset: document.getElementById('resetSort')
    };

    if (buttons.start) buttons.start.disabled = false;
    if (buttons.stop) buttons.stop.disabled = true;
    if (buttons.reset) buttons.reset.disabled = false;
    isSorting = false;

    document.querySelectorAll('.sorting-bar').forEach(bar => {
        bar.classList.remove('comparing', 'swapping');
    });
}

function resetSorting() {
    if (isSorting) return;

    generateSortingArray();
    updateSortingDisplay();
    document.getElementById('comparisons').textContent = '0';
    updateAlgorithmInfo();
}

function initializeSortingVisualizer() {
    const visualizer = document.getElementById('sortingVisualizer');
    if (!visualizer) return;

    generateSortingArray();
    updateSortingDisplay();

    const stopBtn = document.getElementById('stopSort');
    if (stopBtn) stopBtn.disabled = true;

    document.getElementById('startSort')?.addEventListener('click', startSorting);
    document.getElementById('stopSort')?.addEventListener('click', stopSortingAnimation);
    document.getElementById('resetSort')?.addEventListener('click', resetSorting);
    document.getElementById('sortingAlgorithm')?.addEventListener('change', updateAlgorithmInfo);
}

// Typing Test Functions
function updateTextSample() {
    try {
        const difficulty = document.getElementById('difficultyLevel')?.value || 'easy';
        const texts = typingTexts[difficulty] || typingTexts.easy;
        currentText = texts[Math.floor(Math.random() * texts.length)];

        const textDisplay = document.getElementById('textToType');
        if (textDisplay) {
            textDisplay.innerHTML = currentText;
            textDisplay.classList.remove('active');
        }

        resetTypingStats();
    } catch (error) {
        console.error('Error updating text sample:', error);
        currentText = "Sample text for typing test.";
        const textDisplay = document.getElementById('textToType');
        if (textDisplay) textDisplay.innerHTML = currentText;
    }
}

function startTypingTest() {
    const elements = {
        textDisplay: document.getElementById('textToType'),
        typingInput: document.getElementById('typingInput'),
        startBtn: document.getElementById('startTyping'),
        resetBtn: document.getElementById('resetTyping')
    };

    if (!elements.textDisplay || !elements.typingInput) return;

    typingTestActive = true;
    startTime = Date.now();
    currentPosition = 0;
    errors = 0;
    totalTyped = 0;

    elements.textDisplay.classList.add('active');
    elements.typingInput.disabled = false;
    elements.typingInput.value = '';
    elements.typingInput.focus();

    if (elements.startBtn) elements.startBtn.disabled = true;
    if (elements.resetBtn) elements.resetBtn.textContent = 'Cancel';

    updateTextDisplay();

    elements.typingInput.addEventListener('input', handleTypingInput);
    elements.typingInput.addEventListener('keydown', handleKeyDown);

    typingInterval = setInterval(updateStats, 100);
}

function handleTypingInput(event) {
    if (!typingTestActive) return;

    const typedText = event.target.value;
    totalTyped = typedText.length;

    if (typedText === currentText) {
        completeTypingTest();
        return;
    }

    currentPosition = typedText.length;
    errors = 0;

    for (let i = 0; i < Math.min(typedText.length, currentText.length); i++) {
        if (typedText[i] !== currentText[i]) errors++;
    }

    updateTextDisplay();
    updateStats();
}

function handleKeyDown(event) {
    if (!typingTestActive) return;

    if (event.key === 'Tab' || event.key === 'Escape') {
        event.preventDefault();
    }
}

function updateTextDisplay() {
    const textDisplay = document.getElementById('textToType');
    const typingInput = document.getElementById('typingInput');

    if (!textDisplay || !typingInput) return;

    const typedText = typingInput.value;
    let displayHTML = '';

    for (let i = 0; i < currentText.length; i++) {
        const char = currentText[i];

        if (i < typedText.length) {
            if (typedText[i] === char) {
                displayHTML += `<span class="correct">${char}</span>`;
            } else {
                displayHTML += `<span class="incorrect">${char}</span>`;
            }
        } else if (i === typedText.length) {
            displayHTML += `<span class="current">${char}</span>`;
        } else {
            displayHTML += char;
        }
    }

    textDisplay.innerHTML = displayHTML;
}

function updateStats() {
    if (!typingTestActive || !startTime) return;

    const elapsed = (Date.now() - startTime) / 1000;
    const minutes = elapsed / 60;

    const wordsTyped = Math.max(0, (currentPosition - errors) / 5);
    const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
    const accuracy = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 100;

    document.getElementById('wpmDisplay').textContent = wpm;
    document.getElementById('accuracyDisplay').textContent = `${accuracy}%`;
    document.getElementById('timeDisplay').textContent = `${Math.floor(elapsed)}s`;
    document.getElementById('characterCount').textContent = `${currentPosition}/${currentText.length}`;
}

function completeTypingTest() {
    typingTestActive = false;

    const elements = {
        typingInput: document.getElementById('typingInput'),
        startBtn: document.getElementById('startTyping'),
        resetBtn: document.getElementById('resetTyping'),
        textDisplay: document.getElementById('textToType')
    };

    if (elements.typingInput) {
        elements.typingInput.disabled = true;
        elements.typingInput.removeEventListener('input', handleTypingInput);
        elements.typingInput.removeEventListener('keydown', handleKeyDown);
    }

    if (elements.startBtn) elements.startBtn.disabled = false;
    if (elements.resetBtn) elements.resetBtn.textContent = 'Reset';
    if (elements.textDisplay) elements.textDisplay.classList.remove('active');

    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }

    updateStats();

    setTimeout(() => {
        alert(`Test completed! Your final WPM: ${document.getElementById('wpmDisplay').textContent}`);
    }, 100);
}

function resetTypingTest() {
    typingTestActive = false;

    const elements = {
        typingInput: document.getElementById('typingInput'),
        startBtn: document.getElementById('startTyping'),
        resetBtn: document.getElementById('resetTyping'),
        textDisplay: document.getElementById('textToType')
    };

    if (elements.typingInput) {
        elements.typingInput.disabled = true;
        elements.typingInput.value = '';
        elements.typingInput.removeEventListener('input', handleTypingInput);
        elements.typingInput.removeEventListener('keydown', handleKeyDown);
    }

    if (elements.startBtn) elements.startBtn.disabled = false;
    if (elements.resetBtn) elements.resetBtn.textContent = 'Reset';
    if (elements.textDisplay) elements.textDisplay.classList.remove('active');

    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }

    startTime = null;
    currentPosition = 0;
    errors = 0;
    totalTyped = 0;

    updateTextSample();
    resetTypingStats();
}

function resetTypingStats() {
    document.getElementById('wpmDisplay').textContent = '0';
    document.getElementById('accuracyDisplay').textContent = '100%';
    document.getElementById('timeDisplay').textContent = '0s';
    document.getElementById('characterCount').textContent = '0/0';
}

function initializeTypingTest() {
    try {
        const startBtn = document.getElementById('startTyping');
        const resetBtn = document.getElementById('resetTyping');
        const difficultySelect = document.getElementById('difficultyLevel');

        if (startBtn) startBtn.addEventListener('click', startTypingTest);
        if (resetBtn) resetBtn.addEventListener('click', resetTypingTest);
        if (difficultySelect) difficultySelect.addEventListener('change', updateTextSample);

        updateTextSample();
    } catch (error) {
        console.error('Error initializing typing test:', error);
    }
}

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core features
    initializeNavigation();
    initializeScrollAnimations();
    initializeScrollFeatures();
    initializeProgressBar();
    initializeCardEffects();

    // Initialize demos
    try {
        initializeSortingVisualizer();
        initializeTypingTest();
    } catch (error) {
        console.error('Error initializing demos:', error);
    }

    // Initialize Feather icons
    if (typeof feather !== 'undefined') {
        feather.replace();
    }

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
});