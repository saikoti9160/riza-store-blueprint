# Riza Store - E-commerce Blueprint

A modern, high-performance e-commerce blueprint built with React, Vite, Tailwind CSS, and Firebase. This project provides a solid foundation for building full-featured online stores with a seamless user experience and a robust admin management system.

## 🚀 Key Features

### User Interface
- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Product Catalog**: Dynamic product listing with filtering and search capabilities.
- **Product Details**: Comprehensive product information with image galleries and variants.
- **Shopping Cart**: Real-time cart management with local/Firebase persistence.
- **Wishlist**: Save favorite products for later.
- **Advanced UI Components**: Built using shadcn/ui for a premium look and feel.
- **Smooth Animations**: Powered by Framer Motion for interactive transitions.

### Customer Journey
- **Authentication**: Secure login, signup, and password recovery via Firebase Auth.
- **User Profile**: Manage personal information and shipping addresses.
- **Order History**: Track past orders and their status.
- **Checkout Flow**: Streamlined multi-step checkout with form validation.

### Admin Dashboard
- **Product Management**: Create, update, and delete products easily.
- **Order Management**: Monitor and process customer orders.
- **Analytics**: Visual insights into sales and performance using Recharts.
- **Content Management**: Update store pages and legal policies.

---

## 🛠️ Technical Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Backend/BAAS**: [Firebase](https://firebase.google.com/) (Auth, Database, Storage)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🏁 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or bun

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/saikoti9160/riza-store-blueprint.git
   cd riza-store-blueprint
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Start the development server**
   ```sh
   npm run dev
   ```

---

## 📁 Project Structure

- `/src/components`: Reusable UI components and feature-specific parts.
- `/src/pages`: Main application views and routes.
- `/src/hooks`: Custom React hooks for logic reuse.
- `/src/contexts`: React context providers for global state.
- `/src/lib`: Utility functions and third-party library configurations.
- `/src/types.ts`: TypeScript type definitions.

---

## 📄 License

This project is licensed under the MIT License.
