import "./globals.css";

export const metadata = { title: "Bill Splitter" };
export const viewport = { colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
