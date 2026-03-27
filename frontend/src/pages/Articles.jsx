import React, { useState, useEffect } from 'react';
import api from '../api';
import { ExternalLink, Clock, Newspaper } from 'lucide-react';
import toast from 'react-hot-toast';
import { toastConfirm } from '../utils/toastConfirm';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchArticles = async (pageNum) => {
    try {
      const res = await api.get(`/articles?page=${pageNum}`);
      setArticles(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
      setPage(res.data.pagination.page);
    } catch (err) {
      toast.error('Lỗi tải danh sách bài báo');
    }
  };

  useEffect(() => {
    fetchArticles(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (!await toastConfirm('Bạn có chắc muốn xóa bài báo này?')) return;
    try {
      await api.delete(`/articles/${id}`);
      setArticles(prev => prev.filter(a => a.id !== id));
      toast.success('Đã xóa bài báo thành công');
    } catch (err) {
      toast.error('Lỗi khi xóa bài báo');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Tất Cả Bài Báo Đã Quét</h1>

      <div className="flex flex-col gap-4">
        {articles.length === 0 && (
          <div className="p-8 text-center text-gray-500 bg-white shadow-sm rounded border border-gray-100">
            Chưa có bài báo nào được quét. Hãy kiểm tra lại nguồn, từ khoá và tính năng Lên Lịch.
          </div>
        )}
        {articles.map(article => (
          <div key={article.id} className="bg-white p-5 rounded shadow-sm border border-gray-100 hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2 text-gray-900 leading-tight">
              {article.snippet || article.title}
            </h2>
            <div className="mb-3">
              <a href={article.url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1 text-sm font-medium">
                <ExternalLink size={14} /> Mở đường link gốc
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
              <span className="flex items-center gap-1"><Newspaper size={14} /> {article.sourceName || 'Unknown Source'}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {new Date(article.scrapedAt).toLocaleString()}</span>
              {article.matchedKeyword && (
                <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs font-semibold border border-blue-100">
                  Từ khóa: {article.matchedKeyword}
                </span>
              )}
            </div>
            
            <div className="mt-4 border-t border-gray-100 pt-3">
              <button 
                onClick={() => handleDelete(article.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium transition"
              >
                Xóa bài báo
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button 
            disabled={page === 1} onClick={() => setPage(page-1)}
            className="px-4 py-2 bg-white border border-gray-300 rounded shadow-sm disabled:opacity-50 hover:bg-gray-50"
          >
            Trang Trước
          </button>
          <span className="px-4 py-2 text-gray-700 font-medium">Trang {page} / {totalPages}</span>
          <button 
            disabled={page === totalPages} onClick={() => setPage(page+1)}
            className="px-4 py-2 bg-white border border-gray-300 rounded shadow-sm disabled:opacity-50 hover:bg-gray-50"
          >
            Trang Sau
          </button>
        </div>
      )}
    </div>
  );
}
