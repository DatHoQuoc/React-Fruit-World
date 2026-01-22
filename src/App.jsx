// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import React, { useState, useEffect } from 'react';


const fruits = [
  // --- The Core "Cầu Sung Dừa Đủ Xài" (Southern Tradition) ---
  {
    id: 1, name: "Mãng Cầu", icon: "🍈",
    tagline: "Cầu mong vạn sự",
    origin: "Miền Tây Nam Bộ",
    detail: "Đứng đầu trong mâm ngũ quả, tượng trưng cho lời cầu chúc mọi việc hanh thông. Na (mãng cầu ta) vùng đất Tây Ninh nổi tiếng với vị ngọt thanh, thơm dịu đặc trưng của nắng gió phương Nam.",
    feature: "Trái lớn, dai, ngọt đậm."
  },
  {
    id: 2, name: "Sung", icon: "🌿",
    tagline: "Sung túc viên mãn",
    origin: "Khắp các vùng quê Việt",
    detail: "Biểu tượng của sự dư dả, sung túc. Người Việt thường bày những chùm sung sai trĩu quả để cầu mong gia đình gắn kết, tài lộc đầy nhà.",
    feature: "Chùm dày, tượng trưng cho sự gắn kết."
  },
  {
    id: 3, name: "Dừa", icon: "🥥",
    tagline: "Vừa đủ thanh cao",
    origin: "Bến Tre - Xứ Dừa",
    detail: "Âm hán việt đọc gần giống chữ 'Vừa'. Dừa Xiêm Việt Nam có vị ngọt thanh khiết không nơi nào sánh kịp, là biểu tượng của sự kiên cường và lòng hiếu khách của người dân miền biển.",
    feature: "Nước ngọt thanh, cùi thơm."
  },
  {
    id: 4, name: "Đu Đủ", icon: "🥭",
    tagline: "Đầy đủ ấm no",
    origin: "Vùng nhiệt đới Việt Nam",
    detail: "Tên gọi mang ý nghĩa về một cuộc sống không thiếu thốn. Đu đủ Việt Nam giàu vitamin, là món quà từ đất mẹ cho sức khỏe và sự an khang.",
    feature: "Ruột đỏ vàng, vị ngọt thanh."
  },
  {
    id: 5, name: "Xoài", icon: "🍋",
    tagline: "Xài không hết lộc",
    origin: "Xoài Cát Hòa Lộc",
    detail: "Đọc chệch thành 'Xài' - ý chỉ sự tiêu xài không hết lộc trời cho. Xoài Cát Hòa Lộc là 'vua của các loại xoài' với hương thơm nồng nàn và thịt quả mịn màng như bơ.",
    feature: "Hương thơm vương giả, vị ngọt lịm."
  },

  // --- Northern Tradition & Lucky Symbols ---
  {
    id: 6, name: "Chuối", icon: "🍌",
    tagline: "Chở che đùm bọc",
    origin: "Chuối Ngự Đại Hoàng",
    detail: "Nải chuối như bàn tay ngửa lên hứng lấy may mắn, bao bọc và che chở cho các loại quả khác. Là loại quả không thể thiếu trên bàn thờ gia tiên miền Bắc.",
    feature: "Quả cong vút, hương thơm ngát."
  },
  {
    id: 7, name: "Bưởi", icon: "🍈",
    tagline: "Phúc lộc viên mãn",
    origin: "Bưởi Diễn / Năm Roi",
    detail: "Tượng trưng cho sự tròn đầy, mát lành. Bưởi đặt trên nải chuối xanh tạo nên sự hài hòa âm dương, hứa hẹn một năm mới an khang thịnh vượng.",
    feature: "Múi mọng nước, vỏ vàng ươm."
  },
  {
    id: 8, name: "Phật Thủ", icon: "🖐️",
    tagline: "Thần linh độ trì",
    origin: "Đắc Sở - Hà Nội",
    detail: "Loại quả tâm linh với hình dáng như bàn tay Phật che chở cho gia chủ. Mùi hương của phật thủ lưu giữ rất lâu, mang lại không gian thanh tịnh.",
    feature: "Hình dáng độc bản, hương trầm ấm."
  },
  {
    id: 9, name: "Thanh Long", icon: "🐉",
    tagline: "Rồng mây gặp hội",
    origin: "Bình Thuận",
    detail: "Vẻ ngoài như rồng, màu đỏ hồng rực rỡ tượng trưng cho sự thăng tiến, phát tài phát lộc và may mắn đầu năm.",
    feature: "Vỏ đỏ tai xanh, vị thanh mát."
  },
  {
    id: 10, name: "Dưa Hấu", icon: "🍉",
    tagline: "Tấm lòng son sắc",
    origin: "Long An",
    detail: "Xanh vỏ đỏ lòng - biểu tượng của sự chân thành và may mắn từ bên trong. Cặp dưa hấu tròn trịa là nét văn hóa không thể thiếu ngày Tết.",
    feature: "Ruột đỏ cát, nước ngọt lịm."
  },
  {
    id: 11, name: "Lựu", icon: "🔴",
    tagline: "Đa tử đa phúc",
    origin: "Vùng Cao / Đà Lạt",
    detail: "Nhiều hạt (đa tử) tượng trưng cho con đàn cháu đống, gia đình sum vầy. Màu đỏ của lựu cũng được xem là màu xua đuổi vận xui.",
    feature: "Hạt như ngọc ruby, vị chua ngọt."
  },
  {
    id: 12, name: "Cam", icon: "🍊",
    tagline: "Đại cát đại lợi",
    origin: "Cam Cao Phong / Vinh",
    detail: "Màu vàng cam rực rỡ tượng trưng cho vàng bạc và năng lượng dương tích cực. Chữ Cam cũng mang ý nghĩa ngọt ngào, cam kết bền vững.",
    feature: "Tép vàng óng, vị đậm đà."
  }
];

const Header = ({ year }) => (
  <header className="header">
    <h1>Vũ trụ trái cây xứ F</h1>
    <div className="location-badge">Nhà văn hoá sinh viên • Làng đại học Thủ Đức •  {year}</div>
  </header>
);

const Card = ({ f }) => (
  <div className="card">
    <span className="card-icon">{f.icon}</span>
    <h2>{f.name}</h2>
    <p>{f.desc}</p>
  </div>
);

const App = () => {
  const [selected, setSelected] = useState(null);
  const yearNow = new Date().getFullYear();

  // Find index. If selected is null, findIndex returns -1
  const currentIndex = selected ? fruits.findIndex(f => f.id === selected.id) : -1;

  // --- HANDLERS ---
  const handleNext = (e) => {
    // IMPORTANT: Use optional chaining (?.) because 'e' is undefined when called from Keyboard
    e?.stopPropagation(); 
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % fruits.length;
    setSelected(fruits[nextIndex]);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + fruits.length) % fruits.length;
    setSelected(fruits[prevIndex]);
  };

  const handleClose = () => setSelected(null);

  // --- KEYBOARD LISTENER ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      // If no fruit selected, ignore keyboard
      if (!selected) return;

      switch (e.key) {
        case 'ArrowRight':
          handleNext(); // No 'e' passed here, so 'e?.stopPropagation' handles it safely
          break;
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'Escape':
          handleClose();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, currentIndex]); // Re-bind when state changes to keep index fresh

  return (
    <div className={`app-container ${selected ? 'modal-open' : ''}`}>
      <Header year= {yearNow}/>

      {/* 2. GRID LAYOUT */}
      <div className="grid-container">
        {fruits.map((f) => (
          <div key={f.id} className="fruit-card" onClick={() => setSelected(f)}>
            <span className="card-icon">{f.icon}</span>
            <h3>{f.name}</h3>
            <span className="card-tagline">{f.tagline}</span>
          </div>
        ))}
      </div>

      <div className="footer">
        <h3>&#169; {yearNow} đạt.hồ | Fruit Universe</h3>
      </div>

      {/* 3. DETAIL OVERLAY (MODAL) */}
      {selected && (
        <div className="detail-overlay" onClick={handleClose}>
          
          <button className="nav-btn prev" onClick={handlePrev}>‹</button>

          <div className="detail-content" key={selected.id} onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleClose}>✕</button>
            
            <div className="detail-layout">
              <div className="detail-visual">
                <span className="massive-icon">{selected.icon}</span>
                <div className="icon-halo"></div>
              </div>

              <div className="detail-info">
                <span className="origin-label">{selected.origin}</span>
                <h2>{selected.name}</h2>
                <p className="description">{selected.detail}</p>
                <div className="feature-box">
                  <strong>Đặc điểm:</strong> <span>{selected.feature}</span>
                </div>
              </div>
            </div>
          </div>

          <button className="nav-btn next" onClick={handleNext}>›</button>
        </div>
      )}
    </div>
  );
};


export default App
