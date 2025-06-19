import "./globals.css";

export const metadata = {
  title: "Open Reaction Database - Search Chemistry Reactions",
  description:
    "Search and explore chemistry reaction datasets in the Open Reaction Database (ORD)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
