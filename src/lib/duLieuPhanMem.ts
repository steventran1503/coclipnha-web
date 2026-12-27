import { duongDan } from "./duongDan";
import { ANH_APP_DANG_GHI } from "./video";

/**
 * Link tải bộ cài + dữ liệu có cấu trúc (schema.org) mô tả PHẦN MỀM và TỔ CHỨC.
 *
 * ĐỂ MỘT CHỖ (27/12/2026) vì trang chủ, trang Tải về và mọi bài viết cùng khai.
 * Trước đây mỗi nơi gõ một bản nên lệch nhau: trang Tải về ghi
 * "MultimediaApplication", bài viết ghi "BusinessApplication". Các trang cùng
 * trỏ một `@id` để Google và trợ lý AI hiểu đó là CÙNG một phần mềm.
 */

// T030/FR-016 — nút tải trỏ `…/releases/latest/download/…` nên LUÔN là bản
// mới nhất: phát hành bản sau chỉ cần tải file lên GitHub Releases, KHÔNG
// phải sửa dòng này.
//
// ĐIỀN THẬT 30/07/2026 — bản 2.2.0 đã nghiệm thu máy sạch. Đã thử tải qua
// đường này và đối chiếu SHA-256 khớp bản build trên máy.
//
// ⚠️ Tên file trên Releases PHẢI luôn là `CoClipNha-Setup.exe` (KHÔNG mang số
// phiên bản). Tải lên với tên có số là đường `latest/download` trả 404 và nút
// tải chết mà không ai hay — trang vẫn hiện nút xanh bình thường.
// ⚠️ Bản phát hành trên GitHub KHÔNG được tích "pre-release": đường
// `latest` bỏ qua bản pre-release.
//
// Đặt lại `null` là nút tự về trạng thái "sắp có" CÓ NGHĨA (không phải nút
// chết) — dùng khi cần tạm rút bản tải về.
export const LINK_TAI: string | null =
  "https://github.com/steventran1503/coclipnha-web/releases/latest/download/CoClipNha-Setup.exe";

/** Tổ chức đứng tên web — bản gọn, dùng làm tác giả/nhà phát hành. */
export function toChuc(site: URL | undefined) {
  const goc = new URL("/", site).href;
  return {
    "@type": "Organization",
    "@id": `${goc}#to-chuc`,
    name: "CoClipNha",
    url: goc,
    logo: new URL(duongDan("apple-touch-icon.png"), site).href,
  };
}

/**
 * Khai đúng những gì có thật: phần mềm chạy Windows 10/11, giá 0 đồng, tiếng
 * Việt.
 *
 * KHÔNG khai `aggregateRating` hay `review`: chưa có đánh giá khách hàng thật
 * nào (FR-019). Khai sao giả là lý do Google phạt tay, mà cũng đi ngược đúng
 * thứ cả web này đang bán — chữ tin.
 *
 * `downloadUrl` chỉ khai khi đã có link tải thật; khai một đường dẫn không
 * tồn tại thì Google báo lỗi dữ liệu có cấu trúc.
 */
export function phanMem(site: URL | undefined) {
  const goc = new URL("/", site).href;
  return {
    "@type": "SoftwareApplication",
    "@id": `${goc}#phan-mem`,
    name: "CoClipNha",
    url: goc,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows 10, Windows 11",
    inLanguage: "vi-VN",
    description:
      "Phần mềm ghi hình đóng gói cho shop bán hàng online: quét mã vận đơn là tự động quay, video mang tên mã đơn, đóng sẵn mã và giờ lên hình để làm bằng chứng chống tráo hàng.",
    screenshot: new URL(duongDan(ANH_APP_DANG_GHI), site).href,
    offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
    publisher: { "@id": `${goc}#to-chuc` },
    ...(LINK_TAI ? { downloadUrl: LINK_TAI } : {}),
  };
}
