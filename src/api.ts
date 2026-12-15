import type { ChiTietSach, Sach } from './types';

const GOC_API = 'https://openlibrary.org';
const CAC_TRUONG = 'key,title,author_name,first_publish_year,cover_i,subject,number_of_pages_median';

interface TaiLieuTimKiem {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  number_of_pages_median?: number;
}

interface PhanHoiTimKiem {
  docs: TaiLieuTimKiem[];
}

interface PhanHoiTacPham {
  title?: string;
  description?: string | { value: string };
  subjects?: string[];
}

function chuyenSach(tl: TaiLieuTimKiem): Sach {
  return {
    id: tl.key.replace('/works/', ''),
    tieuDe: tl.title,
    tacGia: tl.author_name?.[0] ?? 'Chưa rõ tác giả',
    namXuatBan: tl.first_publish_year ?? null,
    maAnhBia: tl.cover_i ?? null,
  };
}

export function layLinkAnhBia(maAnhBia: number | null, kichCo: 'M' | 'L' = 'M'): string | null {
  return maAnhBia ? `https://covers.openlibrary.org/b/id/${maAnhBia}-${kichCo}.jpg` : null;
}

export async function timSach(tuKhoa: string, chuDe: string, tinHieu: AbortSignal): Promise<Sach[]> {
  let truyVan = tuKhoa.trim();
  if (chuDe) truyVan = truyVan ? `${truyVan} subject:${chuDe}` : `subject:${chuDe}`;
  if (!truyVan) truyVan = 'book';

  const thamSo = new URLSearchParams({ q: truyVan, limit: '24', fields: CAC_TRUONG });
  const phanHoi = await fetch(`${GOC_API}/search.json?${thamSo.toString()}`, { signal: tinHieu });
  if (!phanHoi.ok) throw new Error('Không tải được danh sách sách');
  const duLieu = (await phanHoi.json()) as PhanHoiTimKiem;
  return duLieu.docs.map(chuyenSach);
}

export async function layChiTietSach(id: string, tinHieu: AbortSignal): Promise<ChiTietSach> {
  const thamSo = new URLSearchParams({ q: `key:/works/${id}`, fields: CAC_TRUONG });
  const [phanHoiTimKiem, phanHoiTacPham] = await Promise.all([
    fetch(`${GOC_API}/search.json?${thamSo.toString()}`, { signal: tinHieu }),
    fetch(`${GOC_API}/works/${id}.json`, { signal: tinHieu }),
  ]);
  if (!phanHoiTacPham.ok) throw new Error('Không tìm thấy cuốn sách này');

  const tacPham = (await phanHoiTacPham.json()) as PhanHoiTacPham;
  const timKiem = phanHoiTimKiem.ok ? ((await phanHoiTimKiem.json()) as PhanHoiTimKiem) : { docs: [] };
  const tl = timKiem.docs[0];

  const moTaGoc = tacPham.description;
  const moTa = typeof moTaGoc === 'string' ? moTaGoc : moTaGoc?.value ?? '';

  return {
    id,
    tieuDe: tl?.title ?? tacPham.title ?? 'Chưa có tiêu đề',
    tacGia: tl?.author_name?.[0] ?? 'Chưa rõ tác giả',
    namXuatBan: tl?.first_publish_year ?? null,
    maAnhBia: tl?.cover_i ?? null,
    moTa,
    chuDeCon: (tacPham.subjects ?? tl?.subject ?? []).slice(0, 8),
    soTrang: tl?.number_of_pages_median ?? null,
  };
}
