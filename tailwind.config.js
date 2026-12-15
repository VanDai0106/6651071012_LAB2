/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Breakpoint tùy biến (thay thế hoàn toàn mặc định của Tailwind)
    // < 640px: mobile (mặc định) | 640–1024px: tablet | > 1024px: máy tính
    screens: {
      tablet: '640px',
      maytinh: '1025px',
    },
    extend: {
      colors: {
        // Màu chủ đạo C = 1 -> Emerald #059669
        chinh: {
          DEFAULT: '#059669',
          dam: '#047857', // dùng cho chữ/nút để đạt tương phản AA
          nhat: '#ECFDF5',
        },
      },
      fontFamily: {
        tieude: ['Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
