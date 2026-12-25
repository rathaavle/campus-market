import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border-color">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <p className="font-bold text-main-text">Campus Market</p>
            <p className="text-sm text-secondary-text">
              Find your next favorite thing.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex gap-6">
              <li>
                <Link
                  href="/"
                  className="text-sm text-secondary-text hover:text-primary transition-colors"
                >
                  Browse
                </Link>
              </li>
              <li>
                <Link
                  href="/sell"
                  className="text-sm text-secondary-text hover:text-primary transition-colors"
                >
                  Sell
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-center text-xs text-secondary-text">
          &copy; {new Date().getFullYear()} Campus Market. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
