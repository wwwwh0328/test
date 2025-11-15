import React, { useState } from 'react';
import './App.css';

function App() {
  // 管理按钮列表，isActive 表示是否被选中（变绿）
  const [buttons, setButtons] = useState([
    { id: 1, isActive: false },
    { id: 2, isActive: false },
    { id: 3, isActive: false },
    { id: 4, isActive: false },
    { id: 5, isActive: false },
    { id: 6, isActive: false },
    { id: 7, isActive: false },
    { id: 8, isActive: false },
    { id: 9, isActive: false },
  ]);

  // 处理按钮点击，切换 isActive 状态
  const handleButtonClick = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) =>
        button.id === id ? { ...button, isActive: !button.isActive } : button
      )
    );
  };

  // 处理添加按钮，在列表末尾新增一个按钮
  const handleAddButton = () => {
    const newId = buttons.length + 1;
    setButtons((prevButtons) => [
      ...prevButtons,
      { id: newId, isActive: false },
    ]);
  };

  return (
    <div className="button-container">
      {buttons.map((button) => (
        <button
          key={button.id}
          className={`custom-button${button.isActive ? 'active' : ''}`}
          onClick={() => handleButtonClick(button.id)}
        >
          {button.id}
        </button>
      ))}
      <button className="add-button" onClick={handleAddButton}>
        Add Button
      </button>
    </div>
  );
}

export default App;