# 🛒 Fake Store Landing Page

A simple landing page styled with **TailwindCSS** that fetches products from the [Fake Store API](https://fakestoreapi.com/), displays them as product cards, and allows users to add items to a **cart** stored in `localStorage`.

---

## 🚀 Features
- ✅ **TailwindCSS styling** for a clean and responsive layout  
- ✅ **Fetch products** dynamically from the Fake Store API  
- ✅ **Product cards** with images, price, and title  
- ✅ **Add to cart** functionality using `localStorage`  
- ✅ Organized **modular structure** (`storage.js`, `network.js`, `ui.js`)  

---

## 📂 Project Structure
project-root/
│── index.html
│── index.js
│── /modules
│ ├── storage.js # Handles localStorage operations
│ ├── network.js # Fetches data from Fake Store API
│ ├── ui.js # Handles DOM manipulation

---

## 🛠️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fakestore-landing.git
   cd fakestore-landing
Open index.html in your browser
No build tools required. The project uses the TailwindCSS CDN.

Explore the app

Products load automatically from the Fake Store API.

Click Add to Cart on any product to save it in localStorage.
