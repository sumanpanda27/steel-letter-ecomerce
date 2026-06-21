import "./globals.css";
import Providers from '../components/Providers';
import Navbar from '../components/Navbar';

export const metadata = {
  title: "Steel Letters | Premium E-Commerce",
  description: "High quality custom steel letters for your aesthetic needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="container">
            <Navbar />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
