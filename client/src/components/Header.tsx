import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const [location] = useLocation();
  const isHomePage = location === "/";

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-6xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <a className="text-xl font-semibold text-foreground cursor-pointer hover-elevate rounded-md px-2 py-1 -ml-2">
                TPG
              </a>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {!isHomePage && (
                <Link href="/">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-home">
                    Home
                  </a>
                </Link>
              )}
              {isHomePage ? (
                <>
                  <a href="#solutions" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-solutions">
                    Solutions
                  </a>
                  <a href="#results" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-results">
                    Results
                  </a>
                </>
              ) : (
                <>
                  <Link href="/process">
                    <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-process">
                      Our Process
                    </a>
                  </Link>
                </>
              )}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/contact">
              <Button data-testid="button-talk-to-tpg">
                Talk to TPG
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}