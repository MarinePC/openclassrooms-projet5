import "./globals.css";
import { Anton, Manrope } from "next/font/google";
import Footer from "@/components/Footer/Footer";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "Les Petits Plats",
  description: "Découvrez nos recettes du quotidien",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`appShell ${anton.variable} ${manrope.variable}`}>
        <main className="appMain">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
