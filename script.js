class TypingTest {
    constructor() {
        this.testTexts = [
            "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet and is commonly used for typing practice. It helps test keyboard layouts and typing skills effectively.",
            "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat.",
            "Technology has revolutionized the way we communicate, work, and live our daily lives. From smartphones to artificial intelligence, innovation continues to shape our future in unprecedented ways.",
            "The art of programming requires patience, logic, and creativity. Writing clean, efficient code is both a science and an art form that demands continuous learning and practice to master.",
            "Climate change represents one of the most significant challenges of our time. Sustainable practices and renewable energy sources are essential for protecting our planet for future generations.",
            "Education is the foundation of progress and the key to unlocking human potential. Through learning and knowledge sharing, we can build a better world for everyone to thrive and succeed.",
            "The beauty of literature lies in its ability to transport readers to different worlds, times, and perspectives. Books have the power to inspire, educate, and transform lives through storytelling.",
            "Scientific research and discovery drive innovation and improve our understanding of the universe. From medical breakthroughs to space exploration, science continues to push the boundaries of knowledge."
        ];
        
        this.currentText = '';
        this.currentIndex = 0;
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        this.timeLimit = 60;
        this.isTestActive = false;
        this.errors = 0;
        this.correctChars = 0;
        this.totalChars = 0;
        
        this.initializeElements();
        this.setupEventListeners();
        this.generateNewText();
    }
    
    initializeElements() {
        this.textDisplay = document.getElementById('textDisplay');
        this.typingInput = document.getElementById('typingInput');
        this.wpmDisplay = document.getElementById('wpm');
        this.accuracyDisplay = document.getElementById('accuracy');
        this.timerDisplay = document.getElementById('timer');
        this.errorsDisplay = document.getElementById('errors');
        this.resetBtn = document.getElementById('resetBtn');
        this.timeSelector = document.getElementById('timeSelector');
        this.resultsModal = document.getElementById('resultsModal');
        this.closeModal = document.getElementById('closeModal');
        this.retryBtn = document.getElementById('retryBtn');
        this.finalWpm = document.getElementById('finalWpm');
        this.finalAccuracy = document.getElementById('finalAccuracy');
        this.finalErrors = document.getElementById('finalErrors');
        this.performanceMessage = document.getElementById('performanceMessage');
    }
    
    setupEventListeners() {
        this.typingInput.addEventListener('input', (e) => this.handleInput(e));
        this.typingInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.resetBtn.addEventListener('click', () => this.resetTest());
        this.timeSelector.addEventListener('change', (e) => this.changeTimeLimit(e));
        this.closeModal.addEventListener('click', () => this.closeResultsModal());
        this.retryBtn.addEventListener('click', () => this.retryTest());
        this.resultsModal.addEventListener('click', (e) => {
            if (e.target === this.resultsModal) {
                this.closeResultsModal();
            }
        });
        
        // Focus on input when page loads
        window.addEventListener('load', () => {
            this.typingInput.focus();
        });
        
        // Prevent context menu on text display
        this.textDisplay.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    
    generateNewText() {
        const randomIndex = Math.floor(Math.random() * this.testTexts.length);
        this.currentText = this.testTexts[randomIndex];
        this.displayText();
        this.currentIndex = 0;
        this.resetStats();
    }
    
    displayText() {
        this.textDisplay.innerHTML = this.currentText
            .split('')
            .map((char, index) => `<span id="char-${index}">${char}</span>`)
            .join('');
    }
    
    handleInput(e) {
        if (!this.isTestActive) {
            this.startTest();
        }
        
        const inputValue = e.target.value;
        const inputLength = inputValue.length;
        
        // Prevent typing beyond text length
        if (inputLength > this.currentText.length) {
            e.target.value = inputValue.slice(0, this.currentText.length);
            return;
        }
        
        this.updateTextDisplay(inputValue);
        this.updateStats(inputValue);
        
        // Check if test is complete
        if (inputLength === this.currentText.length) {
            this.endTest();
        }
    }
    
    handleKeyDown(e) {
        // Prevent certain keys that might interfere with the test
        if (e.key === 'Tab') {
            e.preventDefault();
        }
        
        // Handle backspace
        if (e.key === 'Backspace' && this.typingInput.value.length === 0) {
            e.preventDefault();
        }
    }
    
    updateTextDisplay(inputValue) {
        const chars = this.textDisplay.querySelectorAll('span');
        
        chars.forEach((char, index) => {
            char.className = '';
            
            if (index < inputValue.length) {
                if (inputValue[index] === this.currentText[index]) {
                    char.classList.add('correct');
                } else {
                    char.classList.add('incorrect');
                }
            } else if (index === inputValue.length) {
                char.classList.add('current');
            }
        });
    }
    
    updateStats(inputValue) {
        this.totalChars = inputValue.length;
        this.correctChars = 0;
        this.errors = 0;
        
        for (let i = 0; i < inputValue.length; i++) {
            if (inputValue[i] === this.currentText[i]) {
                this.correctChars++;
            } else {
                this.errors++;
            }
        }
        
        // Update accuracy
        const accuracy = this.totalChars > 0 ? Math.round((this.correctChars / this.totalChars) * 100) : 100;
        this.accuracyDisplay.textContent = accuracy;
        this.errorsDisplay.textContent = this.errors;
        
        // Update WPM
        if (this.startTime) {
            const timeElapsed = (Date.now() - this.startTime) / 1000 / 60; // in minutes
            const wordsTyped = this.correctChars / 5; // Standard: 5 characters = 1 word
            const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
            this.wpmDisplay.textContent = wpm;
        }
    }
    
    startTest() {
        if (this.isTestActive) return;
        
        this.isTestActive = true;
        this.startTime = Date.now();
        this.startTimer();
        
        // Add visual feedback
        this.typingInput.style.borderColor = '#667eea';
        this.textDisplay.style.borderColor = '#667eea';
    }
    
    startTimer() {
        let timeRemaining = this.timeLimit;
        this.timerDisplay.textContent = timeRemaining;
        
        this.timer = setInterval(() => {
            timeRemaining--;
            this.timerDisplay.textContent = timeRemaining;
            
            // Change color when time is running low
            if (timeRemaining <= 10) {
                this.timerDisplay.style.color = '#ff6b6b';
            }
            
            if (timeRemaining <= 0) {
                this.endTest();
            }
        }, 1000);
    }
    
    endTest() {
        if (!this.isTestActive) return;
        
        this.isTestActive = false;
        this.endTime = Date.now();
        
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        // Disable input
        this.typingInput.disabled = true;
        this.typingInput.style.borderColor = '#28a745';
        this.textDisplay.style.borderColor = '#28a745';
        
        // Show results
        setTimeout(() => {
            this.showResults();
        }, 500);
    }
    
    showResults() {
        const timeElapsed = this.endTime && this.startTime 
            ? (this.endTime - this.startTime) / 1000 / 60 
            : this.timeLimit / 60;
        
        const wordsTyped = this.correctChars / 5;
        const finalWpm = Math.round(wordsTyped / timeElapsed);
        const finalAccuracy = this.totalChars > 0 ? Math.round((this.correctChars / this.totalChars) * 100) : 100;
        
        // Update modal content
        this.finalWpm.textContent = finalWpm;
        this.finalAccuracy.textContent = finalAccuracy + '%';
        this.finalErrors.textContent = this.errors;
        
        // Generate performance message
        let message = this.getPerformanceMessage(finalWpm, finalAccuracy);
        this.performanceMessage.textContent = message;
        
        // Show modal
        this.resultsModal.classList.add('show');
        
        // Add confetti effect for excellent performance
        if (finalWpm >= 60 && finalAccuracy >= 95) {
            this.addConfettiEffect();
        }
    }
    
    getPerformanceMessage(wpm, accuracy) {
        if (wpm >= 80 && accuracy >= 98) {
            return "🏆 Exceptional! You're a typing master!";
        } else if (wpm >= 60 && accuracy >= 95) {
            return "🎉 Excellent work! Your typing skills are impressive!";
        } else if (wpm >= 40 && accuracy >= 90) {
            return "👍 Good job! Keep practicing to improve further!";
        } else if (wpm >= 25 && accuracy >= 80) {
            return "📈 You're making progress! Practice makes perfect!";
        } else {
            return "💪 Keep practicing! Every expert was once a beginner!";
        }
    }
    
    addConfettiEffect() {
        // Simple confetti effect using CSS animations
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}vw;
                width: 10px;
                height: 10px;
                background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]};
                pointer-events: none;
                animation: fall ${Math.random() * 3 + 2}s linear forwards;
                z-index: 10000;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
        
        // Add fall animation
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    resetTest() {
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        // Reset state
        this.isTestActive = false;
        this.startTime = null;
        this.endTime = null;
        this.currentIndex = 0;
        
        // Reset input
        this.typingInput.disabled = false;
        this.typingInput.value = '';
        this.typingInput.style.borderColor = '#e9ecef';
        this.textDisplay.style.borderColor = '#e9ecef';
        
        // Generate new text
        this.generateNewText();
        
        // Reset timer display
        this.timerDisplay.textContent = this.timeLimit;
        this.timerDisplay.style.color = '#667eea';
        
        // Focus input
        this.typingInput.focus();
    }
    
    resetStats() {
        this.errors = 0;
        this.correctChars = 0;
        this.totalChars = 0;
        
        this.wpmDisplay.textContent = '0';
        this.accuracyDisplay.textContent = '100';
        this.errorsDisplay.textContent = '0';
    }
    
    changeTimeLimit(e) {
        this.timeLimit = parseInt(e.target.value);
        this.timerDisplay.textContent = this.timeLimit;
        
        // Reset test if it's not active
        if (!this.isTestActive) {
            this.resetTest();
        }
    }
    
    closeResultsModal() {
        this.resultsModal.classList.remove('show');
    }
    
    retryTest() {
        this.closeResultsModal();
        this.resetTest();
    }
}

// Additional utility functions
function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + R to reset (prevent default browser refresh)
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            typingTest.resetTest();
        }
        
        // Escape to close modal
        if (e.key === 'Escape') {
            typingTest.closeResultsModal();
        }
        
        // Enter to retry from results
        if (e.key === 'Enter' && typingTest.resultsModal.classList.contains('show')) {
            typingTest.retryTest();
        }
    });
}

// Theme and visual enhancements
function addVisualEnhancements() {
    // Add typing sound effect (optional)
    const playTypingSound = () => {
        // You can add actual sound files here
        // const audio = new Audio('typing-sound.mp3');
        // audio.volume = 0.1;
        // audio.play().catch(() => {}); // Ignore errors
    };
    
    // Add smooth transitions
    document.querySelectorAll('.stat-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add progress bar
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        transition: width 0.3s ease;
        z-index: 1000;
    `;
    document.body.appendChild(progressBar);
}

// Initialize the application
let typingTest;

document.addEventListener('DOMContentLoaded', () => {
    typingTest = new TypingTest();
    addKeyboardShortcuts();
    addVisualEnhancements();
    
    // Add progress tracking
    setInterval(() => {
        if (typingTest.isTestActive && typingTest.currentText) {
            const progress = (typingTest.typingInput.value.length / typingTest.currentText.length) * 100;
            document.getElementById('progress-bar').style.width = progress + '%';
        }
    }, 100);
    
    console.log('TypeSpeed Pro initialized successfully! 🚀');
    console.log('Keyboard shortcuts:');
    console.log('- Ctrl/Cmd + R: Reset test');
    console.log('- Escape: Close results modal');
    console.log('- Enter: Retry from results');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TypingTest;
}