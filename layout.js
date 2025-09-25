import Providers from "./providers";
import "./globals.css";
import Navigation from "./components/navigation";


export const metadata = { title: "My App" };

export default function RootLayout({ children }) {
  return (
    <>
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
    </>
  );
}
