# Resume Builder (Django + React)
This is my third attempt at this project. Hopefully this will have more fruition then others.
Two apps:
- **backend/** Django + DRF API
- **frontend/** Vite + React UI with drag-and-drop for selection (inactive→active) and ordering

## Quick Start

### 1) Backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### 2) Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Visit http://localhost:5173

### Usage
- Each section shows **Inactive** and **Active** lists.
- Drag items from Inactive → Active to select for the resume.
- Reorder items within Active to define resume order.
- **Export JSON** downloads a file containing only Active items per section.
- Refreshing the page resets items to **Inactive** (no persistence of order/active state).

### Models
All items have: `title`, `description`, optional `url`, and `order` (unused by frontend but available).
Sections: Projects, Experiences, Education, Skills.