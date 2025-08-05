// Smooth scrolling functionality
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navbar visibility on scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const coverSection = document.getElementById('cover');
    const coverHeight = coverSection.offsetHeight;
    
    if (window.scrollY > coverHeight * 0.8) {
        navbar.classList.add('visible');
    } else {
        navbar.classList.remove('visible');
    }
});

// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// Initialize Feather icons
document.addEventListener('DOMContentLoaded', function() {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});

// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.portfolio-card, .project-card, .contact-card, .timeline-item, .stat-item, .demo-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Active navigation link highlighting
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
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
    
    window.addEventListener('scroll', updateActiveNavLink);
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Enhanced hover effects for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.portfolio-card, .project-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Typing animation for cover page (optional enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const coverTitle = document.querySelector('.cover-title');
    if (coverTitle) {
        const text = coverTitle.textContent;
        coverTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                coverTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing animation after initial delay
        setTimeout(typeWriter, 1000);
    }
});

// Parallax effect for cover section
window.addEventListener('scroll', function() {
    const coverSection = document.getElementById('cover');
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    
    if (coverSection) {
        coverSection.style.transform = `translateY(${parallax}px)`;
    }
});

// Form validation and submission (if contact form is added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Copy email to clipboard functionality
document.addEventListener('DOMContentLoaded', function() {
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const email = this.getAttribute('href').replace('mailto:', '');
            
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(email).then(() => {
                    showNotification('Email copied to clipboard!');
                });
            } else {
                // Fallback for older browsers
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
});

// Show notification function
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
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Scroll progress indicator
document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.createElement('div');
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
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
});

// Enhanced mobile touch interactions
document.addEventListener('DOMContentLoaded', function() {
    if ('ontouchstart' in window) {
        const cards = document.querySelectorAll('.portfolio-card, .project-card, .contact-card');
        
        cards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
});

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll-heavy functions
const debouncedScrollHandler = debounce(function() {
    // Any heavy scroll operations can be placed here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Demo functionality
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeSortingVisualizer();
        initializeTypingTest();
    } catch (error) {
        console.error('Error initializing demos:', error);
    }
});

// Sorting Algorithm Visualizer
let sortingArray = [];
let isSorting = false;
let sortingSpeed = 100;
let stopSorting = false;

function initializeSortingVisualizer() {
    const visualizer = document.getElementById('sortingVisualizer');
    if (!visualizer) return;
    
    generateSortingArray();
    updateSortingDisplay();
    
    // Initialize button states
    const stopBtn = document.getElementById('stopSort');
    if (stopBtn) stopBtn.disabled = true;
    
    // Event listeners
    document.getElementById('startSort')?.addEventListener('click', startSorting);
    document.getElementById('stopSort')?.addEventListener('click', stopSortingAnimation);
    document.getElementById('resetSort')?.addEventListener('click', resetSorting);
    document.getElementById('sortingAlgorithm')?.addEventListener('change', updateAlgorithmInfo);
}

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
    const timeComplexity = document.getElementById('timeComplexity');
    
    if (!algorithm || !currentAlgorithm || !timeComplexity) return;
    
    const algorithmInfo = {
        bubble: { name: 'Bubble Sort', complexity: 'O(n²)' },
        selection: { name: 'Selection Sort', complexity: 'O(n²)' },
        insertion: { name: 'Insertion Sort', complexity: 'O(n²)' },
        merge: { name: 'Merge Sort', complexity: 'O(n log n)' },
        quick: { name: 'Quick Sort', complexity: 'O(n log n)' }
    };
    
    currentAlgorithm.textContent = algorithmInfo[algorithm].name;
    timeComplexity.textContent = algorithmInfo[algorithm].complexity;
}

async function startSorting() {
    if (isSorting) return;
    
    const algorithm = document.getElementById('sortingAlgorithm')?.value;
    const startBtn = document.getElementById('startSort');
    const stopBtn = document.getElementById('stopSort');
    const resetBtn = document.getElementById('resetSort');
    
    if (startBtn) startBtn.disabled = true;
    if (stopBtn) stopBtn.disabled = false;
    if (resetBtn) resetBtn.disabled = true;
    isSorting = true;
    stopSorting = false;
    
    let comparisons = 0;
    
    switch (algorithm) {
        case 'bubble':
            comparisons = await bubbleSort();
            break;
        case 'selection':
            comparisons = await selectionSort();
            break;
        case 'insertion':
            comparisons = await insertionSort();
            break;
        case 'merge':
            comparisons = await mergeSort(0, sortingArray.length - 1);
            break;
        case 'quick':
            comparisons = await quickSort(0, sortingArray.length - 1);
            break;
    }
    
    // Mark all bars as sorted
    const bars = document.querySelectorAll('.sorting-bar');
    bars.forEach(bar => bar.classList.add('sorted'));
    
    document.getElementById('comparisons').textContent = comparisons;
    
    if (startBtn) startBtn.disabled = false;
    if (stopBtn) stopBtn.disabled = true;
    if (resetBtn) resetBtn.disabled = false;
    isSorting = false;
}

function stopSortingAnimation() {
    stopSorting = true;
    const startBtn = document.getElementById('startSort');
    const stopBtn = document.getElementById('stopSort');
    const resetBtn = document.getElementById('resetSort');
    
    if (startBtn) startBtn.disabled = false;
    if (stopBtn) stopBtn.disabled = true;
    if (resetBtn) resetBtn.disabled = false;
    isSorting = false;
    
    // Clear any highlighting
    const bars = document.querySelectorAll('.sorting-bar');
    bars.forEach(bar => {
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

async function bubbleSort() {
    let comparisons = 0;
    const n = sortingArray.length;
    
    for (let i = 0; i < n - 1 && !stopSorting; i++) {
        for (let j = 0; j < n - i - 1 && !stopSorting; j++) {
            comparisons++;
            await highlightComparison(j, j + 1);
            
            if (sortingArray[j] > sortingArray[j + 1]) {
                await swap(j, j + 1);
            }
            
            await sleep(sortingSpeed);
        }
    }
    
    return comparisons;
}

async function selectionSort() {
    let comparisons = 0;
    const n = sortingArray.length;
    
    for (let i = 0; i < n - 1 && !stopSorting; i++) {
        let minIdx = i;
        
        for (let j = i + 1; j < n && !stopSorting; j++) {
            comparisons++;
            await highlightComparison(minIdx, j);
            
            if (sortingArray[j] < sortingArray[minIdx]) {
                minIdx = j;
            }
            
            await sleep(sortingSpeed);
        }
        
        if (minIdx !== i) {
            await swap(i, minIdx);
        }
    }
    
    return comparisons;
}

async function insertionSort() {
    let comparisons = 0;
    const n = sortingArray.length;
    
    for (let i = 1; i < n && !stopSorting; i++) {
        let key = sortingArray[i];
        let j = i - 1;
        
        while (j >= 0 && sortingArray[j] > key && !stopSorting) {
            comparisons++;
            await highlightComparison(j, j + 1);
            await swap(j, j + 1);
            j--;
            await sleep(sortingSpeed);
        }
    }
    
    return comparisons;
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

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Typing Test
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

function initializeTypingTest() {
    try {
        const startBtn = document.getElementById('startTyping');
        const resetBtn = document.getElementById('resetTyping');
        const difficultySelect = document.getElementById('difficultyLevel');
        
        if (startBtn) {
            startBtn.addEventListener('click', startTypingTest);
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', resetTypingTest);
        }
        if (difficultySelect) {
            difficultySelect.addEventListener('change', updateTextSample);
        }
        
        updateTextSample();
    } catch (error) {
        console.error('Error initializing typing test:', error);
    }
}

function updateTextSample() {
    try {
        const difficultySelect = document.getElementById('difficultyLevel');
        const difficulty = difficultySelect ? difficultySelect.value : 'easy';
        const texts = typingTexts[difficulty] || typingTexts.easy;
        currentText = texts[Math.floor(Math.random() * texts.length)] || "Sample text for typing test.";
        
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
        if (textDisplay) {
            textDisplay.innerHTML = currentText;
        }
    }
}

function startTypingTest() {
    const textDisplay = document.getElementById('textToType');
    const typingInput = document.getElementById('typingInput');
    const startBtn = document.getElementById('startTyping');
    const resetBtn = document.getElementById('resetTyping');
    
    if (!textDisplay || !typingInput) return;
    
    typingTestActive = true;
    startTime = Date.now();
    currentPosition = 0;
    errors = 0;
    totalTyped = 0;
    
    textDisplay.classList.add('active');
    typingInput.disabled = false;
    typingInput.value = '';
    typingInput.focus();
    
    if (startBtn) startBtn.disabled = true;
    if (resetBtn) resetBtn.textContent = 'Cancel';
    
    // Update display
    updateTextDisplay();
    
    // Start monitoring typing
    typingInput.addEventListener('input', handleTypingInput);
    typingInput.addEventListener('keydown', handleKeyDown);
    
    // Start timer
    typingInterval = setInterval(updateStats, 100);
}

function handleTypingInput(event) {
    if (!typingTestActive) return;
    
    const typedText = event.target.value;
    totalTyped = typedText.length;
    
    // Check if test is complete
    if (typedText === currentText) {
        completeTypingTest();
        return;
    }
    
    // Update current position and errors
    currentPosition = typedText.length;
    errors = 0;
    
    for (let i = 0; i < Math.min(typedText.length, currentText.length); i++) {
        if (typedText[i] !== currentText[i]) {
            errors++;
        }
    }
    
    updateTextDisplay();
    updateStats();
}

function handleKeyDown(event) {
    if (!typingTestActive) return;
    
    // Prevent certain keys from being processed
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
            // Character has been typed
            if (typedText[i] === char) {
                displayHTML += `<span class="correct">${char}</span>`;
            } else {
                displayHTML += `<span class="incorrect">${char}</span>`;
            }
        } else if (i === typedText.length) {
            // Current character to type
            displayHTML += `<span class="current">${char}</span>`;
        } else {
            // Characters not yet typed
            displayHTML += char;
        }
    }
    
    textDisplay.innerHTML = displayHTML;
}

function updateStats() {
    if (!typingTestActive || !startTime) return;
    
    const elapsed = (Date.now() - startTime) / 1000;
    const minutes = elapsed / 60;
    
    // Calculate WPM (Words Per Minute)
    const wordsTyped = Math.max(0, (currentPosition - errors) / 5); // Standard: 5 characters = 1 word
    const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
    
    // Calculate accuracy
    const accuracy = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 100;
    
    // Update display
    document.getElementById('wpmDisplay').textContent = wpm;
    document.getElementById('accuracyDisplay').textContent = `${accuracy}%`;
    document.getElementById('timeDisplay').textContent = `${Math.floor(elapsed)}s`;
    document.getElementById('characterCount').textContent = `${currentPosition}/${currentText.length}`;
}

function completeTypingTest() {
    typingTestActive = false;
    
    const typingInput = document.getElementById('typingInput');
    const startBtn = document.getElementById('startTyping');
    const resetBtn = document.getElementById('resetTyping');
    const textDisplay = document.getElementById('textToType');
    
    if (typingInput) {
        typingInput.disabled = true;
        typingInput.removeEventListener('input', handleTypingInput);
        typingInput.removeEventListener('keydown', handleKeyDown);
    }
    
    if (startBtn) startBtn.disabled = false;
    if (resetBtn) resetBtn.textContent = 'Reset';
    if (textDisplay) textDisplay.classList.remove('active');
    
    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }
    
    // Final stats update
    updateStats();
    
    // Show completion message
    setTimeout(() => {
        alert(`Test completed! Your final WPM: ${document.getElementById('wpmDisplay').textContent}`);
    }, 100);
}

function resetTypingTest() {
    typingTestActive = false;
    
    const typingInput = document.getElementById('typingInput');
    const startBtn = document.getElementById('startTyping');
    const resetBtn = document.getElementById('resetTyping');
    const textDisplay = document.getElementById('textToType');
    
    if (typingInput) {
        typingInput.disabled = true;
        typingInput.value = '';
        typingInput.removeEventListener('input', handleTypingInput);
        typingInput.removeEventListener('keydown', handleKeyDown);
    }
    
    if (startBtn) startBtn.disabled = false;
    if (resetBtn) resetBtn.textContent = 'Reset';
    if (textDisplay) textDisplay.classList.remove('active');
    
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
