import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Search } from 'lucide-react';

const quickLinks = [
  { label: '首页', path: '/' },
  { label: '大漆知识', path: '/knowledge' },
  { label: '江河文脉', path: '/heritage' },
  { label: '成都髹艺', path: '/chengdu-art' },
  { label: '流域漆苑', path: '/basin-galleries' },
  { label: '场景互动', path: '/interactive' },
  { label: '学术研究', path: '/research' },
];

export default function Footer() {
  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: '#1A1A1A',
        color: 'rgba(245, 240, 232, 0.7)',
      }}
    >
      <div className="mx-auto max-w-content px-section-pad-x pt-space-3xl pb-space-lg">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-serif text-lg font-semibold"
              style={{ color: '#F5F0E8' }}
            >
              关于本站
            </h3>
            <p className="text-body-sm leading-relaxed">
              江河髹韵——中国大漆文化数字叙事平台，以长江、黄河双线为轴，探索七千年大漆文明的源流与传承。
            </p>
            <p className="text-caption" style={{ color: 'rgba(245, 240, 232, 0.5)' }}>
              &copy; 2025 江河髹韵
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-serif text-lg font-semibold"
              style={{ color: '#F5F0E8' }}
            >
              快速链接
            </h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-body-sm no-underline transition-colors duration-200 hover:text-[#C9A96E]"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-serif text-lg font-semibold"
              style={{ color: '#F5F0E8' }}
            >
              联系我们
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-body-sm">
                <Mail size={16} style={{ color: '#7A8B6E' }} />
                <span>contact@jianghexiuyun.cn</span>
              </div>
              <div className="flex items-center gap-3 text-body-sm">
                <Phone size={16} style={{ color: '#7A8B6E' }} />
                <span>+86 28 1234 5678</span>
              </div>
              <div className="flex items-start gap-3 text-body-sm">
                <MapPin size={16} style={{ color: '#7A8B6E', marginTop: '2px' }} />
                <span>四川省成都市漆器工艺厂</span>
              </div>
            </div>
          </div>

          {/* Column 4: Search */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-serif text-lg font-semibold"
              style={{ color: '#F5F0E8' }}
            >
              全站搜索
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder="搜索关键词..."
                className="w-full rounded-btn px-4 py-2.5 pr-10 text-body-sm outline-none transition-all focus:ring-2"
                style={{
                  backgroundColor: 'rgba(245, 240, 232, 0.08)',
                  border: '1px solid var(--border-dark)',
                  color: '#F5F0E8',
                }}
              />
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: '#7A8B6E' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-space-2xl flex flex-col items-center justify-between gap-4 border-t pt-space-lg sm:flex-row"
          style={{ borderColor: 'rgba(245, 240, 232, 0.1)' }}
        >
          <p className="text-caption" style={{ color: 'rgba(245, 240, 232, 0.5)' }}>
            &copy; 2025 江河髹韵 — 中国大漆文化数字叙事平台
          </p>
          <div className="flex gap-6">
            <span
              className="cursor-pointer text-caption transition-colors hover:text-[#C9A96E]"
              style={{ color: 'rgba(245, 240, 232, 0.5)' }}
            >
              隐私政策
            </span>
            <span
              className="cursor-pointer text-caption transition-colors hover:text-[#C9A96E]"
              style={{ color: 'rgba(245, 240, 232, 0.5)' }}
            >
              使用条款
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
