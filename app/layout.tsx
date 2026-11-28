import "@fontsource-variable/manrope";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata = {
  title: "Codexia — Apprendre à coder en jouant",
  description: "Des missions courtes pour apprendre JavaScript, Python, PHP, Dart et SQL.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
