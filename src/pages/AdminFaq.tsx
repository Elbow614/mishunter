import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DB, FaqMessage } from '../lib/db';

export default function AdminFaq() {
  const [messages, setMessages] = useState<FaqMessage[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newMsgUsername, setNewMsgUsername] = useState('');
  const [newMsgContent, setNewMsgContent] = useState('');
  const [newMsgReply, setNewMsgReply] = useState('');

  useEffect(() => {
    document.title = '問與答管理 - 後台 | 迷霧追蹤';
    loadMessages();
  }, []);

  const loadMessages = () => {
    const msgs = DB.getFaqMessages();
    setMessages(msgs);
  };

  const handleCreateFakeMessage = () => {
    if (!newMsgUsername.trim() || !newMsgContent.trim()) {
      alert('請填寫暱稱與留言內容');
      return;
    }
    
    const newMsg: FaqMessage = {
      id: 'faq_' + Date.now().toString(),
      userId: 'admin_created',
      username: newMsgUsername.trim(),
      contact: '',
      message: newMsgContent.trim(),
      status: 'approved',
      moderationReason: '管理員手動新增',
      createdAt: new Date().toISOString(),
      adminReply: newMsgReply.trim() || null,
      repliedAt: newMsgReply.trim() ? new Date().toISOString() : null,
      isPinned: false
    };
    
    const allMsgs = DB.getFaqMessages();
    allMsgs.unshift(newMsg);
    DB.saveFaqMessages(allMsgs);
    
    setNewMsgUsername('');
    setNewMsgContent('');
    setNewMsgReply('');
    setIsCreating(false);
    loadMessages();
    alert('已成功新增問與答內容！');
  };

  const handleTogglePin = (id: string) => {
    const msgs = DB.getFaqMessages();
    const msg = msgs.find(m => m.id === id);
    if (msg) {
      msg.isPinned = !msg.isPinned;
      DB.updateFaqMessage(msg);
      loadMessages();
    }
  };

  const handleSaveReply = (id: string, replyText: string) => {
    const msgs = DB.getFaqMessages();
    const msg = msgs.find(m => m.id === id);
    if (msg) {
      msg.adminReply = replyText || null;
      msg.repliedAt = replyText ? new Date().toISOString() : null;
      msg.status = 'approved';
      DB.updateFaqMessage(msg);
      alert('回覆已成功儲存！');
      loadMessages();
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('警告：確定要永久刪除這則內容嗎？此操作無法還原。')) {
      DB.deleteFaqMessage(id);
      loadMessages();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-bold text-white">內容管理中心</h1>
          <div className="flex gap-6 text-sm border-l border-gray-700 pl-6">
            <Link to="/admin" className="text-gray-400 hover:text-white font-bold pb-2 transition">報導管理</Link>
            <Link to="/admin/faq" className="text-neon font-bold border-b-2 border-neon pb-2">問與答管理</Link>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">問與答列表</h2>
        <button onClick={() => setIsCreating(!isCreating)} className="bg-neon text-darker font-bold py-2 px-4 rounded text-sm transition hover:bg-white">
          {isCreating ? '取消新增' : '+ 新增問與答'}
        </button>
      </div>

      {isCreating && (
        <div className="bg-darker border border-neon/50 p-6 rounded-xl mb-8 shadow-[0_0_15px_rgba(102,252,241,0.1)]">
          <h3 className="text-xl font-bold text-white mb-4">新增模擬問答</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">虛擬暱稱 <span className="text-neon">*</span></label>
              <input type="text" value={newMsgUsername} onChange={e => setNewMsgUsername(e.target.value)} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon focus:outline-none" placeholder="例如：關心法規的讀者" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">提問內容 <span className="text-neon">*</span></label>
              <textarea value={newMsgContent} onChange={e => setNewMsgContent(e.target.value)} rows={3} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon focus:outline-none" placeholder="輸入模擬的提問..."></textarea>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">站方官方回覆 (選填)</label>
              <textarea value={newMsgReply} onChange={e => setNewMsgReply(e.target.value)} rows={3} className="w-full bg-dark text-white border border-gray-700 rounded p-2 focus:border-neon focus:outline-none" placeholder="輸入官方解答..."></textarea>
            </div>
            <button onClick={handleCreateFakeMessage} className="bg-neon text-darker font-bold py-2 px-6 rounded hover:bg-white transition">發布問答</button>
          </div>
        </div>
      )}

      <div className="bg-panel rounded border border-gray-800 overflow-hidden p-6 shadow-lg">
        <div className="space-y-6">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-dark rounded-xl border border-gray-800">目前沒有任何問與答內容。</div>
          ) : (
            messages.map(m => (
              <div key={m.id} className={`bg-dark p-6 rounded-xl border ${m.isPinned ? 'border-neon' : 'border-gray-800'} relative`}>
                {m.isPinned && <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-neon text-darker text-xs font-bold px-3 py-0.5 rounded-b-md">已置頂</div>}
                <div className="flex justify-between items-start mb-4 border-b border-gray-800 pb-4 mt-2">
                  <div>
                    <div className="text-white font-bold text-[1.1rem]">{m.username}</div>
                    <div className="text-xs font-mono text-gray-500 mt-2">{m.createdAt.replace('T', ' ').substring(0, 16)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleTogglePin(m.id)} className="bg-gray-800 text-white border border-gray-600 hover:bg-gray-700 px-3 py-1 text-xs font-bold rounded transition">
                      {m.isPinned ? '取消置頂' : '設為置頂'}
                    </button>
                    <button onClick={() => handleDelete(m.id)} className="text-gray-500 hover:text-red-400 text-sm ml-2 font-bold transition">刪除</button>
                  </div>
                </div>
                
                <div className="text-gray-300 bg-black/40 p-5 rounded-lg mb-6 text-[1rem] whitespace-pre-wrap border border-gray-800 shadow-inner">{m.message}</div>
                
                <div className="bg-panel p-5 rounded-lg border border-gray-700">
                  <label className="block text-sm text-neon font-bold mb-3 tracking-wide">撰寫站方回覆：</label>
                  <textarea 
                    id={`reply-input-${m.id}`} 
                    rows={3} 
                    className="w-full bg-dark text-white border border-gray-700 rounded-lg p-4 focus:border-neon focus:outline-none mb-4 text-[1rem] shadow-inner" 
                    placeholder="請輸入欲公開展示的官方回覆..."
                    defaultValue={m.adminReply || ''}
                  ></textarea>
                  <button onClick={() => {
                    const el = document.getElementById(`reply-input-${m.id}`) as HTMLTextAreaElement;
                    handleSaveReply(m.id, el.value);
                  }} className="bg-neon text-darker px-6 py-2 text-sm font-bold rounded hover:bg-white transition shadow-sm">儲存回覆</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
