import Link from "next/link";
import { Mail, Phone, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="text-2xl font-heading font-bold">
                <span className="text-primary">O.N.E.</span>
                <span className="text-foreground">Tech</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              {t("footer.tagline")}
            </p>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">{t("footer.company")}</h3>
            <nav className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.home")}
              </Link>
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.about")}
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.contact")}
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">{t("footer.solutions")}</h3>
            <nav className="space-y-2">
              <Link href="/solutions" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.solutions")}
              </Link>
              <Link href="/case-studies" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.caseStudies")}
              </Link>
              <Link href="/pricing" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("nav.pricing")}
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">{t("nav.contact")}</h3>
            <div className="space-y-3">
              <a href="mailto:info@onetech.com" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4 mr-2" />
                info@onetech.com
              </a>
              <a href="tel:+1234567890" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 mr-2" />
                +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {currentYear} O.N.E.Tech. {t("footer.rights")}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition-colors">{t("footer.privacy")}</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}