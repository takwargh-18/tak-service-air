import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  Phone,
  User,
  Airplay,
  Settings,
  Plus,
  Trash2,
  Download,
  CheckCircle2,
  History,
  Home,
  Wrench,
  Snowflake,
  Truck,
  Tv,
  Refrigerator,
  WashingMachine,
  Receipt,
  BarChart3,
  MapPin,
  ChevronRight
} from 'lucide-react';

import html2canvas from 'html2canvas';

const SERVICE_CATEGORIES = [
  {
    id: 'air',
    label: 'แอร์',
    icon: <Snowflake size={18} />,
    services: ['ล้างแอร์', 'เติมน้ำยา', 'ซ่อม/เปลี่ยนอะไหล่', 'ติดตั้ง', 'ย้าย']
  },
  {
    id: 'fan',
    label: 'พัดลม',
    icon: <Airplay size={18} />,
    services: ['ล้างพัดลม', 'เปลี่ยนมอเตอร์', 'ซ่อม/เปลี่ยนอะไหล่', 'เปลี่ยนใบพัด']
  },
  {
    id: 'mistfan',
    label: 'พัดลมไอน้ำ',
    icon: <Airplay size={18} />,
    services: ['ล้างระบบน้ำ', 'เปลี่ยนปั๊มน้ำ', 'ซ่อม/เปลี่ยนอะไหล่', 'เช็คมอเตอร์']
  },
  {
    id: 'tv',
    label: 'ทีวี',
    icon: <Tv size={18} />,
    services: ['ซ่อมภาพ', 'ซ่อมเช็คสายไฟ', 'เปลี่ยนจอ', 'ซ่อมบอร์ด']
  },
  {
    id: 'fridge',
    label: 'ตู้เย็น',
    icon: <Refrigerator size={18} />,
    services: ['เติมน้ำยา', 'เปลี่ยนคอม', 'ซ่อมบอร์ด', 'ซ่อม/เปลี่ยนอะไหล่']
  },
  {
    id: 'washer',
    label: 'เครื่องซักผ้า',
    icon: <WashingMachine size={18} />,
    services: ['ซ่อมมอเตอร์', 'ล้างถังปั่น/ถังซัก', 'ซ่อม/เปลี่ยนอะไหล่', 'เช็คระบบน้ำ']
  }
];

const THEMES = {
  red: {
    id: 'red',
    name: 'Classic Red',
    primary: '#dc2626',
    primarySoft: '#7f1d1d',
    background: '#09090b',
    card: '#18181b',
    border: '#27272a',
    text: '#ffffff',
    subtext: '#71717a',
    inputBg: '#09090b',
    buttonText: '#ffffff',
  },

  ocean: {
    id: 'ocean',
    name: 'Ocean Blue',
    primary: '#0B7897',
    primarySoft: '#062533',
    background: '#EDEDED',
    card: '#FFFFFF',
    border: '#cbd5e1',
    text: '#111111',
    subtext: '#64748b',
    inputBg: '#000000',
    buttonText: '#ffffff',
  },

  gold: {
    id: 'gold',
    name: 'Luxury Gold',
    primary: '#c8a96b',
    primarySoft: '#2b2115',
    background: '#09090b',
    card: '#18181b',
    border: '#3f3f46',
    text: '#ffffff',
    subtext: '#a1a1aa',
    inputBg: '#09090b',
    buttonText: '#ffffff',
  }
};

const AIR_BRANDS = [
  'Daikin',
  'Mitsubishi Electric',
  'Panasonic',
  'LG',
  'Samsung',
  'Carrier',
  'Haier',
  'Sharp',
  'Toshiba',
  'Gree',
  'Central Air',
  'อื่นๆ'
];

const createReceiptNo = () => {
  const d = new Date();
  return `TS-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${Date.now().toString().slice(-4)}`;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const [shopSettings, setShopSettings] = useState(() => {
    const saved = localStorage.getItem('tak_service_settings');

    return saved
      ? JSON.parse(saved)
      : {
          shopName: 'TAK SERVICE',
          subTitle: '{shopSettings.subTitle}',
          theme: 'red',
          receiptTitle: 'ใบเสร็จรับเงิน / ใบงานบริการ',
          techPhone: '08X-XXX-XXXX',
          address: 'กาญจนบุรี ประเทศไทย',
          lineId: '@takservice'
        };
  });

  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('tak_service_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',

    deviceType: '',
    model: '',

    category: 'air',
    serviceType: 'ล้างแอร์',

    brand: 'Daikin',
    quantity: 1,

    details: '',

    items: [
      {
        name: 'ล้างแอร์',
        qty: 1,
        price: 500,
        total: 500
      }
    ],

    grandTotal: 500,

    lastDate: new Date().toISOString().split('T')[0],
    interval: '6',
    nextDate: ''
  });

  const [showSummary, setShowSummary] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const cardRef = useRef(null);
  const receiptRef = useRef(null);

  useEffect(() => {
  const currentTheme = THEMES[shopSettings.theme];


  if (!currentTheme) return;

  document.documentElement.style.setProperty(
    '--primary',
    currentTheme.primary
  );

  document.documentElement.style.setProperty(
    '--primary-soft',
    currentTheme.primarySoft
  );

  document.documentElement.style.setProperty(
    '--bg-color',
    currentTheme.background
  );

  document.documentElement.style.setProperty(
    '--card-color',
    currentTheme.card
  );

  document.documentElement.style.setProperty(
    '--border-color',
    currentTheme.border
  );

  document.documentElement.style.setProperty(
    '--text-color',
    currentTheme.text
  );

  document.documentElement.style.setProperty(
    '--subtext-color',
    currentTheme.subtext
  );

  document.documentElement.style.setProperty(
    '--input-bg',
    currentTheme.inputBg
  );

  document.documentElement.style.setProperty(
    '--button-text',
    currentTheme.buttonText
  );

}, [shopSettings.theme]);

const ui = {
  card: {
    background: 'var(--card-color)',
    border: '1px solid var(--border-color)'
  },

  input: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-color)'
  },

  soft: {
    background: 'var(--card-soft)',
    border: '1px solid var(--border-color)'
  },

  primary: {
    background: 'var(--primary)',
    color: 'var(--button-text)'
  },

  textSoft: {
    color: 'var(--subtext-color)'
  }
};

  useEffect(() => {
    localStorage.setItem('tak_service_settings', JSON.stringify(shopSettings));
  }, [shopSettings]);

  useEffect(() => {
    localStorage.setItem('tak_service_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    const total = customer.items.reduce((sum, item) => sum + Number(item.total || 0), 0);

    setCustomer(prev => ({
      ...prev,
      grandTotal: total
    }));
  }, [customer.items]);

  useEffect(() => {
  if (customer.lastDate && customer.category === 'air') {
    const date = new Date(customer.lastDate);

    date.setMonth(date.getMonth() + parseInt(customer.interval));

    setCustomer(prev => ({
      ...prev,
      nextDate: date.toISOString().split('T')[0]
    }));
  }
}, [customer.lastDate, customer.interval, customer.category]);

  const updateItem = (index, field, value) => {
    const updated = [...customer.items];

    updated[index][field] = value;

    updated[index].total =
      Number(updated[index].qty || 0) * Number(updated[index].price || 0);

    setCustomer({
      ...customer,
      items: updated
    });
  };

  const addItem = () => {
    setCustomer({
      ...customer,
      items: [
        ...customer.items,
        {
          name: '',
          qty: 1,
          price: 0,
          total: 0
        }
      ]
    });
  };

  const removeItem = index => {
    const updated = customer.items.filter((_, i) => i !== index);

    setCustomer({
      ...customer,
      items: updated
    });
  };

  const handleCategoryChange = categoryId => {
    const category = SERVICE_CATEGORIES.find(c => c.id === categoryId);

    setCustomer({
      ...customer,
      category: categoryId,
      serviceType: category.services[0],
      items: [
        {
          name: category.services[0],
          qty: 1,
          price: 0,
          total: 0
        }
      ]
    });
  };

  const handleSave = () => {
    if (!customer.name || !customer.phone) {
      alert('กรุณากรอกข้อมูลลูกค้า');
      return;
    }

    const newRecord = {
      ...customer,
      id: Date.now(),
      receiptNo: createReceiptNo()
    };

    setRecords([newRecord, ...records]);

    setSelectedRecord(newRecord);

    setShowSummary(true);

    setCustomer({
      name: '',
      phone: '',
      address: '',
      deviceType: '',
      model: '',

      category: 'air',
      serviceType: 'ล้างแอร์',

      brand: 'Daikin',
      quantity: 1,

      details: '',

      items: [
        {
          name: 'ล้างแอร์',
          qty: 1,
          price: 500,
          total: 500
        }
      ],

      grandTotal: 500,

      lastDate: new Date().toISOString().split('T')[0],
      interval: '6',
      nextDate: ''
    });
  };

  const deleteRecord = (e, id) => {
    e.stopPropagation();

    if (window.confirm('ยืนยันลบรายการนี้ ?')) {
      setRecords(records.filter(r => r.id !== id));
    }
  };

  const exportImage = async (ref, fileName) => {
    try {
      const canvas = await html2canvas(ref.current, {
        backgroundColor: '#09090b',
        scale: 2,
        useCORS: true,
        logging: false
      });

      const link = document.createElement('a');

      link.download = fileName;

      link.href = canvas.toDataURL('image/png');

      link.click();
    } catch (err) {
      console.error(err);
      alert('ไม่สามารถบันทึกรูปภาพได้');
    }
  };

  const dashboardTotal = records.reduce(
    (sum, rec) => sum + Number(rec.grandTotal || 0),
    0
  );

  return (
    <div
  className="min-h-screen pb-32 font-sans"
  style={{
    background: 'var(--bg-color)',
    color: 'var(--text-color)'
  }}
>
  <header
    className="sticky top-0 z-40 backdrop-blur-xl"
    style={{
      background: 'var(--bg-color)',
      borderBottom: '1px solid var(--border-color)'
    }}
  >
    <div className="max-w-md mx-auto px-6 py-5 flex items-center justify-between">
      <div>
        <h1
          className="text-3xl font-black italic tracking-tighter leading-none uppercase"
          style={{ color: 'var(--primary)' }}
        >
          {shopSettings.shopName}
        </h1>

        <p
          className="text-[10px] uppercase tracking-[0.35em] font-black mt-1"
          style={{ color: 'var(--subtext-color)' }}
        >
          {shopSettings.subTitle}
        </p>
      </div>

          <div className="w-14 h-14 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-500 shadow-2xl">
            {activeTab === 'home' && <Plus size={24} />}
            {activeTab === 'history' && <History size={24} />}
            {activeTab === 'receipt' && <Receipt size={24} />}
            {activeTab === 'dashboard' && <BarChart3 size={24} />}
            {activeTab === 'settings' && <Settings size={24} />}
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <section
              className="rounded-[2.5rem] p-6 space-y-5 shadow-2xl"
              style={ui.card}
            >
              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-4 top-4 text-zinc-600" size={18} />

                  <input
                    type="text"
                    placeholder="ชื่อลูกค้า"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-red-600"
                    value={customer.name}
                    onChange={e =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-4 top-4 text-zinc-600" size={18} />

                  <input
                    type="tel"
                    placeholder="เบอร์โทร"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-red-600"
                    value={customer.phone}
                    onChange={e =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-4 top-4 text-zinc-600" size={18} />

                  <textarea
                    rows="2"
                    placeholder="ที่อยู่ลูกค้า"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-red-600 resize-none"
                    value={customer.address}
                    onChange={e =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                  หมวดงาน
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {SERVICE_CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`rounded-2xl border p-4 flex items-center gap-3 transition-all ${
                        customer.category === cat.id
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      {cat.icon}
                      <span className="font-black text-sm">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">

                <div>
                  <label className="text-[10px] text-zinc-500 font-black uppercase ml-2">
                    ประเภทอุปกรณ์
                  </label>

                  <input
                    type="text"
                    placeholder="เช่น พัดลม / แอร์ / ทีวี"
                    className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none focus:border-red-600"
                    value={customer.deviceType}
                    onChange={e =>
                      setCustomer({
                        ...customer,
                        deviceType: e.target.value
              })
            }
          />
        </div>

  <div>
    <label className="text-[10px] text-zinc-500 font-black uppercase ml-2">
      ประเภทบริการ
    </label>

    <select
      className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none focus:border-red-600"
      value={customer.serviceType}
      onChange={e =>
        setCustomer({
          ...customer,
          serviceType: e.target.value
        })
      }
    >
      {SERVICE_CATEGORIES.find(
        c => c.id === customer.category
      )?.services.map(service => (
        <option key={service} value={service}>
          {service}
        </option>
      ))}
    </select>
  </div>

</div>

<div className="grid grid-cols-2 gap-3 mt-3">

  <div>
    <label className="text-[10px] text-zinc-500 font-black uppercase ml-2">
      ยี่ห้อ
    </label>

    <select
      className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none focus:border-red-600"
      value={customer.brand}
      onChange={e =>
        setCustomer({
          ...customer,
          brand: e.target.value
        })
      }
    >
      {AIR_BRANDS.map(brand => (
        <option key={brand}>{brand}</option>
      ))}
    </select>
  </div>

  <div>
    <label className="text-[10px] text-zinc-500 font-black uppercase ml-2">
      รุ่น
    </label>

    <input
      type="text"
      placeholder="รุ่นอุปกรณ์"
      className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none focus:border-red-600"
      value={customer.model}
      onChange={e =>
        setCustomer({
          ...customer,
          model: e.target.value
        })
      }
    />
  </div>

</div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-sm text-zinc-400 uppercase tracking-widest">
                    รายการบริการ
                  </h3>

                  <button
                    onClick={addItem}
                    className="bg-red-600 text-white rounded-xl px-3 py-2 text-xs font-black flex items-center gap-2"
                  >
                    <Plus size={14} /> เพิ่มรายการ
                  </button>
                </div>

                {customer.items.map((item, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-zinc-500">
                        รายการ #{index + 1}
                      </span>

                      {customer.items.length > 1 && (
                        <button
                          onClick={() => removeItem(index)}
                          className="text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      placeholder="ชื่อรายการ"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-4 outline-none"
                      value={item.name}
                      onChange={e => updateItem(index, 'name', e.target.value)}
                    />

                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="number"
                        placeholder="จำนวน"
                        className="bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-4 outline-none"
                        value={item.qty}
                        onChange={e => updateItem(index, 'qty', e.target.value)}
                      />

                      <input
                        type="number"
                        placeholder="ราคา"
                        className="bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-4 outline-none"
                        value={item.price}
                        onChange={e => updateItem(index, 'price', e.target.value)}
                      />

                      <div className="bg-red-600/10 border border-red-600/20 rounded-xl flex items-center justify-center font-black text-red-500">
                        ฿{item.total}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="bg-red-600 rounded-2xl p-5 flex justify-between items-center shadow-2xl shadow-red-900/30">
                  <span className="text-sm font-black uppercase tracking-widest">
                    ยอดรวม
                  </span>

                  <span className="text-3xl font-black italic tracking-tighter">
                    ฿{customer.grandTotal}
                  </span>
                </div>
              </div>

              <textarea
                rows="3"
                placeholder="รายละเอียดการซ่อม / หมายเหตุ"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none resize-none"
                value={customer.details}
                onChange={e =>
                  setCustomer({
                    ...customer,
                    details: e.target.value
                  })
                }
              />

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-zinc-500 text-xs font-black uppercase">
                    <Calendar size={15} /> วันที่ให้บริการ
                  </div>

                  <input
                    type="date"
                    className="bg-transparent text-white font-black"
                    value={customer.lastDate}
                    onChange={e =>
                      setCustomer({
                        ...customer,
                        lastDate: e.target.value
                      })
                    }
                  />
                </div>

                {customer.category === 'air' && (
                  <>
                    <div className="flex gap-2">
                      {['6', '12'].map(m => (
                        <button
                          key={m}
                          onClick={() =>
                            setCustomer({
                              ...customer,
                              interval: m
                            })
                          }
                          className={`px-4 py-2 rounded-xl text-xs font-black ${
                            customer.interval === m
                              ? 'bg-red-600 text-white'
                              : 'bg-zinc-900 text-zinc-500'
                          }`}
                        >
                          {m} เดือน
                        </button>
                      ))}
                    </div>

                    <div className="bg-red-600/10 border border-red-600/20 rounded-2xl p-4 flex justify-between items-center">
                      <span className="text-xs text-red-400 font-black uppercase tracking-widest">
                        นัดรอบถัดไป
                      </span>

                      <span className="font-black text-white italic">
                        {new Date(customer.nextDate).toLocaleDateString('th-TH')}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-red-600 hover:bg-red-700 transition-all rounded-[1.8rem] py-5 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl shadow-red-900/30"
              >
                <CheckCircle2 size={20} /> บันทึกและสร้างใบงาน
              </button>
            </section>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            {records.length === 0 ? (
              <div className="bg-zinc-900/30 border border-dashed border-zinc-800 rounded-[2.5rem] p-20 text-center text-zinc-600">
                ยังไม่มีประวัติ
              </div>
            ) : (
              records.map(rec => (
                <div
                  key={rec.id}
                  onClick={() => {
                    setSelectedRecord(rec);
                    setShowSummary(true);
                  }}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-5 flex justify-between items-center cursor-pointer"
                >
                  <div>
                    <h3 className="font-black text-lg">{rec.name}</h3>

                    <p className="text-zinc-500 text-xs mt-1">
                      {rec.serviceType}
                    </p>

                    <p className="text-red-500 font-black mt-2">
                      ฿{rec.grandTotal}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <ChevronRight className="text-zinc-700" />

                    <button
                      onClick={e => deleteRecord(e, rec.id)}
                      className="text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-5">
            <div className="bg-red-600 rounded-[2.5rem] p-8 shadow-2xl shadow-red-900/30">
              <p className="text-sm uppercase tracking-widest font-black text-red-100">
                รายได้รวม
              </p>

              <h2 className="text-5xl font-black italic mt-4 tracking-tighter">
                ฿{dashboardTotal}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 border border-zinc-800  rounded-3xl p-5 min-h-[170px]">
                <p className="text-zinc-500 text-xs uppercase font-black">
                  งานทั้งหมด
                </p>

                <h3 className="text-3xl font-black mt-3">{records.length}</h3>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-5 min-h-[170px]">
                <p className="text-zinc-500 text-xs uppercase font-black">
                  ลูกค้า
                </p>

                <h3 className="text-3xl font-black mt-3">
                  {new Set(records.map(r => r.phone)).size}
                </h3>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-5 bg-zinc-900/40 border border-zinc-800 rounded-[2.5rem] p-6">
            <h2 className="text-sm font-black uppercase tracking-widest text-zinc-500">
              ตั้งค่าระบบ
            </h2>

            <input
              type="text"
              placeholder="ชื่อร้าน"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none"
              value={shopSettings.shopName}
              onChange={e =>
                setShopSettings({
                  ...shopSettings,
                  shopName: e.target.value
                })
              }
            />

            <input
  type="text"
  placeholder="ข้อความใต้โลโก้"
  className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none"
  value={shopSettings.subTitle}
  onChange={e =>
    setShopSettings({
      ...shopSettings,
      subTitle: e.target.value
    })
  }
/>

<div className="space-y-3 pt-2">
  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
    ธีมสีระบบ
  </label>

  <div className="grid grid-cols-3 gap-3">

    {Object.values(THEMES).map(theme => (
      <button
        key={theme.id}
        onClick={() =>
          setShopSettings({
            ...shopSettings,
            theme: theme.id
          })
        }
        className={`rounded-2xl border p-4 transition-all ${
          shopSettings.theme === theme.id
            ? 'scale-105 border-white'
            : 'border-zinc-800'
        }`}
        style={{
          background: theme.card,
          color: theme.text
        }}
      >
        <div
          className="w-10 h-10 rounded-xl mx-auto mb-3"
          style={{
            background: theme.primary
          }}
        />

        <p className="text-xs font-black">
          {theme.name}
        </p>
      </button>
    ))}

  </div>
</div>

            <input
              type="text"
              placeholder="หัวใบเสร็จ"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none"
              value={shopSettings.receiptTitle}
              onChange={e =>
                setShopSettings({
                  ...shopSettings,
                  receiptTitle: e.target.value
                })
              }
            />

            <textarea
              rows="2"
              placeholder="ที่อยู่ร้าน"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none resize-none"
              value={shopSettings.address}
              onChange={e =>
                setShopSettings({
                  ...shopSettings,
                  address: e.target.value
                })
              }
            />

            <input
              type="text"
              placeholder="เบอร์โทรร้าน"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none"
              value={shopSettings.techPhone}
              onChange={e =>
                setShopSettings({
                  ...shopSettings,
                  techPhone: e.target.value
                })
              }
            />

            <input
              type="text"
              placeholder="LINE ID"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-4 outline-none"
              value={shopSettings.lineId}
              onChange={e =>
                setShopSettings({
                  ...shopSettings,
                  lineId: e.target.value
                })
              }
            />
          </div>
        )}
      </main>

      {showSummary && selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl overflow-y-auto p-4">
          <div className="max-w-sm mx-auto space-y-6 pb-20">
            <div
              ref={cardRef}
              className="bg-zinc-950 border-4 border-red-600 rounded-[3rem] p-8 overflow-hidden relative"
            >
              <div className="absolute top-[-50px] right-[-50px] w-52 h-52 rounded-full bg-red-600/10 blur-3xl"></div>

              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-4xl font-black italic tracking-tighter text-red-600 uppercase leading-none">
                      {shopSettings.shopName}
                    </h2>

                    <p className="text-zinc-600 text-[10px] uppercase tracking-[0.35em] font-black mt-2">
                      PROFESSIONAL SERVICE
                    </p>
                  </div>

                  <Airplay className="text-red-600" size={34} />
                </div>

                <div className="border-l-4 border-red-600 pl-5 space-y-2">
                  <p className="text-zinc-600 text-xs font-black uppercase tracking-widest">
                    ข้อมูลลูกค้า
                  </p>

                  <h3 className="text-3xl font-black break-words leading-tight">
                    {selectedRecord.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-xl">
                      {selectedRecord.serviceType}
                    </span>

                    <span className="text-zinc-400 font-bold">
                      {selectedRecord.phone}
                    </span>
                  </div>
                </div>

<div className="space-y-4">

  {/* DEVICE CARD */}
  <div
    className="rounded-3xl p-5 overflow-hidden"
    style={ui.soft}
  >
    <div>
      <p
        className="text-[10px] uppercase font-black"
        style={ui.textSoft}
      >
        อุปกรณ์
      </p>

      <p
        className="text-xs uppercase font-black mt-1"
        style={ui.textSoft}
      >
        {selectedRecord.deviceType}
      </p>
    </div>

    <div className="mt-3">
      <h4
        className="font-black leading-tight break-words"
        style={{
          color: 'var(--primary)',
          fontSize:
            selectedRecord.brand.length > 18
              ? '1.3rem'
              : selectedRecord.brand.length > 12
              ? '1.6rem'
              : '2rem'
        }}
      >
        {selectedRecord.brand}
      </h4>

      {selectedRecord.model && (
        <p className="text-sm mt-2" style={ui.textSoft}>
          รุ่น {selectedRecord.model}
        </p>
      )}

      <p className="text-sm mt-1" style={ui.textSoft}>
        {selectedRecord.quantity} เครื่อง
      </p>
    </div>
  </div>

  {/* DATE CARD */}
  <div
    className="rounded-3xl p-5 overflow-hidden"
    style={ui.soft}
  >
    <div>
      <p
        className="text-[10px] uppercase font-black"
        style={ui.textSoft}
      >
        วันที่ให้บริการ
      </p>
    </div>

    <div className="mt-3">
      <h4
        className="font-black leading-tight break-words"
        style={{
          color: 'var(--primary)',
          fontSize: '2rem'
        }}
      >
        {new Date(selectedRecord.lastDate).toLocaleDateString('th-TH')}
      </h4>

      <div className="mt-3 inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-2 rounded-xl">
        <div className="w-2 h-2 rounded-full bg-green-400"></div>

        <span className="text-[10px] font-black text-green-400">
          เสร็จสมบูรณ์
        </span>
      </div>
    </div>
  </div>

</div>

                {selectedRecord.category === 'air' && (
                  <div className="bg-red-600 rounded-[2rem] p-6 text-center shadow-2xl shadow-red-900/30 relative overflow-hidden">
                    <div className="absolute right-4 top-4 opacity-20">
                      <Snowflake size={70} />
                    </div>

                    <p className="text-red-100 text-xs uppercase tracking-widest font-black">
                      นัดล้างแอร์รอบถัดไป
                    </p>

                    <h2 className="text-5xl font-black italic mt-4 tracking-tighter">
                      {new Date(selectedRecord.nextDate).toLocaleDateString(
                        'th-TH',
                        {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        }
                      )}
                    </h2>
                  </div>
                )}
              </div>
            </div>

            <div
              ref={receiptRef}
              className="bg-white text-black rounded-[2rem] p-6 shadow-2xl"
            >
              <div className="text-center border-b-2 border-dashed border-zinc-300 pb-4">
                <h2 className="text-2xl font-black uppercase">
                  {shopSettings.shopName}
                </h2>

                <p className="text-sm mt-2">{shopSettings.receiptTitle}</p>

                <p className="text-xs mt-2">{shopSettings.address}</p>

                <p className="text-xs">โทร {shopSettings.techPhone}</p>
              </div>

              <div className="py-4 space-y-2 text-sm border-b border-dashed border-zinc-300">
                <div className="flex justify-between">
                  <span>เลขที่ใบเสร็จ</span>
                  <span className="font-black">{selectedRecord.receiptNo}</span>
                </div>

                <div className="flex justify-between">
                  <span>วันที่</span>
                  <span>
                    {new Date(selectedRecord.lastDate).toLocaleDateString('th-TH')}
                  </span>
                </div>
              </div>

              <div className="py-4 border-b border-dashed border-zinc-300 space-y-1">
                <p className="font-black">ลูกค้า: {selectedRecord.name}</p>
                <p className="text-sm">โทร: {selectedRecord.phone}</p>
                <p className="text-sm">ที่อยู่: {selectedRecord.address}</p>
                <p className="text-sm">อุปกรณ์: {selectedRecord.deviceType}</p>
                <p className="text-sm">ยี่ห้อ: {selectedRecord.brand}</p>
              </div>

              <div className="py-4 space-y-3 border-b border-dashed border-zinc-300">
                {selectedRecord.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm gap-3">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-zinc-500">
                        {item.qty} x {item.price}
                      </p>
                    </div>

                    <p className="font-black">฿{item.total}</p>
                  </div>
                ))}
              </div>

              <div className="pt-5 flex justify-between items-center">
                <span className="text-lg font-black">ยอดรวม</span>

                <span className="text-3xl font-black">฿{selectedRecord.grandTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() =>
                  exportImage(
                    cardRef,
                    `service-card-${selectedRecord.receiptNo}.png`
                  )
                }
                className="bg-red-600 text-white rounded-[1.5rem] py-5 font-black flex items-center justify-center gap-3"
              >
                <Download size={18} /> การ์ดนัด
              </button>

              <button
                onClick={() =>
                  exportImage(
                    receiptRef,
                    `receipt-${selectedRecord.receiptNo}.png`
                  )
                }
                className="bg-white text-black rounded-[1.5rem] py-5 font-black flex items-center justify-center gap-3"
              >
                <Receipt size={18} /> ใบเสร็จ
              </button>
            </div>

            <button
              onClick={() => setShowSummary(false)}
              className="w-full bg-zinc-800 text-white rounded-[1.5rem] py-5 font-black uppercase tracking-widest"
            >
              ปิด
            </button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-6 left-4 right-4 max-w-md mx-auto bg-zinc-900/90 border border-zinc-800 rounded-[2.5rem] h-24 flex justify-around items-center backdrop-blur-2xl z-50 shadow-2xl">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 text-[9px] font-black uppercase tracking-widest ${
            activeTab === 'home' ? 'text-red-500' : 'text-zinc-600'
          }`}
        >
          <Home size={24} />
          Home
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 text-[9px] font-black uppercase tracking-widest ${
            activeTab === 'history' ? 'text-red-500' : 'text-zinc-600'
          }`}
        >
          <History size={24} />
          History
        </button>

        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 text-[9px] font-black uppercase tracking-widest ${
            activeTab === 'dashboard' ? 'text-red-500' : 'text-zinc-600'
          }`}
        >
          <BarChart3 size={24} />
          Report
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1 text-[9px] font-black uppercase tracking-widest ${
            activeTab === 'settings' ? 'text-red-500' : 'text-zinc-600'
          }`}
        >
          <Settings size={24} />
          Setup
        </button>
      </nav>
    </div>
  );
}
