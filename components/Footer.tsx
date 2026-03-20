import Link from "next/link";
import Image from "next/image";
import { getNavigation } from "@/lib/cms";

export default function Footer() {
  const navigation = getNavigation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Logo & Tagline */}
        <div className="mb-12">
          <Link href="/" className="flex items-center gap-3 mb-4 w-fit">
            <div className="relative w-12 h-12">
              <Image
                src="/logo.svg"
                alt="WasaaChat Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-black text-gray-900">
              WasaaChat
            </span>
          </Link>
          <p className="text-gray-600 max-w-md">
            One platform for messaging, payments, and commerce. Connect, transact, and grow.
          </p>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {navigation.footer.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-gray-900 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-blue-600 transition text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © {currentYear} WasaaChat. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/legal/terms"
              className="text-gray-600 hover:text-blue-600 transition text-sm"
            >
              Terms
            </Link>
            <Link
              href="/legal/privacy"
              className="text-gray-600 hover:text-blue-600 transition text-sm"
            >
              Privacy
            </Link>
            <Link
              href="/legal/cookies"
              className="text-gray-600 hover:text-blue-600 transition text-sm"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
