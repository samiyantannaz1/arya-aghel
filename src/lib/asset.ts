const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// مسیر فایل‌های پوشه public را با basePath (برای GitHub Pages) می‌سازد.
export const asset = (path: string) => `${BASE}${path}`;
