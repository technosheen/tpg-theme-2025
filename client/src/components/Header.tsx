import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { Menu } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const [location] = useLocation();
  const isHomePage = location === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-6xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <span className="text-xl font-semibold text-foreground cursor-pointer hover-elevate rounded-md px-2 py-1 -ml-2 inline-block">
                TPG
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {!isHomePage && (
                <Link href="/">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-home">
                    Home
                  </span>
                </Link>
              )}
              {isHomePage && (
                <>
                  <a href="/solutions" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-solutions">
                    Solutions
                  </a>
                  <a href="/results" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-results">
                    Results
                  </a>
                </>
              )}
              <Link href="/process">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-process">
                  Our Process
                </span>
              </Link>
              <Link href="/about">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-about">
                  About
                </span>
              </Link>
              <Link href="/careers">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-careers">
                  Careers
                </span>
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/contact" className="hidden md:block">
              <Button data-testid="button-talk-to-tpg">
                Talk to TPG
              </Button>
            </Link>
            
            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-6 mt-8">
                  {!isHomePage && (
                    <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                      <span className="text-base text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="mobile-link-home">
                        Home
                      </span>
                    </Link>
                  )}
                  {isHomePage && (
                    <>
                      <a href="/solutions" className="text-base text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-solutions">
                        Solutions
                      </a>
                      <a href="/results" className="text-base text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-results">
                        Results
                      </a>
                    </>
                  )}
                  <Link href="/process" onClick={() => setMobileMenuOpen(false)}>
                    <span className="text-base text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="mobile-link-process">
                      Our Process
                    </span>
                  </Link>
                  <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                    <span className="text-base text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="mobile-link-about">
                      About
                    </span>
                  </Link>
                  <Link href="/careers" onClick={() => setMobileMenuOpen(false)}>
                    <span className="text-base text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="mobile-link-careers">
                      Careers
                    </span>
                  </Link>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full" data-testid="mobile-button-talk-to-tpg">
                      Talk to TPG
                    </Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}