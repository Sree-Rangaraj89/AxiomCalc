# AxiomCalc 🧮

<div align="center">
  <img src="assets/logo.jpg" alt="AxiomCalc Logo" width="200" style="border-radius: 30px;">
  
  **Advanced Scientific Calculator with Graphing and Unit Conversion**
  
  ![Version](https://img.shields.io/badge/version-1.0.0-blue)
  ![License](https://img.shields.io/badge/license-MIT-green)
  ![PWA](https://img.shields.io/badge/PWA-enabled-purple)
</div>

---

## 🌟 Features

### 🧮 **Calculator**
- ✅ Basic arithmetic operations (+, -, ×, ÷)
- ✅ Scientific functions (sin, cos, tan, log, ln, exp, abs)
- ✅ Memory functions (M+, M-, MR, MC)
- ✅ Constants (π, e)
- ✅ Power operations (x², x³, xʸ)
- ✅ Square root and percentage
- ✅ Bracket support for complex expressions
- ✅ Switch between Basic and Scientific modes
- ✅ Calculation history with replay functionality

### 📊 **Graph Plotter**
- Plot mathematical equations (e.g., x², sin(x), 2*x+3)
- Adjustable X-axis range
- Interactive canvas with zoom and pan
- Beautiful visualization using Chart.js

### 🔄 **Unit Converter**
- **Length**: meters, kilometers, miles, feet, inches, etc.
- **Weight**: kilograms, grams, pounds, ounces, tons
- **Temperature**: Celsius, Fahrenheit, Kelvin
- Quick swap functionality between units

### 🎤 **Voice Input**
- Speak your calculations (e.g., "5 plus 9")
- Supports natural language commands
- Automatic speech recognition

### ⌨️ **Keyboard Support**
- Full keyboard navigation
- Number keys (0-9)
- Operators (+, -, *, /)
- Enter to calculate
- Backspace to delete
- Escape to clear

### 🎨 **Themes & Customization**
- Dark/Light mode toggle
- Multiple color themes (Cyan, Green, Blue, Purple)
- Smooth animations and transitions
- Glowing, futuristic design
- Fully responsive (PC, tablet, mobile)

### ⚙️ **Settings**
- Toggle sound effects
- Enable/disable vibration feedback
- Control animations
- Choose angle units (degrees/radians)
- Adjust decimal precision
- Theme customization

### 📱 **PWA Support**
- Installable on desktop and mobile
- Offline functionality
- App-like experience
- Fast loading with service worker caching

---

## 🚀 Quick Start

### **Option 1: Direct Usage (Web)**
1. Open `index.html` in any modern web browser
2. Start calculating!

### **Option 2: Local Web Server**
```bash
# Using Python 3
cd AxiomCalc
python3 -m http.server 8000

# Using Node.js (http-server)
npm install -g http-server
cd AxiomCalc
http-server -p 8000

# Using PHP
cd AxiomCalc
php -S localhost:8000
```
Then navigate to `http://localhost:8000`

### **Option 3: Install as PWA**
1. Open the app in Chrome/Edge/Safari
2. Look for the "Install" icon in the address bar
3. Click "Install" to add AxiomCalc to your device
4. Launch as a standalone app!

---

## 📂 Project Structure

```
AxiomCalc/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker for offline support
├── css/
│   └── style.css           # All styles and animations
├── js/
│   └── script.js           # All JavaScript logic
├── assets/
│   └── logo.jpg            # AxiomCalc logo
├── sounds/                 # (Placeholder for sound files)
└── README.md               # This file
```

---

## 🎮 How to Use

### **Calculator**
1. Click number and operator buttons to build expressions
2. Press `=` or Enter to calculate
3. Use Memory functions to store values
4. Switch to Scientific mode for advanced functions
5. View calculation history in the panel below

### **Graph Plotter**
1. Navigate to the "Graph" tab
2. Enter an equation (e.g., `x^2`, `sin(x)`, `2*x+3`)
3. Set X min and max values
4. Click "Plot Graph"
5. View the beautiful visualization!

### **Unit Converter**
1. Navigate to the "Converter" tab
2. Select conversion type (Length/Weight/Temperature)
3. Enter value and select units
4. See instant conversion results
5. Use swap button to reverse conversion

### **Voice Input**
1. Click the microphone icon 🎤
2. Speak your calculation (e.g., "five plus nine")
3. The calculator will transcribe and compute
4. Works best in Chrome/Edge

### **Settings**
1. Navigate to the "Settings" tab
2. Customize sound, vibration, animations
3. Choose your preferred theme
4. Adjust calculator precision
5. Changes are saved automatically

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Numbers |
| `+` `-` `*` `/` | Operators |
| `Enter` | Calculate |
| `Backspace` | Delete last character |
| `Escape` | Clear all |
| `.` | Decimal point |
| `(` `)` | Brackets |
| `%` | Percentage |

---

## 🔧 Technologies Used

- **HTML5** - Structure and semantics
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (ES6+)** - Logic and interactivity
- **Chart.js** - Graph plotting
- **Web Speech API** - Voice recognition
- **Service Workers** - PWA and offline support
- **LocalStorage** - Settings and history persistence

---

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full support |
| Edge | ✅ Full support |
| Firefox | ✅ Full support |
| Safari | ✅ Full support (limited voice) |
| Opera | ✅ Full support |

**Minimum Requirements:**
- Modern browser with ES6 support
- JavaScript enabled
- LocalStorage enabled

---

## 📦 Electron.js Desktop App

To convert AxiomCalc into a desktop application:

1. Install Electron:
```bash
npm install -g electron
```

2. Create `main.js`:
```javascript
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: path.join(__dirname, 'assets/logo.jpg'),
        webPreferences: {
            nodeIntegration: true
        }
    });
    
    win.loadFile('index.html');
}

app.whenReady().then(createWindow);
```

3. Create `package.json`:
```json
{
    "name": "axiomcalc",
    "version": "1.0.0",
    "main": "main.js",
    "scripts": {
        "start": "electron ."
    }
}
```

4. Run:
```bash
npm start
```

---

## 🎨 Theme Customization

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #00d9ff;
    --secondary-color: #00ffaa;
    --bg-primary: #0a0e27;
    --bg-secondary: #151b3d;
    /* ... more variables */
}
```

Available preset themes:
- **Default** (Cyan)
- **Matrix Green**
- **Electric Blue**
- **Neon Purple**

---

## 🐛 Known Issues

- Voice input requires microphone permission
- Some older browsers may not support all features
- Graph rendering may be slow on older devices

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 AxiomCalc Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Developer Credits

**AxiomCalc Team**
- Modern, clean, and modular code
- Fully open-source
- Built with ❤️ for the community

---

## 🔗 Links

- **Repository**: [GitHub](#)
- **Documentation**: [Wiki](#)
- **Issues**: [Bug Tracker](#)
- **Website**: [axiomcalc.com](#)

---

## 📧 Contact

For questions, suggestions, or support:
- Email: support@axiomcalc.com
- Twitter: @axiomcalc
- Discord: AxiomCalc Community

---

<div align="center">
  <p>Made with ⚡ and ❤️</p>
  <p>© 2025 AxiomCalc. All rights reserved.</p>
  
  **⭐ Star this project if you find it useful!**
</div>
