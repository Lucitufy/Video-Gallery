// Tambahkan base path ke link internal. Link luar (https://) dibiarkan.
export const url = (path: string) => path.startsWith("/") ? import.meta.env.BASE_URL.replace(/\/$/, "") + path : path;
