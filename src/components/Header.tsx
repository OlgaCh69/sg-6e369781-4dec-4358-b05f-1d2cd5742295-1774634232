import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-heading font-bold text-secondary">O.N.E.Tech</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          <Link href="/solutions" className="transition-colors hover:text-primary">Solutions</Link>
          <Link href="/pricing" className="transition-colors hover:text-primary">Pricing</Link>
          <Link href="/case-studies" className="transition-colors hover:text-primary">Case Studies</Link>
          <Link href="/about" className="transition-colors hover:text-primary">About</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Button asChild className="hidden md:inline-flex">
            <Link href="/contact">Book Free Audit</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <nav className="container flex flex-col space-y-4 py-4">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <Link href="/solutions" className="transition-colors hover:text-primary">Solutions</Link>
            <Link href="/pricing" className="transition-colors hover:text-primary">Pricing</Link>
            <Link href="/case-studies" className="transition-colors hover:text-primary">Case Studies</Link>
            <Link href="/about" className="transition-colors hover:text-primary">About</Link>
            <Button asChild className="w-full">
              <Link href="/contact">Book Free Audit</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}