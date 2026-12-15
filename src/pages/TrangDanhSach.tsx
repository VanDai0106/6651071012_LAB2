import { useEffect, useMemo, useState } from 'react';
import { timSach } from '../api';
import TheSach from '../components/TheSach';
import { useThongBao } from '../context/ThongBao';
import type { Sach } from '../types';
import { debounce } from '../utils';
import hieuSach from '../assets/hieu_sach.png';

const DANH_SACH_CHU_DE = [
  { ma: 'fiction', ten: 'Tiểu thuyết' },
  { ma: 'science', ten: 'Khoa học' },
  { ma: 'history', ten: 'Lịch sử' },
  { ma: 'programming', ten: 'Lập trình' },
  { ma: 'children', ten: 'Thiếu nhi' },
  { ma: '', ten: 'Tất cả' },
];

export default function TrangDanhSach() {
  const [oTimKiem, setOTimKiem] = useState('');
  const [tuKhoa, setTuKhoa] = useState('');
  const [chuDe, setChuDe] = useState('fiction');
  const [danhSach, setDanhSach] = useState<Sach[]>([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');
  const { themThongBao } = useThongBao();

  const capNhatTuKhoa = useMemo(() => debounce((giaTri: string) => setTuKhoa(giaTri), 300), []);

  useEffect(() => {
    const boHuy = new AbortController();
    let daHuy = false;

    async function taiDuLieu() {
      setDangTai(true);
      setLoi('');
      try {
        const ketQua = await timSach(tuKhoa, chuDe, boHuy.signal);
        if (!daHuy) setDanhSach(ketQua);
      } catch (e: unknown) {
        if (daHuy) return;
        setLoi('Không tải được dữ liệu. Hãy kiểm tra mạng rồi thử lại.');
        themThongBao('Không tải được danh sách sách', 'loi');
        console.error(e);
      } finally {
        if (!daHuy) setDangTai(false);
      }
    }
    void taiDuLieu();

    return () => {
      daHuy = true;
      boHuy.abort();
    };
  }, [tuKhoa, chuDe, themThongBao]);

  return (
    <section aria-labelledby="tieu-de-danh-sach">
      <img
  src={hieuSach}
  alt="Hiệu sách"
  className="mb-4 h-40 w-full rounded-xl object-cover tablet:h-56"/>
      <h1 id="tieu-de-danh-sach" className="font-tieude text-3xl font-bold text-chinh-dam">
        Tìm cuốn sách tiếp theo của bạn
      </h1>

      <div className="mt-4 flex flex-col gap-3 tablet:flex-row tablet:items-center">
        <label htmlFor="o-tim-kiem" className="sr-only">
          Tìm theo tên sách hoặc tác giả
        </label>
        <input
          id="o-tim-kiem"
          type="search"
          value={oTimKiem}
          placeholder="Tìm theo tên sách hoặc tác giả..."
          onChange={(e) => {
            setOTimKiem(e.target.value);
            capNhatTuKhoa(e.target.value);
          }}
          className="w-full rounded-lg border border-slate-400 bg-white px-4 py-2 tablet:max-w-md"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn thể loại">
          {DANH_SACH_CHU_DE.map((c) => (
            <button
              key={c.ma || 'tat-ca'}
              type="button"
              aria-pressed={chuDe === c.ma}
              onClick={() => setChuDe(c.ma)}
              className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${
                chuDe === c.ma
                  ? 'bg-chinh-dam text-white ring-chinh-dam'
                  : 'bg-white text-slate-800 ring-slate-400 hover:bg-emerald-100'
              }`}
            >
              {c.ten}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {dangTai && (
          <div
            id="khung-dang-tai"
            aria-busy="true"
            className="grid grid-cols-1 gap-4 tablet:grid-cols-2 maytinh:grid-cols-4"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-xl bg-emerald-100" />
            ))}
          </div>
        )}

        {!dangTai && loi && <p className="py-10 text-center text-red-800">{loi}</p>}

        {!dangTai && !loi && danhSach.length === 0 && (
          <p className="py-10 text-center">Không có cuốn nào khớp. Thử từ khóa hoặc thể loại khác.</p>
        )}

        {!dangTai && !loi && danhSach.length > 0 && (
          <>
            <p className="mb-3 text-sm text-slate-600">Hiển thị {danhSach.length} cuốn sách</p>
            <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2 maytinh:grid-cols-4">
              {danhSach.map((s) => (
                <li key={s.id}>
                  <TheSach sach={s} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
