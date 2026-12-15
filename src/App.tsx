import { Link, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import TrangDanhSach from './pages/TrangDanhSach';
import TrangChiTiet from './pages/TrangChiTiet';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="noi-dung-chinh" className="flex-1 mx-auto w-full max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<TrangDanhSach />} />
          <Route path="/item/:id" element={<TrangChiTiet />} />
          <Route
            path="*"
            element={
              <p className="py-20 text-center">
                Không tìm thấy trang này.{' '}
                <Link to="/" className="font-semibold text-chinh-dam underline">
                  Về trang chủ
                </Link>
              </p>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-emerald-200 py-4 text-center text-sm text-slate-600">
        Dữ liệu từ Open Library · Bài thực hành 2 – MSSV 6651071012
      </footer>
    </div>
  );
}
