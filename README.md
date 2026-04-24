# n8n Live Courseware 

A high-fidelity, interactive training platform for n8n automation mastery. Built with **React** and **Vite** as a Multi-Page Application (MPA).

---

## Key Features & Updates

### 1. **Dynamic Content Engine (JSON-Driven)**
The entire course is now **100% data-driven**. You no longer need to edit code to update your curriculum.
*   **Modules:** All module text, quizzes, labs, and tips are pulled from `data/n8n-course-data.json`.
*   **Playground:** All design patterns and AI workflows are pulled from `data/n8n-workflow-resources.json`.

### 2. **Refactored "Master Page" Architecture**
We replaced 10 separate hardcoded module files with a single **Dynamic Renderer** (`N8nModulePage.jsx`).
*   **Efficiency:** The code is 10x smaller and easier to manage.
*   **Consistency:** Changes to the layout (like buttons or headers) now update across all 10 modules instantly.

### 3. **Advanced "Practice Assignment" System**
Added immersive assignment modals for key modules (3, 6, and 10) to test student knowledge:
*   **Scenario-Based Tasks:** Clear, business-focused goals.
*   **Revealable Hints:** Step-by-step guidance that stays hidden until requested.
*   **Technical Schemas:** Detailed Input and Output JSON schemas so students know exactly what data they are working with.
*   **Workflow Blueprints:** (Module 10) Embedded JSON structures for main and sub-workflows.

### 4. **Improved Flow Playground**
A completely data-driven playground with categories for:
*   **Design Patterns:** Proven structural templates.
*   **AI Workflows:** Department-specific AI automations.
*   **Practice Scenarios:** Real-world challenges for Sales, HR, and Leaders.
*   **Prompt Library:** A collection of effective n8n-specific AI prompts.

---

## Project structure

```text
n8n-mastery/
├── components/           # React UI + Vite entry files (*-main.jsx)
├── data/                 # n8n-course-data.json, n8n-workflow-resources.json, workshopData.js
├── styles/
│   └── course.css        # Global course styles
├── pages/                # HTML entry points for standalone Vite (MPA)
├── scripts/
│   └── mergeData.mjs     # Optional merge helper (run from n8n-mastery: node scripts/mergeData.mjs)
├── package.json
└── vite.config.js
```

---

## ✍️ How to Update Content

### To edit a Module (Lesson, Quiz, or Assignment):
Open **`data/n8n-course-data.json`** and find the module you want to change (e.g., `"module-3"`). 
Update the text in any of these fields:
- `title`, `core_concepts`, `prerequisites`, `hands_on_labs`, `quiz`, `practiceAssignment`.

### To edit the Flow Playground:
Open **`data/n8n-workflow-resources.json`** and update the `ai_workflows` or `design_patterns` arrays.

---

## Technical Setup

1. **Install Dependencies:** `npm install`
2. **Launch Dev Server:** `npm run dev` (Runs on port 5600)
3. **Build for Production:** `npm run build`

---

