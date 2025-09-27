import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Blood Donation Finder",
  description: "Find and request blood donors quickly",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-red-600 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">🩸 Blood Donation Finder</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/donors" className="hover:underline">Donors</Link>
            <Link href="/request" className="hover:underline">Request</Link>
            <Link href="/about" className="hover:underline">About</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
