// ============================================
// AxiomCalc - Advanced Scientific Calculator
// Main JavaScript Logic
// ============================================

// Global State
let currentExpression = '';
let currentResult = '0';
let memory = 0;
let history = [];
let isScientificMode = false;
let isListening = false;
let angleUnit = 'deg'; // deg or rad

// Settings
let settings = {
    sound: true,
    vibration: true,
    animations: true,
    theme: 'default',
    darkMode: true,
    angleUnit: 'deg',
    decimalPlaces: 10
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadSettings();
    startDateTime();
    setupEventListeners();
    loadHistory();
    hideSplashScreen();
});

function initializeApp() {
    console.log('AxiomCalc initialized');
}

function hideSplashScreen() {
    setTimeout(() => {
        const splashScreen = document.getElementById('splash-screen');
        const mainApp = document.getElementById('main-app');
        
        splashScreen.style.display = 'none';
        mainApp.classList.remove('hidden');
    }, 3000);
}

// ============================================
// DATE & TIME
// ============================================
function startDateTime() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

function updateDateTime() {
    const now = new Date();
    
    // Time
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    document.getElementById('current-time').textContent = timeString;
    
    // Date
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    document.getElementById('current-date').textContent = dateString;
}

// ============================================
// SETTINGS & STORAGE
// ============================================
function loadSettings() {
    const savedSettings = localStorage.getItem('axiomcalc-settings');
    if (savedSettings) {
        settings = { ...settings, ...JSON.parse(savedSettings) };
    }
    applySettings();
}

function saveSettings() {
    localStorage.setItem('axiomcalc-settings', JSON.stringify(settings));
}

function applySettings() {
    // Theme
    document.body.classList.toggle('light-theme', !settings.darkMode);
    document.body.setAttribute('data-theme', settings.theme);
    
    // Animations
    document.body.classList.toggle('no-animations', !settings.animations);
    
    // Angle Unit
    angleUnit = settings.angleUnit;
    const angleSelect = document.getElementById('angle-unit');
    if (angleSelect) angleSelect.value = settings.angleUnit;
    
    // Decimal Places
    const decimalInput = document.getElementById('decimal-places');
    if (decimalInput) decimalInput.value = settings.decimalPlaces;
    
    // Sound
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) soundToggle.checked = settings.sound;
    
    // Vibration
    const vibrationToggle = document.getElementById('vibration-toggle');
    if (vibrationToggle) vibrationToggle.checked = settings.vibration;
    
    // Animations
    const animationsToggle = document.getElementById('animations-toggle');
    if (animationsToggle) animationsToggle.checked = settings.animations;
    
    // Theme Style
    const themeStyle = document.getElementById('theme-style');
    if (themeStyle) themeStyle.value = settings.theme;
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => handleNavigation(btn));
    });
    
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    // Calculator Buttons
    const calcButtons = document.querySelectorAll('.calc-btn');
    calcButtons.forEach(btn => {
        btn.addEventListener('click', () => handleCalculatorButton(btn));
    });
    
    // Mode Toggle
    const basicModeBtn = document.getElementById('basic-mode');
    const scientificModeBtn = document.getElementById('scientific-mode');
    basicModeBtn.addEventListener('click', () => switchMode(false));
    scientificModeBtn.addEventListener('click', () => switchMode(true));
    
    // Display Actions
    document.getElementById('copy-btn').addEventListener('click', copyResult);
    document.getElementById('voice-btn').addEventListener('click', toggleVoiceInput);
    
    // History
    document.getElementById('clear-history').addEventListener('click', clearHistory);
    
    // Graph
    document.getElementById('plot-graph').addEventListener('click', plotGraph);
    
    // Converter
    setupConverterListeners();
    
    // Settings
    setupSettingsListeners();
    
    // Keyboard
    document.addEventListener('keydown', handleKeyboard);
}

function handleNavigation(button) {
    const pageName = button.dataset.page;
    
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    button.classList.add('active');
    
    // Show corresponding page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    playSound();
}

function toggleTheme() {
    settings.darkMode = !settings.darkMode;
    applySettings();
    saveSettings();
    playSound();
}

// ============================================
// CALCULATOR LOGIC
// ============================================
function handleCalculatorButton(button) {
    const action = button.dataset.action;
    
    playSound();
    vibrate();
    
    switch (action) {
        case 'clear':
            clear();
            break;
        case 'backspace':
            backspace();
            break;
        case '=':
            calculate();
            break;
        case 'mc':
            memoryClear();
            break;
        case 'mr':
            memoryRecall();
            break;
        case 'm+':
            memoryAdd();
            break;
        case 'm-':
            memorySubtract();
            break;
        case 'sqrt':
            addFunction('√(');
            break;
        case 'sin':
            addFunction('sin(');
            break;
        case 'cos':
            addFunction('cos(');
            break;
        case 'tan':
            addFunction('tan(');
            break;
        case 'log':
            addFunction('log(');
            break;
        case 'ln':
            addFunction('ln(');
            break;
        case 'exp':
            addFunction('exp(');
            break;
        case 'abs':
            addFunction('abs(');
            break;
        case 'pi':
            appendToExpression('π');
            break;
        case 'e':
            appendToExpression('e');
            break;
        case 'x^2':
            appendToExpression('^2');
            break;
        case 'x^3':
            appendToExpression('^3');
            break;
        case 'x^y':
            appendToExpression('^');
            break;
        case '1/x':
            addFunction('1/(');
            break;
        case '%':
            appendToExpression('%');
            break;
        default:
            appendToExpression(action);
    }
    
    updateDisplay();
}

function appendToExpression(value) {
    if (currentExpression === '0' || currentExpression === 'Error') {
        currentExpression = value;
    } else {
        currentExpression += value;
    }
}

function addFunction(func) {
    if (currentExpression === '0' || currentExpression === 'Error') {
        currentExpression = func;
    } else {
        currentExpression += func;
    }
}

function clear() {
    currentExpression = '0';
    currentResult = '0';
    updateDisplay();
}

function backspace() {
    if (currentExpression.length > 1) {
        currentExpression = currentExpression.slice(0, -1);
    } else {
        currentExpression = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        let expression = currentExpression;
        
        // Replace special symbols
        expression = expression.replace(/π/g, Math.PI);
        expression = expression.replace(/e/g, Math.E);
        expression = expression.replace(/×/g, '*');
        expression = expression.replace(/÷/g, '/');
        expression = expression.replace(/−/g, '-');
        
        // Handle functions
        expression = expression.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');
        expression = expression.replace(/sin\(([^)]+)\)/g, (match, p1) => {
            const angle = angleUnit === 'deg' ? `(${p1} * Math.PI / 180)` : p1;
            return `Math.sin(${angle})`;
        });
        expression = expression.replace(/cos\(([^)]+)\)/g, (match, p1) => {
            const angle = angleUnit === 'deg' ? `(${p1} * Math.PI / 180)` : p1;
            return `Math.cos(${angle})`;
        });
        expression = expression.replace(/tan\(([^)]+)\)/g, (match, p1) => {
            const angle = angleUnit === 'deg' ? `(${p1} * Math.PI / 180)` : p1;
            return `Math.tan(${angle})`;
        });
        expression = expression.replace(/log\(([^)]+)\)/g, 'Math.log10($1)');
        expression = expression.replace(/ln\(([^)]+)\)/g, 'Math.log($1)');
        expression = expression.replace(/exp\(([^)]+)\)/g, 'Math.exp($1)');
        expression = expression.replace(/abs\(([^)]+)\)/g, 'Math.abs($1)');
        
        // Handle power
        expression = expression.replace(/\^/g, '**');
        
        // Handle percentage
        expression = expression.replace(/(\d+)%/g, '($1/100)');
        
        // Evaluate
        const result = eval(expression);
        
        // Format result
        currentResult = formatNumber(result);
        
        // Add to history
        addToHistory(currentExpression, currentResult);
        
        // Update expression to result for chaining
        currentExpression = currentResult;
        
    } catch (error) {
        currentResult = 'Error';
        showError('Invalid expression');
    }
    
    updateDisplay();
}

function formatNumber(num) {
    if (isNaN(num) || !isFinite(num)) {
        return 'Error';
    }
    
    // Round to decimal places
    const decimals = settings.decimalPlaces;
    const rounded = Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
    
    // Remove trailing zeros
    return parseFloat(rounded.toFixed(decimals)).toString();
}

function updateDisplay() {
    document.getElementById('expression').textContent = currentExpression;
    document.getElementById('result').textContent = currentResult;
}

// ============================================
// MEMORY FUNCTIONS
// ============================================
function memoryClear() {
    memory = 0;
    updateMemoryDisplay();
    showSuccess('Memory cleared');
}

function memoryRecall() {
    currentExpression = memory.toString();
    updateDisplay();
}

function memoryAdd() {
    const value = parseFloat(currentResult);
    if (!isNaN(value)) {
        memory += value;
        updateMemoryDisplay();
        showSuccess('Added to memory');
    }
}

function memorySubtract() {
    const value = parseFloat(currentResult);
    if (!isNaN(value)) {
        memory -= value;
        updateMemoryDisplay();
        showSuccess('Subtracted from memory');
    }
}

function updateMemoryDisplay() {
    document.getElementById('memory-value').textContent = formatNumber(memory);
}

// ============================================
// MODE SWITCHING
// ============================================
function switchMode(scientific) {
    isScientificMode = scientific;
    
    const basicBtn = document.getElementById('basic-mode');
    const scientificBtn = document.getElementById('scientific-mode');
    const basicGrid = document.querySelector('.basic-grid');
    const scientificGrid = document.querySelector('.scientific-grid');
    
    if (scientific) {
        basicBtn.classList.remove('active');
        scientificBtn.classList.add('active');
        basicGrid.classList.add('hidden');
        scientificGrid.classList.remove('hidden');
    } else {
        basicBtn.classList.add('active');
        scientificBtn.classList.remove('active');
        basicGrid.classList.remove('hidden');
        scientificGrid.classList.add('hidden');
    }
    
    playSound();
}

// ============================================
// HISTORY
// ============================================
function addToHistory(expression, result) {
    const historyItem = {
        expression,
        result,
        timestamp: Date.now()
    };
    
    history.unshift(historyItem);
    
    // Keep only last 50 items
    if (history.length > 50) {
        history = history.slice(0, 50);
    }
    
    saveHistory();
    renderHistory();
}

function renderHistory() {
    const historyList = document.getElementById('history-list');
    
    if (history.length === 0) {
        historyList.innerHTML = '<div class="history-empty">No calculations yet</div>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item" data-expression="${item.expression}" data-result="${item.result}">
            <div class="history-expression">${item.expression}</div>
            <div class="history-result">= ${item.result}</div>
        </div>
    `).join('');
    
    // Add click listeners
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            currentExpression = item.dataset.expression;
            currentResult = item.dataset.result;
            updateDisplay();
            playSound();
        });
    });
}

function clearHistory() {
    history = [];
    saveHistory();
    renderHistory();
    showSuccess('History cleared');
}

function saveHistory() {
    localStorage.setItem('axiomcalc-history', JSON.stringify(history));
}

function loadHistory() {
    const savedHistory = localStorage.getItem('axiomcalc-history');
    if (savedHistory) {
        history = JSON.parse(savedHistory);
        renderHistory();
    }
}

// ============================================
// KEYBOARD SUPPORT
// ============================================
function handleKeyboard(event) {
    const key = event.key;
    
    // Check if we're in an input field
    if (event.target.tagName === 'INPUT') {
        return;
    }
    
    // Only handle on calculator page
    const calculatorPage = document.getElementById('calculator-page');
    if (!calculatorPage.classList.contains('active')) {
        return;
    }
    
    event.preventDefault();
    
    if (key >= '0' && key <= '9') {
        appendToExpression(key);
    } else if (key === '.') {
        appendToExpression('.');
    } else if (key === '+') {
        appendToExpression('+');
    } else if (key === '-') {
        appendToExpression('-');
    } else if (key === '*') {
        appendToExpression('×');
    } else if (key === '/') {
        appendToExpression('÷');
    } else if (key === '(' || key === ')') {
        appendToExpression(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape') {
        clear();
    } else if (key === '%') {
        appendToExpression('%');
    }
    
    updateDisplay();
    playSound();
}

// ============================================
// VOICE INPUT
// ============================================
function toggleVoiceInput() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        showError('Voice input not supported in your browser');
        return;
    }
    
    if (isListening) {
        stopVoiceInput();
    } else {
        startVoiceInput();
    }
}

function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
        isListening = true;
        document.getElementById('voice-btn').classList.add('listening');
        showSuccess('Listening...');
    };
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        processVoiceCommand(transcript);
    };
    
    recognition.onerror = (event) => {
        showError('Voice input error: ' + event.error);
        stopVoiceInput();
    };
    
    recognition.onend = () => {
        stopVoiceInput();
    };
    
    recognition.start();
}

function stopVoiceInput() {
    isListening = false;
    document.getElementById('voice-btn').classList.remove('listening');
}

function processVoiceCommand(transcript) {
    console.log('Voice command:', transcript);
    
    // Replace words with symbols
    let expression = transcript
        .replace(/plus/g, '+')
        .replace(/minus/g, '-')
        .replace(/times/g, '*')
        .replace(/multiplied by/g, '*')
        .replace(/divided by/g, '/')
        .replace(/over/g, '/')
        .replace(/equals/g, '=')
        .replace(/squared/g, '^2')
        .replace(/cubed/g, '^3')
        .replace(/percent/g, '%')
        .replace(/point/g, '.')
        .replace(/zero/g, '0')
        .replace(/one/g, '1')
        .replace(/two/g, '2')
        .replace(/three/g, '3')
        .replace(/four/g, '4')
        .replace(/five/g, '5')
        .replace(/six/g, '6')
        .replace(/seven/g, '7')
        .replace(/eight/g, '8')
        .replace(/nine/g, '9');
    
    // Remove spaces
    expression = expression.replace(/\s+/g, '');
    
    if (expression.includes('=')) {
        currentExpression = expression.replace('=', '');
        calculate();
    } else {
        currentExpression = expression;
    }
    
    updateDisplay();
    showSuccess(`Got it: ${transcript}`);
}

// ============================================
// CLIPBOARD
// ============================================
function copyResult() {
    const result = currentResult;
    
    navigator.clipboard.writeText(result).then(() => {
        showSuccess('Copied to clipboard!');
        playSound();
    }).catch(() => {
        showError('Failed to copy');
    });
}

// ============================================
// GRAPH PLOTTER
// ============================================
let graphChart = null;

function plotGraph() {
    const equation = document.getElementById('equation-input').value;
    const xMin = parseFloat(document.getElementById('x-min').value);
    const xMax = parseFloat(document.getElementById('x-max').value);
    
    if (!equation) {
        showError('Please enter an equation');
        return;
    }
    
    try {
        // Generate data points
        const points = 200;
        const step = (xMax - xMin) / points;
        const xData = [];
        const yData = [];
        
        for (let i = 0; i <= points; i++) {
            const x = xMin + (i * step);
            const y = evaluateEquation(equation, x);
            
            if (isFinite(y)) {
                xData.push(x);
                yData.push(y);
            }
        }
        
        // Plot graph
        const ctx = document.getElementById('graph-canvas').getContext('2d');
        
        // Destroy previous chart
        if (graphChart) {
            graphChart.destroy();
        }
        
        graphChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: xData,
                datasets: [{
                    label: `y = ${equation}`,
                    data: yData,
                    borderColor: getComputedStyle(document.documentElement).getPropertyValue('--primary-color'),
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary')
                        }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'x',
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary')
                        },
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'y',
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary')
                        },
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        }
                    }
                }
            }
        });
        
        showSuccess('Graph plotted successfully!');
        playSound();
        
    } catch (error) {
        showError('Invalid equation: ' + error.message);
    }
}

function evaluateEquation(equation, x) {
    try {
        // Replace x with value
        let expr = equation.replace(/x/g, `(${x})`);
        
        // Replace functions
        expr = expr.replace(/sin/g, 'Math.sin');
        expr = expr.replace(/cos/g, 'Math.cos');
        expr = expr.replace(/tan/g, 'Math.tan');
        expr = expr.replace(/log/g, 'Math.log10');
        expr = expr.replace(/ln/g, 'Math.log');
        expr = expr.replace(/sqrt/g, 'Math.sqrt');
        expr = expr.replace(/abs/g, 'Math.abs');
        expr = expr.replace(/exp/g, 'Math.exp');
        expr = expr.replace(/\^/g, '**');
        
        return eval(expr);
    } catch (error) {
        return NaN;
    }
}

// ============================================
// UNIT CONVERTER
// ============================================
function setupConverterListeners() {
    // Converter tabs
    document.querySelectorAll('.converter-tab').forEach(tab => {
        tab.addEventListener('click', () => switchConverter(tab));
    });
    
    // Length converter
    document.getElementById('length-from-value').addEventListener('input', () => convertLength());
    document.getElementById('length-from-unit').addEventListener('change', () => convertLength());
    document.getElementById('length-to-unit').addEventListener('change', () => convertLength());
    
    // Weight converter
    document.getElementById('weight-from-value').addEventListener('input', () => convertWeight());
    document.getElementById('weight-from-unit').addEventListener('change', () => convertWeight());
    document.getElementById('weight-to-unit').addEventListener('change', () => convertWeight());
    
    // Temperature converter
    document.getElementById('temp-from-value').addEventListener('input', () => convertTemperature());
    document.getElementById('temp-from-unit').addEventListener('change', () => convertTemperature());
    document.getElementById('temp-to-unit').addEventListener('change', () => convertTemperature());
    
    // Swap buttons
    document.querySelectorAll('.swap-btn').forEach(btn => {
        btn.addEventListener('click', () => swapUnits(btn.dataset.converter));
    });
    
    // Initial conversion
    convertLength();
    convertWeight();
    convertTemperature();
}

function switchConverter(tab) {
    const converter = tab.dataset.converter;
    
    document.querySelectorAll('.converter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    document.querySelectorAll('.converter-content').forEach(c => c.classList.remove('active'));
    document.getElementById(`${converter}-converter`).classList.add('active');
    
    playSound();
}

function convertLength() {
    const value = parseFloat(document.getElementById('length-from-value').value) || 0;
    const fromUnit = document.getElementById('length-from-unit').value;
    const toUnit = document.getElementById('length-to-unit').value;
    
    // Convert to meters first
    const conversionToMeters = {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        mi: 1609.344,
        yd: 0.9144,
        ft: 0.3048,
        in: 0.0254
    };
    
    const meters = value * conversionToMeters[fromUnit];
    const result = meters / conversionToMeters[toUnit];
    
    document.getElementById('length-to-value').value = formatNumber(result);
}

function convertWeight() {
    const value = parseFloat(document.getElementById('weight-from-value').value) || 0;
    const fromUnit = document.getElementById('weight-from-unit').value;
    const toUnit = document.getElementById('weight-to-unit').value;
    
    // Convert to kilograms first
    const conversionToKg = {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        lb: 0.453592,
        oz: 0.0283495,
        ton: 1000
    };
    
    const kg = value * conversionToKg[fromUnit];
    const result = kg / conversionToKg[toUnit];
    
    document.getElementById('weight-to-value').value = formatNumber(result);
}

function convertTemperature() {
    const value = parseFloat(document.getElementById('temp-from-value').value) || 0;
    const fromUnit = document.getElementById('temp-from-unit').value;
    const toUnit = document.getElementById('temp-to-unit').value;
    
    // Convert to Celsius first
    let celsius;
    if (fromUnit === 'c') {
        celsius = value;
    } else if (fromUnit === 'f') {
        celsius = (value - 32) * 5/9;
    } else if (fromUnit === 'k') {
        celsius = value - 273.15;
    }
    
    // Convert from Celsius to target
    let result;
    if (toUnit === 'c') {
        result = celsius;
    } else if (toUnit === 'f') {
        result = (celsius * 9/5) + 32;
    } else if (toUnit === 'k') {
        result = celsius + 273.15;
    }
    
    document.getElementById('temp-to-value').value = formatNumber(result);
}

function swapUnits(converter) {
    if (converter === 'length') {
        const fromUnit = document.getElementById('length-from-unit').value;
        const toUnit = document.getElementById('length-to-unit').value;
        const fromValue = document.getElementById('length-from-value').value;
        const toValue = document.getElementById('length-to-value').value;
        
        document.getElementById('length-from-unit').value = toUnit;
        document.getElementById('length-to-unit').value = fromUnit;
        document.getElementById('length-from-value').value = toValue;
        
        convertLength();
    } else if (converter === 'weight') {
        const fromUnit = document.getElementById('weight-from-unit').value;
        const toUnit = document.getElementById('weight-to-unit').value;
        const fromValue = document.getElementById('weight-from-value').value;
        const toValue = document.getElementById('weight-to-value').value;
        
        document.getElementById('weight-from-unit').value = toUnit;
        document.getElementById('weight-to-unit').value = fromUnit;
        document.getElementById('weight-from-value').value = toValue;
        
        convertWeight();
    } else if (converter === 'temperature') {
        const fromUnit = document.getElementById('temp-from-unit').value;
        const toUnit = document.getElementById('temp-to-unit').value;
        const fromValue = document.getElementById('temp-from-value').value;
        const toValue = document.getElementById('temp-to-value').value;
        
        document.getElementById('temp-from-unit').value = toUnit;
        document.getElementById('temp-to-unit').value = fromUnit;
        document.getElementById('temp-from-value').value = toValue;
        
        convertTemperature();
    }
    
    playSound();
}

// ============================================
// SETTINGS
// ============================================
function setupSettingsListeners() {
    // Sound toggle
    document.getElementById('sound-toggle').addEventListener('change', (e) => {
        settings.sound = e.target.checked;
        saveSettings();
    });
    
    // Vibration toggle
    document.getElementById('vibration-toggle').addEventListener('change', (e) => {
        settings.vibration = e.target.checked;
        saveSettings();
    });
    
    // Animations toggle
    document.getElementById('animations-toggle').addEventListener('change', (e) => {
        settings.animations = e.target.checked;
        applySettings();
        saveSettings();
    });
    
    // Theme style
    document.getElementById('theme-style').addEventListener('change', (e) => {
        settings.theme = e.target.value;
        applySettings();
        saveSettings();
    });
    
    // Angle unit
    document.getElementById('angle-unit').addEventListener('change', (e) => {
        settings.angleUnit = e.target.value;
        angleUnit = e.target.value;
        saveSettings();
    });
    
    // Decimal places
    document.getElementById('decimal-places').addEventListener('change', (e) => {
        settings.decimalPlaces = parseInt(e.target.value);
        saveSettings();
    });
    
    // Reset settings
    document.getElementById('reset-settings').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all settings?')) {
            localStorage.removeItem('axiomcalc-settings');
            location.reload();
        }
    });
}

// ============================================
// FEEDBACK (SOUND & VIBRATION)
// ============================================
function playSound() {
    if (!settings.sound) return;
    
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function vibrate() {
    if (!settings.vibration) return;
    
    if ('vibrate' in navigator) {
        navigator.vibrate(10);
    }
}

// ============================================
// NOTIFICATIONS
// ============================================
function showError(message) {
    const toast = document.getElementById('error-toast');
    const messageEl = document.getElementById('error-message');
    
    messageEl.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function showSuccess(message) {
    const toast = document.getElementById('success-toast');
    const messageEl = document.getElementById('success-message');
    
    messageEl.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2000);
}

// ============================================
// PWA SUPPORT
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}
