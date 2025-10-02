import "./globals.css";
import { Providers } from "@/providers/Provider";
import { ToastContainer } from "react-toastify";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <ToastContainer position="top-right" autoClose={3000} limit={1} />
      </body>
    </html>
  );
}
