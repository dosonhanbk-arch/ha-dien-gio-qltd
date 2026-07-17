// Cấu hình kết nối AI Copilot tới Cloud Function riêng của bạn.
// Sau khi deploy Cloud Function xong, dán "Trigger URL" vào bên dưới rồi upload đè file này lên EdgeOne.
// (Nếu chưa dán URL thật, AI Copilot vẫn hoạt động khi xem trong môi trường xem trước của nền tảng thiết kế.)
window.AI_BACKEND_CONFIG = {
  url: 'PASTE_CLOUD_FUNCTION_URL_HERE',
  secret: 'bVLx4Phqtqd4sQEFJpu3YR9eoKWmCz3X'
};
