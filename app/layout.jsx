import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import "./globals.css";

export const metadata = {
  title: "MyShop",
  description: "A simple e-commerce demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
