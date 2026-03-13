import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DB, Article } from '../lib/db';

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    document.title = '迷霧追蹤 - 新興菸品深度報導與情報站';
    setArticles(DB.getArticles().filter(a => a.isFeatured).slice(0, 3));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="inline-block py-1 px-3 border border-neon text-neon text-sm font-bold rounded-full mb-4 tracking-widest bg-neon/10">獨立調查報導</span>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight font-serif tracking-wide">撥開迷霧，看見<br/><span className="neon-text">新興菸品的真實內幕</span></h1>
        <p className="text-lg text-gray-400 mb-8">從法規漏洞、代工廠秘辛到醫學報告解析，我們為您整理網路上找不到的深層情報。</p>
        <div className="flex gap-4 justify-center">
          <Link to="/reports" className="bg-neon text-darker font-bold py-3 px-8 rounded hover:bg-white transition">閱讀深度報導</Link>
        </div>
      </div>

      <div className="mb-8 flex justify-between items-end border-b border-panel pb-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <span className="w-3 h-8 bg-neon inline-block"></span> 焦點揭密
          </h2>
        </div>
        <Link to="/reports" className="text-neon hover:text-white transition flex items-center gap-1 text-sm font-bold">
          更多報導 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </Link>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {articles.length === 0 ? (
          <p className="text-gray-500 col-span-3 text-center">目前沒有精選文章</p>
        ) : (
          articles.map(a => (
            <Link key={a.id} to={`/article/${a.slug}`} className="bg-panel border border-gray-800 rounded-lg overflow-hidden flex flex-col h-full card-hover">
              {a.coverImage ? (
                <div className="h-48 w-full overflow-hidden bg-dark">
                  <img src={a.coverImage} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                </div>
              ) : (
                <div className="h-48 w-full bg-darker flex items-center justify-center text-gray-700 text-3xl">
                  🌫️
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-bold text-neon mb-3 tracking-wider">{a.category}</div>
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 leading-snug">{a.title}</h3>
                <p className="text-sm text-gray-400 mb-6 line-clamp-3 flex-grow">{a.excerpt}</p>
                <div className="text-xs text-gray-500 font-mono">{a.publishedAt}</div>
              </div>
            </Link>
          ))
        )}
      </div>

      <div className="mb-20 bg-darker border border-gray-800 p-8 md:p-12 rounded-2xl relative overflow-hidden group hover:border-neon/50 transition duration-500">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-neon/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-neon/20 transition duration-500"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gray-800/30 rounded-full blur-[80px] pointer-events-none group-hover:bg-gray-700/30 transition duration-500"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center">
          <div className="md:w-1/3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-dark border border-gray-700 text-gray-400 text-xs font-bold rounded mb-4 tracking-wider">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse"></span>
              ABOUT US
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug font-serif">
              我們是誰？<br/>為何深入<span className="text-neon">迷霧</span>？
            </h2>
          </div>
          <div className="md:w-2/3 md:border-l-2 border-gray-800 md:pl-10 text-gray-400 space-y-4 leading-relaxed text-[1.05rem]">
            <p>新興菸品（電子煙、加熱菸）市場正處於法規的交界地帶，充斥著未經證實的健康宣稱與龐大的地下交易。在利益交織下，大眾往往只能聽見被品牌精心包裝過的行銷話術。</p>
            <p>我們是一群獨立的<span className="text-gray-200 font-bold">產業觀察家</span>與<span className="text-gray-200 font-bold">調查工作者</span>。我們的任務很純粹：<strong className="text-neon font-normal tracking-wide">挖掘內部情報、解析各國法規、拆解產業鏈，並將最真實的客觀數據攤在陽光下。</strong></p>
            <p className="text-sm text-gray-500 pt-3 border-t border-gray-800/80 mt-4">※ 迷霧追蹤情報站不為任何菸品品牌背書，拒絕業配，我們只對真相負責。</p>
          </div>
        </div>
      </div>

      <div className="bg-panel rounded-xl p-8 border border-gray-800">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">探索主題檔案</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-dark p-4 rounded border border-gray-700 hover:border-neon transition cursor-pointer">
            <div className="text-2xl mb-2">⚖️</div>
            <div className="text-white font-bold">法規追蹤</div>
          </div>
          <div className="bg-dark p-4 rounded border border-gray-700 hover:border-neon transition cursor-pointer">
            <div className="text-2xl mb-2">🕵️‍♂️</div>
            <div className="text-white font-bold">內幕揭秘</div>
          </div>
          <div className="bg-dark p-4 rounded border border-gray-700 hover:border-neon transition cursor-pointer">
            <div className="text-2xl mb-2">🔬</div>
            <div className="text-white font-bold">健康與科學</div>
          </div>
          <div className="bg-dark p-4 rounded border border-gray-700 hover:border-neon transition cursor-pointer">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-white font-bold">爭議事件</div>
          </div>
        </div>
      </div>
    </div>
  );
}
