import { useState } from 'react';
import type { FormEvent } from 'react';
import { useThongBao } from '../context/ThongBao';
import { validateEmail } from '../utils';

interface DuLieuForm {
  hoTen: string;
  email: string;
  soDienThoai: string;
  ngayMuon: string;
  soNgayMuon: string;
  hinhThuc: 'tai-thu-vien' | 'giao-tan-noi';
  diaChi: string;
  dongY: boolean;
}

type DanhSachLoi = Partial<Record<keyof DuLieuForm, string>>;

const TEN_CAC_BUOC = ['Người mượn', 'Thông tin mượn', 'Xác nhận'];

function layNgayHomNay(): string {
  const bayGio = new Date();
  const thang = String(bayGio.getMonth() + 1).padStart(2, '0');
  const ngay = String(bayGio.getDate()).padStart(2, '0');
  return `${bayGio.getFullYear()}-${thang}-${ngay}`;
}

function kiemTraBuoc(buoc: number, f: DuLieuForm): DanhSachLoi {
  const loi: DanhSachLoi = {};
  if (buoc === 0) {
    if (f.hoTen.trim().length < 2) loi.hoTen = 'Họ tên cần ít nhất 2 ký tự';
    if (!validateEmail(f.email)) loi.email = 'Email chưa đúng định dạng, ví dụ ten@example.com';
    if (!/^(0|\+84)\d{9}$/.test(f.soDienThoai.trim())) loi.soDienThoai = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
  }
  if (buoc === 1) {
    if (!f.ngayMuon) loi.ngayMuon = 'Hãy chọn ngày mượn';
    else if (f.ngayMuon < layNgayHomNay()) loi.ngayMuon = 'Ngày mượn không được ở quá khứ';
    const soNgay = Number(f.soNgayMuon);
    if (!Number.isInteger(soNgay) || soNgay < 1 || soNgay > 30) loi.soNgayMuon = 'Số ngày mượn từ 1 đến 30';
    if (f.hinhThuc === 'giao-tan-noi' && f.diaChi.trim().length < 5) loi.diaChi = 'Hãy nhập địa chỉ nhận sách';
  }
  if (buoc === 2) {
    if (!f.dongY) loi.dongY = 'Bạn cần đồng ý nội quy mượn sách';
  }
  return loi;
}

const FORM_BAN_DAU: DuLieuForm = {
  hoTen: '',
  email: '',
  soDienThoai: '',
  ngayMuon: layNgayHomNay(),
  soNgayMuon: '14',
  hinhThuc: 'tai-thu-vien',
  diaChi: '',
  dongY: false,
};

const LOP_O_NHAP = 'mt-1 w-full rounded-lg border border-slate-400 bg-white px-3 py-2';

function ThongBaoLoi({ id, noiDung }: { id: string; noiDung?: string }) {
  if (!noiDung) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-800">
      {noiDung}
    </p>
  );
}

export default function FormMuonSach({ tenSach }: { tenSach: string }) {
  const [buoc, setBuoc] = useState(0);
  const [form, setForm] = useState<DuLieuForm>(FORM_BAN_DAU);
  const [loi, setLoi] = useState<DanhSachLoi>({});
  const { themThongBao } = useThongBao();

  function doiGiaTri<K extends keyof DuLieuForm>(truong: K, giaTri: DuLieuForm[K]) {
    setForm((cu) => ({ ...cu, [truong]: giaTri }) as DuLieuForm);
    setLoi((cu) => {
      const moi = { ...cu };
      delete moi[truong];
      return moi;
    });
  }

  function sangBuocTiep() {
    const ketQua = kiemTraBuoc(buoc, form);
    setLoi(ketQua);
    if (Object.keys(ketQua).length > 0) {
      themThongBao('Vui lòng sửa các ô báo lỗi', 'loi');
      return;
    }
    setBuoc((cu) => cu + 1);
  }

  function guiForm(e: FormEvent) {
    e.preventDefault();
    if (buoc < 2) {
      sangBuocTiep();
      return;
    }
    const ketQua = kiemTraBuoc(2, form);
    setLoi(ketQua);
    if (Object.keys(ketQua).length > 0) {
      themThongBao('Vui lòng đồng ý nội quy để tiếp tục', 'loi');
      return;
    }
    themThongBao(`Đã đăng ký mượn "${tenSach}" thành công!`, 'thanhCong');
    setForm(FORM_BAN_DAU);
    setBuoc(0);
  }

  return (
    <section id="khu-muon-sach" aria-labelledby="tieu-de-muon-sach" className="mt-10 rounded-xl bg-white p-4 tablet:p-6 shadow-sm ring-1 ring-emerald-100">
      <h2 id="tieu-de-muon-sach" className="font-tieude text-2xl font-bold text-chinh-dam">
        Đăng ký mượn sách
      </h2>

      <ol className="mt-4 flex gap-2" aria-label="Các bước">
        {TEN_CAC_BUOC.map((ten, i) => (
          <li
            key={ten}
            aria-current={i === buoc ? 'step' : undefined}
            className={`flex-1 rounded-lg px-2 py-2 text-center text-sm ${
              i === buoc
                ? 'bg-chinh-dam font-semibold text-white'
                : i < buoc
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            Bước {i + 1}
            <span className="hidden tablet:inline">: {ten}</span>
          </li>
        ))}
      </ol>

      <form onSubmit={guiForm} noValidate className="mt-5 grid grid-cols-1 gap-4 tablet:grid-cols-2">
        {buoc === 0 && (
          <>
            <div className="tablet:col-span-2">
              <label htmlFor="o-ho-ten" className="font-medium">Họ và tên</label>
              <input id="o-ho-ten" value={form.hoTen} autoComplete="name"
                aria-invalid={!!loi.hoTen} aria-describedby="loi-ho-ten"
                onChange={(e) => doiGiaTri('hoTen', e.target.value)} className={LOP_O_NHAP} />
              <ThongBaoLoi id="loi-ho-ten" noiDung={loi.hoTen} />
            </div>
            <div>
              <label htmlFor="o-email" className="font-medium">Email</label>
              <input id="o-email" type="email" value={form.email} autoComplete="email"
                aria-invalid={!!loi.email} aria-describedby="loi-email"
                onChange={(e) => doiGiaTri('email', e.target.value)} className={LOP_O_NHAP} />
              <ThongBaoLoi id="loi-email" noiDung={loi.email} />
            </div>
            <div>
              <label htmlFor="o-so-dien-thoai" className="font-medium">Số điện thoại</label>
              <input id="o-so-dien-thoai" type="tel" value={form.soDienThoai} autoComplete="tel"
                aria-invalid={!!loi.soDienThoai} aria-describedby="loi-so-dien-thoai"
                onChange={(e) => doiGiaTri('soDienThoai', e.target.value)} className={LOP_O_NHAP} />
              <ThongBaoLoi id="loi-so-dien-thoai" noiDung={loi.soDienThoai} />
            </div>
          </>
        )}

        {buoc === 1 && (
          <>
            <div>
              <label htmlFor="o-ngay-muon" className="font-medium">Ngày mượn</label>
              <input id="o-ngay-muon" type="date" value={form.ngayMuon} min={layNgayHomNay()}
                aria-invalid={!!loi.ngayMuon} aria-describedby="loi-ngay-muon"
                onChange={(e) => doiGiaTri('ngayMuon', e.target.value)} className={LOP_O_NHAP} />
              <ThongBaoLoi id="loi-ngay-muon" noiDung={loi.ngayMuon} />
            </div>
            <div>
              <label htmlFor="o-so-ngay" className="font-medium">Số ngày mượn (1–30)</label>
              <input id="o-so-ngay" type="number" min={1} max={30} value={form.soNgayMuon}
                aria-invalid={!!loi.soNgayMuon} aria-describedby="loi-so-ngay"
                onChange={(e) => doiGiaTri('soNgayMuon', e.target.value)} className={LOP_O_NHAP} />
              <ThongBaoLoi id="loi-so-ngay" noiDung={loi.soNgayMuon} />
            </div>
            <div className="tablet:col-span-2">
              <label htmlFor="o-hinh-thuc" className="font-medium">Cách nhận sách</label>
              <select id="o-hinh-thuc" value={form.hinhThuc}
                onChange={(e) => doiGiaTri('hinhThuc', e.target.value as DuLieuForm['hinhThuc'])}
                className={LOP_O_NHAP}>
                <option value="tai-thu-vien">Nhận tại thư viện</option>
                <option value="giao-tan-noi">Giao tận nơi</option>
              </select>
            </div>
            {form.hinhThuc === 'giao-tan-noi' && (
              <div className="tablet:col-span-2">
                <label htmlFor="o-dia-chi" className="font-medium">Địa chỉ nhận sách</label>
                <input id="o-dia-chi" value={form.diaChi} autoComplete="street-address"
                  aria-invalid={!!loi.diaChi} aria-describedby="loi-dia-chi"
                  onChange={(e) => doiGiaTri('diaChi', e.target.value)} className={LOP_O_NHAP} />
                <ThongBaoLoi id="loi-dia-chi" noiDung={loi.diaChi} />
              </div>
            )}
          </>
        )}

        {buoc === 2 && (
          <div className="tablet:col-span-2">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg bg-emerald-50 p-4">
              <dt className="font-medium">Sách</dt><dd>{tenSach}</dd>
              <dt className="font-medium">Người mượn</dt><dd>{form.hoTen}</dd>
              <dt className="font-medium">Email</dt><dd>{form.email}</dd>
              <dt className="font-medium">Điện thoại</dt><dd>{form.soDienThoai}</dd>
              <dt className="font-medium">Ngày mượn</dt><dd>{form.ngayMuon} ({form.soNgayMuon} ngày)</dd>
              <dt className="font-medium">Cách nhận</dt>
              <dd>{form.hinhThuc === 'tai-thu-vien' ? 'Nhận tại thư viện' : `Giao tới: ${form.diaChi}`}</dd>
            </dl>
            <label htmlFor="o-dong-y" className="mt-4 flex items-start gap-2">
              <input id="o-dong-y" type="checkbox" checked={form.dongY}
                aria-describedby="loi-dong-y"
                onChange={(e) => doiGiaTri('dongY', e.target.checked)} className="mt-1 h-4 w-4" />
              <span>Tôi đồng ý trả sách đúng hạn và giữ gìn sách cẩn thận.</span>
            </label>
            <ThongBaoLoi id="loi-dong-y" noiDung={loi.dongY} />
          </div>
        )}

        <div className="flex justify-between gap-3 tablet:col-span-2">
          <button type="button" disabled={buoc === 0} onClick={() => setBuoc((cu) => cu - 1)}
            className="rounded-lg px-4 py-2 font-medium ring-1 ring-slate-400 disabled:opacity-40">
            Quay lại
          </button>
          {buoc < 2 ? (
            <button type="button" onClick={sangBuocTiep}
              className="rounded-lg bg-chinh-dam px-5 py-2 font-semibold text-white hover:bg-emerald-900">
              Tiếp tục
            </button>
          ) : (
            <button type="submit"
              className="rounded-lg bg-chinh-dam px-5 py-2 font-semibold text-white hover:bg-emerald-900">
              Gửi đăng ký
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
