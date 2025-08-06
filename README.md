# 📊 WealthManager Portfolio Dashboard

This is a full-stack investment portfolio analytics dashboard built as an intern assignment for WealthManager.online.

## 🛠 Tech Stack
- **Backend**: Django + Django REST Framework
- **Frontend**: React.js + Tailwind CSS + Chart.js
- **Deployment**: Render (Backend) + Vercel (Frontend)

## 🚀 Live Demo (Update after deploy)
- 🌐 Frontend: [https://your-frontend-link.vercel.app](#)
- 🔗 Backend API: [https://your-backend-api.onrender.com](#)

## 🔧 Features
- Real-time Gain/Loss calculations
- Sector and Market Cap visualizations
- Performance chart vs Nifty 50 and Gold
- Top/Worst Performer highlights
- Responsive and interactive dashboard

## 📂 Getting Started

### Backend (Django)
```bash
cd backend
python -m venv env
source env/bin/activate      # On Windows: env\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend (React)
```bash
cd frontend
npm install
npm start
```

## 🤖 AI Tools Used
- ChatGPT (Starter code + optimization)
- Final logic and integration done manually

## 📝 Notes
- Load your Excel data in `/backend/data/stocks.xlsx`
- Update API base URL in `frontend/src/api/portfolio.js` before deploy