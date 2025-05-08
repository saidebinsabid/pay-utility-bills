# ZayMyBill 💳💡🔥💧  
**Bill Payment Simplified**

## 📋 Project Overview

**ZayMyBill** is a secure and user-friendly web application designed to simplify utility bill payments for users. It allows individuals to view and pay their electricity, gas, water, internet, and other bills all in one place. Built with **React** and styled using **Tailwind CSS**, the app provides a clean, modern, and responsive interface. The application features seamless user authentication, protected routes for secure browsing, and toast notifications for real-time feedback on user actions.

---

## 🎯 Purpose of the Project

The purpose of **ZayMyBill** is to create a convenient and secure way for users to manage and pay utility bills online. By consolidating multiple services in one platform, it minimizes the complexity of bill payments while offering a streamlined user experience.

---

## 🏗 Project Architecture
```
pay-utility-bill/
├── public/
└── src/
├── assets/
├── components/
├── pages/
├── context/
├── routes/
├── App.jsx
└── main.jsx
```
---

## ✨ Core Features

### 🔐 Authentication & Protected Routes
- Login & Registration with form validation
- Social login via Google
- Protected routes with redirection after login

### 💼 Bills Management
- View and pay bills from organizations like DESCO, WASA, etc.
- Prevent duplicate bill payments
- Bill data sourced from JSON

### 💳 Balance & Payment
- Starting user balance: ৳10,000
- Deduction on payment, updated in real-time
- Balance shown in navbar dropdown

### 🔔 User Feedback
- Toast notifications for actions
- Real-time error and success messages

---

## 🧩 Key UI Components

- **NavBar**: Dynamic links and balance display with profile dropdown  
- **Home Page**: Carousel + organization cards  
- **Bills Page**: Lists all bills with payment buttons  
- **BillDetails Page**: Two-column layout for detailed view + payment  
- **Profile Page**: Displays user data with update feature  
- **Authentication**: Login, register with form validation and Google auth  

---
## 📦 JSON Data Structure (Sample)

```json
[
  {
    "id": 1,
    "bill_type": "electricity",
    "icon": "https://link-to-electricity-icon",
    "organization": "DESCO",
    "amount": 1890,
    "due-date": "2025-03-22T06:57:58.110Z"
  },
  {
    "id": 2,
    "bill_type": "gas",
    "icon": "https://link-to-gas-icon",
    "organization": "Tista",
    "amount": 1488,
    "due-date": "2025-03-28T06:57:58.110Z"
  }
]
```
---
## 🎨 UI/UX Design

### 🎨 Color Palette
- **Primary**: `#1E3A8A`
- **Secondary**: `#E0F2FE`
- **Accents**: Green (Success), Red (Error), White (Contrast)

### 🖋 Typography
- **Headings**: Poppins  
- **Text**: Roboto

### 🧱 Design Elements
- Fully responsive layout
- SwiperJS carousel for hero banners
- Smooth form transitions and interactive input fields
- Clean, modern interface inspired by banking UI

---

## 🧠 State Management

- `useContext` + `useState` used for global state management
- Toast notifications and balance are shared via React Context

```jsx
const [balance, setBalance] = useState(10000);
const [billsPaid, setBillsPaid] = useState([]);

```
---
## ⚡ Performance Optimizations

- **Route Protection**: Conditional rendering ensures only authenticated users can access protected pages  
- **Lazy Loading**: Improves initial load performance by loading components only when needed  
- **State Lifting**: Prevents prop drilling by moving state management to higher-level components  

---

## 🚀 Future Enhancements

- ✅ Bill payment history and transaction logs  
- ✅ Monthly bill reports and visualizations  
- ✅ Addition of more utility types (e.g., tuition, phone recharge)  
- ✅ Email/SMS notifications after successful bill payments  
- ✅ Mobile App with React Native  
- ✅ Integration with real payment gateways (e.g., SSLCommerz, bKash)  

---

## 🛠 NPM Packages Used

### Core Packages
- `react`: JavaScript library for building user interfaces  
- `react-dom`: Provides DOM-specific methods for React  
- `tailwindcss`: Utility-first CSS framework for styling  
- `react-toastify`: Toast notifications (success, error, etc.)

### Authentication
- `firebase`: Authentication (Google login) and database storage

### Icons & UI Components
- `react-icons`: Icon library for React  
- `swiper`: Carousels/slider components

### Development Tools
- `react-scripts`: Scripts/configuration used by Create React App    
- `prettier`: Code formatting  
---
## 🚀 Live Project Link
[![Live Demo](https://img.shields.io/badge/Live%20Demo-%20-%2300C853?style=for-the-badge&logo=appveyor)](https://zap-my-bill.netlify.app/)
