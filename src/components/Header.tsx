import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Auth } from '../lib/auth';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const user = Auth.getCurrentUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // 當路由改變時，自動關閉手機版選單
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="bg-darker border-b border-panel sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center relative">
        <Link to="/" className="text-2xl font-black text-white tracking-widest neon-text flex items-center gap-2 relative z-10">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          迷霧<span className="text-white text-shadow-none">追蹤</span>
        </Link>
        
        {/* 電腦版導覽列 */}
        <nav className="hidden md:flex gap-8 items-center font-medium absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-max">
          <Link to="/" className="hover:text-neon transition">首頁</Link>
          <Link to="/reports" className="hover:text-neon transition">所有報導</Link>
          <Link to="/faq" className="hover:text-neon transition">FAQ/問與答</Link>
          <Link to="/about" className="hover:text-neon transition">關於我們</Link>
          <Link to="/contact" className="hover:text-neon transition">聯繫我們</Link>
        </nav>

        {/* 電腦版會員/後台區塊 */}
        <div className="hidden md:flex items-center gap-4 relative z-10" id="header-auth-area">
          {user ? (
            <>
              <Link to="/admin" className="text-xs border border-gray-800 text-gray-500 px-2 py-1 rounded hover:bg-gray-900 transition">後台管理</Link>
              <span className="text-xs text-gray-400">嗨, <span className="text-white font-bold">{user.username}</span></span>
              <button onClick={() => { Auth.logout(); window.location.reload(); }} className="text-xs border border-red-900/50 text-red-400 hover:bg-red-900/20 px-3 py-1.5 rounded transition">安全登出</button>
            </>
          ) : (
            <>
              <Link to="/admin" className="text-xs border border-gray-800 text-gray-500 px-2 py-1 rounded hover:bg-gray-900 transition">後台管理</Link>
            </>
          )}
        </div>

        {/* 手機版導覽選單按鈕 (明顯、帶有動畫與文字) */}
        <button 
          className="md:hidden group flex items-center gap-2 bg-darker border border-neon/50 text-neon px-4 py-2 rounded-full font-bold text-sm tracking-widest shadow-[0_0_15px_rgba(102,252,241,0.3)] hover:bg-neon hover:text-darker transition-all duration-300 relative z-10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <>
              <span>關閉</span>
              <X size={18} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
            </>
          ) : (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
              </span>
              <span>點我</span>
            </>
          )}
        </button>
      </div>

      {/* 手機版下拉選單 */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-darker border-b border-panel shadow-2xl flex flex-col py-4 px-6 gap-2 z-40">
          <Link to="/" className="text-lg text-gray-300 hover:text-neon py-3 border-b border-gray-800/50 font-medium">首頁</Link>
          <Link to="/reports" className="text-lg text-gray-300 hover:text-neon py-3 border-b border-gray-800/50 font-medium">所有報導</Link>
          <Link to="/faq" className="text-lg text-gray-300 hover:text-neon py-3 border-b border-gray-800/50 font-medium">FAQ/問與答</Link>
          <Link to="/about" className="text-lg text-gray-300 hover:text-neon py-3 border-b border-gray-800/50 font-medium">關於我們</Link>
          <Link to="/contact" className="text-lg text-gray-300 hover:text-neon py-3 border-b border-gray-800/50 font-medium">聯繫我們</Link>
          
          <div className="pt-6 pb-2 flex flex-col gap-4">
            {user ? (
              <>
                <div className="text-sm text-gray-400 text-center mb-2">嗨, <span className="text-white font-bold">{user.username}</span></div>
                <Link to="/admin" className="text-center text-sm border border-gray-800 text-gray-300 py-2.5 rounded hover:bg-gray-900 transition">後台管理</Link>
                <button onClick={() => { Auth.logout(); window.location.reload(); }} className="text-center text-sm border border-red-900/50 text-red-400 hover:bg-red-900/20 py-2.5 rounded transition">安全登出</button>
              </>
            ) : (
              <>
                <Link to="/admin" className="text-center text-sm border border-gray-800 text-gray-300 py-2.5 rounded hover:bg-gray-900 transition">後台管理</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
