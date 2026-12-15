import { Link } from 'react-router-dom';
import type { Sach } from '../types';
import { layLinkAnhBia } from '../api';
import { truncateText } from '../utils';
import biaTrong from '../assets/bia_trong.png';

export default function TheSach({ sach }: { sach: Sach }) {
  const linkAnh = layLinkAnhBia(sach.maAnhBia);
  return (
    <Link
      to={`/item/${sach.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-emerald-100 transition hover:shadow-md"
    >
      <div className="aspect-[2/3] w-full bg-emerald-100">
  <img
    src={linkAnh ?? biaTrong}
    alt={linkAnh ? `Bìa sách ${sach.tieuDe}` : `Sách ${sach.tieuDe} chưa có ảnh bìa`}
    loading="lazy"
    className="h-full w-full object-cover"
  />
</div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h2 className="font-tieude font-bold leading-snug group-hover:text-chinh-dam">
          {truncateText(sach.tieuDe, 50)}
        </h2>
        <p className="text-sm text-slate-600">{truncateText(sach.tacGia, 30)}</p>
        {sach.namXuatBan && <p className="mt-auto pt-1 text-xs text-slate-600">Xuất bản: {sach.namXuatBan}</p>}
      </div>
    </Link>
  );
}
