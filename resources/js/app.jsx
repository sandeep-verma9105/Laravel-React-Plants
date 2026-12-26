import React from 'react';
import { createRoot } from 'react-dom/client';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';
function App() {
    return (
        <>
            <AppRoutes />

            <Toaster
                position="top-right"
                reverseOrder={false}
            />
        </>
    );
}

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
