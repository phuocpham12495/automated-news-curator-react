import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { toastConfirm } from '../utils/toastConfirm';

export default function Sources() {
  const [sources, setSources] = useState([]);
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editUrl, setEditUrl] = useState('');

  const fetchSources = async () => {
    try {
      const res = await api.get('/sources');
      setSources(res.data);
    } catch (err) {
      toast.error('Lỗi tải trạm báo');
    }
  };

  useEffect(() => {
    fetchSources();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newUrl.trim()) { toast.error('URL không được để trống'); return; }
    try {
      await api.post('/sources', { name: newName, url: newUrl });
      setNewName('');
      setNewUrl('');
      toast.success('Đã thêm nguồn báo mới');
      fetchSources();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi thêm nguồn báo');
    }
  };

  const handleDelete = async (id) => {
    if (!await toastConfirm('Xoá nguồn báo này?')) return;
    try {
      await api.delete(`/sources/${id}`);
      setSources(prev => prev.filter(s => s.id !== id));
      toast.success('Đã xoá nguồn báo');
    } catch (err) {
      toast.error('Lỗi khi xoá');
    }
  };

  const startEdit = (src) => {
    setEditingId(src.id);
    setEditName(src.name);
    setEditUrl(src.url);
  };

  const handleSaveEdit = async (id) => {
    if (!editUrl.trim()) { toast.error('URL không được để trống'); return; }
    try {
      await api.put(`/sources/${id}`, { name: editName, url: editUrl });
      setEditingId(null);
      toast.success('Đã cập nhật nguồn báo');
      fetchSources();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi sửa nguồn');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Cấu hình Nguồn Báo (Sources)</h1>
      
      <form onSubmit={handleAdd} className="flex gap-2 mb-8 bg-white p-4 rounded shadow-sm border border-gray-100 flex-wrap">
        <input 
          type="text" value={newName} onChange={e => setNewName(e.target.value)}
          placeholder="Tên nguồn (Tùy chọn)" className="border p-2 rounded focus:ring-2 outline-none flex-1 min-w-[200px]"
        />
        <input 
          type="url" value={newUrl} onChange={e => setNewUrl(e.target.value)}
          placeholder="https://example.com/news" className="border p-2 rounded focus:ring-2 outline-none flex-[2] min-w-[300px]"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700 transition">
          <Plus size={18} /> Thêm Nguồn
        </button>
      </form>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">ID</th>
              <th className="p-3">Tên & URL</th>
              <th className="p-3">Lần quét cuối</th>
              <th className="p-3 w-32 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sources.length === 0 && (
              <tr><td colSpan="4" className="text-center p-4 text-gray-500">Chưa có nguồn tin nào.</td></tr>
            )}
            {sources.map(src => (
              <tr key={src.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 text-gray-500">#{src.id}</td>
                <td className="p-3">
                  {editingId === src.id ? (
                    <div className="flex flex-col gap-1">
                      <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="border border-blue-400 p-1 rounded text-sm font-medium" />
                      <input type="url" value={editUrl} onChange={e => setEditUrl(e.target.value)} className="border border-blue-400 p-1 rounded text-sm text-gray-500" />
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">{src.name || 'N/A'}</span>
                      <a href={src.url} target="_blank" rel="noreferrer" className="text-sm text-blue-500 hover:underline">{src.url}</a>
                    </div>
                  )}
                </td>
                <td className="p-3 text-sm text-gray-500">{src.lastScanned ? new Date(src.lastScanned).toLocaleString() : 'Chưa từng quét'}</td>
                <td className="p-3 flex items-center justify-center gap-2 h-full py-5">
                  {editingId === src.id ? (
                    <>
                      <button onClick={() => handleSaveEdit(src.id)} className="p-1 text-green-600 hover:bg-green-100 rounded" title="Lưu"><Check size={18} /></button>
                      <button onClick={() => setEditingId(null)} className="p-1 text-red-500 hover:bg-red-100 rounded" title="Hủy"><X size={18} /></button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(src)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="Sửa"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(src.id)} className="p-1 text-red-500 hover:bg-red-100 rounded" title="Xóa"><Trash2 size={18} /></button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
