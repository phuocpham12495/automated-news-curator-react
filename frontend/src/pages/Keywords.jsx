import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { toastConfirm } from '../utils/toastConfirm';

export default function Keywords() {
  const [keywords, setKeywords] = useState([]);
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const fetchKeywords = async () => {
    try {
      const res = await api.get('/keywords');
      setKeywords(res.data);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi tải từ khoá');
    }
  };

  useEffect(() => {
    fetchKeywords();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newKeyword.trim()) { toast.error('Từ khoá không được để trống'); return; }
    try {
      await api.post('/keywords', { keyword: newKeyword });
      setNewKeyword('');
      toast.success('Đã thêm từ khóa mới');
      fetchKeywords();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi thêm từ khoá');
    }
  };

  const handleDelete = async (id) => {
    if (!await toastConfirm('Xoá từ khoá này?')) return;
    try {
      await api.delete(`/keywords/${id}`);
      setKeywords(prev => prev.filter(k => k.id !== id));
      toast.success('Đã xoá từ khóa');
    } catch (err) {
      toast.error('Lỗi khi xoá');
    }
  };

  const startEdit = (kw) => {
    setEditingId(kw.id);
    setEditValue(kw.keyword);
  };

  const handleSaveEdit = async (id) => {
    if (!editValue.trim()) { toast.error('Từ khoá không được để trống'); return; }
    try {
      await api.put(`/keywords/${id}`, { keyword: editValue });
      setEditingId(null);
      toast.success('Đã cập nhật từ khóa');
      fetchKeywords();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi sửa từ khoá');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Quản lý Từ Khoá (Keywords)</h1>
      
      <form onSubmit={handleAdd} className="flex gap-2 mb-8 bg-white p-4 rounded shadow-sm border border-gray-100">
        <input 
          type="text"
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          placeholder="Thêm từ khoá mới (VD: Artificial Intelligence)" 
          className="flex-1 border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700 transition">
          <Plus size={18} /> Thêm Mới
        </button>
      </form>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">ID</th>
              <th className="p-3">Từ Khoá</th>
              <th className="p-3">Ngày Tạo</th>
              <th className="p-3 w-32 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {keywords.length === 0 && (
              <tr><td colSpan="4" className="text-center p-4 text-gray-500">Chưa có từ khoá nào.</td></tr>
            )}
            {keywords.map(kw => (
              <tr key={kw.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 text-gray-500">#{kw.id}</td>
                <td className="p-3 font-medium text-gray-800">
                  {editingId === kw.id ? (
                    <input autoFocus type="text" value={editValue} onChange={e => setEditValue(e.target.value)} className="border border-blue-400 p-1 w-full rounded" />
                  ) : kw.keyword}
                </td>
                <td className="p-3 text-sm text-gray-500">{new Date(kw.createdAt).toLocaleString()}</td>
                <td className="p-3 flex items-center justify-center gap-2">
                  {editingId === kw.id ? (
                    <>
                      <button onClick={() => handleSaveEdit(kw.id)} className="p-1 text-green-600 hover:bg-green-100 rounded" title="Lưu"><Check size={18} /></button>
                      <button onClick={() => setEditingId(null)} className="p-1 text-red-500 hover:bg-red-100 rounded" title="Hủy"><X size={18} /></button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(kw)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="Sửa"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(kw.id)} className="p-1 text-red-500 hover:bg-red-100 rounded" title="Xóa"><Trash2 size={18} /></button>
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
