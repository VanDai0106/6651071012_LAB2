export interface Sach {
  id: string;
  tieuDe: string;
  tacGia: string;
  namXuatBan: number | null;
  maAnhBia: number | null;
}

export interface ChiTietSach extends Sach {
  moTa: string;
  chuDeCon: string[];
  soTrang: number | null;
}

export type LoaiThongBao = 'thanhCong' | 'loi' | 'thongTin';
