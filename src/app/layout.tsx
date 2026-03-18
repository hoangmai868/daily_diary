import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Diary - AI Mood & Weather",
  description: "Ghi lại tâm trạng và thời tiết hàng ngày với sự hỗ trợ của AI",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}

function ServiceWorkerRegistration() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/sw.js').then(function(registration) {
                console.log('SW registered: ', registration);
              }).catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
              });
            });
          }
        `,
      }}
    />
  );
}
