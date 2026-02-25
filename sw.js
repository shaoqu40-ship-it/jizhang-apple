const CACHE_NAME = "ledger-v1";
// 缓存你需要离线使用的资源
const ASSETS_TO_CACHE = [
  "./index.html",
  "./manifest.json",
  "https://cdn.tailwindcss.com",
  "https://unpkg.com/react@18/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js",
  "https://unpkg.com/@babel/standalone/babel.min.js",
  "https://cdn.sheetjs.com/xlsx-0.20.0/package/dist/xlsx.full.min.js",
];

// 安装阶段：缓存资源
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)),
  );
});

// 激活阶段：清理旧缓存
self.addEventListener("activate", (event) => {
  console.log("Service Worker 激活成功");
});

// 策略：优先从缓存读取，失败后再请求网络
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});
