import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log("React mount süreci başlatılıyor...");

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("Root elementi bulunamadı!");
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("React başarıyla render edildi.");
} catch (e) {
  console.error("Render sırasında kritik hata:", e);
}