import React, { useState, useEffect } from 'react';
import api from '../api';
import { ExternalLink, Calendar, Newspaper } from 'lucide-react';

export default function Dashboard() {
  const [summary, setSummary] = useState({});
  const [error, setError] = useState('');

  const fetchSummary = async () => {
    try {
      const res = await api.get('/articles/summary/daily');
      setSummary(res.data.summary);
    } catch (err) {
      setError('Lỗi tải báo cáo theo ngày');
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const sortedDays = Object.keys(summary).sort((a,b) => new Date(b) - new Date(a));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Tin tức trong ngày</h1>
      <p className="text-gray-500 mb-8">Tóm tắt các bài báo phù hợp với bộ từ khóa tìm kiếm của bạn.</p>
      
      {error && <div className="p-3 mb-4 bg-red-100 text-red-700 rounded border border-red-200">{error}</div>}

      {sortedDays.length === 0 && (
        <div className="p-12 text-center text-gray-500 bg-white shadow-sm rounded border border-dashed border-gray-300">
          <Newspaper size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-1">Tin tức vẫn chưa cập bến</h3>
          <p>Hãy thêm Nguồn báo và Từ khoá, sau đó quét dữ liệu để xem tại đây.</p>
        </div>
      )}

      <div className="space-y-10">
        {sortedDays.map(day => (
          <div key={day} className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex items-center gap-2">
              <Calendar className="text-blue-500" size={18} />
              <h2 className="text-lg font-bold text-gray-800">
                {day === new Date().toISOString().split('T')[0] ? 'Hôm nay ('+day+')' : day}
              </h2>
              <span className="ml-auto bg-blue-100 text-blue-700 py-1 px-3 rounded-full text-xs font-bold">
                {summary[day].length} Bài viết
              </span>
            </div>
            <div className="divide-y divide-gray-100">
              {summary[day].map(article => (
                <div key={article.id} className="p-5 hover:bg-gray-50 transition">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {article.snippet || article.title}
                  </h3>
                  <div className="mb-2">
                    <a href={article.url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1 text-sm font-medium">
                      <ExternalLink size={14} /> Mở đường link gốc
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                    <span>Từ nguồn: <span className="font-medium text-gray-700">{article.sourceName || 'Unknown'}</span></span>
                    {article.matchedKeyword && (
                      <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs font-semibold border border-blue-100">
                        {article.matchedKeyword}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
