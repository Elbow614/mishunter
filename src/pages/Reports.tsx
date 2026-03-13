import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DB, Article } from '../lib/db';

export default function Reports() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    document.title = '所有調查報導 | 迷霧追蹤';
    setArticles(DB.getArticles());
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2 neon-text">所有報導檔案</h1>
      <p className="text-gray-400 mb-10 border-b border-panel pb-6">依照時間排序的最新調查與分析文章。</p>
      
      <div className="space-y-6">
        {articles.length === 0 ? (
          <p className="text-gray-500 text-center py-10">目前沒有任何報導檔案。</p>
        ) : (
          articles.map(a => (
            <Link key={a.id} to={`/article/${a.slug}`} className="block bg-panel border border-gray-800 rounded-lg overflow-hidden card-hover">
              <div className="flex flex-col md:flex-row">
                {a.coverImage && (
                  <div className="md:w-48 h-48 md:h-auto shrink-0 bg-dark">
                    <img src={a.coverImage} alt={a.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className="p-6 flex-grow">
                  <div className="inline-block text-neon font-bold text-xs bg-dark px-2 py-1 rounded border border-gray-800 mb-3">{a.category}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{a.title}</h3>
                  <p className="text-sm text-gray-400 mb-3">{a.excerpt}</p>
                  <div className="text-xs text-gray-500 font-mono">{a.publishedAt}</div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
