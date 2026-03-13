import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DB, Article } from '../lib/db';

export default function Admin() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    document.title = '後台管理中心 | 迷霧追蹤';
    setArticles(DB.getArticles());
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('確定要永久刪除這篇報導嗎？前台也會同步移除喔！')) {
      DB.deleteArticle(id);
      setArticles(DB.getArticles());
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-bold text-white">內容管理中心</h1>
          <div className="flex gap-6 text-sm border-l border-gray-700 pl-6">
            <Link to="/admin" className="text-neon font-bold border-b-2 border-neon pb-2">報導管理</Link>
            <Link to="/admin/faq" className="text-gray-400 hover:text-white font-bold pb-2 transition">問與答管理</Link>
          </div>
        </div>
        <Link to="/admin/edit/new" className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded text-sm transition shadow-lg">+ 新增報導</Link>
      </div>
      
      <div className="bg-panel rounded border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-darker text-gray-300 uppercase">
            <tr>
              <th className="px-6 py-3">標題</th>
              <th className="px-6 py-3">分類</th>
              <th className="px-6 py-3">狀態</th>
              <th className="px-6 py-3">日期</th>
              <th className="px-6 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {articles.map(a => (
              <tr key={a.id} className="hover:bg-dark">
                <td className="px-6 py-4 font-medium text-white">{a.title}</td>
                <td className="px-6 py-4">{a.category}</td>
                <td className="px-6 py-4">{a.isFeatured ? <span className="text-neon border border-neon px-2 py-1 rounded text-xs">精選</span> : '-'}</td>
                <td className="px-6 py-4 font-mono">{a.publishedAt}</td>
                <td className="px-6 py-4">
                  <Link to={`/admin/edit/${a.id}`} className="text-blue-400 hover:text-blue-300 mr-3">編輯</Link>
                  <button onClick={() => handleDelete(a.id)} className="text-danger hover:text-red-400">刪除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
