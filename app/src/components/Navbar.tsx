import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: '首页', path: '/' },
  { label: '大漆知识', path: '/knowledge' },
  { label: '江河文脉', path: '/heritage' },
  { label: '成都髹艺', path: '/chengdu-art' },
  { label: '流域漆苑', path: '/basin-galleries' },
  { label: '场景互动', path: '/interactive' },
  { label: '学术研究', path: '/research' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const showSolid = !isHome || scrolled;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-400"
        style={{
          backgroundColor: showSolid ? 'rgba(245, 240, 232, 0.92)' : 'transparent',
          backdropFilter: showSolid ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: showSolid ? 'blur(16px)' : 'none',
          borderBottom: showSolid ? '1px solid rgba(26, 26, 26, 0.06)' : '1px solid transparent',
          boxShadow: showSolid && scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="mx-auto flex h-full max-w-content items-center justify-between px-section-pad-x">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 no-underline">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Two flowing rivers converging */}
              <path
                d="M4 20C4 20 10 12 20 20C30 28 36 20 36 20"
                stroke="#2C5F7C"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M4 20C4 20 10 28 20 20C30 12 36 20 36 20"
                stroke="#C4A35A"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Seal script "漆" character at center */}
              <circle cx="20" cy="20" r="6" fill="#C41E3A" />
              <text
                x="20"
                y="22.5"
                textAnchor="middle"
                fill="#F5F0E8"
                fontSize="7"
                fontFamily="'Noto Serif SC', serif"
                fontWeight="700"
              >
                漆
              </text>
            </svg>
            <span
              className="font-serif text-lg font-bold tracking-wider"
              style={{ color: '#C41E3A' }}
            >
              江河髹韵
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group relative py-1 text-nav font-medium no-underline"
                style={{ color: '#1A1A1A' }}
              >
                <span className="transition-colors duration-300 group-hover:text-[#C41E3A]">
                  {item.label}
                </span>
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#C41E3A] transition-all duration-300 ease-out group-hover:w-full"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-black/5 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} color="#1A1A1A" /> : <Menu size={24} color="#1A1A1A" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{
            backgroundColor: 'rgba(245, 240, 232, 0.98)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className="font-serif text-2xl font-semibold no-underline transition-colors duration-300 hover:text-[#C41E3A]"
              style={{
                color: '#1A1A1A',
                animationDelay: `${index * 0.08}s`,
              }}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
