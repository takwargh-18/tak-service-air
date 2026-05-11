import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, Calendar, Phone, User, Airplay, Settings, Plus, 
  Trash2, Download, CheckCircle2, History, Home, 
  Wrench, Snowflake, Truck, ChevronRight
} from 'lucide-react';
import html2canvas from 'html2canvas';

const AIR_BRANDS = [
  "Daikin", "Mitsubishi Electric", "Panasonic", "LG", "Samsung", 
  "Carrier", "Haier", "Sharp", "Toshiba", "Gree", "Central Air", "อื่นๆ"
];

const SERVICE_TYPES = [
  { id: 'wash', label: 'ล้างแอร์', icon: <Snowflake size={18} /> },
  { id: 'repair', label: 'ซ่อม/อะไหล่', icon: <Wrench size={18} /> },
  { id: 'install', label: 'ติดตั้ง/ย้าย', icon: <Truck size={18} /> }
];

export default function App() {
  // --- States ---
  const [activeTab, setActiveTab] = useState('home');
  const [shopSettings, setShopSettings] = useState(() => {
    const saved = localStorage.getItem('tak_service_settings');
    return saved ? JSON.parse(saved) : { shopName: 'TAK SERVICE', techPhone: '08X-XXX-XXXX' };
  });
  
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('tak_service_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    brand: 'Daikin',
    quantity: 1,
    serviceType: 'wash',
    details: '',
    lastDate: new Date().toISOString().split('T')[0],
    interval: '6',
    nextDate: ''
  });

  const [showSummary, setShowSummary] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const cardRef = useRef(null);

  // --- Persistence & External Scripts ---
  useEffect(() => {
    localStorage.setItem('tak_service_settings', JSON.stringify(shopSettings));
  }, [shopSettings]);

  useEffect(() => {
    localStorage.setItem('tak_service_records', JSON.stringify(records));
  }, [records]);


  // --- Auto-Calculation Logic ---
  useEffect(() => {
    if (customer.lastDate && customer.serviceType === 'wash') {
      const date = new Date(customer.lastDate);
      date.setMonth(date.getMonth() + parseInt(customer.interval));
      setCustomer(prev => ({ ...prev, nextDate: date.toISOString().split('T')[0] }));
    } else {
      setCustomer(prev => ({ ...prev, nextDate: '' }));
    }
  }, [customer.lastDate, customer.interval, customer.serviceType]);

  // --- Actions ---
  const handleSave = () => {
    if (!customer.name || !customer.phone) {
      alert("กรุณากรอกชื่อและเบอร์โทรลูกค้าก่อนบันทึกครับ");
      return;
    }
    const newRecord = { ...customer, id: Date.now() };
    setRecords([newRecord, ...records]);
    setSelectedRecord(newRecord);
    setShowSummary(true);
    // Reset form
    setCustomer(prev => ({
      ...prev, name: '', phone: '', details: '', 
      lastDate: new Date().toISOString().split('T')[0]
    }));
  };

  const deleteRecord = (e, id) => {
    e.stopPropagation();
    if(window.confirm('ยืนยันการลบประวัตินี้?')) {
      setRecords(records.filter(r => r.id !== id));
    }
  };

  const downloadCard = () => {
    if (!cardRef.current) return;
    if (typeof window.html2canvas === 'undefined') {
      alert("ระบบยังไม่พร้อมสำหรับการบันทึกรูปภาพ กรุณารอสักครู่แล้วลองใหม่ครับ");
      return;
    }

    html2canvas(cardRef.current, { 
      backgroundColor: '#09090b',
      scale: 2,
      useCORS: true,
      logging: false
    }).then(canvas => {
      const link = document.createElement('a');
      link.download = `Service_${selectedRecord.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans pb-28">
      {/* Header */}
      <header className="p-6 sticky top-0 bg-zinc-950/80 backdrop-blur-xl z-30">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black italic tracking-tighter text-red-600 leading-none">{shopSettings.shopName}</h1>
            <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-[0.3em] mt-1">Air Maintenance Pro</p>
          </div>
          <div className="bg-zinc-900 w-12 h-12 rounded-2xl border border-zinc-800 flex items-center justify-center text-red-500 shadow-lg">
            {activeTab === 'home' && <Plus size={24} />}
            {activeTab === 'history' && <History size={24} />}
            {activeTab === 'settings' && <Settings size={24} />}
          </div>
        </div>
      </header>

      <main className="px-6 max-w-md mx-auto">
        {/* TAB: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <section className="bg-zinc-900/40 p-6 rounded-[2.5rem] border border-zinc-800 shadow-2xl space-y-5">
              <div className="space-y-3">
                <div className="relative">
                  <User size={18} className="absolute left-4 top-4 text-zinc-600" />
                  <input 
                    type="text" placeholder="ชื่อลูกค้า / สถานที่"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:border-red-600 outline-none transition-all placeholder:text-zinc-700"
                    value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-4 text-zinc-600" />
                  <input 
                    type="tel" placeholder="เบอร์โทรศัพท์ลูกค้า"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:border-red-600 outline-none transition-all placeholder:text-zinc-700"
                    value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 ml-2 uppercase tracking-widest">ประเภทบริการ</label>
                <div className="grid grid-cols-3 gap-2">
                  {SERVICE_TYPES.map(type => (
                    <button
                      key={type.id}
                      onClick={() => setCustomer({...customer, serviceType: type.id})}
                      className={`flex flex-col items-center justify-center gap-2 py-3 rounded-2xl border transition-all ${customer.serviceType === type.id ? 'bg-red-600 border-red-600 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-500'}`}
                    >
                      {type.icon}
                      <span className="text-[10px] font-bold">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 ml-2 uppercase">ยี่ห้อแอร์</label>
                  <select 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 focus:border-red-600 outline-none appearance-none"
                    value={customer.brand} onChange={e => setCustomer({...customer, brand: e.target.value})}
                  >
                    {AIR_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 ml-2 uppercase">จำนวนเครื่อง</label>
                  <input 
                    type="number" className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 focus:border-red-600 outline-none"
                    value={customer.quantity} onChange={e => setCustomer({...customer, quantity: e.target.value})}
                  />
                </div>
              </div>

              <textarea 
                placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)..."
                rows="2"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 focus:border-red-600 outline-none resize-none placeholder:text-zinc-700 text-sm"
                value={customer.details} onChange={e => setCustomer({...customer, details: e.target.value})}
              ></textarea>

              <div className="p-5 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-red-500" />
                    <span className="text-xs font-bold text-zinc-400">วันที่ให้บริการ</span>
                  </div>
                  <input 
                    type="date" className="bg-transparent border-none text-white focus:ring-0 p-0 text-right font-bold"
                    value={customer.lastDate} onChange={e => setCustomer({...customer, lastDate: e.target.value})}
                  />
                </div>

                {customer.serviceType === 'wash' && (
                  <div className="pt-4 border-t border-zinc-900 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-500">รอบล้างถัดไป</span>
                      <div className="flex gap-2">
                        {['6', '12'].map(val => (
                          <button 
                            key={val}
                            onClick={() => setCustomer({...customer, interval: val})}
                            className={`px-4 py-1.5 rounded-xl text-[10px] font-black transition-all ${customer.interval === val ? 'bg-red-600 text-white' : 'bg-zinc-800 text-zinc-600'}`}
                          >
                            {val} เดือน
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-red-600/10 p-3 rounded-xl border border-red-600/20">
                      <span className="text-xs font-black text-red-500 uppercase tracking-tighter">กำหนดล้างรอบหน้า</span>
                      <span className="text-sm font-black text-white italic">{new Date(customer.nextDate).toLocaleDateString('th-TH')}</span>
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={handleSave}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-red-900/30 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
              >
                <CheckCircle2 size={20} /> บันทึกและออกใบงาน
              </button>
            </section>
          </div>
        )}

        {/* TAB: HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <h2 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] px-2">Service History ({records.length})</h2>
            {records.length === 0 ? (
              <div className="text-center py-20 bg-zinc-900/20 rounded-[2.5rem] border border-dashed border-zinc-800">
                <History size={48} className="mx-auto text-zinc-800 mb-4" />
                <p className="text-zinc-600 font-bold italic">ยังไม่มีประวัติการทำงาน</p>
              </div>
            ) : (
              <div className="space-y-3">
                {records.map(rec => (
                  <div 
                    key={rec.id} 
                    onClick={() => { setSelectedRecord(rec); setShowSummary(true); }}
                    className="bg-zinc-900/60 p-5 rounded-[2rem] border border-zinc-800 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${rec.serviceType === 'wash' ? 'bg-red-600/10 text-red-600' : 'bg-zinc-800 text-zinc-500'}`}>
                        {rec.serviceType === 'wash' ? <Snowflake size={20} /> : rec.serviceType === 'repair' ? <Wrench size={20} /> : <Truck size={20} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm leading-tight">{rec.name}</h4>
                        <p className="text-[10px] text-zinc-500 mt-0.5">{rec.brand} · {SERVICE_TYPES.find(t => t.id === rec.serviceType)?.label}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-[9px] text-zinc-600 font-black uppercase">Date</p>
                        <p className="text-xs font-bold text-zinc-400">{new Date(rec.lastDate).toLocaleDateString('th-TH', {day:'2-digit', month:'2-digit'})}</p>
                      </div>
                      <button 
                        onClick={(e) => deleteRecord(e, rec.id)}
                        className="p-2 text-zinc-800 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <section className="bg-zinc-900/40 p-8 rounded-[2.5rem] border border-zinc-800">
              <h2 className="text-sm font-black mb-8 text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Settings size={18} className="text-red-500" /> ตั้งค่าแอป
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 ml-2 uppercase tracking-tighter">ชื่อร้าน / แบรนด์ของคุณ</label>
                  <input 
                    type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-5 focus:border-red-600 outline-none font-bold italic"
                    value={shopSettings.shopName} onChange={e => setShopSettings({...shopSettings, shopName: e.target.value.toUpperCase()})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 ml-2 uppercase tracking-tighter">เบอร์โทรช่าง (แสดงในใบงาน)</label>
                  <input 
                    type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-5 focus:border-red-600 outline-none font-bold"
                    value={shopSettings.techPhone} onChange={e => setShopSettings({...shopSettings, techPhone: e.target.value})}
                  />
                </div>
              </div>
              <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col items-center">
                <p className="text-[10px] text-zinc-700 font-bold uppercase mb-4 italic">บันทึกข้อมูลแบบออฟไลน์ในเครื่องนี้</p>
                <button 
                  onClick={() => { if(window.confirm('ลบข้อมูลทั้งหมด?')) { localStorage.clear(); window.location.reload(); } }}
                  className="text-zinc-800 hover:text-red-900 text-[10px] font-black uppercase transition-colors"
                >
                  Clear All Database
                </button>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Summary Modal (Image to Export) */}
      {showSummary && selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm space-y-6 animate-in zoom-in-95 duration-300">
            {/* THE CARD */}
            <div 
              ref={cardRef}
              className="bg-zinc-950 p-8 rounded-[3rem] border-4 border-red-600 relative overflow-hidden text-zinc-100 shadow-2xl"
            >
              <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-red-600/10 blur-3xl rounded-full"></div>
              <div className="relative z-10">
                <div className="mb-8 flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-black italic text-red-600 leading-none uppercase tracking-tighter">{shopSettings.shopName}</h3>
                    <span className="text-[10px] tracking-[0.4em] text-zinc-500 font-black">PROFESSIONAL SERVICE</span>
                  </div>
                  <Airplay className="text-red-600" size={32} />
                </div>

                <div className="space-y-8">
                  <div className="border-l-4 border-red-600 pl-5">
                    <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">ข้อมูลลูกค้า</p>
                    <p className="text-2xl font-black leading-none">{selectedRecord.name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="bg-red-600 text-[10px] font-black px-2 py-0.5 rounded italic">
                        {SERVICE_TYPES.find(t => t.id === selectedRecord.serviceType)?.label}
                      </span>
                      <span className="text-sm font-bold text-zinc-400">{selectedRecord.phone}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800/50">
                      <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">อุปกรณ์</p>
                      <p className="text-sm font-black text-red-500">{selectedRecord.brand}</p>
                      <p className="text-[10px] text-zinc-400">{selectedRecord.quantity} เครื่อง</p>
                    </div>
                    <div className="bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800/50">
                      <p className="text-[9px] text-zinc-600 uppercase font-black mb-1">วันที่ให้บริการ</p>
                      <p className="text-sm font-black">{new Date(selectedRecord.lastDate).toLocaleDateString('th-TH')}</p>
                      <p className="text-[9px] text-zinc-500 italic">เสร็จสมบูรณ์</p>
                    </div>
                  </div>

                  {selectedRecord.serviceType === 'wash' && selectedRecord.nextDate && (
                    <div className="bg-red-600 p-6 rounded-[2rem] shadow-2xl shadow-red-900/40 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-2 opacity-20"><Snowflake size={60} /></div>
                      <p className="text-[10px] text-red-100 uppercase font-black mb-1 tracking-widest text-center">นัดล้างแอร์รอบถัดไป</p>
                      <p className="text-3xl font-black tracking-tighter italic text-center">
                        {new Date(selectedRecord.nextDate).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  )}

                  <div className="pt-6 border-t border-zinc-900 flex justify-between items-end">
                    <div>
                      <p className="text-[9px] text-zinc-600 uppercase font-black mb-0.5">ช่างผู้ดูแล</p>
                      <p className="text-xs font-black text-zinc-300 tracking-tighter">{shopSettings.techPhone}</p>
                    </div>
                    <div className="text-[10px] text-zinc-700 italic font-black uppercase tracking-tighter">
                      Cooling Guaranteed
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={downloadCard}
                className="flex-1 bg-white text-black font-black py-5 rounded-[1.5rem] flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-all text-sm uppercase tracking-widest"
              >
                <Download size={20} /> บันทึกรูปภาพ
              </button>
              <button 
                onClick={() => setShowSummary(false)}
                className="bg-zinc-800 text-white font-black px-8 py-5 rounded-[1.5rem] active:scale-95 transition-all uppercase text-xs"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Nav */}
      <nav className="fixed bottom-8 left-8 right-8 bg-zinc-900/90 backdrop-blur-2xl border border-zinc-800 h-20 rounded-[2.5rem] flex justify-around items-center px-4 shadow-2xl z-40">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'home' ? 'text-red-500' : 'text-zinc-600'}`}
        >
          <div className={`${activeTab === 'home' ? 'bg-red-500/10 p-2 rounded-xl' : ''}`}>
            <Home size={24} />
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'history' ? 'text-red-500' : 'text-zinc-600'}`}
        >
          <div className={`${activeTab === 'history' ? 'bg-red-500/10 p-2 rounded-xl' : ''}`}>
            <History size={24} />
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest">History</span>
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'settings' ? 'text-red-500' : 'text-zinc-600'}`}
        >
          <div className={`${activeTab === 'settings' ? 'bg-red-500/10 p-2 rounded-xl' : ''}`}>
            <Settings size={24} />
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest">Setup</span>
        </button>
      </nav>
    </div>
  );
}