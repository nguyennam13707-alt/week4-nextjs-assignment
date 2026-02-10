import "../styles/globals.css";
import Navbar from "../components/Navbar";

export const metadata = { title: "Week 4 Assignment" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
