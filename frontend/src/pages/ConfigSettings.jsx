import React, { useState, useEffect } from 'react';
import api from '../api';
import { RefreshCw, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ConfigSettings() {
  const [cron, setCron] = useState('');
  const [time, setTime] = useState('08:00');
  const [isScanning, setIsScanning] = useState(false);
  
  const [sources, setSources] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [selectedSources, setSelectedSources] = useState([]);
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  
  const [scheduledSources, setScheduledSources] = useState([]);
  const [scheduledKeywords, setScheduledKeywords] = useState([]);
  
  const [lastResult, setLastResult] = useState(null);

  const fetchLastResult = () => {
    api.get('/scan/last-result')
       .then(res => setLastResult(res.data))
       .catch(err => console.error(err));
  };

  useEffect(() => {
    api.get('/scan/schedule')
      .then(res => {
        setCron(res.data.cron || '0 8 * * *');
        setTime(res.data.time || '08:00');
        if (res.data.sources) setScheduledSources(res.data.sources);
        if (res.data.keywords) setScheduledKeywords(res.data.keywords);
      })
      .catch(err => {
        toast.error('Lỗi tải cấu hình');
      });
      
    api.get('/scan/status')
      .then(res => setIsScanning(res.data.isScanning))
      .catch(err => console.error(err));
      
    api.get('/sources').then(res => {
      setSources(res.data);
      const allIds = res.data.map(s => s.id);
      setSelectedSources(allIds);
      setScheduledSources(prev => prev.length ? prev : allIds);
    }).catch(err => console.error(err));

    api.get('/keywords').then(res => {
      setKeywords(res.data);
      const allKws = res.data.map(k => k.keyword);
      setSelectedKeywords(allKws);
      setScheduledKeywords(prev => prev.length ? prev : allKws);
    }).catch(err => console.error(err));
    
    fetchLastResult();
  }, []);

  useEffect(() => {
    let interval;
    if (isScanning) {
      interval = setInterval(async () => {
        try {
          const res = await api.get('/scan/status');
          if (!res.data.isScanning) {
            setIsScanning(false);
            toast.success('Tiến trình quét đã hoàn tất! Vui lòng kiểm tra lại Dashboard.', { duration: 5000 });
            fetchLastResult();
            clearInterval(interval);
          }
        } catch (e) {}
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleTimeChange = (e) => {
    const val = e.target.value;
    setTime(val);
    if (val) {
      const [hour, min] = val.split(':');
      setCron(`${parseInt(min)} ${parseInt(hour)} * * *`);
    }
  };

  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    
    const validScheduledSources = scheduledSources.filter(id => sources.some(s => s.id === id));
    const validScheduledKeywords = scheduledKeywords.filter(kw => keywords.some(k => k.keyword === kw));

    if (validScheduledSources.length === 0 || validScheduledKeywords.length === 0) {
      toast.error('Vui lòng chọn ít nhất 1 nguồn báo và 1 từ khóa để lưu lịch trình!');
      return;
    }
    try {
      await api.put('/scan/schedule', { 
        cron, 
        time, 
        sources: validScheduledSources, 
        keywords: validScheduledKeywords 
      });
      toast.success('Đã cập nhật lịch quét tự động!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Lỗi cấu hình lịch trình');
    }
  };

  const manualScan = async () => {
    if (isScanning) return;
    
    const validSelectedSources = selectedSources.filter(id => sources.some(s => s.id === id));
    const validSelectedKeywords = selectedKeywords.filter(kw => keywords.some(k => k.keyword === kw));

    if (validSelectedSources.length === 0 || validSelectedKeywords.length === 0) {
      toast.error('Vui lòng chọn ít nhất 1 nguồn báo và 1 từ khóa để quét!');
      return;
    }
    setIsScanning(true);
    try {
      await api.post('/scan/trigger', {
        sources: validSelectedSources,
        keywords: validSelectedKeywords
      });
      toast.success('Đang khởi chạy luồng quét. Tin tức mới sẽ xuất hiện tự động sau khi hoàn tất.');
    } catch (err) {
      toast.error('Lỗi kích hoạt quét. Xem console server.');
      setIsScanning(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Cài Đặt Hệ Thống</h1>

      {lastResult && (
        <div className="bg-blue-50 border border-blue-200 text-blue-800 p-5 rounded mb-8 shadow-sm">
          <h3 className="font-bold flex items-center gap-2 mb-3 text-lg">
            <Clock size={20} /> Lịch Sử Quét Gần Nhất
          </h3>
          <ul className="text-sm space-y-2 lg:text-base">
            <li><strong>Thời gian hoàn tất:</strong> {new Date(lastResult.time).toLocaleString()}</li>
            <li><strong>Loại hình:</strong> {lastResult.type === 'auto' ? 'Tự Động (Lịch Trình)' : 'Thủ Công (Bạn Kích Hoạt)'}</li>
            {lastResult.error ? (
               <li className="text-red-600"><strong>Kết quả:</strong> Thất bại ({lastResult.error})</li>
            ) : (
               <li><strong>Kết quả:</strong> Đã tìm thấy <strong>{lastResult.newArticles}</strong> bài báo mới khớp từ khóa.</li>
            )}
            {lastResult.scannedSources && lastResult.scannedSources.length > 0 && (
               <li><strong>Nguồn đã quét:</strong> {lastResult.scannedSources.join(', ')}</li>
            )}
            {lastResult.scannedKeywords && lastResult.scannedKeywords.length > 0 && (
               <li><strong>Từ khóa áp dụng:</strong> {lastResult.scannedKeywords.join(', ')}</li>
            )}
            {lastResult.blockedSources && lastResult.blockedSources.length > 0 && (
               <li className="text-orange-600 font-medium"><strong>Cảnh báo:</strong> Các nguồn bị lỗi / chặn kết nối: {lastResult.blockedSources.join(', ')}</li>
            )}
          </ul>
        </div>
      )}

      <div className="bg-white p-6 rounded shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Clock className="text-gray-500" /> Cấu hình Lịch Trình Tự Động
        </h2>
        <form onSubmit={handleSaveSchedule} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Thời điểm quét hằng ngày:
            </label>
            <input 
              type="time" value={time} onChange={handleTimeChange} 
              className="w-full md:w-auto border p-2 rounded focus:ring-2 outline-none font-sans"
              required
            />
            <p className="text-xs text-gray-500 mt-2">Mã Cron tương ứng: <code>{cron || 'Chưa định nghĩa'}</code></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 mb-2">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2 text-sm">Chọn Nguồn Báo Tự Động:</h3>
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto border border-gray-200 p-3 rounded bg-gray-50">
                {sources.map(s => (
                  <label key={s.id} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded text-blue-600 focus:ring-blue-500"
                      checked={scheduledSources.includes(s.id)}
                      onChange={(e) => {
                        if(e.target.checked) setScheduledSources([...scheduledSources, s.id]);
                        else setScheduledSources(scheduledSources.filter(id => id !== s.id));
                      }}
                    />
                    {s.name}
                  </label>
                ))}
                {sources.length === 0 && <span className="text-gray-400 text-sm">Chưa có nguồn</span>}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2 text-sm">Chọn Từ Khóa Tự Động:</h3>
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto border border-gray-200 p-3 rounded bg-gray-50">
                {keywords.map(k => (
                  <label key={k.id} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded text-blue-600 focus:ring-blue-500"
                      checked={scheduledKeywords.includes(k.keyword)}
                      onChange={(e) => {
                        if(e.target.checked) setScheduledKeywords([...scheduledKeywords, k.keyword]);
                        else setScheduledKeywords(scheduledKeywords.filter(kw => kw !== k.keyword));
                      }}
                    />
                    {k.keyword}
                  </label>
                ))}
                {keywords.length === 0 && <span className="text-gray-400 text-sm">Chưa có từ khóa</span>}
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={!time}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 self-start disabled:opacity-50 transition"
          >
            Lưu Lịch Trình
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <RefreshCw className="text-gray-500" /> Quét Thủ Công Ngay Lập Tức
        </h2>
        <p className="text-gray-600 mb-4">
          Bỏ qua lịch trình và buộc hệ thống quét các Trạm Báo đã chọn để tìm các từ khoá mục tiêu.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Chọn Nguồn Báo:</h3>
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto border border-gray-200 p-3 rounded bg-gray-50">
              {sources.map(s => (
                <label key={s.id} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="rounded text-blue-600 focus:ring-blue-500"
                    checked={selectedSources.includes(s.id)}
                    onChange={(e) => {
                      if(e.target.checked) setSelectedSources([...selectedSources, s.id]);
                      else setSelectedSources(selectedSources.filter(id => id !== s.id));
                    }}
                  />
                  {s.name}
                </label>
              ))}
              {sources.length === 0 && <span className="text-gray-400 text-sm">Chưa có nguồn</span>}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Chọn Từ Khóa:</h3>
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto border border-gray-200 p-3 rounded bg-gray-50">
              {keywords.map(k => (
                <label key={k.id} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="rounded text-blue-600 focus:ring-blue-500"
                    checked={selectedKeywords.includes(k.keyword)}
                    onChange={(e) => {
                      if(e.target.checked) setSelectedKeywords([...selectedKeywords, k.keyword]);
                      else setSelectedKeywords(selectedKeywords.filter(kw => kw !== k.keyword));
                    }}
                  />
                  {k.keyword}
                </label>
              ))}
              {keywords.length === 0 && <span className="text-gray-400 text-sm">Chưa có từ khóa</span>}
            </div>
          </div>
        </div>

        <button 
          onClick={manualScan} disabled={isScanning}
          className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700 disabled:opacity-50 transition"
        >
          {isScanning ? <RefreshCw className="animate-spin" size={18} /> : <RefreshCw size={18} />}
          {isScanning ? 'Đang thực hiện...' : 'Bắt Đầu Quét Bây Giờ'}
        </button>
      </div>
    </div>
  );
}
