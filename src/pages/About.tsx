import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  useEffect(() => {
    document.title = '關於我們 | 迷霧追蹤 - 獨立調查原則與品牌初衷';
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-neon/10 blur-[60px] rounded-full pointer-events-none"></div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 font-serif relative z-10 tracking-wide">關於<span className="text-neon">迷霧追蹤</span></h1>
        <p className="text-lg md:text-xl text-gray-400 relative z-10 max-w-2xl mx-auto leading-relaxed">
          在資訊混亂、立場分裂與行銷話術交錯之中，我們選擇做一件事：<br className="hidden md:block"/><strong className="text-gray-200 font-normal">把新興菸品世界裡真正重要的資訊，整理清楚。</strong>
        </p>
      </div>

      <div className="space-y-12">
        <div className="bg-panel p-8 md:p-12 rounded-2xl border border-gray-800 shadow-lg relative overflow-hidden group hover:border-neon/30 transition duration-500">
          <div className="absolute top-0 left-0 w-1 h-full bg-neon/50 group-hover:bg-neon transition duration-500"></div>
          <h2 className="text-2xl font-bold text-white mb-6 font-serif flex items-center gap-3">
            <span className="text-neon text-sm font-sans tracking-widest">01 /</span> 為何存在
          </h2>
          <div className="text-gray-300 space-y-4 leading-relaxed text-[1.05rem]">
            <p>新興菸品議題長期處於灰色地帶。從法規變動、健康風險，到市場操作與地下流通，外界能接收到的資訊往往片段、混亂，甚至彼此矛盾。</p>
            <p>迷霧追蹤成立的目的，不是製造更多情緒，而是盡可能把分散的資訊整理成有脈絡、可理解、可追蹤的內容，讓讀者能更快掌握重點，看懂表象背後真正發生的事。</p>
          </div>
        </div>

        <div className="bg-panel p-8 md:p-12 rounded-2xl border border-gray-800 shadow-lg relative overflow-hidden group hover:border-neon/30 transition duration-500">
          <div className="absolute top-0 left-0 w-1 h-full bg-neon/50 group-hover:bg-neon transition duration-500"></div>
          <h2 className="text-2xl font-bold text-white mb-8 font-serif flex items-center gap-3">
            <span className="text-neon text-sm font-sans tracking-widest">02 /</span> 調查領域
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark p-6 rounded-xl border border-gray-800">
              <div className="text-neon font-bold mb-2 text-lg">⚖️ 法規追蹤</div>
              <p className="text-gray-400 text-sm leading-relaxed">整理各國政策、制度變動與執法變化，追蹤灰色地帶的界線。</p>
            </div>
            <div className="bg-dark p-6 rounded-xl border border-gray-800">
              <div className="text-neon font-bold mb-2 text-lg">🕵️‍♂️ 內幕揭秘</div>
              <p className="text-gray-400 text-sm leading-relaxed">拆解產業話術、供應鏈與市場運作，透視利益結構背後的真相。</p>
            </div>
            <div className="bg-dark p-6 rounded-xl border border-gray-800">
              <div className="text-neon font-bold mb-2 text-lg">🔬 健康與科學</div>
              <p className="text-gray-400 text-sm leading-relaxed">彙整權威醫學研究、風險與爭議論點，不盲從單一說法。</p>
            </div>
            <div className="bg-dark p-6 rounded-xl border border-gray-800">
              <div className="text-neon font-bold mb-2 text-lg">🔥 爭議事件</div>
              <p className="text-gray-400 text-sm leading-relaxed">追蹤重要新聞與輿論焦點，提供具有深度的脈絡分析。</p>
            </div>
          </div>
        </div>

        <div className="bg-panel p-8 md:p-12 rounded-2xl border border-gray-800 shadow-lg relative overflow-hidden group hover:border-neon/30 transition duration-500">
          <div className="absolute top-0 left-0 w-1 h-full bg-neon/50 group-hover:bg-neon transition duration-500"></div>
          <h2 className="text-2xl font-bold text-white mb-6 font-serif flex items-center gap-3">
            <span className="text-neon text-sm font-sans tracking-widest">03 /</span> 編輯原則
          </h2>
          <div className="text-gray-300 space-y-4 leading-relaxed text-[1.05rem]">
            <p>我們不替任何品牌背書，也不以話題包裝取代內容本身。</p>
            <p>我們更重視的是：<strong className="text-white font-normal border-b border-neon pb-0.5">資訊是否有脈絡、觀點是否可檢驗、內容是否真的對讀者有幫助。</strong></p>
            <p>如果這個網站能幫助更多人更快理解這個產業，那就是它存在的價值。</p>
          </div>
        </div>

        <div className="bg-darker border border-neon/30 p-8 md:p-12 rounded-2xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-neon/5 blur-[80px] pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-4 font-serif">與我們保持聯繫</h2>
            <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-[1.05rem]">如果你想追蹤我們後續的內容更新，或希望透過社群平台與我們聯絡，未來可透過以下管道找到我們。</p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center max-w-2xl mx-auto">
              <div className="flex-1 bg-dark p-6 rounded-xl border border-gray-700 hover:border-neon transition group cursor-pointer">
                <div className="text-neon mb-2 font-bold text-xl group-hover:scale-110 transition">📱 Instagram</div>
                <div className="text-gray-500 font-mono tracking-wider mt-1 text-sm">@comingsoon_placeholder</div>
              </div>
              <div className="flex-1 bg-dark p-6 rounded-xl border border-gray-700 hover:border-[#00c300] transition group cursor-pointer">
                <div className="text-[#00c300] mb-2 font-bold text-xl group-hover:scale-110 transition">💬 LINE 官方帳號</div>
                <div className="text-gray-500 font-mono tracking-wider mt-1 text-sm">@comingsoon_placeholder</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4 font-serif">繼續閱讀更多調查報導</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">如果你想進一步了解新興菸品的法規、產業與爭議事件，歡迎直接進入報導列表，查看我們持續更新的內容。</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reports" className="bg-neon text-darker font-bold py-3 px-8 rounded hover:bg-white transition shadow-[0_0_15px_rgba(102,252,241,0.3)]">閱讀深度報導</Link>
            <Link to="/contact" className="bg-transparent border border-gray-600 text-gray-300 hover:border-neon hover:text-neon font-bold py-3 px-8 rounded transition">聯繫我們</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
