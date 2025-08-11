export const metadata = { title: "SharkTime • Brian Kimball" };
import './globals.css';
export default function RootLayout({ children }){
  return (
    <html lang="en">
      <body>
        <header>SharkTime • Brian Kimball</header>
        {children}
      </body>
    </html>
  );
}
