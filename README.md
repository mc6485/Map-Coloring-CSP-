# 🌐 Internet Culture Map Coloring - CSP Simulation

An **interactive web-based simulation** that demonstrates the **Map Coloring Problem** as a **Constraint Satisfaction Problem (CSP)** — but make it ✨aesthetic✨ for today's generation!

![Map Coloring CSP](https://img.shields.io/badge/AI-Constraint%20Satisfaction-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Gen-Z](https://img.shields.io/badge/Vibes-No%20Cap-purple)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Getting Started](#-getting-started)
- [How to Use](#-how-to-use)
- [CSP Concepts](#-csp-concepts)
- [Algorithm Implementation](#-algorithm-implementation)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [License](#-license)

---

## 🎯 Overview

The **Map Coloring Problem** is a classic example of a Constraint Satisfaction Problem (CSP). The goal is to assign vibes (colors) to regions on a map such that **no two neighboring zones share the same energy**.

This simulation uses **The Internet Culture Map** with 7 iconic zones:

| Zone | Name | Description |
|------|------|-------------|
| 🎭 | **Meme Valley** | Where viral content is born |
| 🚫🧢 | **No Cap Zone** | Only truth speakers allowed |
| 🗿 | **Sigma Territory** | Grindset headquarters |
| 😏 | **Rizz Republic** | Charisma capital of the internet |
| ✨ | **Vibe City** | Good energy only |
| 💅 | **Slay Kingdom** | Where queens and kings reside |
| 🌿 | **Touch Grass Isle** | Isolated island for touching grass |

---

## ✨ Features

### 🖐️ Manual Mode
- Click on any zone to select it
- Choose from 4 vibes (🔴 Main Character Energy, 🟢 Touch Grass Vibe, 🔵 Chill Mode, 🟡 Golden Ratio)
- Real-time constraint validation
- Visual feedback for invalid moves (that's not passing the vibe check fr fr)

### 🤖 AI Solve Mode
- **Automatic Solving**: Watch the algorithm cook 🔥
- **Step-by-Step Mode**: Control each step manually to understand the process
- **Speed Control**: Adjust animation speed (100ms - 2000ms)

### 📊 Algorithm Visualization
- Live pseudocode highlighting
- Current variable and domain display
- Step counter and backtrack counter
- Constraint checking visualization

### 📚 Educational Content
- Explanation of CSP concepts
- Variables, Domains, and Constraints breakdown
- Real-world applications of CSP

### 🎨 UI/UX Features
- Smooth animations and transitions
- Hover effects on regions
- Adjacency line visualization
- Responsive design for all devices
- Success celebration modal

---

## 🚀 Demo

### Quick Start
Simply open `index.html` in any modern web browser:

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

No server or installation required!

---

## 📋 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or dependencies needed

### Installation

1. **Clone or Download** the project:
   ```bash
   git clone https://github.com/yourusername/map-coloring-csp.git
   ```

2. **Navigate** to the project folder:
   ```bash
   cd map-coloring-csp
   ```

3. **Open** `index.html` in your browser

---

## 🎮 How to Use

### Manual Mode (Default)

1. Click on any region on the map
2. A color palette will appear at the bottom
3. Select a color to assign it to the region
4. If the color violates a constraint, you'll see an error animation
5. Continue until all regions are colored correctly

### AI Solve Mode

1. Click the **"🤖 AI Solve Mode"** button
2. Choose one of the following:
   - **▶️ Solve (Backtracking)**: Automatic solving with animation
   - **⏭️ Step by Step**: Click "Next Step" to proceed manually
3. Watch the algorithm state panel to see:
   - Current variable being processed
   - Available colors (domain)
   - Step count and backtrack count
4. Observe the pseudocode highlighting to follow the algorithm

### Controls

| Button | Function |
|--------|----------|
| 🖐️ Manual Mode | Switch to manual coloring |
| 🤖 AI Solve Mode | Switch to algorithm visualization |
| ▶️ Solve | Run backtracking automatically |
| ⏭️ Step by Step | Step through algorithm manually |
| 🔄 Reset Map | Clear all colors and reset |

---

## 🧠 CSP Concepts

### What is a Constraint Satisfaction Problem?

A **CSP** consists of three components (no cap, this is actually how AI thinks fr fr):

1. **Variables (X)**: The entities to be assigned values
   - In Map Coloring: The zones (Meme Valley, No Cap Zone, Sigma Territory, etc.)

2. **Domains (D)**: Possible values for each variable
   - In Map Coloring: The vibes (Main Character Energy, Touch Grass Vibe, Chill Mode, Golden Ratio)

3. **Constraints (C)**: Rules that restrict value combinations
   - In Map Coloring: Adjacent zones must have different vibes

### Constraints in This Simulation (No Same Vibes!)

```
Meme Valley ≠ No Cap Zone
Meme Valley ≠ Sigma Territory  
No Cap Zone ≠ Sigma Territory
No Cap Zone ≠ Rizz Republic
Sigma Territory ≠ Rizz Republic
Sigma Territory ≠ Vibe City
Sigma Territory ≠ Slay Kingdom
Rizz Republic ≠ Vibe City
Vibe City ≠ Slay Kingdom
```

(Touch Grass Isle is isolated - no neighbors, just vibing alone 🏝️)

---

## 💻 Algorithm Implementation

### Backtracking Algorithm

The simulation implements the classic **Backtracking Search** algorithm with the **MRV (Minimum Remaining Values) heuristic**:

```
function BACKTRACK(assignment):
    if assignment is complete:
        return assignment
    
    var = SELECT-UNASSIGNED-VAR (using MRV)
    
    for each color in DOMAIN:
        if color is consistent with assignment:
            assign color to var
            result = BACKTRACK(assignment)
            if result ≠ failure:
                return result
            remove color from var (backtrack)
    
    return failure
```

### MRV Heuristic

The **Minimum Remaining Values** heuristic selects the variable with the fewest legal values remaining. This helps to:
- Detect failures early
- Reduce the search space
- Improve algorithm efficiency

---

## 📁 Project Structure

```
MAP COLOURING(CSP)_AI/
│
├── index.html      # Main HTML structure with SVG map
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript logic and CSP algorithm
└── README.md       # Project documentation
```

### File Descriptions

| File | Description |
|------|-------------|
| `index.html` | Contains the HTML structure, SVG map of Australia, UI panels, and modals |
| `styles.css` | Modern CSS with variables, animations, responsive design, and visual effects |
| `script.js` | Complete CSP implementation including backtracking algorithm, state management, and UI interactions |

---

## 🛠️ Technologies Used

- **HTML5** - Structure and SVG map
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (ES6+)** - Algorithm implementation and interactivity
- **Google Fonts** - Poppins font family

### No External Dependencies!
This project runs entirely in the browser with no frameworks, libraries, or build tools required.

---

## 🎓 Learning Outcomes

By using this simulation, you will understand:

1. ✅ What a Constraint Satisfaction Problem is (lowkey important for AI)
2. ✅ How variables, domains, and constraints work together
3. ✅ How the backtracking algorithm explores the solution space
4. ✅ Why backtracking is necessary when constraints are violated (not passing the vibe check)
5. ✅ How heuristics like MRV improve algorithm efficiency (sigma grindset)
6. ✅ Real-world applications of CSP (scheduling, matchmaking, algorithms)

---

## 🌟 Real-World Applications of CSP

The Map Coloring problem is just one example. CSP techniques are used in:

- 📅 **Scheduling**: Class timetables, employee shifts (no double booking fr)
- 🎮 **Game Matchmaking**: Pairing players with similar skill levels
- 📡 **Frequency Assignment**: Radio/cellular networks (no cap)
- 🧩 **Puzzle Solving**: Sudoku, N-Queens, crosswords
- 🤖 **AI Recommendations**: Content algorithms that understand you
- 💻 **Compiler Design**: Register allocation (sigma developer stuff)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

## 👨‍💻 Author

Created as an educational demonstration of **Artificial Intelligence** concepts, specifically **Constraint Satisfaction Problems** — but make it relatable for today's generation ✨

---

<div align="center">

**⭐ Star this repository if you found it helpful! ⭐**

Made with ❤️ for learning AI concepts

*No cap, this is actually how AI thinks fr fr* 🧠🔥

</div>
