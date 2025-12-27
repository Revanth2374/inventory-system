import "./globals.css";

export const metadata = {
  title: "Inventory Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
        {children}
      </body>
    </html>
  );
}