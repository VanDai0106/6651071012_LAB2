import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { NhaCungCapThongBao } from './context/ThongBao';
import './index.css';

const phanTuGoc = document.getElementById('goc');
if (!phanTuGoc) throw new Error('Không tìm thấy phần tử #goc');

createRoot(phanTuGoc).render(
  <StrictMode>
    <BrowserRouter>
      <NhaCungCapThongBao>
        <App />
      </NhaCungCapThongBao>
    </BrowserRouter>
  </StrictMode>,
);
