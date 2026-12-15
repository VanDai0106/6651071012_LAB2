import { Link } from 'react-router-dom';
import logo from '../assets/logo_sach.png';

export default function Header() {
  return (
    <header className="bg-chinh-dam text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 font-tieude text-xl tablet:text-2xl font-bold">
          <img src={logo} alt="Logo Thư Viện Sách" className="h-8 w-8" />
          Thư Viện Sách
        </Link>
        <span className="hidden tablet:inline text-sm text-emerald-100">Tìm sách · Mượn sách trực tuyến</span>
      </div>
    </header>
  );
}