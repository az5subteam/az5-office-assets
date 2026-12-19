(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('marketing', {
    id: 'marketing',
    name: 'Marketing – Truyền thông – Thiết kế',
    orgName: 'CÔNG TY CỔ PHẦN TRUYỀN THÔNG & THƯƠNG HIỆU SÁNG TẠO NOVA',
    deptName: 'Phòng Marketing Tổng thể & Thiết kế Sáng tạo',
    docCode: 'Số: 412/KH-MKT',
    docDate: 'TP. Hồ Chí Minh, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bao_cao_hieu_qua_Digital_Ads_Q4_2026.xlsx', 'Phan_bo_ngan_sach_Facebook_Google_TikTok.xlsx', 'Tracking_ROAS_CPL_chien_dich_Tet_2027.xlsx', 'Ke_hoach_booking_KOL_KOC_T01_2027.xlsx', 'Tong_hop_traffic_va_chuyen_doi_Website.xlsx'],
      misa: ['Hach_toan_chi_phi_quang_cao_FB_GG_T12', 'Thanh_toan_hop_dong_Agency_san_xuat_TVC', 'Chi_phi_to_chuc_su_kien_ra_mat_SP', 'Du_toan_ngan_sach_truyen_thong_Q1_2027', 'Tam_ung_chi_phi_booking_KOL_Media'],
      autocad: ['Mat_bang_san_khau_su_kien_Launch_2027.dwg', 'Thiet_ke_booth_trien_lam_6x6m_final.dwg', 'So_do_bo_tri_studio_quay_chup_noi_bo.dwg', 'Ban_ve_ket_cau_khung_backdrop_LED_P3.dwg', 'Mat_bang_khu_vuc_trai_nghiem_Brand.dwg'],
      photoshop: ['Key_Visual_Chien_dich_Tet_2027_Final.psd', 'Banner_Facebook_Google_Display_Set_01.psd', 'Backdrop_Su_kien_Ra_mat_Thuong_hieu.psd', 'Poster_OOH_Billboard_Nguyen_Hue.psd', 'Template_Social_Post_Brand_Guideline.psd'],
      word: ['Ke_hoach_truyen_thong_chien_dich_2027.docx', 'Brand_Guidelines_Quy_chuan_Nhan_dien_v3.docx', 'Proposal_to_chuc_su_kien_Brand_Day.docx', 'Bao_cao_hieu_qua_Digital_Marketing_2026.docx', 'Creative_Brief_San_xuat_TVC_Tet_2027.docx'],
      powerpoint: ['Chien_luoc_Truyen_thong_Tong_the_2027.pptx', 'Bao_cao_Hieu_qua_Performance_Ads_Q4.pptx', 'Proposal_Su_kien_Ra_mat_San_pham_Moi.pptx', 'Brand_Audit_va_Dinh_vi_Thuong_hieu.pptx', 'Ke_hoach_Content_Social_Media_Q1_2027.pptx'],
      canva: ['Brand_Guidelines_Nova_2027_Deck', 'Social_Calendar_Content_Thang_01_2027', 'Infographic_Hieu_qua_TikTok_Facebook_Ads', 'Proposal_Su_kien_Launch_San_pham_Moi', 'Media_Kit_Gioi_thieu_Thuong_hieu'],
      gdocs: ['Ke_hoach_noi_dung_Always_On_Q1_2027', 'Kich_ban_TVC_va_Viral_Video_Tet_2027', 'Danh_sach_bao_chi_va_Thong_cao_PR', 'Checklist_van_hanh_Livestream_Mega_Sale', 'Tai_lieu_quy_chuan_giong_van_thuong_hieu'],
      gsheets: ['Lich_dang_bai_Social_Multi_Channel_T12', 'Theo_doi_KPI_Facebook_Google_TikTok_Ads', 'Danh_sach_120_KOL_KOC_va_Bao_gia', 'Ngan_sach_Media_Plan_Quy_I_2027', 'A_B_Testing_Creative_CTR_CVR'],
      gforms: ['Khao_sat_nhan_dien_thuong_hieu_khach_hang', 'Dang_ky_nhan_Media_Kit_va_Tai_tro', 'Thu_thap_Brief_thiet_ke_tu_cac_phong_ban', 'Danh_gia_hieu_qua_su_kien_Launch_2026', 'Dang_ky_tham_gia_Workshop_Sang_tao']
    },
    doc: {
      headerText: 'KẾ HOẠCH TRUYỀN THÔNG TỔNG THỂ & BÁO CÁO HIỆU QUẢ DIGITAL MARKETING 2026–2027',
      footerLeft: 'Lưu hành nội bộ — Phòng Marketing & Thiết kế Sáng tạo (Nova Creative)',
      coverTitle: 'KẾ HOẠCH TRUYỀN THÔNG CHIẾN DỊCH TỔNG THỂ 2027\nVÀ BÁO CÁO HIỆU QUẢ DIGITAL MARKETING (FB / GG / TIKTOK)',
      coverSubtitle: 'Tích hợp Đa kênh (IMC) • Tối ưu Chi phí Chuyển đổi (ROAS) • Bộ Quy chuẩn Brand Guidelines v3.0',
      coverMeta: [
        ['Đơn vị thực hiện:', 'Công ty Cổ phần Truyền thông & Thương hiệu Sáng tạo Nova'],
        ['Bộ phận chủ trì:', 'Phòng Marketing Tổng thể, Performance Ads & Creative Studio'],
        ['Phạm vi chiến dịch:', 'Toàn quốc — Tập trung 04 đô thị trọng điểm & Nền tảng Số'],
        ['Giám đốc Marketing:', 'Trần Thảo Vy — Marketing Director'],
        ['Ngày phát hành:', '17/12/2026 (Phiên bản trình duyệt ngân sách Quý I–IV/2027)']
      ],
      execSummary: [
        'Trong năm 2026, Phòng Marketing đã triển khai thành công 04 chiến dịch lớn và hệ thống truyền thông thường xuyên (Always-on), mang về 48,6 triệu lượt tiếp cận tự nhiên và trả phí, tạo ra 64.800 khách hàng tiềm năng chất lượng (MQL) với chi phí trên mỗi khách hàng (CPL) giảm 22,4% so với mục tiêu đầu năm.',
        'Kênh Performance Marketing đạt chỉ số hoàn vốn quảng cáo (ROAS) bình quân 4,85 lần trên toàn phễu Facebook Ads, Google Search/YouTube và TikTok Shop. Tài liệu này tổng hợp đầy đủ bài học dữ liệu từ năm 2026 làm nền tảng cho Kế hoạch IMC 2027, Proposal sự kiện ra mắt sản phẩm Quý I và Bộ quy chuẩn nhận diện Brand Guidelines mới.'
      ],
      chartTitle: 'Biểu đồ Tỷ suất Hoàn vốn Quảng cáo (ROAS) & Doanh thu đóng góp theo Kênh 2026',
      chartLabels: ['Google Ads', 'Facebook Ads', 'TikTok Shop', 'PR & KOL'],
      chartValues: [54, 46, 62, 38],
      chart2Title: 'Phân bổ ngân sách Truyền thông Tổng thể 2027 theo Kênh (%)',
      chart2Labels: ['Paid Media', 'KOL & PR', 'Sản xuất ND', 'Sự kiện', 'SEO/CRM'],
      chart2Values: [45, 20, 16, 12, 7],
      pages: [
        {
          id: 'mkt-p1', chapter: 'CHƯƠNG 1: BÁO CÁO HIỆU QUẢ DIGITAL MARKETING NĂM 2026', tocLabel: '1.1. Tổng quan chỉ số Reach, Traffic, Lead và ROAS đa kênh',
          heading: '1.1. Tổng quan chỉ số Reach, Traffic, Lead và ROAS đa kênh',
          paragraphs: [
            'Với tổng ngân sách thực chi 14,2 tỷ đồng trong năm 2026 (bằng 98,6% ngân sách được duyệt), hoạt động Digital Marketing đã đóng góp trực tiếp 38,4% tổng doanh thu đơn hàng mới toàn Công ty. Lưu lượng truy cập website chính thức đạt 3,42 triệu lượt phiên (tăng 44% so với năm 2025), trong đó nguồn tìm kiếm tự nhiên (SEO) chiếm 41%.',
            'Việc chuyển dịch cơ cấu ngân sách từ các định dạng ảnh tĩnh sang video ngắn (Reels/Shorts/TikTok) kể từ Quý II/2026 giúp tỷ lệ nhấp chuột (CTR) trung bình tăng từ 1,18% lên 2,34% và hạ giá thành mỗi lượt tương tác chất lượng xuống mức thấp kỷ lục.'
          ],
          table: {
            headers: ['Kênh Digital 2026', 'Ngân sách chi (Tỷ)', 'Số Lead / Đơn hàng', 'CPL / CPA TB', 'ROAS thực đạt'],
            rows: [
              ['Facebook & Instagram Ads', '5,40', '28.400 Lead', '190.100 ₫', '4,60x'],
              ['Google Search & Performance Max', '4,20', '19.650 Lead', '213.700 ₫', '5,42x'],
              ['TikTok Ads & TikTok Shop', '2,95', '12.400 Đơn', '237.900 ₫', '6,18x'],
              ['KOL/KOC & Báo chí PR', '1,65', '4.350 Lead', '379.300 ₫', '3,85x']
            ]
          }
        },
        {
          id: 'mkt-p2', tocLabel: '1.2. Phân tích hiệu quả Facebook Ads & Google Ads (Search / YouTube)',
          heading: '1.2. Phân tích hiệu quả Facebook Ads & Google Ads (Search / YouTube)',
          paragraphs: [
            'Trên nền tảng Meta (Facebook/Instagram), cấu trúc tài khoản quảng cáo áp dụng chiến dịch Advantage+ kết hợp thử nghiệm liên tục 12–15 biến thể nội dung (Creative Testing) mỗi tuần giúp duy trì tần suất hiển thị tối ưu dưới 2,4 lần và kéo chi phí mỗi khách hàng tiềm năng giảm 19%.',
            'Đối với Google Ads, việc tái cấu trúc bộ từ khóa theo ý định tìm kiếm mua hàng cao (High-intent Keywords) và đồng bộ dữ liệu chuyển đổi ngoại tuyến (Offline Conversion API) từ CRM giúp thuật toán đấu giá thông minh đạt ROAS 5,42 lần.'
          ],
          bullets: [
            'Định dạng Video UGC (Người dùng thật đánh giá) đạt tỷ lệ chuyển đổi cao gấp 2,1 lần banner thiết kế.',
            'Trang đích (Landing Page) tối ưu tốc độ tải dưới 1,8 giây giúp tỷ lệ hoàn thành biểu mẫu đạt 6,8%.',
            'Chiến dịch Remarketing giỏ hàng bỏ quên trên Google Display & Meta thu hồi được 18,4% đơn rơi.'
          ]
        },
        {
          id: 'mkt-p3', tocLabel: '1.3. Đột phá kênh TikTok Shop & Hệ sinh thái KOC/Livestream',
          heading: '1.3. Đột phá kênh TikTok Shop & Hệ sinh thái KOC/Livestream',
          paragraphs: [
            'Kênh TikTok Official và mạng lưới 120 KOC tiếp thị liên kết (Affiliate) là điểm sáng lớn nhất nửa cuối năm 2026, đóng góp 42% tổng lượng tiếp cận tự nhiên của thương hiệu ở nhóm khách hàng trẻ 22–38 tuổi. Phiên Mega Livestream ngày 11/11 và 12/12 ghi nhận doanh số 2,8 tỷ đồng chỉ trong 06 giờ phát sóng.',
            'Hệ thống kịch bản livestream được chuẩn hóa theo khung 15 phút lặp lại thông điệp cốt lõi, kết hợp mã giảm giá độc quyền theo khung giờ vàng giúp giữ chân người xem trung bình trên 04 phút 15 giây.'
          ],
          bullets: [
            'Tổng 185 video ngắn lên xu hướng đạt trên 100.000 lượt xem tự nhiên.',
            'Chi phí hoa hồng Affiliate kiểm soát ổn định ở mức 12% – 15% trên doanh thu giao thành công.',
            'Xây dựng thành công 02 Kênh TikTok chuyên gia nội bộ sở hữu trên 180.000 lượt theo dõi.'
          ]
        },
        {
          id: 'mkt-p4', chapter: 'CHƯƠNG 2: NGHIÊN CỨU HÀNH VI KHÁCH HÀNG & ĐỊNH VỊ THƯƠNG HIỆU', tocLabel: '2.1. Chân dung khách hàng mục tiêu & Điểm chạm quyết định mua',
          heading: '2.1. Chân dung khách hàng mục tiêu & Điểm chạm quyết định mua',
          paragraphs: [
            'Khảo sát trên 1.500 khách hàng đã mua hàng trong năm 2026 cho thấy hành trình tìm hiểu trước khi ra quyết định kéo dài trung bình 7–14 ngày với 5,8 điểm chạm đa kênh. Ba yếu tố ảnh hưởng lớn nhất tới quyết định chọn mua gồm đánh giá thực tế từ cộng đồng (64%), sự rõ ràng về chính sách bảo hành (58%) và trải nghiệm tư vấn nhanh qua Zalo/Messenger (51%).',
            'Phòng Marketing xác định hai nhóm chân dung trọng tâm trong năm 2027: Nhóm 1 là Quản lý mua sắm/Chủ doanh nghiệp SME (28–45 tuổi) ưu tiên hiệu quả ROI và độ bền; Nhóm 2 là Người tiêu dùng thành thị trẻ (23–35 tuổi) nhạy bén công nghệ và thẩm mỹ.'
          ],
          table: {
            headers: ['Phân khúc Khách hàng', 'Độ tuổi & Thu nhập', 'Kênh tiếp cận hiệu quả', 'Thông điệp chính'],
            rows: [
              ['Nhóm A: Doanh nghiệp SME & B2B', '28 – 45 tuổi / Quyết định chi', 'Google Search, LinkedIn, PR', 'Hiệu suất vượt trội, SLA 24h'],
              ['Nhóm B: Người dùng thành thị trẻ', '23 – 35 tuổi / 18–35 Tr/tháng', 'TikTok, Reels, KOC Review', 'Thiết kế tinh gọn, thông minh'],
              ['Nhóm C: Khách hàng tái mua & Nâng cấp', 'Đã dùng SP > 12 tháng', 'Zalo ZNS, Email, CSKH', 'Đặc quyền đổi cũ lấy mới']
            ]
          }
        },
        {
          id: 'mkt-p5', tocLabel: '2.2. Định vị thương hiệu và Thông điệp cốt lõi (Key Message 2027)',
          heading: '2.2. Định vị thương hiệu và Thông điệp cốt lõi (Key Message 2027)',
          paragraphs: [
            'Chiến lược thương hiệu năm 2027 chuyển dịch từ định vị "Nhà cung cấp thiết bị tin cậy" sang "Giải pháp thông minh đồng hành cùng hiệu suất vượt trội", thể hiện qua thông điệp chủ đạo xuyên suốt các chiến dịch: "Chuẩn mực Sáng tạo — Bứt phá Tương lai".',
            'Giọng văn thương hiệu (Brand Voice) được quy chuẩn theo 03 tính từ: Chuyên nghiệp nhưng Gần gũi — Rõ ràng, Dựa trên số liệu — Sẵn sàng Hỗ trợ, loại bỏ hoàn toàn các thuật ngữ phóng đại thiếu kiểm chứng.'
          ],
          quote: 'Brand Promise 2027: Mọi ấn phẩm truyền thông từ TVC đến bài viết mạng xã hội phải truyền tải một lợi ích cụ thể, đo lường được cho người sử dụng ngay trong 03 giây đầu tiên.'
        },
        {
          id: 'mkt-p6', tocLabel: '2.3. Tóm tắt Bộ Quy chuẩn Nhận diện Thương hiệu (Brand Guidelines v3)',
          heading: '2.3. Tóm tắt Bộ Quy chuẩn Nhận diện Thương hiệu (Brand Guidelines v3)',
          paragraphs: [
            'Phiên bản Brand Guidelines v3.0 cập nhật hệ thống lưới bố cục chuẩn cho ấn phẩm số (tỷ lệ 16:9, 1:1, 9:16), bảng màu thương hiệu mở rộng phù hợp hiển thị trên màn hình OLED và bộ font chữ Việt hóa đồng bộ (Montserrat cho tiêu đề và Be Vietnam Pro cho nội dung).',
            'Vùng an toàn (Clear Space) quanh logo tối thiểu bằng chiều cao chữ "N" trong biểu trưng; nghiêm cấm bóp méo tỷ lệ, tự ý đổi màu gradient hoặc đặt logo lên nền ảnh có độ tương phản thấp dưới 4,5:1.'
          ],
          table: {
            headers: ['Thành phần Nhận diện', 'Mã màu / Font chuẩn', 'Quy cách sử dụng bắt buộc'],
            rows: [
              ['Màu chủ đạo (Primary Indigo)', '#4F46E5 / RGB(79,70,229)', 'Tiêu đề chính, nút CTA, Backdrop sự kiện'],
              ['Màu nhấn năng lượng (Coral/Cyan)', '#06B6D4 / #F97316', 'Điểm nhấn số liệu, badge ưu đãi, biểu đồ'],
              ['Kiểu chữ Tiêu đề & Nội dung', 'Montserrat / Be Vietnam Pro', 'Đảm bảo hiển thị chuẩn dấu tiếng Việt'],
              ['Tỷ lệ khung hình Social Video', '9:16 (1080×1920) & 1:1', 'Chữ không đặt sát mép dưới 220px (TikTok UI)']
            ]
          }
        },
        {
          id: 'mkt-p7', chapter: 'CHƯƠNG 3: KẾ HOẠCH TRUYỀN THÔNG TỔNG THỂ (IMC PLAN 2027)', tocLabel: '3.1. Kiến trúc 04 Chiến dịch Chủ lực theo 4 Quý năm 2027',
          heading: '3.1. Kiến trúc 04 Chiến dịch Chủ lực theo 4 Quý năm 2027',
          hasSecondFigure: true,
          paragraphs: [
            'Kế hoạch IMC 2027 được thiết kế theo cấu trúc 04 làn sóng lớn gắn liền với chu kỳ kinh doanh: Q1 — Chiến dịch Tết & Khởi đầu Mới; Q2 — Ra mắt dòng sản phẩm Smart-X Pro; Q3 — Chiến dịch Cộng đồng & B2B Summit; Q4 — Mùa vàng Mua sắm Mega Sale cuối năm.',
            'Giữa các làn sóng lớn là hoạt động Always-on Content & Performance Ads liên tục nuôi dưỡng phễu tìm kiếm và tối ưu SEO tự nhiên nhằm tránh đứt gãy nhận diện thương hiệu.'
          ],
          table: {
            headers: ['Thời gian', 'Tên Chiến dịch IMC', 'Mục tiêu chính', 'Ngân sách dự kiến'],
            rows: [
              ['Q1/2027 (T1–T3)', 'Tết Gắn Kết — Khởi Đầu Bứt Phá', '15M Reach • 18.000 Lead', '4,20 tỷ VNĐ'],
              ['Q2/2027 (T4–T6)', 'Ra mắt Smart-X Pro Thế hệ mới', '22M Reach • 24.000 Lead', '5,60 tỷ VNĐ'],
              ['Q3/2027 (T7–T9)', 'B2B Tech Summit & Roadshow 6 Tỉnh', '12M Reach • 1.800 B2B SQL', '3,80 tỷ VNĐ'],
              ['Q4/2027 (T10–T12)', 'Mega Brand Day & Tri ân Cuối năm', '28M Reach • ROAS >= 5,5x', '6,40 tỷ VNĐ']
            ]
          }
        },
        {
          id: 'mkt-p8', tocLabel: '3.2. Chiến lược Nội dung Đa nền tảng (Content Pillars & Video)',
          heading: '3.2. Chiến lược Nội dung Đa nền tảng (Content Pillars & Video)',
          paragraphs: [
            'Hệ thống nội dung năm 2027 vận hành theo tỷ lệ 40% Giáo dục giá trị & Hướng dẫn sử dụng (How-to), 30% Câu chuyện khách hàng thực tế & Case Study (Social Proof), 20% Xu hướng sáng tạo giải trí (Viral/Reels) và 10% Thông tin bán hàng ưu đãi trực tiếp.',
            'Đội ngũ Creative Studio nội bộ đảm nhiệm sản xuất 80 video ngắn/tháng, 24 bài viết chuyên sâu chuẩn SEO và 04 bộ ảnh Key Visual chất lượng studio mỗi quý.'
          ],
          bullets: [
            'Chuỗi Podcast / Video ngắn "Chuyện Nghề 3 Phút" phát sóng định kỳ tối thứ Tư hàng tuần.',
            'Xây dựng thư viện 30 bài viết Case Study khách hàng doanh nghiệp thực tế có số liệu kiểm chứng.',
            'Tối ưu hóa toàn bộ bài viết Blog Website theo bộ từ khóa SEO dài (Long-tail) và tìm kiếm AI.'
          ]
        },
        {
          id: 'mkt-p9', tocLabel: '3.3. Chiến lược Booking KOL/KOC, Báo chí PR và Cộng đồng',
          heading: '3.3. Chiến lược Booking KOL/KOC, Báo chí PR và Cộng đồng',
          paragraphs: [
            'Hoạt động KOL/KOC được phân bổ theo mô hình Kim tự tháp: 03 Macro KOL tạo độ phủ tin cậy trong giai đoạn ra mắt sản phẩm mới, 25 chuyên gia ngành (Mid-tier Reviewer) phân tích sâu tính năng và 150 Micro KOC tạo mật độ đánh giá tự nhiên trên TikTok/Facebook.',
            'Song song, hợp tác truyền thông với các đầu báo kinh tế – công nghệ uy tín (VnExpress, CafeF, Dân Trí, GenK) trong 04 kỳ cao điểm để củng cố uy tín thương hiệu với nhóm khách hàng doanh nghiệp.'
          ],
          bullets: [
            'Áp dụng hợp đồng cam kết KPI lượt xem tối thiểu (CPV trần) và quyền sử dụng hình ảnh chạy Ads 06 tháng.',
            'Phát triển cộng đồng người dùng chính thức trên Facebook Group đạt mốc 50.000 thành viên.',
            'Theo dõi chỉ số cảm xúc thương hiệu (Social Listening Sentiment) giữ tỷ lệ tích cực trên 92%.'
          ]
        },
        {
          id: 'mkt-p10', chapter: 'CHƯƠNG 4: PROPOSAL TỔ CHỨC SỰ KIỆN RA MẮT SẢN PHẨM QUÝ I–II/2027', tocLabel: '4.1. Ý tưởng chủ đạo (Concept) & Trải nghiệm Khách mời',
          heading: '4.1. Ý tưởng chủ đạo (Concept) & Trải nghiệm Khách mời',
          paragraphs: [
            'Sự kiện "NOVA BRAND DAY & LAUNCHING SMART-X 2027" dự kiến tổ chức vào trung tuần tháng 04/2027 tại Trung tâm Hội nghị GEM Center (TP.HCM) với quy mô 450 khách mời trực tiếp (Đối tác NPP, Khách hàng B2B, Báo chí, KOL) và phát sóng Livestream đa nền tảng dự kiến thu hút 150.000 lượt xem trực tuyến.',
            'Không gian sự kiện thiết kế theo chủ đề "The Future Workspace" gồm 03 phân khu trải nghiệm tương tác thực tế: Đường hầm Ánh sáng Di sản, Sân khấu Màn hình LED cong 18m và Khu Trải nghiệm Demo Sản phẩm trực tiếp.'
          ],
          table: {
            headers: ['Hạng mục Sự kiện Brand Day', 'Quy mô / Thông số', 'Đơn vị thực hiện', 'Dự toán (Triệu ₫)'],
            rows: [
              ['Thuê địa điểm, Sân khấu & LED P2.5 cong', '450 khách • Sảnh Grand', 'GEM Center & Partner', '680'],
              ['Thiết kế Key Visual, Booth & Ấn phẩm', 'Trọn gói khu Demo & Check-in', 'Creative Studio & Thi công', '340'],
              ['Âm thanh, Ánh sáng, Đạo diễn & MC', 'Kịch bản 180 phút + Live', 'Agency Sự kiện', '420'],
              ['Quà tặng Door-gift, Teabreak & PR Báo chí', '450 bộ quà + 15 đầu báo', 'Phòng MKT & PR', '410']
            ]
          }
        },
        {
          id: 'mkt-p11', tocLabel: '4.2. Kịch bản chạy chương trình (Run-of-Show) & Kế hoạch Media',
          heading: '4.2. Kịch bản chạy chương trình (Run-of-Show) & Kế hoạch Media',
          paragraphs: [
            'Chương trình diễn ra từ 13:30 đến 17:30, mở đầu bằng tiết mục trình diễn ánh sáng tương tác 3D Mapping giới thiệu tầm nhìn 2027, tiếp nối phần thuyết trình ra mắt sản phẩm của Giám đốc Sản phẩm, tọa đàm cùng 03 đối tác tiêu biểu và nghi thức ký kết hợp tác chiến lược ngay trên sân khấu.',
            'Chiến dịch truyền thông sự kiện chia làm 03 giai đoạn: Teasing đếm ngược 14 ngày trước sự kiện, Phủ sóng trực tiếp (Real-time Coverage) trong ngày diễn ra và Khai thác tư liệu Video Highlight/Báo chí suốt 21 ngày hậu sự kiện.'
          ],
          bullets: [
            '13:30 – 14:15: Đón khách, check-in QR code thông minh và trải nghiệm tại 04 Booth Demo.',
            '14:15 – 15:30: Keynote phát biểu định hướng & Ra mắt chính thức Smart-X 2027.',
            '15:30 – 16:30: Panel Talk cùng Chuyên gia & Công bố chính sách ưu đãi đặt trước.',
            '16:30 – 17:30: Networking, Phỏng vấn báo chí và Bốc thăm may mắn.'
          ]
        },
        {
          id: 'mkt-p12', tocLabel: '4.3. Đo lường hiệu quả ROI sự kiện & Chăm sóc Lead sau sự kiện',
          heading: '4.3. Đo lường hiệu quả ROI sự kiện & Chăm sóc Lead sau sự kiện',
          paragraphs: [
            'Mỗi khách mời quét mã QR tại các khu trải nghiệm sẽ được đồng bộ trực tiếp vào hệ thống CRM kèm mức độ quan tâm từng dòng sản phẩm. Trong vòng 24 giờ sau khi sự kiện kết thúc, đội ngũ Sales B2B nhận danh sách phân loại nóng để gửi thư cảm ơn kèm tài liệu báo giá cá nhân hóa.',
            'Mục tiêu sự kiện mang lại tối thiểu 120 hợp đồng đặt trước (Pre-order) ngay trong tuần đầu tiên với tổng giá trị đơn hàng ước đạt 18 tỷ đồng, tương đương ROI trực tiếp từ sự kiện trên 9,5 lần.'
          ],
          quote: 'Sự kiện không kết thúc khi đèn sân khấu tắt — giá trị thực sự nằm ở chuỗi 14 ngày nuôi dưỡng và chuyển đổi dữ liệu khách tham dự sau sự kiện.'
        },
        {
          id: 'mkt-p13', chapter: 'CHƯƠNG 5: NGÂN SÁCH CHI TIẾT 2027 & CƠ CHẾ ĐO LƯỜNG KPI', tocLabel: '5.1. Dự toán ngân sách Marketing tổng thể 20 tỷ đồng năm 2027',
          heading: '5.1. Dự toán ngân sách Marketing tổng thể 20 tỷ đồng năm 2027',
          paragraphs: [
            'Tổng ngân sách Marketing đề xuất cho năm 2027 là 20,0 tỷ đồng (chiếm khoảng 2,6% mục tiêu doanh thu hợp nhất), tăng phù hợp với quy mô mở rộng thị trường mới và kế hoạch tung sản phẩm mới Smart-X Pro. Trong đó 45% phân bổ trực tiếp cho quảng cáo trả phí tạo chuyển đổi.',
            'Mọi khoản chi quảng cáo đều áp dụng cơ chế giải ngân linh hoạt theo hiệu suất thực tế: các chiến dịch không đạt ngưỡng ROAS tối thiểu 3,5 lần sau 07 ngày tối ưu sẽ được tạm dừng để điều chuyển ngân sách sang kênh hiệu quả hơn.'
          ],
          table: {
            headers: ['Nhóm Ngân sách MKT 2027', 'Ngân sách (Tỷ ₫)', 'Tỷ trọng (%)', 'KPI Đầu ra cam kết'],
            rows: [
              ['Paid Media (FB, GG, TikTok Ads)', '9,00', '45,0%', '75.000 Lead • ROAS >= 5,0x'],
              ['KOL/KOC, Báo chí PR & Cộng đồng', '4,00', '20,0%', '22M Reach • 180 KOC active'],
              ['Sản xuất Nội dung, TVC & Thiết kế', '3,20', '16,0%', '960 Video • 12 Bộ KV chuẩn'],
              ['Sự kiện Launch, Roadshow & POSM', '2,40', '12,0%', '4 Sự kiện lớn • 600 POSM'],
              ['Công cụ MarTech, SEO & Dự phòng', '1,40', '7,0%', 'Traffic SEO +45% YoY']
            ]
          }
        },
        {
          id: 'mkt-p14', tocLabel: '5.2. Hệ thống Dashboard MarTech & Quy trình Kiểm soát Chi phí',
          heading: '5.2. Hệ thống Dashboard MarTech & Quy trình Kiểm soát Chi phí',
          paragraphs: [
            'Phòng Marketing duy trì báo cáo Dashboard thời gian thực kết nối dữ liệu từ Meta Ads, Google Ads, TikTok Seller, Google Analytics 4 và CRM bán hàng. Mỗi sáng thứ Ba, Ban Giám đốc nhận báo cáo tóm tắt chi phí thực chi, CPL theo kênh và doanh thu quy đổi.',
            'Toàn bộ hóa đơn đầu vào từ các nền tảng quảng cáo quốc tế (Meta, Google, TikTok) đã được chuẩn hóa đầy đủ hồ sơ khai nộp thuế nhà thầu nước ngoài và hạch toán hợp lệ vào chi phí bán hàng.'
          ],
          bullets: [
            'Theo dõi sát tỷ lệ chuyển đổi từ MQL (Marketing Qualified Lead) sang SQL (Sales Qualified Lead) >= 42%.',
            'Tổ chức họp đồng bộ Sales – Marketing (Smarketing Sync) định kỳ 02 tuần/lần.',
            'Kiểm soát chênh lệch thực chi hàng tháng so với dự toán không vượt quá ±5%.'
          ]
        },
        {
          id: 'mkt-p15', chapter: 'PHỤ LỤC KPI CHUYÊN MÔN & PHÊ DUYỆT', tocLabel: 'Phụ lục 1: Bảng chỉ tiêu KPI Chi tiết từng Bộ phận Marketing 2027',
          heading: 'Phụ lục 1: Bảng chỉ tiêu KPI Chi tiết từng Bộ phận Marketing 2027',
          paragraphs: [
            'Hệ thống KPI dưới đây được giao cụ thể tới từng trưởng nhóm chuyên môn (Performance, Content & Social, Trade & Event, Creative Design) để theo dõi hàng tháng và đánh giá thưởng quý.'
          ],
          table: {
            headers: ['Bộ phận chuyên môn', 'Chỉ tiêu KPI cốt lõi 2027', 'Mục tiêu định lượng', 'Chu kỳ đo'],
            rows: [
              ['Performance Ads Team', 'Tổng MQL & Chỉ số ROAS gộp', '75.000 Lead • ROAS >= 5,0x', 'Hàng tuần'],
              ['Content & SEO Team', 'Organic Traffic & Tỷ lệ chuyển đổi Blog', '2,2M Phiên SEO • CR >= 3,2%', 'Hàng tháng'],
              ['Social & TikTok Team', 'Lượt xem tự nhiên & Doanh thu Shop', '45M Views • 42 tỷ GMV', 'Hàng tháng'],
              ['Creative & Design Studio', 'Tỷ lệ đúng hẹn Brief & Điểm CTR Ads', 'SLA >= 96% • CTR >= 2,4%', 'Hàng tháng']
            ]
          }
        },
        {
          id: 'mkt-p16', tocLabel: 'Tài liệu tham khảo và Xác nhận phê duyệt Kế hoạch 2027',
          heading: 'Danh mục tài liệu tham khảo và Xác nhận phê duyệt Kế hoạch 2027',
          paragraphs: [
            'Kế hoạch Truyền thông Tổng thể 2027 được xây dựng trên cơ sở số liệu đo lường thực tế của năm 2026 kết hợp mục tiêu doanh thu của Khối Kinh doanh. Sau khi được phê duyệt, Phòng Marketing sẽ triển khai ngay gói sản xuất Key Visual Quý I.'
          ],
          bullets: [
            'Báo cáo Tổng kết Digital Marketing & Performance Ads năm 2026 — Nova Corp.',
            'Bộ Quy chuẩn Nhận diện Thương hiệu Nova Brand Guidelines phiên bản 3.0.',
            'Báo cáo Khảo sát Hành vi Khách hàng B2B & B2C khu vực Đô thị Việt Nam Q4/2026.',
            'Kế hoạch Kinh doanh & Mở rộng Đại lý Toàn quốc năm 2027.'
          ],
          table: {
            headers: ['Trưởng nhóm Performance', 'Giám đốc Sáng tạo', 'Giám đốc Marketing', 'Tổng Giám đốc'],
            rows: [
              ['(Đã lập số liệu Ads)', '(Đã duyệt Concept & KV)', '(Trình phê duyệt)', '(Ký duyệt ngân sách)'],
              ['Nguyễn Hải Đăng', 'Vũ Minh Châu', 'Trần Thảo Vy', 'Lê Hoàng Sơn']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Chi phí Quảng cáo & Doanh thu Quy đổi Đa kênh 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [4200, 4650, 5100, 5800, 6900, 7850],
        s2: [920, 980, 1060, 1180, 1360, 1480],
        s1Name: 'Doanh thu Ads',
        s2Name: 'Chi phí Media'
      },
      tabs: [
        {
          name: 'Digital_Ads_Q4',
          title: 'BÁO CÁO CHI TIẾT HIỆU QUẢ CHIẾN DỊCH FACEBOOK / GOOGLE / TIKTOK ADS Q4/2026',
          subtitle: 'Phòng Marketing Tổng thể • 320 nhóm quảng cáo & chiến dịch đang theo dõi ROAS/CPL • ĐVT: VNĐ',
          headers: ['Ngày BC', 'Mã CD', 'Nền tảng / Kênh', 'Tên chiến dịch / Nhóm quảng cáo', 'Số Lead', 'Chi phí / Lead', 'Ngân sách chi', 'DT quy đổi', 'Lợi nhuận gộp', 'Đánh giá'],
          codePrefix: 'MKT26-',
          rowCount: 320,
          entities: [
            'Facebook Ads — Lead Gen B2B', 'Facebook Reels — UGC Video', 'Instagram Carousel — Brand',
            'Google Search — Exact Match', 'Google Performance Max — Ecom', 'YouTube TrueView — In-Stream',
            'TikTok Shop — Video GMV Max', 'TikTok Live — Mega Sale', 'TikTok Spark Ads — KOC Review',
            'Zalo Ads — OA Form B2B', 'LinkedIn Sponsored — Decision Maker', 'PR Báo chí — CafeF / VnExpress'
          ],
          items: [
            { name: 'Chiến dịch Tết 2027 — Gói Early Bird', unit: 'Nhóm', basePrice: 185000, costRate: 0.22 },
            { name: 'Smart-X Pro — Tìm kiếm chuyển đổi cao', unit: 'Nhóm', basePrice: 210000, costRate: 0.19 },
            { name: 'Remarketing Giỏ hàng 14 ngày', unit: 'Nhóm', basePrice: 142000, costRate: 0.16 },
            { name: 'Video Review KOC — Thử nghiệm A/B Hook 3s', unit: 'Nhóm', basePrice: 165000, costRate: 0.21 },
            { name: 'Lookalike 1% Tệp Khách hàng VIP', unit: 'Nhóm', basePrice: 196000, costRate: 0.24 },
            { name: 'B2B Solution — Thu Lead Hội thảo Tỉnh', unit: 'Nhóm', basePrice: 265000, costRate: 0.26 },
            { name: 'Livestream Flash Sale Khung giờ vàng', unit: 'Phiên', basePrice: 154000, costRate: 0.18 },
            { name: 'Always-on Brand Awareness — Reach Tối đa', unit: 'Nhóm', basePrice: 118000, costRate: 0.29 }
          ],
          statuses: ['ROAS > 5x', 'Đang chạy tốt', 'Đang Scale', 'Tối ưu Creative', 'Hoàn thành']
        },
        {
          name: 'Media_Plan_2027',
          title: 'DỰ TOÁN MEDIA PLAN & PHÂN BỔ NGÂN SÁCH TRUYỀN THÔNG QUÝ I/2027',
          subtitle: 'Kế hoạch giải ngân chi tiết theo tuần, kênh và định dạng sản xuất',
          headers: ['Ngày dự kiến', 'Mã hạng mục', 'Đối tác / Nền tảng', 'Nội dung triển khai', 'SL', 'Đơn giá', 'Dự toán', 'Đã cam kết', 'Còn lại', 'Trạng thái'],
          codePrefix: 'MP27-',
          rowCount: 280,
          entities: [
            'Meta Platforms Ireland', 'Google Asia Pacific', 'TikTok Pte Ltd', 'Công ty Truyền thông VnExpress',
            'Kênh CafeF / Kenh14', 'Mạng lưới KOC MCN Việt', 'Agency Sản xuất TVC StudioX', 'Đơn vị Tổ chức Sự kiện GEM'
          ],
          items: [
            { name: 'Gói chạy quảng cáo Paid Social & Video Reels', unit: 'Tuần', basePrice: 45000000, costRate: 0.85 },
            { name: 'Ngân sách Google Search & YouTube Branding', unit: 'Tuần', basePrice: 38000000, costRate: 0.88 },
            { name: 'Booking bài PR & Banner Trang chủ báo điện tử', unit: 'Bài', basePrice: 24000000, costRate: 0.90 },
            { name: 'Sản xuất Video Viral & Bộ ảnh Key Visual', unit: 'Gói', basePrice: 32000000, costRate: 0.82 },
            { name: 'Phí hợp tác KOC Review & Phiên Mega Live', unit: 'KOC', basePrice: 12500000, costRate: 0.78 }
          ],
          statuses: ['Đã duyệt NS', 'Đang thương thảo', 'Chờ lên sóng', 'Sẵn sàng', 'Dự kiến']
        },
        {
          name: 'KOL_KOC_Tracking',
          title: 'DANH SÁCH THEO DÕI HIỆU QUẢ 260 KOL / KOC & AFFILIATE NĂM 2026',
          subtitle: 'Đo lường lượt xem, tỷ lệ nhấp giỏ hàng và doanh số Affiliate mang về',
          headers: ['Ngày lên bài', 'Mã KOC', 'Tên Kênh / Creator', 'Chủ đề nội dung & Nền tảng', 'Số Video', 'Booking Fee', 'Tổng chi phí', 'GMV Mang về', 'Hoa hồng', 'Hiệu quả'],
          codePrefix: 'KOC-',
          rowCount: 260,
          entities: [
            'Minh Tech Review', 'Gia Đình Sóc Nhỏ', 'Hải Đăng Business', 'Thảo Vy Daily',
            'Bếp Nhà An Nhiên', 'Quốc Bảo Setup', 'Linh Chi Office Tips', 'Tuấn Kiệt Gadgets',
            'Mẹ Bỉm Thông Thái', 'Hoàng Nam Khởi Nghiệp', 'Mai Phương Decor', 'Duy Anh Unbox'
          ],
          items: [
            { name: 'Video Review chi tiết + Gắn giỏ hàng TikTok Shop', unit: 'Video', basePrice: 8500000, costRate: 0.35 },
            { name: 'Chuỗi 3 Reels trải nghiệm thực tế tại văn phòng', unit: 'Gói', basePrice: 14000000, costRate: 0.32 },
            { name: 'Livestream đồng hành 2 giờ khung 20h–22h', unit: 'Phiên', basePrice: 18500000, costRate: 0.28 },
            { name: 'Bài viết chuyên sâu + Link tracking Facebook', unit: 'Bài', basePrice: 6200000, costRate: 0.40 }
          ],
          statuses: ['ROI Cao', 'Đã nghiệm thu', 'Đang gắn Ads', 'Chờ duyệt script', 'Tái ký']
        },
        {
          name: 'Content_KPI_2026',
          title: 'TỔNG HỢP LƯU LƯỢNG WEBSITE, SEO & CHUYỂN ĐỔI THEO TUẦN',
          subtitle: 'Theo dõi nguồn Organic Search, Direct và Social Referral',
          headers: ['Tuần BC', 'Mã trang', 'Nhóm Landing Page', 'Từ khóa / Chủ đề chính', 'Thứ hạng', 'Giá trị Lead', 'Traffic', 'Chi phí SX', 'Giá trị net', 'Trạng thái'],
          codePrefix: 'SEO-',
          rowCount: 60,
          entities: ['Trang Sản phẩm Smart-X', 'Blog Hướng dẫn Giải pháp', 'Landing Page Hội thảo B2B', 'Trang Bảng giá & So sánh', 'Trang Case Study'],
          items: [
            { name: 'Nhóm từ khóa chuyển đổi giải pháp doanh nghiệp', unit: 'Cụm', basePrice: 12000000, costRate: 0.30 },
            { name: 'Bài viết hướng dẫn kỹ thuật & đánh giá chuyên sâu', unit: 'Bài', basePrice: 8500000, costRate: 0.35 },
            { name: 'Landing Page thu Lead chiến dịch Tết 2027', unit: 'Trang', basePrice: 16000000, costRate: 0.25 }
          ],
          statuses: ['Top 1–3 Google', 'Top 5 Google', 'Tăng trưởng mạnh', 'Đang tối ưu', 'Ổn định']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN TRUYỀN THÔNG & THƯƠNG HIỆU NOVA',
      branch: 'THEO DÕI NGÂN SÁCH QUẢNG CÁO, AGENCY & SỰ KIỆN MKT',
      mst: '0316729405',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '38.450', cash: '620', bank: '37.830', receivable: '24.600', payable: '19.840',
        rev: '34.200', cost: '26.400', profit: '7.800', stock: '4.120',
        arTotal: '24.600', arOverdue: '1.850', arInTerm: '22.750', arPct: 8,
        apTotal: '19.840', apOverdue: '1.200', apInTerm: '18.640', apPct: 6,
        yearRev: '248.400', yearCost: '204.600', yearProfit: '43.800'
      },
      partners: [
        'Meta Platforms Ireland (Facebook Ads)', 'Google Asia Pacific Pte Ltd', 'TikTok Pte Ltd Singapore',
        'Báo Điện tử VnExpress', 'Công ty CP Admicro — CafeF', 'Studio Sản xuất Phim Ánh Sáng',
        'Trung tâm Hội nghị GEM Center', 'MCN Creator Network Việt Nam', 'Agency Sự kiện BlueSky',
        'Công ty In ấn Bao bì Minh Long', 'Đơn vị Thi công Booth Triển lãm 3D', 'Sở Văn hóa & Thể thao (Giấy phép)'
      ],
      descriptions: [
        { desc: 'Thanh toán hóa đơn nạp ngân sách Facebook Ads tháng', debit: '6417', credit: '1121', prefix: 'FB' },
        { desc: 'Thanh toán cước quảng cáo Google Search & YouTube', debit: '6417', credit: '1121', prefix: 'GG' },
        { desc: 'Nộp thuế nhà thầu nước ngoài (FCT) cho Meta & Google', debit: '3338', credit: '1121', prefix: 'FCT' },
        { desc: 'Thanh toán đợt 1 hợp đồng sản xuất TVC Tết 2027', debit: '242', credit: '331', prefix: 'TVC' },
        { desc: 'Chi phí booking bài PR báo chí & truyền thông số', debit: '6418', credit: '331', prefix: 'PR' },
        { desc: 'Chi thanh toán phí hợp tác KOC & hoa hồng Livestream', debit: '6411', credit: '1121', prefix: 'KOC' },
        { desc: 'Đặt cọc thuê địa điểm và sân khấu sự kiện Brand Day', debit: '331', credit: '1121', prefix: 'EV' },
        { desc: 'Chi in ấn POSM, Standee và ấn phẩm truyền thông', debit: '6413', credit: '1111', prefix: 'POSM' }
      ],
      inventoryItems: [
        { name: 'Bộ Standee cuốn nhôm cao cấp 80x200', qty: '120,00', val: '74,40', color: '#0068b7' },
        { name: 'Quầy Booth trải nghiệm di động nhôm', qty: '18,00', val: '198,00', color: '#14b8a6' },
        { name: 'Bộ quà tặng Media Gift Box 2027', qty: '450,00', val: '315,00', color: '#f97316' },
        { name: 'Backdrop khung mạng nhện sự kiện', qty: '12,00', val: '64,80', color: '#38bdf8' },
        { name: 'Catalogue & Brochure bộ nhận diện mới', qty: '3000,00', val: '96,00', color: '#8b5cf6' },
        { name: 'Thiết bị quay chụp & đèn Studio', qty: '14,00', val: '245,00', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'KẾ HOẠCH TRUYỀN THÔNG IMC 2027 & BÁO CÁO DIGITAL', subtitle: 'Phòng Marketing Tổng thể & Creative Studio • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Tổng kết hiệu quả Digital Marketing 2026: 64.800 Lead • ROAS 4,85x', 'Định vị thương hiệu mới 2027 & Brand Guidelines v3.0', 'Kiến trúc 04 Chiến dịch IMC trọng điểm & Proposal Brand Day', 'Ngân sách đề xuất: 20,0 tỷ đồng • Mục tiêu ROAS >= 5,0x'], chartTitle: 'TĂNG TRƯỞNG KHÁCH HÀNG TIỀM NĂNG (MQL)', chartBars: [{ label: '2024', val: 52 }, { label: '2025', val: 74 }, { label: '2026', val: 92 }, { label: 'KH 2027', val: 100 }], notes: 'Báo cáo tổng kết và trình duyệt kế hoạch truyền thông 2027.' },
      { title: '2. Cấu trúc Bài trình bày', subtitle: 'Từ phân tích dữ liệu quá khứ đến thực thi sáng tạo 2027', tag: 'MỤC LỤC', bullets: ['Phần 1: Báo cáo hiệu quả Digital Ads (Facebook, Google, TikTok)', 'Phần 2: Chân dung khách hàng mục tiêu & Brand Guidelines v3.0', 'Phần 3: Chiến dịch IMC 4 Quý & Proposal Sự kiện Brand Day', 'Phần 4: Ngân sách chi tiết 20 tỷ & KPI từng bộ phận'], chartTitle: 'TỶ LỆ HOÀN THÀNH KPI MKT 2026 (%)', chartBars: [{ label: 'Reach', val: 112 }, { label: 'Lead MQL', val: 108 }, { label: 'ROAS', val: 106 }, { label: 'Ngân sách', val: 98 }], notes: 'Đạt và vượt toàn bộ KPI trọng tâm với ngân sách tiết kiệm.' },
      { title: '3. Tổng quan Hiệu suất Digital Marketing 2026', subtitle: '48,6 triệu lượt tiếp cận — 64.800 MQL — CPL giảm 22,4%', tag: 'DIGITAL 2026', bullets: ['Tổng ngân sách thực chi: 14,2 tỷ (đóng góp 38,4% doanh thu mới)', 'Lưu lượng website tăng +44% đạt 3,42 triệu phiên/năm', 'Chuyển dịch sang Video ngắn giúp CTR tăng gấp đôi lên 2,34%', 'ROAS bình quân đa kênh đạt mức 4,85 lần'], chartTitle: 'ROAS THỰC ĐẠT THEO KÊNH 2026', chartBars: [{ label: 'TikTok', val: 100 }, { label: 'Google', val: 88 }, { label: 'Facebook', val: 75 }, { label: 'PR/KOL', val: 62 }], notes: 'TikTok Shop và Google Search có hiệu suất hoàn vốn cao nhất.' },
      { title: '4. Phân tích Chuyên sâu Facebook & Instagram Ads', subtitle: 'Chiến dịch Advantage+ & A/B Testing 15 Creative/tuần', tag: 'META ADS', bullets: ['Ngân sách 5,40 tỷ -> Mang về 28.400 Lead (CPL 190.100 ₫)', 'Video đánh giá thật từ khách hàng (UGC) hiệu quả gấp 2,1x ảnh tĩnh', 'Tối ưu tốc độ Landing Page <1,8s nâng tỷ lệ điền form lên 6,8%', 'Remarketing thu hồi thành công 18,4% khách hàng bỏ giữa chừng'], chartTitle: 'SO SÁNH CTR THEO ĐỊNH DẠNG QUẢNG CÁO (%)', chartBars: [{ label: 'Video UGC', val: 100 }, { label: 'Reels Studio', val: 84 }, { label: 'Carousel', val: 58 }, { label: 'Ảnh tĩnh', val: 46 }], notes: 'Video chân thực vượt trội về chi phí thu hút người dùng mới.' },
      { title: '5. Tối ưu Google Search, YouTube & SEO Tự nhiên', subtitle: 'ROAS Google đạt 5,42x — Nguồn SEO chiếm 41% tổng Traffic', tag: 'GOOGLE & SEO', bullets: ['Ngân sách Google 4,20 tỷ -> 19.650 Lead chất lượng cao', 'Đồng bộ dữ liệu chuyển đổi thực tế từ CRM lên Google Ads API', '180 từ khóa chuyển đổi chính đạt Top 1–5 trên trang tìm kiếm', 'Tối ưu nội dung trả lời chuẩn AI Search & Google Shopping'], chartTitle: 'TĂNG TRƯỞNG LƯỢT TRUY CẬP SEO (NGHÌN PHIÊN)', chartBars: [{ label: 'Q1', val: 58 }, { label: 'Q2', val: 72 }, { label: 'Q3', val: 86 }, { label: 'Q4', val: 100 }], notes: 'SEO giúp giảm sự phụ thuộc vào quảng cáo đấu thầu.' },
      { title: '6. Bùng nổ TikTok Shop, Affiliate KOC & Mega Livestream', subtitle: '120 KOC hoạt động thường xuyên — 2,8 tỷ/6h trong phiên 12/12', tag: 'TIKTOK', bullets: ['Đóng góp 42% lượng tiếp cận tự nhiên ở nhóm 22–38 tuổi', '185 video ngắn đạt mốc trên 100.000 lượt xem không chạy Ads', 'Hoa hồng Affiliate KOC tối ưu trong khung 12% – 15%', '02 kênh chuyên gia nội bộ đạt hơn 180.000 người theo dõi'], chartTitle: 'DOANH THU TIKTOK SHOP THEO QUÝ (TỶ ₫)', chartBars: [{ label: 'Q1', val: 38 }, { label: 'Q2', val: 56 }, { label: 'Q3', val: 78 }, { label: 'Q4', val: 100 }], notes: 'Kênh TikTok là động lực tăng trưởng mạnh nhất 2027.' },
      { title: '7. Chân dung Khách hàng Mục tiêu & Hành trình Đa chạm', subtitle: 'Trung bình 5,8 điểm chạm trong 7–14 ngày trước khi chốt mua', tag: 'INSIGHTS', bullets: ['64% khách hàng kiểm tra đánh giá thực tế trên mạng xã hội', '58% quan tâm rõ ràng về chính sách bảo hành & hậu mãi', 'Nhóm SME B2B tìm kiếm qua Google & tham khảo Case Study', 'Nhóm trẻ thành thị quyết định nhanh qua Reels/TikTok Livestream'], chartTitle: 'YẾU TỐ TÁC ĐỘNG QUYẾT ĐỊNH MUA (%)', chartBars: [{ label: 'Review thật', val: 100 }, { label: 'Bảo hành', val: 90 }, { label: 'Tư vấn nhanh', val: 80 }, { label: 'Ưu đãi giá', val: 72 }], notes: 'Phủ nội dung Social Proof là ưu tiên hàng đầu.' },
      { title: '8. Định vị Thương hiệu 2027 & Brand Guidelines v3.0', subtitle: '"Chuẩn mực Sáng tạo — Bứt phá Tương lai"', tag: 'THƯƠNG HIỆU', bullets: ['Đồng bộ bảng màu Primary Indigo & Accent Cyan/Coral', 'Chuẩn hóa bộ font tiếng Việt: Montserrat & Be Vietnam Pro', 'Quy định vùng an toàn hiển thị chữ cho video dọc 9:16', 'Bộ Template Canva/PS dùng chung toàn Công ty giảm 40% lỗi thiết kế'], chartTitle: 'MỨC ĐỘ NHẬN BIẾT THƯƠNG HIỆU TỰ NHIÊN (%)', chartBars: [{ label: '2024', val: 42 }, { label: '2025', val: 60 }, { label: '2026', val: 78 }, { label: 'KH 2027', val: 92 }], notes: 'Áp dụng Brand Guidelines v3 từ 01/01/2027.' },
      { title: '9. Tổng thể 04 Chiến dịch IMC Lớn năm 2027', subtitle: 'Nhịp truyền thông liên tục 12 tháng gắn kết chu kỳ bán hàng', tag: 'IMC PLAN', bullets: ['Q1: Tết Gắn Kết — Khởi Đầu Bứt Phá (Ngân sách 4,2 tỷ)', 'Q2: Ra mắt Smart-X Pro Thế hệ mới (Ngân sách 5,6 tỷ)', 'Q3: B2B Tech Summit & Roadshow 6 Tỉnh (Ngân sách 3,8 tỷ)', 'Q4: Mega Brand Day & Tri ân Cuối năm (Ngân sách 6,4 tỷ)'], chartTitle: 'PHÂN BỔ NGÂN SÁCH 4 CHIẾN DỊCH (TỶ ₫)', chartBars: [{ label: 'Q1 (4,2)', val: 66 }, { label: 'Q2 (5,6)', val: 88 }, { label: 'Q3 (3,8)', val: 60 }, { label: 'Q4 (6,4)', val: 100 }], notes: 'Q2 và Q4 tập trung 60% ngân sách cho tung SP mới và Mega Sale.' },
      { title: '10. Chiến lược Sản xuất Nội dung (40–30–20–10)', subtitle: '80 Video ngắn/tháng + 24 Bài SEO + 04 Bộ Key Visual Studio', tag: 'CONTENT', bullets: ['40% Giáo dục giá trị & Hướng dẫn ứng dụng thực tế', '30% Câu chuyện khách hàng thành công & Số liệu kiểm chứng', '20% Xu hướng sáng tạo nhanh bắt kịp văn hóa mạng xã hội', '10% Thông điệp bán hàng trực tiếp & Khuyến mãi giới hạn'], chartTitle: 'CƠ CẤU TRỤ CỘT NỘI DUNG (%)', chartBars: [{ label: 'Giáo dục', val: 100 }, { label: 'Case Study', val: 75 }, { label: 'Viral/Trend', val: 50 }, { label: 'Bán hàng', val: 25 }], notes: 'Hạn chế bài bán hàng khô khan gây tụt tương tác tự nhiên.' },
      { title: '11. Chiến lược PR Báo chí & Kim tự tháp KOL/KOC', subtitle: '3 Macro KOL + 25 Chuyên gia ngành + 150 Micro KOC', tag: 'KOL & PR', bullets: ['Macro KOL tạo tiếng vang phủ nhận diện trong 02 tuần Launch', 'Chuyên gia công nghệ thực hiện bài đánh giá chuyên sâu tăng uy tín', '150 Micro KOC tạo dòng nội dung chân thực đều đặn hàng tuần', 'Phủ tin bài trên VnExpress, CafeF, Dân Trí phục vụ tệp B2B'], chartTitle: 'PHÂN BỔ NGÂN SÁCH KOL THEO TẦNG (%)', chartBars: [{ label: 'Macro', val: 68 }, { label: 'Mid Expert', val: 92 }, { label: 'Micro KOC', val: 100 }, { label: 'Báo chí PR', val: 54 }], notes: 'Tối ưu CPV bằng hợp đồng cam kết ngưỡng view và quyền chạy Ads.' },
      { title: '12. Proposal Sự kiện: NOVA BRAND DAY & LAUNCHING 2027', subtitle: '450 Khách mời VIP trực tiếp + 150.000 Lượt xem Livestream', tag: 'PROPOSAL', bullets: ['Địa điểm dự kiến: GEM Center TP.HCM — Tháng 04/2027', 'Concept "The Future Workspace" với màn hình LED cong 18m', '04 Khu trải nghiệm tương tác Demo thực tế & Check-in QR CRM', 'Kịch bản 180 phút kết hợp 3D Mapping và Tọa đàm đối tác'], chartTitle: 'PHÂN BỔ CHI PHÍ SỰ KIỆN (1,85 TỶ ₫)', chartBars: [{ label: 'Địa điểm/LED', val: 100 }, { label: 'Sản xuất/AV', val: 62 }, { label: 'Quà/PR', val: 60 }, { label: 'KV/Booth', val: 50 }], notes: 'Dự kiến mang về 120 đơn đặt trước ngay trong tuần sự kiện.' },
      { title: '13. Kịch bản Truyền thông 3 Giai đoạn cho Sự kiện', subtitle: 'Before (14 ngày) — During (Real-time) — After (21 ngày)', tag: 'MEDIA EVENT', bullets: ['Before: Teaser 3D bí ẩn, thư mời điện tử VIP, đếm ngược KOL', 'During: Livestream đa nền tảng, phỏng vấn nhanh tại Booth Demo', 'After: Đồng bộ QR CRM chuyển Sales chốt đơn trong 24 giờ', 'Phát hành Video Highlight & bài tổng thuật trên 15 đầu báo'], chartTitle: 'KỲ VỌNG TỶ LỆ CHỐT ĐƠN HẬU SỰ KIỆN', chartBars: [{ label: 'Check-in', val: 100 }, { label: 'Demo Booth', val: 78 }, { label: 'Hỏi báo giá', val: 52 }, { label: 'Pre-order', val: 34 }], notes: 'Đảm bảo ROI sự kiện đạt tối thiểu 9,5 lần.' },
      { title: '14. Dự toán Ngân sách Tổng thể 20,0 Tỷ đồng năm 2027', subtitle: 'Chỉ chiếm 2,6% doanh thu mục tiêu — Kiểm soát chặt ROAS từng tuần', tag: 'NGÂN SÁCH', bullets: ['Paid Media (FB, GG, TikTok): 9,0 tỷ đồng (45%)', 'KOL/KOC, Báo chí PR & Cộng đồng: 4,0 tỷ đồng (20%)', 'Sản xuất Nội dung, TVC & Thiết kế: 3,2 tỷ đồng (16%)', 'Sự kiện Launch, POSM (2,4 tỷ) & MarTech/SEO (1,4 tỷ)'], chartTitle: 'TỶ TRỌNG NGÂN SÁCH MKT 2027 (%)', chartBars: [{ label: 'Paid Ads', val: 100 }, { label: 'KOL/PR', val: 45 }, { label: 'Sản xuất', val: 36 }, { label: 'Event/SEO', val: 42 }], notes: 'Cắt giảm ngay nhóm Ads có ROAS dưới 3,5x sau 7 ngày thử nghiệm.' },
      { title: '15. Kiến trúc Đo lường MarTech & Quy trình Smarketing', subtitle: 'Đồng bộ dữ liệu từ lượt nhấp chuột đầu tiên đến doanh thu thực', tag: 'MARTECH', bullets: ['Kết nối GA4 + Meta CAPI + Google Offline Conversion + CRM', 'Báo cáo hiệu suất tự động gửi Ban Giám đốc sáng thứ Ba hàng tuần', 'Họp đồng bộ Sales – Marketing mỗi 2 tuần rà soát chất lượng Lead', 'Giữ tỷ lệ MQL -> SQL trên 42% xuyên suốt cả 4 quý'], chartTitle: 'CHẤT LƯỢNG CHUYỂN ĐỔI MQL -> SQL (%)', chartBars: [{ label: 'Q1', val: 76 }, { label: 'Q2', val: 82 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 94 }], notes: 'Loại bỏ tranh cãi về chất lượng Lead giữa Sales và Marketing.' },
      { title: '16. Quản trị Rủi ro Truyền thông & An toàn Thương hiệu', subtitle: 'Giữ tỷ lệ cảm xúc tích cực >92% — Quy trình xử lý khủng hoảng 2h', tag: 'RỦI RO PR', bullets: ['Hệ thống Social Listening cảnh báo sớm bình luận tiêu cực 24/7', 'Bộ kịch bản phản hồi chuẩn cho 12 tình huống khiếu nại phổ biến', 'Kiểm duyệt kỹ bản quyền âm nhạc, font chữ và hình ảnh thương mại', 'Tuân thủ quy định thuế nhà thầu khi thanh toán nền tảng nước ngoài'], chartTitle: 'CHỈ SỐ CẢM XÚC THƯƠNG HIỆU (%)', chartBars: [{ label: 'Tích cực', val: 94 }, { label: 'Trung lập', val: 24 }, { label: 'Tiêu cực', val: 6 }, { label: 'Đã xử lý', val: 100 }], notes: 'Không để khủng hoảng nhỏ lan rộng quá 2 giờ làm việc.' },
      { title: '17. Lộ trình Triển khai Trọng tâm Quý I/2027', subtitle: 'Khởi động chiến dịch Tết & Chuẩn bị Creative Smart-X Pro', tag: 'QUÝ I/2027', bullets: ['02/01: Lên sóng chiến dịch Tết 2027 trên Meta, Google, TikTok', '15/01: Phát hành Bộ Brand Guidelines v3.0 và Template thiết kế', '01/02: Ký hợp đồng đặt địa điểm GEM Center & Key KOL Quý II', '15/03: Nghiệm thu chiến dịch Q1 & duyệt kịch bản TVC Smart-X'], chartTitle: 'MỤC TIÊU QUÝ I/2027 (CHIẾN DỊCH TẾT)', chartBars: [{ label: '15M Reach', val: 94 }, { label: '18K Lead', val: 92 }, { label: 'ROAS 5,2x', val: 96 }, { label: 'SEO +35%', val: 88 }], notes: 'Toàn bộ bộ tài liệu chiến dịch Q1 đã sẵn sàng bấm nút.' },
      { title: '18. Tổng kết & Xin Phê duyệt Ngân sách 2027', subtitle: 'Sáng tạo Dựa trên Dữ liệu — Tăng trưởng Bền vững Giá trị Thương hiệu', tag: 'TỔNG KẾT', bullets: ['Phòng Marketing cam kết mang về 75.000 Lead & ROAS gộp >= 5,0x', 'Xin phê duyệt ngân sách tổng 20,0 tỷ đồng và Proposal Brand Day Q2', 'Xin phê duyệt ban hành chính thức Brand Guidelines v3.0', 'Liên hệ: marketing@novamedia.vn • Creative Desk: ext. 204'], chartTitle: 'CAM KẾT KPI TỔNG HỢP NĂM 2027', chartBars: [{ label: '75K Lead', val: 98 }, { label: 'ROAS 5x', val: 95 }, { label: '77M Reach', val: 96 }, { label: 'Brand +18%', val: 92 }], notes: 'Cảm ơn Ban Lãnh đạo — Xin mời các ý kiến đóng góp.' }
    ],
    forms: {
      title: 'Khảo sát Nhận diện Thương hiệu, Trải nghiệm Nội dung & Yêu cầu Thiết kế 2027',
      description: 'Biểu mẫu thu thập phản hồi của Khách hàng & Đối tác về chiến dịch truyền thông, đồng thời tiếp nhận Brief thiết kế/ấn phẩm cho kế hoạch Quý I/2027.',
      responseCount: 218,
      mediaCaption: 'Hình minh họa: Quy trình Sản xuất Ấn phẩm & Triển khai Chiến dịch Digital Đa kênh',
      flowTitle: 'QUY TRÌNH TIẾP NHẬN BRIEF & SẢN XUẤT CHIẾN DỊCH MKT',
      flowSteps: [
        { title: '1. Nhận Brief', sub: 'Xác định mục tiêu & KPI' },
        { title: '2. Concept & Copy', sub: 'Chốt Key Visual chuẩn' },
        { title: '3. Lên sóng Ads', sub: 'A/B Test 15 biến thể' },
        { title: '4. Đo lường ROAS', sub: 'Tối ưu chuyển đổi CRM' }
      ],
      pieLabels: ['Ấn tượng thiết kế & Video (51,4%)', 'Nội dung dễ hiểu, hữu ích (29,8%)', 'Thấy quảng cáo thường xuyên (13,3%)', 'Ý kiến khác (5,5%)'],
      barLabels: ['Video ngắn hướng dẫn thực tế', 'Case Study số liệu khách hàng', 'Livestream ưu đãi trực tiếp', 'Infographic so sánh tính năng'],
      sections: [
        {
          title: 'Phần 1/4: Kênh Tiếp cận & Mức độ Nhận diện Thương hiệu',
          desc: 'Giúp Phòng Marketing đo lường kênh truyền thông nào chạm tới khách hàng hiệu quả nhất.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị biết đến thương hiệu của chúng tôi lần đầu qua kênh nào?', required: true, options: ['Facebook / Instagram (Bài viết hoặc Video Reels)', 'TikTok / YouTube Shorts / Livestream', 'Tìm kiếm trên Google hoặc đọc báo điện tử', 'Được đồng nghiệp / đối tác giới thiệu trực tiếp'] },
            { type: 'media', title: 'Câu 2. Đánh giá mức độ thuận tiện của quy trình phối hợp sản xuất nội dung & quảng cáo đa kênh', required: true, options: ['Rất chuyên nghiệp, thông điệp nhất quán', 'Khá tốt, cần tăng thêm các video demo thực tế', 'Cần rút ngắn thời gian phản hồi khi đặt câu hỏi dưới bài đăng'] },
            { type: 'checkbox', title: 'Câu 3. Anh/Chị thường theo dõi nội dung của chúng tôi trên những nền tảng nào?', options: ['Fanpage Facebook chính thức', 'Kênh TikTok & TikTok Shop', 'Website Blog & Tài liệu chuyên môn', 'Kênh YouTube Review giải pháp', 'Zalo OA Chăm sóc khách hàng'] },
            { type: 'radio', title: 'Câu 4. Yếu tố hình ảnh nào giúp Anh/Chị nhận ra ngay thương hiệu khi lướt mạng xã hội?', options: ['Màu sắc chủ đạo và bố cục thiết kế hiện đại', 'Logo và khẩu hiệu rõ ràng ở đầu video', 'Phong cách người dẫn chuyện gần gũi, dễ hiểu', 'Số liệu và bảng so sánh trực quan'] }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá Chất lượng Nội dung & Thiết kế Sáng tạo',
          desc: 'Đo lường tính hữu ích và thẩm mỹ của các ấn phẩm truyền thông đã phát hành.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ thu hút về mặt hình ảnh (Key Visual, Video, Banner) của thương hiệu?', lowLabel: '1 — Đơn điệu', highLabel: '5 — Rất ấn tượng', required: true },
            { type: 'scale', title: 'Câu 6. Nội dung bài viết và video có giải quyết đúng thắc mắc trước khi Anh/Chị mua hàng?', lowLabel: '1 — Chưa rõ ràng', highLabel: '5 — Rất thuyết phục', required: true },
            { type: 'grid', title: 'Câu 7. Đánh giá trải nghiệm trên từng điểm chạm truyền thông', rows: ['Tốc độ tải và bố cục Website / Landing Page', 'Chất lượng hình ảnh & âm thanh Video ngắn', 'Thông tin ưu đãi rõ ràng, không gây hiểu nhầm', 'Trải nghiệm tư vấn qua tin nhắn Fanpage/Zalo'], cols: ['Chưa tốt', 'Bình thường', 'Tốt', 'Rất tốt'], required: true },
            { type: 'radio', title: 'Câu 8. Thời lượng video giới thiệu sản phẩm nào khiến Anh/Chị xem trọn vẹn nhất?', options: ['Ngắn gọn 15 – 30 giây đi thẳng vào điểm nổi bật', 'Trung bình 45 – 90 giây có tình huống thực tế', 'Chuyên sâu 3 – 5 phút hướng dẫn chi tiết trên YouTube'] }
          ]
        },
        {
          title: 'Phần 3/4: Định hướng Chủ đề Nội dung & Sự kiện 2027',
          desc: 'Giúp Creative Studio ưu tiên sản xuất những chuyên đề được mong đợi nhất.',
          questions: [
            { type: 'checkbox', title: 'Câu 9. Dạng nội dung nào Anh/Chị muốn xem nhiều hơn trong năm 2027?', options: ['Mẹo sử dụng tối ưu hiệu suất hàng ngày', 'Phỏng vấn khách hàng doanh nghiệp thực tế', 'Livestream giải đáp trực tiếp cùng kỹ sư & tặng voucher', 'So sánh minh bạch giữa các phiên bản sản phẩm', 'Bản tin xu hướng công nghệ ngành mới nhất'] },
            { type: 'grid', title: 'Câu 10. Mức độ quan tâm tới các hoạt động tương tác thương hiệu năm 2027', rows: ['Sự kiện trải nghiệm sản phẩm Nova Brand Day', 'Workshop đào tạo kỹ năng thực hành trực tuyến', 'Chương trình khách hàng thân thiết tích điểm đổi quà', 'Mini-game sáng tạo trên TikTok/Fanpage'], cols: ['Không quan tâm', 'Có thể tham gia', 'Rất quan tâm', 'Chắc chắn tham gia'] },
            { type: 'scale', title: 'Câu 11. Mức độ tin cậy của Anh/Chị đối với các thông tin quảng cáo thương hiệu công bố?', lowLabel: '1 — Hoài nghi', highLabel: '5 — Rất tin cậy' }
          ]
        },
        {
          title: 'Phần 4/4: Đăng ký Nhận Tài liệu / Gửi Yêu cầu Thiết kế',
          desc: 'Dành cho khách hàng nhận tài liệu hoặc phòng ban nội bộ gửi yêu cầu truyền thông.',
          questions: [
            { type: 'radio', title: 'Câu 12. Anh/Chị có muốn nhận Bộ Catalogue & Bảng giá mới nhất Quý I/2027 qua Email/Zalo?', options: ['Có — Gửi ngay cho tôi bản PDF', 'Có — Tôi cần bộ Brand Guidelines để phối hợp đối tác', 'Không cần tại thời điểm này'] },
            { type: 'scale', title: 'Câu 13. Mức độ sẵn sàng chia sẻ video/bài viết hữu ích của thương hiệu cho bạn bè?', lowLabel: '1 — Ít khi', highLabel: '5 — Rất sẵn sàng' },
            { type: 'checkbox', title: 'Câu 14. Khung giờ Anh/Chị thường xem tin tức hoặc tham gia Livestream ưu đãi nhiều nhất?', options: ['Buổi trưa (11:30 – 13:30)', 'Buổi tối trong tuần (19:30 – 21:30)', 'Cuối tuần Thứ Bảy / Chủ Nhật', 'Đọc Email bản tin vào sáng thứ Hai'] },
            { type: 'grid', title: 'Câu 15. Mức độ hài lòng về các kênh chăm sóc khách hàng sau chiến dịch', rows: ['Phản hồi bình luận Fanpage/TikTok', 'Gửi thông báo ưu đãi cá nhân hóa qua Zalo OA', 'Hỗ trợ đổi trả và xác nhận voucher sự kiện'], cols: ['Chưa tốt', 'Bình thường', 'Tốt', 'Rất hài lòng'] },
            { type: 'radio', title: 'Câu 16. Anh/Chị có muốn đăng ký tham gia cộng đồng Đại sứ Thương hiệu / Khách hàng Trải nghiệm sớm 2027?', options: ['Có — Tôi muốn trải nghiệm sản phẩm mới sớm', 'Có — Nếu có chính sách ưu đãi hoa hồng giới thiệu', 'Chưa có nhu cầu tại thời điểm này'] },
            { type: 'text', title: 'Câu 17. Nếu là phòng ban nội bộ: Ghi rõ tên ấn phẩm cần thiết kế & thời hạn (Deadline) mong muốn', placeholder: 'Ví dụ: Banner hội thảo 1080x1080 trước ngày 24/12...' },
            { type: 'text', title: 'Câu 18. Góp ý thêm để nội dung và thiết kế của Phòng Marketing ngày càng hấp dẫn hơn', placeholder: 'Nhập góp ý sáng tạo của Anh/Chị...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'THIẾT KẾ KHÔNG GIAN SỰ KIỆN NOVA BRAND DAY & STUDIO NỘI BỘ',
      drawingName: 'MẶT BẰNG SÂN KHẤU SỰ KIỆN, BOOTH TRIỂN LÃM & PHÒNG STUDIO',
      drawingCode: 'EV-MKT01 / REV.05',
      designer: 'KTS. TRẦN HOÀNG MINH',
      checker: 'TRẦN THẢO VY',
      scale: '1:100',
      rooms: [
        'SẢNH CHECK-IN & PHOTOBOOTH', 'ĐƯỜNG HẦM ÁNH SÁNG 3D', 'KHU SÂN KHẤU CHÍNH LED 18M', 'KHÁN ĐÀI 450 KHÁCH VIP',
        'BOOTH DEMO SMART-X PRO', 'BOOTH TRẢI NGHIỆM B2B', 'STUDIO QUAY TVC & LIVESTREAM', 'PHÒNG ĐIỀU KHIỂN ÂM THANH FOH',
        'KHU VỰC PHỎNG VẤN BÁO CHÍ', 'KHU TEABREAK & NETWORKING', 'KHO POSM & ĐẠO CỤ', 'LỐI HẬU CẦN BACKSTAGE'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ HẠNG MỤC SÂN KHẤU & BOOTH TRIỂN LÃM',
      scheduleRows: [
        ['LED', 'Màn hình LED cong P2.5 độ phân giải 4K', '18000×4500', '01', 'Backdrop chính'],
        ['BT1', 'Gian hàng Booth trải nghiệm 6x6m', '6000×6000', '04', 'Khung Truss nhôm'],
        ['ST1', 'Bục sân khấu chính cao 900mm', '16000×5000', '01', 'Trải thảm đen chống trượt'],
        ['AS1', 'Dàn đèn Beam / Follow Spot sân khấu', '24 cây', '02', 'Bàn điều khiển DMX'],
        ['PR1', 'Bục check-in QR & Tường thương hiệu', '4500×2800', '02', 'Hộp đèn LED hắt'],
        ['LV1', 'Hệ thống máy quay 4K Livestream đa góc', '3 Camera', '01', 'Đường truyền Fiber']
      ]
    },
    ps: {
      brandBadge: 'NOVA CREATIVE',
      tagText: 'CHIẾN DỊCH TẾT & BRAND DAY',
      promoBadge: 'IMC 2027',
      headline: 'CHUẨN MỰC SÁNG TẠO',
      subhead: 'Key Visual Chiến dịch Tết 2027 • Tối ưu Đa Nền Tảng Digital',
      footerLeft: 'Phòng Marketing & Studio',
      footerRight: 'www.novamedia.vn',
      gradient: 'linear-gradient(145deg, #4c1d95 0%, #7c3aed 50%, #db2777 100%)',
      accentColor: '#f472b6',
      heroTitle: 'KEY VISUAL — DIGITAL CAMPAIGN 2027',
      layers: [
        { type: 'group', name: 'Brand_Identity', expanded: true, children: [
          { id: 'logo', name: 'Logo_Nova_Vector_White', color: '#f472b6', kind: 'shape' },
          { id: 'badge', name: 'Pill_IMC_2027_Tag', color: '#facc15', kind: 'shape' },
          { id: 'tag', name: 'Text_Campaign_Label', color: '#fbcfe8', kind: 'text' }
        ]},
        { type: 'group', name: 'Key_Typography', expanded: true, children: [
          { id: 'text', name: 'Headline_ChuanMucSangTao', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subhead_Digital_Omnichannel', color: '#e9d5ff', kind: 'text' },
          { id: 'foot', name: 'Footer_Brand_Website', color: '#f5d0fe', kind: 'text' }
        ]},
        { type: 'group', name: 'Hero_Artwork_Slot', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#db2777,#8b5cf6)', isVideoLayer: true },
          { id: 'mockup', name: '3D_Podium_Render_v4', color: '#a855f7', kind: 'shape' },
          { id: 'mask', name: 'Neon_Glow_Frame_Pink', color: '#f472b6', kind: 'shape' },
          { id: 'lut', name: 'Color_Lookup_Vibrant', color: '#c084fc', kind: 'shape' }
        ]},
        { type: 'group', name: 'Backdrop_FX', expanded: true, children: [
          { id: 'shapes', name: 'Abstract_Mesh_Gradient', color: '#ec4899', kind: 'shape' },
          { id: 'bokeh', name: 'Light_Bokeh_Particles', color: '#fde047', kind: 'shape' },
          { id: 'vignette', name: 'Edge_Contrast_Multiply', color: '#4c1d95', kind: 'shape' },
          { id: 'bg', name: 'Background_Violet_Rose', color: 'linear-gradient(135deg,#4c1d95,#db2777)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
