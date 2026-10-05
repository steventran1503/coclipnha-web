# Nguồn ảnh chia sẻ (Open Graph)

`chia-se.html` là nguồn của `public/anh/chia-se.png` (1200×630). Dùng font của web
(`public/fonts/fonts.css`) nên dấu tiếng Việt ghép đúng. Mã QR trên thùng là hình
vẽ cách điệu, cố ý KHÔNG quét được.

Xuất lại sau khi sửa chữ (Chrome headless, chạy trong thư mục này):

    chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot=../public/anh/chia-se.png chia-se.html

Thư mục này nằm ngoài `src/` và `public/` nên KHÔNG đi vào bản build.
