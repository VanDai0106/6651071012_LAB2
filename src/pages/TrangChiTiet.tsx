import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { layChiTietSach, layLinkAnhBia } from '../api';
import FormMuonSach from '../components/FormMuonSach';
import type { ChiTietSach } from '../types';
import biaTrong from '../assets/bia_trong.png';

export default function TrangChiTiet() {
  const { id } = useParams<{ id: string }>();
  const [sach, setSach] = useState<ChiTietSach | null>(null);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');

  useEffect(() => {
    if (!id) return;
    const boHuy = new AbortController();
    let daHuy = false;

    async function taiDuLieu(maSach: string) {
      setDangTai(true);
      setLoi('');
      try {
        const ketQua = await layChiTietSach(maSach, boHuy.signal);
        if (!daHuy) setSach(ketQua);
      } catch {
        if (!daHuy) setLoi('Không tải được thông tin cuốn sách này.');
      } finally {
        if (!daHuy) setDangTai(false);
      }
    }
    void taiDuLieu(id);

    return () => {
      daHuy = true;
      boHuy.abort();
    };
  }, [id]);

  const khungDieuHuong = (
    <Link to="/" className="mb-4 inline-block font-semibold text-chinh-dam underline">
      ← Quay lại danh sách
    </Link>
  );

  if (dangTai) {
    return (
      <div>
        {khungDieuHuong}
        <div aria-busy="true" className="h-96 animate-pulse rounded-xl bg-emerald-100" />
      </div>
    );
  }

  if (loi || !sach) {
    return (
      <div>
        {khungDieuHuong}
        <p className="py-10 text-center text-red-800">{loi || 'Không tìm thấy sách.'}</p>
      </div>
    );
  }

  const linkAnh = layLinkAnhBia(sach.maAnhBia, 'L');

  return (
    <article>
      {khungDieuHuong}
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
        <div className="mx-auto w-48 tablet:w-full">
  <img
    src={linkAnh ?? biaTrong}
    alt={linkAnh ? `Bìa sách ${sach.tieuDe}` : `Sách ${sach.tieuDe} chưa có ảnh bìa`}
    className="w-full rounded-xl shadow-md"
  />
</div>

        <div className="tablet:col-span-2">
          <h1 className="font-tieude text-3xl font-bold">{sach.tieuDe}</h1>
          <p className="mt-1 text-lg text-chinh-dam">{sach.tacGia}</p>
          <p className="mt-1 text-sm text-slate-600">
            {sach.namXuatBan && <>Xuất bản lần đầu: {sach.namXuatBan}</>}
            {sach.namXuatBan && sach.soTrang && ' · '}
            {sach.soTrang && <>Khoảng {sach.soTrang} trang</>}
          </p>

          <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed">
            {sach.moTa || 'Cuốn sách này chưa có mô tả.'}
          </p>

          {sach.chuDeCon.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Chủ đề">
              {sach.chuDeCon.map((c) => (
                <li key={c} className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-900">
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <FormMuonSach tenSach={sach.tieuDe} />
    </article>
  );
}
