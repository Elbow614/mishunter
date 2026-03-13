import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-panel mt-16 py-12 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon/30 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-12 text-sm">
        <div className="md:col-span-1">
          <h3 className="text-white font-black text-2xl mb-4 font-serif tracking-wide">迷霧追蹤</h3>
          <p className="text-gray-400 mb-6 leading-relaxed text-[1rem]">
            我們專注於電子煙與加熱菸等新興菸品產業的深度調查。在資訊混亂的時代，我們拒絕業配，致力於將真實的客觀數據攤在陽光下。
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 border border-gray-700 hover:border-neon text-gray-300 hover:text-neon px-5 py-2.5 rounded transition group bg-dark shadow-sm">
            <span className="font-bold">了解我們的成立初衷</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </Link>
        </div>

        <div className="md:col-span-1 md:pl-8">
          <h3 className="text-white font-bold text-lg mb-5 font-serif border-b border-gray-800 pb-2 inline-block">探索分類</h3>
          <ul className="space-y-3 text-gray-400 text-[1rem]">
            <li><Link to="/reports" className="hover:text-neon transition flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> 全部報導檔案</Link></li>
            <li><Link to="/faq" className="hover:text-neon transition flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> 大家都想知道</Link></li>
            <li><Link to="/" className="hover:text-neon transition flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> 法規追蹤</Link></li>
            <li><Link to="/" className="hover:text-neon transition flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> 內幕揭秘</Link></li>
            <li><Link to="/" className="hover:text-neon transition flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> 健康與科學</Link></li>
          </ul>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-white font-bold text-lg mb-5 font-serif border-b border-gray-800 pb-2 inline-block">與我們聯繫</h3>
          <p className="text-gray-400 mb-5 text-[1rem]">有任何想法、建議或合作提案？歡迎透過專屬表單聯繫獨立調查團隊。</p>
          <div className="flex flex-col gap-4">
            <Link to="/contact" className="text-neon hover:text-white transition font-bold text-[1rem] flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              進入聯繫表單
            </Link>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-600 mt-16 border-t border-panel pt-6">
        © 2026 迷霧追蹤情報站. All rights reserved. (僅為技術展示)
      </div>
    </footer>
  );
}
