import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import AgeGate from "../components/AgeGate";
import Header from "../components/Header";
import Footer from "../components/Footer";
export const metadata = {
  title: {
    default: "Rishaal Industries | Spirits Manufacturer & Export Partner",
    template: "%s | Rishaal Industries",
  },
  description:
    "Explore Rishaal Industries' portfolio of whisky, rum, gin and liqueurs, supported by quality-focused manufacturing and export and distribution partnerships.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {process.env.NEXT_PUBLIC_AGE_GATE !== "false" && <AgeGate />}
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
