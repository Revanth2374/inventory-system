
# 📦 Inventory Management System

A full-stack Inventory Management System built to address real-world inventory visibility problems faced by small and medium material businesses. The system helps track stock levels, record sales, identify dead stock, and trigger reorder alerts using a modern web stack.

---

## 🚩 Problem Statement

Many material businesses lack real-time visibility into inventory, leading to:

- Dead stock and cash blockage  
- Frequent stock-outs  
- Poor SKU performance tracking  
- Manual and error-prone inventory handling  

This system provides a centralized platform to manage inventory, record sales, and generate actionable insights.

---

## ✨ Features

### 📦 Inventory Management
- Add, edit, delete inventory items  
- Track quantity, reorder level, and date added  
- Bulk inventory upload via CSV  

### 🧾 Sales Management
- Record sales and auto-deduct stock  
- Store complete sales history with timestamps  
- Prevent over-selling through stock validation  

### 📊 Analytics
- **Dead Stock Detection** (no sales in last 60 days)  
- **Low Stock Alerts** (quantity ≤ reorder level)  
- Reorder suggestions  
- KPI dashboard  

### 🔐 Access Control
- JWT authentication  
- Role-based access (Admin / Viewer)  
- Admin-only actions protected on backend and UI  

### 🎨 UI & UX
- Clean dashboard with KPIs  
- Animated transitions (Framer Motion)  
- Responsive layout using Tailwind CSS  

---

## 🧠 Dead Stock Logic

An inventory item is considered **dead stock** if:

- Quantity > 0 **AND**
- No sales recorded in the last **60 days**, **OR**
- Item was added more than 60 days ago and never sold  

This logic is configurable and aligned with real business practices.

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- Tailwind CSS
- Axios
- Framer Motion
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer (CSV uploads)

### Database
- MongoDB Atlas

---

## 🧱 Architecture Overview
```
Frontend (Next.js)
↓
Backend (Express API)
↓
MongoDB
├── Inventory (current stock)
├── Sales (historical transactions)
└── Users
```

Inventory state and sales history are decoupled to ensure data integrity and accurate analytics.

---

## ⚙️ Environment Variables

### Backend `.env`
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
```

## ▶️ Local Setup
Backend
```
cd backend
npm install
npm start
```

Frontend
```
cd frontend
npm install
npm run dev
```

## 🌍 Deployed Links
### Frontend : https://frontend-inventory-system-three.vercel.app
### Backend : https://inventory-system-j8sv.onrender.com

## 🧪 Assumptions
- Single warehouse setup
- SKU-based inventory management
- Manual sales entry (no POS integration)
- 60 days defines dead stock (configurable)
- Designed for small to medium businesses

## 📌 Future Enhancements
- Sales charts and demand forecasting
- CSV export for sales data
- Multi-warehouse support
- Supplier integration
- Email alerts for low stock and dead stock
