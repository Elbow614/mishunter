import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { DB, FaqMessage } from '../lib/db';

const FaqItem: React.FC<{ question: string, answer: React.ReactNode }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-panel border border-gray-800 rounded-xl overflow-hidden transition-colors duration-300 hover:border-gray-600">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center font-bold p-6 text-white text-left text-[1.1rem] focus:outline-none"
      >
        <span className={isOpen ? "text-neon" : ""}>{question}</span>
        <span className={`transition-transform duration-300 text-gray-500 ${isOpen ? 'rotate-180 text-neon' : ''}`}>
          <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
        </span>
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="text-gray-300 p-6 pt-0 leading-relaxed border-t border-gray-800/50 text-[1rem]">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
};

const QnaItem: React.FC<{ message: FaqMessage }> = ({ message }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`bg-panel border ${message.isPinned ? 'border-neon/80 shadow-[0_0_15px_rgba(102,252,241,0.1)]' : 'border-gray-800'} rounded-xl overflow-hidden transition-colors duration-300 hover:border-gray-600 relative`}>
      {message.isPinned && <div className="absolute top-0 left-6 bg-neon text-darker text-xs font-bold px-3 py-1 rounded-b shadow-sm flex items-center gap-1 z-10"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg> 站方置頂</div>}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className={`w-full flex flex-col p-6 text-left focus:outline-none ${message.isPinned ? 'pt-10' : ''}`}
      >
        <div className="flex items-center justify-between w-full mb-4">
          <div className="font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-darker flex items-center justify-center text-neon font-serif text-lg border border-gray-800">{message.username.charAt(0)}</div>
            <span className="text-[1.05rem]">{message.username}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs font-mono text-gray-500">{message.createdAt.split('T')[0]}</div>
            <span className={`transition-transform duration-300 text-gray-500 ${isOpen ? 'rotate-180 text-neon' : ''}`}>
              <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
            </span>
          </div>
        </div>
        <div className={`text-[1.05rem] leading-relaxed pr-8 ${isOpen ? 'text-neon' : 'text-gray-300'} whitespace-pre-wrap`}>
          {message.message}
        </div>
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="p-6 pt-0 border-t border-gray-800/50 mt-2">
            {message.adminReply ? (
              <div className="bg-dark p-5 md:p-6 rounded-xl border-l-4 border-neon shadow-inner">
                <div className="flex items-center gap-2 text-neon text-sm font-bold mb-3 tracking-wide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                  站方官方回覆
                </div>
                <div className="text-gray-300 leading-relaxed text-[1rem] whitespace-pre-wrap">{message.adminReply}</div>
              </div>
            ) : (
              <div className="text-gray-500 text-sm italic py-2">站方尚未回覆此留言。</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Faq() {
  const location = useLocation();
  const [messages, setMessages] = useState<FaqMessage[]>([]);

  useEffect(() => {
    document.title = '大家都想知道 | 迷霧追蹤';
    loadMessages();
    
    if (location.hash === '#faq-interaction-zone') {
      setTimeout(() => {
        document.getElementById('faq-interaction-zone')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  const loadMessages = () => {
    let msgs = DB.getFaqMessages().filter(m => m.status === 'approved');
    msgs.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return b.isPinned ? 1 : -1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    setMessages(msgs);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neon/10 blur-[50px] rounded-full pointer-events-none"></div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 font-serif relative z-10 tracking-wide">大家都想知道</h1>
        <p className="text-lg md:text-xl text-gray-400 relative z-10 max-w-2xl mx-auto leading-relaxed">
          這裡整理了讀者最關心的常見問題與深度解答。若您有任何疑問或想討論的議題，歡迎直接聯繫我們。
        </p>
      </div>

      <div className="mb-20">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white font-serif">常見問題</h2>
        </div>
        
        <div className="space-y-4">
          <FaqItem 
            question="電子煙是什麼？" 
            answer="電子煙是一種透過電池驅動霧化器，將煙油（通常含有丙二醇、植物甘油、香料及尼古丁）加熱成氣霧的電子設備。它不涉及菸草的燃燒過程。" 
          />
          <FaqItem 
            question="加熱菸和電子煙有什麼不同？" 
            answer="加熱菸（HTP）使用的是真正的菸草柱，透過電子設備將菸草加熱至不燃燒的溫度（約 250-350°C）以釋放氣霧；而電子煙則是加熱液體煙油，兩者的原料與運作原理完全不同。" 
          />
          <FaqItem 
            question="台灣目前對新興菸品的規定是什麼？" 
            answer="根據台灣最新的《菸害防制法》修正案，目前「全面禁止」電子煙的製造、輸入、販賣、供應、展示、廣告及使用；而加熱菸則納入嚴格管制，需通過「健康風險評估審查」後方可合法上市。" 
          />
        </div>
      </div>

      <div className="border-t border-gray-800 pt-16" id="faq-interaction-zone">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white font-serif">問與答</h2>
        </div>

        <div className="space-y-6 mb-16">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-panel rounded-xl border border-gray-800 shadow-inner">目前尚無已公開的留言內容。</div>
          ) : (
            messages.map(m => (
              <QnaItem key={m.id} message={m} />
            ))
          )}
        </div>

        <div className="bg-darker border border-gray-800 p-8 md:p-12 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon/50 to-transparent"></div>
          <div className="w-16 h-16 bg-panel rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-700 shadow-inner">
            <svg className="w-8 h-8 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-serif">聯繫我們，了解更多</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed text-lg">
            我們非常重視您的疑問！如果您對新興菸品有任何見解、想提供情報，或是需要更深入的解答，歡迎直接與我們聯繫交流。
          </p>
          
          <Link to="/contact" className="inline-flex items-center gap-3 bg-neon text-darker font-bold py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(102,252,241,0.3)] hover:shadow-[0_0_30px_rgba(102,252,241,0.5)] hover:-translate-y-1 text-lg">
            <span>前往聯繫我們</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
