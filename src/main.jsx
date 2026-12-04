import React from 'react';
import { createRoot } from 'react-dom/client';
import { Schedule } from './app.jsx';
import './style.css';

function App() {
  return <>
    <main className="wrap">
      <header className="apphead">
        <span className="icon" aria-hidden="true" style={{ '--tint': "#ffeccf", '--tone': "#815109" }}>▦</span>
        <div><h1>自動時間割作成アプリ</h1><p>科目と空き時間から週間時間割を作る。</p></div>
      </header>
      <Schedule />
    </main>
    <footer className="wrap footer">入力や進行状況はページの再読み込みでリセットされます。</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
