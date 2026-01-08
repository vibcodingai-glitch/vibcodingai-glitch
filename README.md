# Nestlé CWAR Customer Supply Chain Application Catalogue

This is the front-end application for the Nestlé CWAR Customer Supply Chain Solutions Portal. It provides a centralized catalogue of supply chain applications available in different countries across the CWAR region.

## 🚀 Features

*   **Regional Dashboard**: Select your country (e.g., Ghana, Nigeria, Cameroon) to view relevant applications.
*   **Interactive Map**: Visual representation of the selected region (Desktop/Tablet).
*   **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop devices.
*   **Multi-language Support**: Toggle between English and French.
*   **App Catalogue**: Browse and access different supply chain tools (DMS1, ARS, etc.).
*   **Dynamic Routing**: URL-based routing for each country dashboard.

## 🛠️ Technology Stack

*   **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Map Integration**: [Leaflet](https://leafletjs.com/) with [React Leaflet](https://react-leaflet.js.org/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 📦 Installation & Local Development

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/nestle-app.git
    cd nestle-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🚢 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/).

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Vercel will automatically detect the Next.js build settings.
4.  Click **Deploy**.

## 🔒 Security

*   **Headers**: Configured with strict security headers (HSTS, X-Frame-Options, etc.).
*   **Hydration**: Optimized to prevent client-side injection attacks via hydration mismatch.
*   **Dependencies**: Regularly audited for vulnerabilities.

## 📱 Mobile Responsiveness

The application hides the interactive map on mobile devices (< 640px) to optimize performance and layout, while maintaining full functionality of the app directory.

---
© 2026 Nestlé Customer Supply Chain Solutions. All rights reserved.
