import "./globals.css";

export const metadata = {
  title: "École Belazzoug | Education & Services",
  description:
    "Langues, formations professionnelles, préparation aux examens et accompagnement international à Bordj Bou Arréridj.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
