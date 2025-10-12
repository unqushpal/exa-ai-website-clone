import Link from 'next/link';
import { Twitter, Linkedin, Github } from 'lucide-react';

const ExaLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg height="20" viewBox="0 0 101 22" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12.92 10.2L0 1.28L1.28 0L20 10L1.28 20L0 18.72L12.92 10.2Z" fill="currentColor"></path>
    <path d="M37.34 19.32V0.6H44.7V5.24H41.58V7.92H44.42V12.16H41.58V14.68H44.82V19.32H37.34Z" fill="currentColor"></path>
    <path d="M57.1709 19.32L51.3709 12.64L57.9709 0.6H64.0909L56.6509 11.24L64.2909 19.32H57.1709Z" fill="currentColor"></path>
    <path d="M72.3608 19.32V0.6H81.5208C85.2008 0.6 87.8008 1.6 89.3208 3.6C90.8808 5.56 91.6808 8.16 91.6808 11.4C91.6808 14.56 90.9208 16.96 89.4008 18.6C87.9208 20.2 85.5208 21 82.2008 21H79.6808V24.08H75.4408V19.32H72.3608ZM75.4408 15.6H79.1608C80.7608 15.6 82.0008 15.2 82.8808 14.4C83.8008 13.56 84.2408 12.36 84.2408 10.8C84.2408 9.24 83.7608 8.04 82.8008 7.2C81.8808 6.32 80.6408 5.88 79.0808 5.88H75.4408V15.6Z" fill="currentColor"></path>
  </svg>
);

export default function Footer() {
  const linkStyles = "text-[15px] text-[#CCCCCC] hover:text-white leading-8 transition-colors duration-200";

  return (
    <footer className="bg-[#1A1A1A] text-white font-sans">
      <div className="container mx-auto px-6 md:px-12 lg:px-[60px]">
        <div className="py-10 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center sm:text-left">
            <div>
              <h3 className="font-semibold text-white mb-5">Products</h3>
              <ul className="space-y-2">
                <li><Link href="/exa-api" className={linkStyles}>API</Link></li>
                <li><Link href="https://websets.exa.ai/websets" className={linkStyles}>Websets</Link></li>
                <li><Link href="/search" className={linkStyles}>Search</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-5">Company</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className={linkStyles}>About</Link></li>
                <li>
                  <Link href="/careers" className={`${linkStyles} inline-flex items-center gap-2`}>
                    Careers
                    <span className="bg-emerald-400 text-emerald-950 text-xs font-semibold px-2 py-0.5 rounded-full">
                      We're hiring
                    </span>
                  </Link>
                </li>
                <li><Link href="/blog" className={linkStyles}>Blog</Link></li>
                <li><Link href="/team" className={linkStyles}>Team</Link></li>
                <li><Link href="/contact" className={linkStyles}>Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-5">Developers</h3>
              <ul className="space-y-2">
                <li><Link href="https://dashboard.exa.ai/" className={linkStyles}>API Dashboard</Link></li>
                <li><Link href="/demos" className={linkStyles}>Demos</Link></li>
                <li><Link href="https://docs.exa.ai/" className={linkStyles}>Docs</Link></li>
                <li><a href="https://github.com/exa-labs" target="_blank" rel="noopener noreferrer" className={linkStyles}>GitHub</a></li>
                <li><a href="https://status.exa.ai/" target="_blank" rel="noopener noreferrer" className={linkStyles}>API Status</a></li>
                <li><Link href="https://docs.exa.ai/reference/faqs" className={linkStyles}>FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-5">Resources</h3>
              <ul className="space-y-2">
                <li><Link href="/pricing" className={linkStyles}>Pricing</Link></li>
                <li><Link href="/engineering" className={linkStyles}>Engineering</Link></li>
                <li><Link href="/customers" className={linkStyles}>Case Studies</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333333] py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
            <div className="flex-shrink-0">
              <Link href="/" aria-label="Exa Home Page">
                <ExaLogo className="text-white" />
              </Link>
            </div>
            
            <div className="flex gap-4">
              <a href="https://twitter.com/exa_ai" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="w-6 h-6 text-[#CCCCCC] hover:text-white transition-colors" />
              </a>
              <a href="https://www.linkedin.com/company/exa-ai/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6 text-[#CCCCCC] hover:text-white transition-colors" />
              </a>
              <a href="https://github.com/exa-labs" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-6 h-6 text-[#CCCCCC] hover:text-white transition-colors" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center text-[15px]">
              <p className="text-[#999999]">&copy; 2024 Exa, Inc.</p>
              <div className="flex gap-4">
                <Link href="/privacy" className={linkStyles}>Privacy Policy</Link>
                <Link href="/terms" className={linkStyles}>Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}