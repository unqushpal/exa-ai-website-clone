"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  ChevronDown,
  Unplug,
  Grid3x3,
  Search,
  Rocket,
  Users,
  BookOpenText,
  Code,
  Blocks,
  Activity,
  CircleHelp,
} from "lucide-react";

const ExaLogo = () => (
  <svg height="20" viewBox="0 0 31 20" aria-label="Exa Logo">
    <path
      d="M12.9231 1.09091L16 10L12.9231 18.9091L9.84615 10L12.9231 1.09091Z"
      fill="#0033FF"
    ></path>
    <path
      d="M7 1.09091L10.0769 10L7 18.9091L3.92308 10L7 1.09091Z"
      fill="#0033FF"
      fillOpacity="0.3"
    ></path>
    <path
      d="M22.25 10.4375C22.25 12.0125 21.05 13.0625 19.325 13.0625C17.6 13.0625 16.375 12 16.375 10.4375C16.375 8.9 17.6 7.825 19.325 7.825C21.05 7.825 22.25 8.9 22.25 10.4375ZM20.275 10.4375C20.275 9.5 19.85 8.875 19.325 8.875C18.8 8.875 18.35 9.5 18.35 10.4375C18.35 11.375 18.8 12 19.325 12C19.85 12 20.275 11.375 20.275 10.4375Z"
      fill="black"
    ></path>
    <path
      d="M30.0125 7.9625V13H28.1625V8.95C28.1625 8.35 27.8875 7.975 27.2625 7.975C26.7125 7.975 26.3375 8.4125 26.3375 9.1V13H24.4875V7.9625H26.3375V8.75C26.6 8.2 27.0625 7.825 27.675 7.825C28.5375 7.825 28.9875 8.3125 29.1375 8.95L29.2875 8.75H30.0125V7.9625Z"
      fill="black"
    ></path>
  </svg>
);

const GitHubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="16" height="16" viewBox="0 0 16 16" {...props}>
    <path
      fill="currentColor"
      d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-2.33 5.65c-.17.1-.24.04-.24-.14V11.5c0-.66-.27-1.11-.53-1.37.95-.11 1.95-.47 1.95-2.12 0-.47-.17-.86-.44-1.16.04-.11.2-.55-.05-1.15 0 0-.36-.11-1.17.44a4.01 4.01 0 0 0-2.18 0C6.09 5.02 5.73 5.13 5.73 5.13c-.25.6-.09 1.04-.05 1.15-.27.3-.44.69-.44 1.16 0 1.65 1 2.01 1.95 2.12-.26.22-.5.67-.5 1.37v2.22c0 .18-.07.24-.24.14A8.013 8.013 0 0 1 0 8C0 3.58 3.58 0 8 0Z"
    />
  </svg>
);

const NAV_GROUPS = [
  {
    trigger: "Products",
    items: [
    { href: "/exa-api", label: "API", icon: <Unplug className="w-5 h-5 text-muted-foreground" /> },
    { href: "https://websets.exa.ai/websets", label: "Websets", icon: <Grid3x3 className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    { href: "/search", label: "Search", icon: <Search className="w-5 h-5 text-muted-foreground" /> },
    ],
  },
  {
    trigger: "Company",
    items: [
    { href: "/about", label: "About", icon: <Rocket className="w-5 h-5 text-muted-foreground" /> },
    { href: "/careers", label: "Careers", badge: "We're hiring", icon: <Users className="w-5 h-5 text-muted-foreground" /> },
    { href: "/blog", label: "Blog", icon: <BookOpenText className="w-5 h-5 text-muted-foreground" /> },
    { href: "/team", label: "Team", icon: <Users className="w-5 h-5 text-muted-foreground" /> },
    { href: "/contact", label: "Contact", icon: null },
    ],
  },
  {
    trigger: "Developers",
    items: [
    { href: "https://dashboard.exa.ai/", label: "API Dashboard", icon: <Code className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    { href: "/demos", label: "Demos", icon: <Blocks className="w-5 h-5 text-muted-foreground" /> },
    { href: "https://docs.exa.ai/", label: "Docs", icon: <BookOpenText className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    { href: "https://github.com/exa-labs", label: "GitHub", icon: <GitHubIcon className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    { href: "https://status.exa.ai/", label: "API Status", icon: <Activity className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    { href: "https://docs.exa.ai/reference/faqs", label: "FAQ", icon: <CircleHelp className="w-5 h-5 text-muted-foreground" />, isExternal: true },
    ],
  },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [openAccordion, setOpenAccordion] = React.useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  
  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  const handleAccordionToggle = (accordionId: string) => {
    setOpenAccordion(prev => (prev === accordionId ? null : accordionId));
  };
  
  const renderLink = (item: { href: string; label: string; isExternal?: boolean;[key: string]: any; }, className: string) => {
    const commonProps = {
      className,
      onClick: () => setIsMobileMenuOpen(false),
      children: item.label
    };

    if (item.isExternal) {
      return <a href={item.href} target="_blank" rel="noopener noreferrer" {...commonProps} />;
    }
    return <Link href={item.href} {...commonProps} />;
  };
  
  return (
    <header
    id="navbar"
    className={`sticky top-0 left-0 w-full z-[101] transition-all duration-300 bg-background ${
    isScrolled ? "border-b border-border shadow-sm" : "border-b border-transparent"
    }`}
      style={{
        "--nav-height": "64px",
      } as React.CSSProperties}
    >
      {/* Mobile & Tablet Nav */}
      <div className="md:hidden">
        <nav className="w-full h-[var(--nav-height)]">
          <div className="container flex h-full items-center justify-between">
            <Link href="/" aria-label="home page link">
              <ExaLogo />
            </Link>
            <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg hover:bg-accent transition-colors"
            aria-label="Toggle menu"
            >
            <Menu className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </nav>
        {isMobileMenuOpen && (
        <div className="fixed bg-background w-full h-[calc(100vh-64px)] left-0 z-[100] shadow-lg">
        <div className="flex flex-col overflow-y-auto h-full">
        <div className="px-6 py-4 border-b border-border">
                <div className="space-y-3">
                  <a href="https://dashboard.exa.ai" target="_blank" rel="noopener noreferrer" className="block w-full text-center px-4 py-2 bg-black text-white font-medium text-base hover:bg-gray-800 transition-colors rounded-[6px]">
                  API Dashboard
                  </a>
                  <a href="https://exa.ai/websets" target="_blank" rel="noopener noreferrer" className="block w-full text-center px-4 py-2 bg-gray-100 text-gray-900 font-medium text-base hover:bg-gray-200 transition-colors rounded-[6px]">
                  Try Websets
                  </a>
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-4 py-2 bg-black text-white font-medium text-base hover:bg-gray-800 transition-colors rounded-[6px]">
                  Login / Sign up
                  </Link>
                </div>
              </div>
              {NAV_GROUPS.map((group) => (
                <div key={group.trigger}>
                  <button
                    onClick={() => handleAccordionToggle(group.trigger)}
                    className="w-full flex items-center justify-between px-6 py-[15px] text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base font-medium text-gray-900">{group.trigger}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openAccordion === group.trigger ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openAccordion === group.trigger ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="pb-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-start px-6 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                       >
                        {item.icon && <div className="mr-3 mt-0.5">{item.icon}</div>}
                        <div className="flex-1">
                          <div className="text-base font-normal text-gray-900 flex items-center gap-2">
                            {item.label}
                            {item.badge && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{item.badge}</span>}
                          </div>
                        </div>
                       </Link>
                    )
                    )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t border-gray-200">
                <Link href="/pricing" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center px-6 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors">Pricing</Link>
              </div>
              <div>
                <Link href="/engineering" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center px-6 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors">Engineering</Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:block">
        <nav className="w-full h-[var(--nav-height)]">
          <div className="container flex h-full items-center justify-between gap-6">
            <div className="flex items-center h-full">
              <Link href="/" className="pr-4 py-2" aria-label="home page link">
                <ExaLogo />
              </Link>
              <div className="flex gap-1 h-full items-center">
                {NAV_GROUPS.map((group) => (
                  <div key={group.trigger} className="relative" onMouseEnter={() => setOpenDropdown(group.trigger)} onMouseLeave={() => setOpenDropdown(null)}>
                    <button className="flex items-center justify-center h-8 text-center text-gray-700 hover:text-black px-3 py-1 text-[15px] font-medium leading-6 rounded-[4px] transition-colors hover:bg-gray-100">
                      {group.trigger}
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-200" />
                    </button>
                    {openDropdown === group.trigger && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50">
                            <div className="bg-white shadow-lg border border-gray-200 overflow-hidden rounded-[6px] w-56">
                            {group.items.map((item) => (
                              <div key={item.href}>
                                {renderLink(item, "block w-full text-left px-4 py-2 text-[15px] text-gray-700 hover:bg-gray-100 hover:text-black")}
                              </div>
                            ))}
                            </div>
                        </div>
                    )}
                  </div>
                ))}
                <Link href="/engineering" className="flex items-center justify-center h-8 text-center text-gray-700 hover:text-black px-3 py-1 text-[15px] font-medium leading-6 rounded-[4px] transition-colors hover:bg-gray-100">
                  Engineering
                </Link>
                <Link href="/pricing" className="flex items-center justify-center h-8 text-center text-gray-700 hover:text-black px-3 py-1 text-[15px] font-medium leading-6 rounded-[4px] transition-colors hover:bg-gray-100">
                  Pricing
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://cal.com/team/exa/exa-intro-chat" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-gray-100 border border-transparent text-gray-700 font-medium text-[15px] hover:bg-gray-200 transition-colors rounded-[6px] transform hover:scale-[1.02]">
                Contact sales
              </a>
              <Link href="/login" className="px-3 py-1.5 bg-black text-white font-medium text-[15px] hover:bg-gray-800 transition-colors rounded-[6px] transform hover:scale-[1.02]">
                Sign up
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}