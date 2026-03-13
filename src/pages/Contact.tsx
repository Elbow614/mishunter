import React, { useEffect } from 'react';
import { Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  useEffect(() => {
    document.title = '聯繫我們 | 迷霧追蹤';
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 py-16"
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-widest neon-text">聯繫我們</h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed break-words">
          我們致力於揭開迷霧，提供最真實、最深入的新興菸品資訊。
          無論是知識分享、影片報導，或是即時的交流討論，我們都在這裡為您服務。
        </p>
      </div>
      
      <div className="flex flex-col gap-12 mb-16">
        {/* Instagram 區塊 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-darker border border-gray-800 hover:border-pink-500/50 p-6 md:p-12 rounded-3xl transition-all duration-500 group relative overflow-hidden shadow-2xl"
        >
          {/* 背景裝飾光暈 */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-purple-600/20 to-pink-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(236,72,153,0.3)] group-hover:shadow-[0_0_50px_rgba(236,72,153,0.5)] transition-shadow duration-500">
              <Instagram className="text-white w-10 h-10 md:w-12 md:h-12" />
            </div>
            
            <div className="flex-1 min-w-0 w-full">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Instagram 官方帳號</h3>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed break-words">
                如果想要看更多知識分享，或者是詳細的影片報導，<br className="hidden md:block" />
                可以先加入我們的 Instagram
              </p>
              <a href="#" className="inline-flex items-center justify-center gap-2 text-white bg-dark/80 backdrop-blur py-3 px-4 md:px-8 rounded-full border border-gray-700 hover:border-pink-500 hover:text-pink-400 transition-all duration-300 font-mono tracking-wider text-sm md:text-lg shadow-lg w-full md:w-auto break-all">
                @comingsoon_placeholder
                <ExternalLink size={18} className="shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* LINE 官方帳號區塊 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-darker border border-gray-800 hover:border-[#00c300]/50 p-6 md:p-12 rounded-3xl transition-all duration-500 group relative overflow-hidden shadow-2xl"
        >
          {/* 背景裝飾光暈 */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#00c300]/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-[#00c300] rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(0,195,0,0.3)] group-hover:shadow-[0_0_50px_rgba(0,195,0,0.5)] transition-shadow duration-500">
              <MessageCircle className="text-white w-10 h-10 md:w-12 md:h-12" />
            </div>
            
            <div className="flex-1 min-w-0 w-full">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">LINE 官方帳號</h3>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed break-words">
                24Ｈ線上真人回覆，任何問題或是想討論的，請一定要趕快聯繫我們，<br className="hidden md:block" />
                這是台灣最後的新興菸品公開資訊平台
              </p>
              <a href="#" className="inline-flex items-center justify-center gap-2 text-white bg-dark/80 backdrop-blur py-3 px-4 md:px-8 rounded-full border border-gray-700 hover:border-[#00c300] hover:text-[#00c300] transition-all duration-300 font-mono tracking-wider text-sm md:text-lg shadow-lg w-full md:w-auto break-all">
                @comingsoon_placeholder
                <ExternalLink size={18} className="shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}
