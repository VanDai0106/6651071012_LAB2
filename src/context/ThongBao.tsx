import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { LoaiThongBao } from '../types';

interface MucThongBao {
  id: number;
  noiDung: string;
  loai: LoaiThongBao;
}

interface GiaTriThongBao {
  themThongBao: (noiDung: string, loai?: LoaiThongBao) => void;
}

const NguCanhThongBao = createContext<GiaTriThongBao | null>(null);

const MAU_THONG_BAO: Record<LoaiThongBao, string> = {
  thanhCong: 'bg-emerald-800 text-white',
  loi: 'bg-red-800 text-white',
  thongTin: 'bg-slate-800 text-white',
};

let boDemId = 0;

export function NhaCungCapThongBao({ children }: { children: ReactNode }) {
  const [danhSach, setDanhSach] = useState<MucThongBao[]>([]);

  const xoaThongBao = useCallback((id: number) => {
    setDanhSach((cu) => cu.filter((m) => m.id !== id));
  }, []);

  const themThongBao = useCallback(
    (noiDung: string, loai: LoaiThongBao = 'thongTin') => {
      const id = ++boDemId;
      setDanhSach((cu) => [...cu, { id, noiDung, loai }]);
      setTimeout(() => xoaThongBao(id), 3500);
    },
    [xoaThongBao],
  );

  const giaTri = useMemo(() => ({ themThongBao }), [themThongBao]);

  return (
    <NguCanhThongBao.Provider value={giaTri}>
      {children}
      <div
        id="khung-thong-bao"
        aria-live="polite"
        className="fixed bottom-4 right-4 left-4 tablet:left-auto z-50 flex flex-col gap-2 tablet:w-80"
      >
        {danhSach.map((m) => (
          <div
            key={m.id}
            role="status"
            className={`flex items-start justify-between gap-3 rounded-lg px-4 py-3 shadow-lg ${MAU_THONG_BAO[m.loai]}`}
          >
            <span>{m.noiDung}</span>
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={() => xoaThongBao(m.id)}
              className="text-lg leading-none"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </NguCanhThongBao.Provider>
  );
}

export function useThongBao(): GiaTriThongBao {
  const giaTri = useContext(NguCanhThongBao);
  if (!giaTri) throw new Error('useThongBao phải nằm trong NhaCungCapThongBao');
  return giaTri;
}
