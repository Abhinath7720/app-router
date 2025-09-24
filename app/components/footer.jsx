import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t mt-12 bg-gray-50 dark:bg-neutral-900 text-sm">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-neutral-500">© {new Date().getFullYear()} MyShop. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
