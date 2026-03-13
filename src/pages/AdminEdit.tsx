import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DB, Article } from '../lib/db';

export default function AdminEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('法規追蹤');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDesc, setSeoDesc] = useState('');
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(!isNew);

  useEffect(() => {
    document.title = isNew ? '新增深度報導 | 後台' : '編輯報導 | 後台';
    if (!isNew && id) {
      const a = DB.getArticleById(id);
      if (a) {
        setTitle(a.title);
        setSlug(a.slug);
        setCategory(a.category);
        setExcerpt(a.excerpt);
        setContent(a.content);
        setCoverImage(a.coverImage || '');
        setIsFeatured(a.isFeatured);
        setSeoTitle(a.seoTitle || '');
        setSeoDesc(a.seoDesc || '');
      }
    }
  }, [id, isNew]);

  const generateSeoSlug = (t: string, st: string, c: string, currentId: string | null) => {
    let baseText = st || t || '';
    let s = baseText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    
    if (s.length < 3) {
      const d = new Date();
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}${mm}${dd}`;
      
      const catMap: Record<string, string> = { '法規追蹤': 'law', '內幕揭秘': 'secret', '健康與科學': 'health', '爭議事件': 'event' };
      const catEng = catMap[c] || 'post';
      
      const prefix = `${catEng}-${dateStr}`;
      
      let maxSeq = 0;
      DB.getArticles().forEach(a => {
        if (a.id !== currentId && a.slug && a.slug.startsWith(prefix + '-')) {
          const parts = a.slug.split('-');
          const seqStr = parts[parts.length - 1];
          const seqNum = parseInt(seqStr, 10);
          if (!isNaN(seqNum) && seqNum > maxSeq) {
            maxSeq = seqNum;
          }
        }
      });
      
      const sequence = String(maxSeq + 1).padStart(2, '0');
      s = `${prefix}-${sequence}`;
    } else {
      s = s.substring(0, 50).replace(/^-+|-+$/g, '');
    }
    return s;
  };

  useEffect(() => {
    if (!isSlugManuallyEdited) {
      const autoSlug = generateSeoSlug(title, seoTitle, category, isNew ? null : id || null);
      setSlug(autoSlug);
    }
  }, [title, seoTitle, category, isSlugManuallyEdited, isNew, id]);

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugManuallyEdited(true);
    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-+/, ''));
  };

  const handleAutoSeo = () => {
    if (!title && !excerpt) {
      alert('請先填寫「文章標題」與「引言」，系統才能幫您自動分析產生喔！');
      return;
    }

    let autoSeoTitle = title;
    if (autoSeoTitle && autoSeoTitle.length < 40) {
      autoSeoTitle = `${title} | 最新${category}揭密`;
    }
    setSeoTitle(autoSeoTitle);

    let autoSeoDesc = excerpt;
    if (autoSeoDesc.length > 130) {
      autoSeoDesc = autoSeoDesc.substring(0, 130) + '...';
    }
    if (autoSeoDesc) {
      autoSeoDesc += ' 點擊閱讀獨家完整報導。';
    }
    setSeoDesc(autoSeoDesc);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalSlug = slug.replace(/^-+|-+$/g, '');
    if (!finalSlug) {
      finalSlug = generateSeoSlug(title, seoTitle, category, isNew ? null : id || null);
    }
    
    let isExist = DB.getArticles().some(a => a.slug === finalSlug && a.id !== (isNew ? null : id));
    let counter = 1;
    let uniqueSlug = finalSlug;
    
    while (isExist) {
      uniqueSlug = `${finalSlug}-${counter}`;
      isExist = DB.getArticles().some(a => a.slug === uniqueSlug && a.id !== (isNew ? null : id));
      counter++;
    }

    setSlug(uniqueSlug);

    const newArticle: Article = {
      id: isNew ? '' : id || '',
      title,
      slug: uniqueSlug,
      category,
      excerpt,
      content,
      coverImage,
      isFeatured,
      seoTitle,
      seoDesc,
      publishedAt: '' // handled by DB
    };
    
    DB.upsertArticle(newArticle);
    alert('文章已發布/更新！前台已同步生效。');
    navigate('/admin');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'cover' | 'content') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (target === 'cover') {
        setCoverImage(base64String);
      } else {
        const imgTag = `<img src="${base64String}" alt="image" className="my-4 rounded-lg w-full" referrerPolicy="no-referrer" />\n`;
        setContent(prev => prev + imgTag);
      }
    };
    reader.readAsDataURL(file);
    // Reset input
    e.target.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin" className="text-gray-400 hover:text-white">← 返回列表</Link>
        <h1 className="text-2xl font-bold text-white">{isNew ? '新增深度報導' : '編輯報導'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-panel p-6 rounded border border-gray-800 space-y-4">
          <h2 className="text-lg font-bold text-white mb-4 border-b border-gray-700 pb-2">基本資訊 (前端顯示)</h2>
          <div>
            <label className="block text-sm text-gray-400 mb-1">文章標題 (H1)</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-end mb-1">
                <label className="block text-sm text-gray-400">URL Slug (英文小寫與橫線)</label>
                <button type="button" onClick={() => setIsSlugManuallyEdited(false)} className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-2 py-1 rounded border border-gray-600 transition">重新產生網址</button>
              </div>
              <input type="text" value={slug} onChange={handleSlugChange} required className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon" />
              <div className="text-xs text-gray-500 mt-1 mb-1">系統會依標題自動產生 SEO 友善網址，你也可以手動修改</div>
              <div className="text-xs text-gray-500">預覽: <span className="text-neon">#/article/{slug.replace(/-+$/g, '')}</span></div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">分類</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon">
                <option value="法規追蹤">法規追蹤</option>
                <option value="內幕揭秘">內幕揭秘</option>
                <option value="健康與科學">健康與科學</option>
                <option value="爭議事件">爭議事件</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">引言 (用於首頁與列表的摘要)</label>
            <textarea value={excerpt} onChange={e => setExcerpt(e.target.value)} rows={2} required className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon" placeholder="請用一句話製造懸念，吸引讀者點擊..."></textarea>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">封面圖片 (上傳或貼上網址)</label>
            <div className="flex gap-4 items-start">
              <div className="flex-1 space-y-2">
                <input 
                  type="text" 
                  value={coverImage} 
                  onChange={e => setCoverImage(e.target.value)} 
                  className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon text-sm" 
                  placeholder="圖片網址或從右側上傳..."
                />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={e => handleImageUpload(e, 'cover')} 
                  className="hidden" 
                  id="cover-upload"
                />
                <label 
                  htmlFor="cover-upload" 
                  className="inline-block px-4 py-2 bg-gray-800 text-gray-300 rounded border border-gray-700 cursor-pointer hover:bg-gray-700 text-sm"
                >
                  從電腦上傳封面
                </label>
              </div>
              {coverImage && (
                <div className="w-32 h-20 border border-gray-700 rounded overflow-hidden bg-dark shrink-0">
                  <img src={coverImage} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">正文內容 (支援 HTML)</label>
            <div className="mb-2">
              <input 
                type="file" 
                accept="image/*" 
                onChange={e => handleImageUpload(e, 'content')} 
                className="hidden" 
                id="content-img-upload"
              />
              <label 
                htmlFor="content-img-upload" 
                className="inline-flex items-center gap-2 px-3 py-1 bg-neon/10 text-neon rounded border border-neon/30 cursor-pointer hover:bg-neon/20 text-xs font-bold"
              >
                🖼️ 插入圖片到內文
              </label>
            </div>
            <textarea value={content} onChange={e => setContent(e.target.value)} rows={10} required className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon font-mono text-sm"></textarea>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="w-4 h-4 accent-neon" />
            <label className="text-sm text-white">設定為首頁精選文章</label>
          </div>
        </div>

        <div className="bg-panel p-6 rounded border border-gray-800 space-y-4">
          <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
            <h2 className="text-lg font-bold text-white">Google 搜尋招牌設定 (SEO)</h2>
            <button type="button" onClick={handleAutoSeo} className="text-xs bg-neon/20 text-neon hover:bg-neon hover:text-darker px-3 py-1 rounded transition border border-neon/50 font-bold">✨ 自動產生招牌文案</button>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Google 搜尋大標題 <span className="text-gray-500 text-xs">(藍色大字，留空會自動拿文章標題來用)</span></label>
            <input type="text" value={seoTitle} onChange={e => setSeoTitle(e.target.value)} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon" placeholder="例如：2026 電子煙合法嗎？一篇看懂最新法規" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Google 搜尋小字說明 <span className="text-gray-500 text-xs">(標題下方的灰色簡介，建議寫出文章最猛的結論來搶點擊)</span></label>
            <textarea value={seoDesc} onChange={e => setSeoDesc(e.target.value)} rows={2} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon" placeholder="例如：獨家揭密電子煙代工廠報價單，為您拆解驚人的利潤結構與背後隱藏的風險..."></textarea>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/admin" className="px-6 py-2 border border-gray-600 text-gray-300 rounded hover:bg-gray-800">取消</Link>
          <button type="submit" className="px-6 py-2 bg-neon text-darker font-bold rounded hover:bg-white">儲存發布</button>
        </div>
      </form>
    </div>
  );
}
