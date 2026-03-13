import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DB, Article } from '../lib/db';

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (slug) {
      const a = DB.getArticleBySlug(slug);
      setArticle(a || null);
      if (a) {
        document.title = `${a.seoTitle || a.title} | 迷霧追蹤`;
      }
    }
  }, [slug]);

  if (!article) {
    return <div className="text-center py-20 text-white">找不到該篇報導</div>;
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-sm text-gray-500 mb-6 flex gap-2">
        <Link to="/" className="hover:text-neon">首頁</Link> &gt; 
        <Link to="/reports" className="hover:text-neon">報導</Link> &gt; 
        <span className="text-gray-300">{article.category}</span>
      </div>

      <h1 className="text-4xl font-black text-white mb-6 leading-tight">{article.title}</h1>
      
      <div className="flex items-center gap-4 text-sm text-gray-400 mb-8 pb-8 border-b border-panel">
        <span className="bg-panel px-3 py-1 rounded text-neon font-bold">{article.category}</span>
        <span>{article.publishedAt}</span>
      </div>

      {article.coverImage && (
        <div className="mb-8">
          <img src={article.coverImage} alt={article.title} className="w-full h-auto rounded-lg" referrerPolicy="no-referrer" />
        </div>
      )}

      <div className="article-content text-gray-300" dangerouslySetInnerHTML={{ __html: article.content }}></div>

      <div className="mt-12 bg-dark p-8 rounded-lg border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-neon/50 transition duration-300 shadow-sm">
        <div>
          <h4 className="text-lg font-bold text-white mb-2 font-serif group-hover:text-neon transition">還有其他問題嗎？</h4>
          <p className="text-gray-400 text-sm">若您對本篇報導或新興菸品有任何疑問，歡迎前往留言板公開交流。</p>
        </div>
        <Link to="/faq" className="shrink-0 bg-transparent border border-neon text-neon hover:bg-neon hover:text-darker font-bold py-2 px-6 rounded transition">前往 FAQ / 留言交流</Link>
      </div>

      <div className="mt-10 bg-darker border border-neon/30 p-8 rounded-lg text-center">
        <h3 className="text-xl font-bold text-white mb-2 font-serif">支持獨立調查報導</h3>
        <p className="text-gray-400 mb-6">我們致力於為您提供最客觀、深入的新興菸品資訊。歡迎了解更多我們的理念與幕後故事。</p>
        <Link to="/about" className="bg-transparent border border-neon text-neon hover:bg-neon hover:text-darker font-bold py-2 px-6 rounded transition">關於迷霧追蹤</Link>
      </div>
    </article>
  );
}
