import type { Metadata } from "next";
import "./globals.css";
import "./admin-preview.css";
import "./design-refresh.css";
import "./admin-live.css";

export const metadata: Metadata = {
  title: "ByteShift Technology",
  description: "ByteShift Technology membangun infrastruktur digital, perangkat lunak, dan solusi teknologi untuk masa depan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
