import "../globals.css";
import HeaderContainer from "../../Components/Common/HeaderContainer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <HeaderContainer />
      <body>{children}</body>
    </html>
  );
}
