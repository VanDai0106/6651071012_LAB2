export function formatCurrency(amount: number, currency: string = 'VND'): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency }).format(amount);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function debounce<T extends (...args: never[]) => void>(fn: T, delay: number): T {
  let boHenGio: ReturnType<typeof setTimeout> | undefined;
  const hamTre = (...args: Parameters<T>): void => {
    clearTimeout(boHenGio);
    boHenGio = setTimeout(() => fn(...args), delay);
  };
  return hamTre as unknown as T;
}
