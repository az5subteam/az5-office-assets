(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('hr', {
    id: 'hr',
    name: 'Nhân sự – Hành chính (HR / Admin)',
    orgName: 'CÔNG TY CỔ PHẦN CÔNG NGHỆ & DỊCH VỤ VIỆT PHÁT',
    deptName: 'Phòng Tổ chức Nhân sự – Hành chính',
    docCode: 'Số: 86/QC-HCNS',
    docDate: 'TP. Hồ Chí Minh, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bang_cham_cong_va_tinh_luong_T12_2026.xlsx', 'Theo_doi_KPI_nhan_su_Q4_2026.xlsx', 'Ke_hoach_tuyen_dung_dinh_bien_2027.xlsx', 'Tong_hop_nghi_phep_va_BHXH_2026.xlsx', 'Chi_phi_phuc_loi_va_dao_tao_2026.xlsx'],
      misa: ['Hach_toan_quy_luong_T12_2026', 'Trich_nop_BHXH_BHYT_BHTN_T12', 'Quyet_toan_thue_TNCN_nhan_vien', 'Chi_phi_dao_tao_phuc_loi_Q4', 'Thanh_toan_cong_tac_phi_HCNS'],
      autocad: ['Mat_bang_bo_tri_van_phong_lam_viec_T5.dwg', 'So_do_cho_ngoi_nhan_su_250_vi_tri.dwg', 'Mat_bang_phong_dao_tao_va_pantry.dwg', 'So_do_thoat_hiem_PCCC_van_phong.dwg', 'Bo_tri_khu_vuc_le_tan_va_phong_hop.dwg'],
      photoshop: ['Poster_Tuyen_dung_Nhan_tai_Q1_2027.psd', 'Backdrop_Year_End_Party_2026_Final.psd', 'Banner_Chuong_trinh_Dao_tao_Noi_bo.psd', 'Standee_Van_hoa_Doanh_nghiep_5S.psd', 'Thiep_Chuc_mung_Sinh_nhat_Thang_12.psd'],
      word: ['Noi_quy_lao_dong_cong_ty_2026_v3.docx', 'Quy_che_luong_thuong_va_KPI_2027.docx', 'Bao_cao_bien_dong_nhan_su_nam_2026.docx', 'Chinh_sach_dao_tao_va_phat_trien_LD.docx', 'Quy_trinh_tuyen_dung_va_Onboarding.docx'],
      powerpoint: ['Bao_cao_Quan_tri_Nhan_su_2026.pptx', 'Dao_tao_Hoi_nhap_Nhan_su_Moi_v4.pptx', 'Ke_hoach_Dinh_bien_va_Ngan_sach_HR_2027.pptx', 'Trinh_bay_Khung_Nang_luc_va_KPI.pptx', 'Tong_ket_Khao_sat_Gan_ket_Nhan_vien.pptx'],
      canva: ['Slide_Onboarding_Chao_don_Nhan_su_Moi', 'Infographic_Phuc_loi_va_Che_do_2027', 'Ban_tin_Noi_bo_VietPhat_Thang_12', 'Poster_Tuyen_dung_Chuyen_vien_Q1', 'Thiep_Moi_Su_kien_Tong_ket_Nam'],
      gdocs: ['Noi_quy_lao_dong_cap_nhat_2026', 'Quy_che_danh_gia_hieu_suat_OKR_KPI', 'So_tay_nhan_vien_VietPhat_Handbook', 'Bien_ban_hop_Hoi_dong_Khen_thuong', 'Ke_hoach_to_chuc_Year_End_Party'],
      gsheets: ['Tracking_Tuyen_dung_Pipeline_Q4', 'Danh_sach_nhan_su_va_hop_dong_LD', 'Bang_theo_doi_nghi_phep_2026', 'Lich_dao_tao_noi_bo_Q1_2027', 'Tong_hop_ket_qua_danh_gia_KPI'],
      gforms: ['Khao_sat_gan_ket_nhan_vien_eNPS_2026', 'Phieu_danh_gia_thu_viec_sau_60_ngay', 'Dang_ky_tham_gia_Year_End_Party_2026', 'Khao_sat_nhu_cau_dao_tao_2027', 'De_xuat_mua_sam_trang_thiet_bi_VP']
    },
    doc: {
      headerText: 'NỘI QUY LAO ĐỘNG & QUY CHẾ LƯƠNG THƯỞNG, ĐÁNH GIÁ KPI NĂM 2026–2027',
      footerLeft: 'Lưu hành nội bộ — Phòng Tổ chức Nhân sự – Hành chính (Bộ luật Lao động 2019)',
      coverTitle: 'QUY CHẾ LƯƠNG THƯỞNG, ĐÁNH GIÁ HIỆU SUẤT KPI\nVÀ BÁO CÁO QUẢN TRỊ NGUỒN NHÂN LỰC 2026',
      coverSubtitle: 'Ban hành kèm theo Quyết định số 86/QĐ-HĐQT • Áp dụng toàn hệ thống từ Quý I/2027',
      coverMeta: [
        ['Đơn vị ban hành:', 'Công ty Cổ phần Công nghệ & Dịch vụ Việt Phát'],
        ['Cơ quan soạn thảo:', 'Phòng Tổ chức Nhân sự – Hành chính (HR & Admin)'],
        ['Căn cứ pháp lý:', 'Bộ luật Lao động số 45/2019/QH14 & NĐ 145/2020/NĐ-CP'],
        ['Người biên soạn:', 'Lê Minh Ngọc — Trưởng phòng Nhân sự'],
        ['Ngày rà soát cuối:', '17/12/2026 (Trình Tổng Giám đốc phê duyệt)']
      ],
      execSummary: [
        'Tài liệu này hệ thống hóa toàn bộ Quy chế tiền lương 3P (Position – Person – Performance), khung đánh giá hiệu suất KPI/OKR theo quý, chính sách phúc lợi và báo cáo tổng kết biến động nguồn nhân lực năm 2026 của Công ty Cổ phần Công nghệ & Dịch vụ Việt Phát với tổng quân số hiện hữu 312 cán bộ nhân viên.',
        'Trong năm 2026, tỷ lệ nghỉ việc tự nguyện được kiểm soát ở mức 8,6%/năm (giảm 3,8 điểm phần trăm so với năm 2025), chỉ số gắn kết nhân viên (eNPS) đạt +44 điểm và 94% vị trí tuyển dụng trọng yếu được lấp đầy đúng thời hạn SLA. Các điều chỉnh trong quy chế năm 2027 hướng tới minh bạch hóa lộ trình thăng tiến và gắn kết chặt chẽ thu nhập với hiệu quả đóng góp thực tế.'
      ],
      chartTitle: 'Biểu đồ Tỷ lệ Hoàn thành KPI & Mức độ Gắn kết Nhân sự theo Khối (2026)',
      chartLabels: ['Kinh doanh', 'Công nghệ', 'Vận hành', 'Hỗ trợ'],
      chartValues: [96, 104, 92, 99],
      chart2Title: 'Phân bổ ngân sách Nhân sự năm 2026 theo hạng mục (%)',
      chart2Labels: ['Lương cơ bản', 'Thưởng KPI', 'BHXH/YT', 'Phúc lợi', 'Đào tạo'],
      chart2Values: [58, 19, 12, 7, 4],
      pages: [
        {
          id: 'hr-p1', chapter: 'CHƯƠNG 1: QUY ĐỊNH CHUNG VÀ PHẠM VI ÁP DỤNG', tocLabel: '1.1. Mục đích ban hành và đối tượng áp dụng',
          heading: '1.1. Mục đích ban hành và đối tượng áp dụng',
          paragraphs: [
            'Quy chế này được xây dựng nhằm thiết lập khung quản trị nhân sự thống nhất, công bằng và tuân thủ đầy đủ quy định pháp luật lao động hiện hành. Mọi chính sách tiền lương, thưởng hiệu suất, phụ cấp và kỷ luật lao động đều được công khai minh bạch trên cổng thông tin nội bộ để toàn thể cán bộ nhân viên (CBNV) nắm rõ quyền lợi và nghĩa vụ.',
            'Đối tượng áp dụng bao gồm toàn bộ người lao động đang làm việc theo hợp đồng lao động xác định thời hạn, không xác định thời hạn, nhân sự trong thời gian thử việc và cộng tác viên toàn thời gian tại Trụ sở chính TP. Hồ Chí Minh cùng các văn phòng đại diện tại Hà Nội và Đà Nẵng.'
          ],
          bullets: [
            'Đảm bảo thu nhập cạnh tranh thuộc nhóm Top 25% thị trường trong ngành Công nghệ & Dịch vụ.',
            'Khuyến khích văn hóa hiệu suất cao, ghi nhận kịp thời các sáng kiến cải tiến quy trình làm việc.',
            'Thiết lập cơ chế đối thoại định kỳ giữa Ban Lãnh đạo và đại diện tập thể người lao động.'
          ],
          table: {
            headers: ['Khối phòng ban', 'Định biên 2026', 'Thực tế T12/2026', 'Tỷ lệ lấp đầy'],
            rows: [
              ['Khối Công nghệ & Sản phẩm', '115', '112', '97,4%'],
              ['Khối Kinh doanh & CSKH', '108', '104', '96,3%'],
              ['Khối Vận hành & Dự án', '58', '55', '94,8%'],
              ['Khối Tài chính – HCNS – Pháp chế', '42', '41', '97,6%']
            ]
          }
        },
        {
          id: 'hr-p2', tocLabel: '1.2. Nguyên tắc thời giờ làm việc và nghỉ ngơi',
          heading: '1.2. Nguyên tắc thời giờ làm việc và nghỉ ngơi',
          paragraphs: [
            'Thời gian làm việc tiêu chuẩn của doanh nghiệp là 40 giờ/tuần từ thứ Hai đến thứ Sáu (sáng từ 08:30 đến 12:00, chiều từ 13:30 đến 18:00). Doanh nghiệp áp dụng khung giờ linh hoạt ±30 phút (Check-in từ 08:00 đến 09:00) đối với khối chuyên môn nhằm giảm áp lực di chuyển giờ cao điểm.',
            'Người lao động làm việc đủ 12 tháng được hưởng 12 ngày nghỉ phép năm hưởng nguyên lương, cộng thêm 01 ngày phép thâm niên cho mỗi 03 năm gắn bó liên tục. Toàn bộ đơn xin nghỉ phép, công tác và làm thêm giờ (OT) được phê duyệt trực tuyến trên hệ thống chấm công nhận diện khuôn mặt.'
          ],
          quote: 'Căn cứ Điều 105 và Điều 113 Bộ luật Lao động 2019: Thời giờ làm việc bình thường không quá 08 giờ trong 01 ngày và không quá 48 giờ trong 01 tuần; người lao động được quyền thỏa thuận nghỉ phép năm thành nhiều đợt.',
          bullets: [
            'Chính sách làm việc kết hợp (Hybrid): tối đa 02 ngày/tháng cho nhân sự đạt xếp loại A trở lên.',
            'Làm thêm giờ (OT) phải có phê duyệt trước của Trưởng bộ phận, hưởng 150% ngày thường, 200% ngày nghỉ tuần.',
            'Tối đa 03 ngày phép năm chưa sử dụng được phép bảo lưu sang hết Quý I năm kế tiếp.'
          ]
        },
        {
          id: 'hr-p3', tocLabel: '1.3. Kỷ luật lao động và Đạo đức nghề nghiệp',
          heading: '1.3. Kỷ luật lao động và Đạo đức nghề nghiệp',
          paragraphs: [
            'Cán bộ nhân viên có trách nhiệm bảo mật tuyệt đối dữ liệu khách hàng, mã nguồn, thông tin tài chính và bí mật kinh doanh của Công ty trong suốt thời gian làm việc cũng như sau khi chấm dứt hợp đồng lao động theo thỏa thuận bảo mật NDA đã ký kết.',
            'Các hành vi vi phạm nội quy được xử lý theo nguyên tắc khách quan, đúng trình tự quy định tại Điều 122 Bộ luật Lao động 2019 với 04 mức độ: Khiển trách bằng văn bản, Kéo dài thời hạn nâng lương không quá 06 tháng, Cách chức và Sa thải đối với hành vi gây thiệt hại nghiêm trọng.'
          ],
          bullets: [
            'Nghiêm cấm xung đột lợi ích cá nhân trong hoạt động đấu thầu, mua sắm và lựa chọn nhà cung cấp.',
            'Tuân thủ tiêu chuẩn an toàn thông tin, không sử dụng tài khoản nội bộ chia sẻ ra bên ngoài.',
            'Xây dựng môi trường làm việc tôn trọng, bình đẳng, không phân biệt đối xử hay quấy rối.'
          ]
        },
        {
          id: 'hr-p4', chapter: 'CHƯƠNG 2: CƠ CẤU TIỀN LƯƠNG 3P VÀ PHỤ CẤP', tocLabel: '2.1. Hệ thống ngạch bậc và khung lương theo vị trí (P1)',
          heading: '2.1. Hệ thống ngạch bậc và khung lương theo vị trí (P1)',
          paragraphs: [
            'Hệ thống thang bảng lương được thiết kế theo mô hình 3P gồm Lương vị trí công việc (P1 — chiếm 65%), Lương năng lực cá nhân (P2 — chiếm 15%) và Lương hiệu suất KPI (P3 — chiếm 20%). Cấu trúc này giúp đảm bảo tính ổn định đời sống cơ bản đồng thời tạo động lực bứt phá năng suất.',
            'Mỗi vị trí công việc được định giá dựa trên 04 yếu tố: mức độ phức tạp chuyên môn, phạm vi ảnh hưởng tài chính, trách nhiệm quản lý đội ngũ và mức độ khan hiếm trên thị trường lao động. Khung lương được rà soát điều chỉnh định kỳ mỗi năm một lần vào tháng 03.'
          ],
          table: {
            headers: ['Cấp bậc (Grade)', 'Nhóm chức danh tiêu biểu', 'Khung lương P1+P2 (Triệu ₫)', 'Tỷ trọng thưởng P3'],
            rows: [
              ['G1 – G2', 'Nhân viên / Chuyên viên sơ cấp', '11,0 – 17,5', '15%'],
              ['G3 – G4', 'Chuyên viên chính / Senior', '18,0 – 31,0', '20%'],
              ['G5 – G6', 'Trưởng nhóm / Phó phòng', '32,0 – 48,0', '25%'],
              ['G7 – G8', 'Trưởng phòng / Giám đốc khối', '50,0 – 85,0', '30%']
            ]
          }
        },
        {
          id: 'hr-p5', tocLabel: '2.2. Chính sách phụ cấp, thưởng lễ Tết và tháng lương thứ 13',
          heading: '2.2. Chính sách phụ cấp, thưởng lễ Tết và tháng lương thứ 13',
          paragraphs: [
            'Ngoài tiền lương chính, CBNV được hưởng các khoản phụ cấp theo công việc bao gồm phụ cấp ăn trưa 950.000 đồng/tháng, phụ cấp gửi xe 200.000 đồng/tháng, phụ cấp điện thoại theo cấp bậc từ 300.000 đến 1.000.000 đồng/tháng và phụ cấp trực kỹ thuật ngoài giờ.',
            'Tháng lương thứ 13 được chi trả vào trước kỳ nghỉ Tết Nguyên đán căn cứ trên thời gian làm việc thực tế trong năm dương lịch (tỷ lệ tương ứng số tháng công tác thực tế chia 12). Ngoài ra, Quỹ thưởng hiệu quả kinh doanh cuối năm được phân bổ từ 0,5 đến 3,0 tháng lương theo kết quả xếp loại A+/A/B.'
          ],
          bullets: [
            'Thưởng các ngày lễ lớn (Tết Dương lịch, 30/4–1/5, Quốc khánh 2/9, Sinh nhật Công ty) theo quy chế phúc lợi.',
            'Chế độ bảo hiểm sức khỏe cao cấp PVI/Bảo Việt cho nhân sự có thâm niên từ 12 tháng trở lên.',
            'Hỗ trợ gói khám sức khỏe tổng quát định kỳ hàng năm và ngân sách Team Building 4,5 triệu đồng/người.'
          ]
        },
        {
          id: 'hr-p6', tocLabel: '2.3. Quy trình chi trả lương, BHXH và Thuế TNCN',
          heading: '2.3. Quy trình chi trả lương, BHXH và Thuế TNCN',
          paragraphs: [
            'Kỳ tính công được chốt tự động vào ngày 28 hàng tháng. Phòng Nhân sự gửi phiếu lương chi tiết (Payslip) được mã hóa mật khẩu qua email cá nhân vào ngày mùng 03 và hoàn tất chuyển khoản ngân hàng vào tài khoản của CBNV chậm nhất ngày mùng 05 hàng tháng.',
            'Công ty thực hiện đóng đầy đủ BHXH, BHYT, BHTN đúng mức lương đóng bảo hiểm ghi trên hợp đồng lao động, đồng thời thực hiện khấu trừ và hỗ trợ quyết toán thuế thu nhập cá nhân (TNCN) ủy quyền miễn phí cho toàn bộ nhân sự đủ điều kiện vào tháng 03 hàng năm.'
          ],
          table: {
            headers: ['Khoản trích nộp bắt buộc', 'Doanh nghiệp đóng', 'Người lao động đóng', 'Tổng tỷ lệ'],
            rows: [
              ['Bảo hiểm xã hội (BHXH)', '17,5%', '8,0%', '25,5%'],
              ['Bảo hiểm y tế (BHYT)', '3,0%', '1,5%', '4,5%'],
              ['Bảo hiểm thất nghiệp (BHTN)', '1,0%', '1,0%', '2,0%'],
              ['Kinh phí Công đoàn', '2,0%', '0,0%', '2,0%']
            ]
          }
        },
        {
          id: 'hr-p7', chapter: 'CHƯƠNG 3: KHUNG ĐÁNH GIÁ HIỆU SUẤT KPI & LỘ TRÌNH NGHỀ NGHIỆP', tocLabel: '3.1. Phương pháp thiết lập và đo lường KPI/OKR theo quý',
          heading: '3.1. Phương pháp thiết lập và đo lường KPI/OKR theo quý',
          hasSecondFigure: true,
          paragraphs: [
            'Mỗi phòng ban và cá nhân thiết lập từ 04 đến 06 chỉ số KPI cốt lõi theo nguyên tắc SMART vào tuần đầu tiên của mỗi quý, đảm bảo gắn kết trực tiếp với mục tiêu chiến lược cấp Công ty theo thẻ điểm cân bằng (Balanced Scorecard: Tài chính, Khách hàng, Quy trình nội bộ, Học hỏi & Phát triển).',
            'Điểm KPI cuối kỳ là cơ sở trực tiếp chi trả phần lương hiệu suất P3, xét thưởng cuối năm, xem xét tăng lương định kỳ và quy hoạch nhân sự kế cận vào các vị trí quản lý cấp trung.'
          ],
          bullets: [
            'Xếp loại A+ (Xuất sắc, >=115%): Hệ số thưởng P3 = 1,30 — ưu tiên xem xét nâng bậc sớm.',
            'Xếp loại A (Vượt kỳ vọng, 100%–114%): Hệ số thưởng P3 = 1,10.',
            'Xếp loại B (Đạt yêu cầu, 85%–99%): Hệ số thưởng P3 = 1,00.',
            'Xếp loại C (Cần cải thiện, <85%): Áp dụng kế hoạch hỗ trợ cải thiện hiệu suất (PIP) trong 60 ngày.'
          ]
        },
        {
          id: 'hr-p8', tocLabel: '3.2. Kết quả phân bổ xếp loại hiệu suất năm 2026',
          heading: '3.2. Kết quả phân bổ xếp loại hiệu suất năm 2026',
          paragraphs: [
            'Kết quả tổng hợp đánh giá hiệu suất 04 quý năm 2026 trên toàn bộ 312 CBNV tuân theo phân phối chuẩn thực tế: nhóm xuất sắc A+ chiếm 12,2%, nhóm đạt vượt A chiếm 34,6%, nhóm hoàn thành tốt B chiếm 45,8% và nhóm cần cải thiện C chiếm 7,4%.',
            'Trong số 23 nhân sự tham gia chương trình hỗ trợ kèm cặp PIP trong năm, có 17 nhân sự (73,9%) đã nâng cao rõ rệt năng suất làm việc và quay trở lại xếp loại B ở quý kế tiếp, minh chứng hiệu quả của cách tiếp cận quản trị nhân sự đồng hành.'
          ],
          table: {
            headers: ['Xếp loại KPI 2026', 'Số lượng CBNV', 'Tỷ trọng (%)', 'Mức thưởng cuối năm dự kiến'],
            rows: [
              ['Loại A+ (Xuất sắc)', '38', '12,2%', '2,5 – 3,0 tháng lương'],
              ['Loại A (Vượt kỳ vọng)', '108', '34,6%', '1,5 – 2,0 tháng lương'],
              ['Loại B (Đạt yêu cầu)', '143', '45,8%', '1,0 – 1,2 tháng lương'],
              ['Loại C (Cần cải thiện)', '23', '7,4%', '0,5 tháng lương (theo công thực tế)']
            ]
          }
        },
        {
          id: 'hr-p9', tocLabel: '3.3. Lộ trình thăng tiến hai nhánh (Quản lý & Chuyên gia)',
          heading: '3.3. Lộ trình thăng tiến hai nhánh (Quản lý & Chuyên gia)',
          paragraphs: [
            'Để giữ chân đội ngũ nhân sự giỏi chuyên môn không nhất thiết phải chuyển sang công tác quản lý hành chính, Công ty áp dụng khung thăng tiến song song gồm Nhánh Quản lý (Team Lead → Manager → Director) và Nhánh Chuyên gia (Senior → Principal → Chief Architect/Expert) với quyền lợi đãi ngộ tương đương theo cấp bậc.',
            'Hội đồng Đánh giá Năng lực họp định kỳ vào tháng 06 và tháng 12 hàng năm để phỏng vấn bảo vệ năng lực và ra quyết định bổ nhiệm đối với các ứng viên nội bộ đạt đủ điều kiện thâm niên và thành tích.'
          ],
          bullets: [
            'Tỷ lệ lấp đầy vị trí quản lý cấp trung từ nguồn quy hoạch nội bộ năm 2026 đạt 68%.',
            '34 nhân sự được thăng bậc chuyên môn trong hai đợt đánh giá giữa năm và cuối năm.',
            'Áp dụng chương trình cố vấn 1-1 (Mentoring) giữa Ban Giám đốc và 25 nhân sự hạt giống (HiPo).'
          ]
        },
        {
          id: 'hr-p10', chapter: 'CHƯƠNG 4: BÁO CÁO TUYỂN DỤNG, ĐÀO TẠO VÀ GẮN KẾT 2026', tocLabel: '4.1. Hiệu quả tuyển dụng và kiểm soát tỷ lệ nghỉ việc',
          heading: '4.1. Hiệu quả tuyển dụng và kiểm soát tỷ lệ nghỉ việc',
          paragraphs: [
            'Trong năm 2026, bộ phận Tuyển dụng đã tiếp nhận 2.840 hồ sơ ứng tuyển, thực hiện 615 buổi phỏng vấn chuyên môn và tuyển dụng thành công 74 nhân sự mới, đạt 94% kế hoạch định biên năm. Thời gian lấp đầy trung bình (Time-to-Fill) cho vị trí phổ thông là 21 ngày và vị trí kỹ thuật cấp cao là 38 ngày.',
            'Tỷ lệ vượt qua giai đoạn thử việc 60 ngày đạt 89,2% (tăng 6,4 điểm % so với năm 2025) nhờ quy trình hội nhập Onboarding chuẩn hóa với hệ thống Buddy hướng dẫn trực tiếp và buổi rà soát kỳ vọng ở ngày thứ 30.'
          ],
          table: {
            headers: ['Chỉ số Tuyển dụng & Giữ chân', 'Năm 2025', 'Năm 2026', 'Mục tiêu 2027'],
            rows: [
              ['Tổng số lượng tuyển mới', '68 người', '74 người', '85 người'],
              ['Thời gian tuyển trung bình (Time-to-Fill)', '34 ngày', '27 ngày', '24 ngày'],
              ['Tỷ lệ nghỉ việc tự nguyện (Attrition)', '12,4%', '8,6%', '< 8,0%'],
              ['Tỷ lệ đạt thử việc sau 60 ngày', '82,8%', '89,2%', '>= 90,0%']
            ]
          }
        },
        {
          id: 'hr-p11', tocLabel: '4.2. Tổng kết hoạt động Đào tạo & Phát triển (L&D)',
          heading: '4.2. Tổng kết hoạt động Đào tạo & Phát triển (L&D)',
          paragraphs: [
            'Tổng số giờ đào tạo toàn Công ty trong năm 2026 đạt 7.840 giờ, bình quân 25,1 giờ đào tạo/nhân sự/năm với ngân sách giải ngân 1,68 tỷ đồng (đạt 96% kế hoạch). Chương trình đào tạo kết hợp hài hòa giữa giảng viên nội bộ (60%), khóa học chuyên gia bên ngoài (25%) và nền tảng học trực tuyến LMS (15%).',
            'Các khóa học trọng điểm gồm Quản trị dự án Agile/Scrum, Kỹ năng lãnh đạo cấp trung, Phân tích dữ liệu kinh doanh bằng Excel/BI và An toàn thông tin doanh nghiệp đạt điểm đánh giá hài lòng bình quân 4,62/5,0.'
          ],
          bullets: [
            'Tài trợ 70% lệ phí thi chứng chỉ quốc tế (PMP, AWS, ACCA, SHRM) cho 18 CBNV xuất sắc.',
            'Xây dựng thư viện 48 bài giảng video nghiệp vụ nội bộ giúp giảm 35% thời gian đào tạo nhân sự mới.',
            'Tổ chức 12 buổi chia sẻ tri thức nội bộ (Tech & Business Talk) vào chiều thứ Sáu cuối tháng.'
          ]
        },
        {
          id: 'hr-p12', tocLabel: '4.3. Kết quả Khảo sát Gắn kết Nhân viên (eNPS 2026)',
          heading: '4.3. Kết quả Khảo sát Gắn kết Nhân viên (eNPS 2026)',
          paragraphs: [
            'Khảo sát gắn kết ẩn danh cuối năm thu hút 294/312 CBNV tham gia (tỷ lệ phản hồi 94,2%). Chỉ số eNPS đạt +44 điểm (tăng 9 điểm so với năm 2025), trong đó các yếu tố được đánh giá cao nhất là văn hóa đồng đội hỗ trợ (4,65/5), sự tôn trọng từ quản lý trực tiếp (4,48/5) và chính sách phúc lợi minh bạch (4,35/5).',
            'Hai khía cạnh cần ưu tiên cải thiện trong năm 2027 theo phản hồi của nhân sự gồm không gian phòng họp nhỏ cho các buổi họp trực tuyến và bổ sung lộ trình đào tạo kỹ năng ứng dụng AI hỗ trợ công việc văn phòng hàng ngày.'
          ],
          quote: 'Nguồn nhân lực gắn kết là lợi thế cạnh tranh bền vững nhất. Mọi góp ý từ khảo sát ẩn danh đều được chuyển thành hạng mục hành động cụ thể có người chịu trách nhiệm và thời hạn hoàn thành rõ ràng.'
        },
        {
          id: 'hr-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH NHÂN SỰ & HÀNH CHÍNH NĂM 2027', tocLabel: '5.1. Kế hoạch định biên và ngân sách quỹ lương 2027',
          heading: '5.1. Kế hoạch định biên và ngân sách quỹ lương 2027',
          paragraphs: [
            'Phục vụ mục tiêu mở rộng quy mô doanh thu 20% trong năm 2027, tổng định biên nhân sự đề xuất tăng thêm 48 vị trí (lên 360 nhân sự), tập trung 55% vào khối Công nghệ – Dữ liệu và 35% vào đội ngũ tư vấn giải pháp khách hàng doanh nghiệp.',
            'Tổng ngân sách quỹ lương, thưởng, bảo hiểm và phúc lợi năm 2027 dự kiến 118,5 tỷ đồng, đảm bảo tỷ lệ chi phí nhân sự trên doanh thu duy trì ổn định dưới 18,5% và năng suất doanh thu bình quân trên mỗi nhân sự tăng tối thiểu 8%.'
          ],
          table: {
            headers: ['Hạng mục Ngân sách HR (Tỷ ₫)', 'Thực hiện 2026', 'Kế hoạch 2027', 'Biến động (%)'],
            rows: [
              ['Quỹ lương cố định & phụ cấp', '68,40', '78,20', '+14,3%'],
              ['Quỹ thưởng KPI & Tháng 13', '19,80', '23,60', '+19,2%'],
              ['BHXH, BHYT, BHTN, Công đoàn', '11,20', '12,80', '+14,3%'],
              ['Đào tạo, Tuyển dụng & Phúc lợi', '3,45', '3,90', '+13,0%']
            ]
          }
        },
        {
          id: 'hr-p14', tocLabel: '5.2. Cải tạo không gian làm việc và Số hóa Hành chính',
          heading: '5.2. Cải tạo không gian làm việc và Số hóa Hành chính',
          paragraphs: [
            'Trong Quý I/2027, Bộ phận Hành chính sẽ triển khai cải tạo bổ sung 04 buồng họp cách âm (Phone Booth) tại văn phòng TP.HCM và Hà Nội, nâng cấp hệ thống kiểm soát ra vào bằng thẻ từ tích hợp chấm công và áp dụng tiêu chuẩn văn phòng xanh tiết kiệm 15% điện năng tiêu thụ.',
            'Toàn bộ 18 thủ tục hành chính nội bộ (đặt phòng họp, điều xe công tác, cấp phát văn phòng phẩm, bảo trì tài sản CNTT, xác nhận nhân sự) được số hóa 100% trên cổng dịch vụ nội bộ kèm cam kết thời gian phản hồi SLA dưới 04 giờ làm việc.'
          ],
          bullets: [
            'Triển khai hợp đồng lao động điện tử có chữ ký số giúp giảm 90% hồ sơ giấy lưu trữ.',
            'Xây dựng kho quản lý tài sản cấp phát (Laptop, màn hình, thẻ xe) theo mã QR từng nhân sự.',
            'Tổ chức khám sức khỏe chuyên sâu và giải chạy nội bộ gắn kết toàn quốc vào Quý II/2027.'
          ]
        },
        {
          id: 'hr-p15', chapter: 'PHỤ LỤC BIỂU MẪU & CĂN CỨ PHÁP LÝ', tocLabel: 'Phụ lục 1: Bảng định mức công tác phí và phúc lợi nhân sự',
          heading: 'Phụ lục 1: Bảng định mức công tác phí và phúc lợi nhân sự 2027',
          paragraphs: [
            'Định mức dưới đây áp dụng thống nhất khi CBNV đi công tác ngoài phạm vi tỉnh/thành phố nơi đặt trụ sở làm việc chính, được thanh toán theo chứng từ thực tế không vượt khung định mức phê duyệt.'
          ],
          table: {
            headers: ['Nhóm cấp bậc', 'Lưu trú khách sạn/đêm', 'Phụ cấp lưu trú/ngày', 'Phương tiện di chuyển'],
            rows: [
              ['Nhân viên / Chuyên viên (G1–G4)', 'Tối đa 900.000 ₫', '350.000 ₫', 'Phổ thông / Xe công ty'],
              ['Quản lý cấp trung (G5–G6)', 'Tối đa 1.400.000 ₫', '450.000 ₫', 'Phổ thông linh hoạt'],
              ['Giám đốc khối / BĐH (G7–G8)', 'Tối đa 2.200.000 ₫', '600.000 ₫', 'Linh hoạt theo lịch trình']
            ]
          }
        },
        {
          id: 'hr-p16', tocLabel: 'Căn cứ pháp lý và Xác nhận ban hành Quy chế',
          heading: 'Danh mục căn cứ pháp lý và Xác nhận ban hành Quy chế',
          paragraphs: [
            'Quy chế này có hiệu lực thi hành kể từ ngày 01/01/2027, thay thế các văn bản hướng dẫn trước đây có nội dung trái ngược. Phòng Tổ chức Nhân sự chịu trách nhiệm phổ biến, hướng dẫn và giám sát thực thi trên toàn hệ thống.'
          ],
          bullets: [
            'Bộ luật Lao động số 45/2019/QH14 có hiệu lực từ ngày 01/01/2021.',
            'Nghị định 145/2020/NĐ-CP quy định chi tiết và hướng dẫn thi hành một số điều của Bộ luật Lao động.',
            'Luật Bảo hiểm xã hội và các văn bản hướng dẫn mức lương tối thiểu vùng hiện hành.',
            'Điều lệ tổ chức và hoạt động của Công ty Cổ phần Công nghệ & Dịch vụ Việt Phát.'
          ],
          table: {
            headers: ['Trưởng phòng HCNS', 'Chủ tịch Công đoàn', 'Giám đốc Tài chính', 'Tổng Giám đốc'],
            rows: [
              ['(Đã soạn thảo)', '(Đã tham vấn tập thể)', '(Đã thẩm định quỹ lương)', '(Ký duyệt ban hành)'],
              ['Lê Minh Ngọc', 'Nguyễn Văn Hùng', 'Trần Thu Trang', 'Hoàng Quốc Việt']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Quỹ lương – Thưởng KPI – Phúc lợi năm 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [760, 785, 810, 845, 890, 1120],
        s2: [145, 152, 168, 174, 195, 340],
        s1Name: 'Lương cơ bản',
        s2Name: 'Thưởng KPI'
      },
      tabs: [
        {
          name: 'Bang_luong_T12',
          title: 'BẢNG CHẤM CÔNG & TÍNH LƯƠNG TỔNG HỢP THÁNG 12/2026 (ĐVT: VNĐ)',
          subtitle: 'Phòng Tổ chức Nhân sự – Hành chính • 320 nhân sự toàn hệ thống • Đã đối soát BHXH & Thuế TNCN',
          headers: ['Ngày công', 'Mã NV', 'Họ và tên nhân sự', 'Chức danh / Bộ phận', 'Công TT', 'Lương P1+P2', 'Tổng thu nhập', 'BHXH & Thuế', 'Thực lĩnh', 'Trạng thái'],
          codePrefix: 'NV26-',
          rowCount: 320,
          entities: [
            'Nguyễn Minh Tuấn', 'Trần Thị Lan Anh', 'Lê Hoàng Nam', 'Phạm Thu Hương',
            'Võ Quốc Bảo', 'Đặng Thị Mai Phương', 'Bùi Đức Anh', 'Hoàng Ngọc Diệp',
            'Đỗ Văn Khánh', 'Ngô Thanh Thảo', 'Phan Gia Huy', 'Vũ Thị Hồng Nhung',
            'Lý Quang Vinh', 'Dương Mỹ Linh', 'Tạ Hữu Nghĩa', 'Trịnh Bảo Châu'
          ],
          items: [
            { name: 'Chuyên viên Kinh doanh B2B — Khối KD', unit: 'Tháng', basePrice: 16500000, costRate: 0.14 },
            { name: 'Kỹ sư Phần mềm Senior — Khối Công nghệ', unit: 'Tháng', basePrice: 28500000, costRate: 0.19 },
            { name: 'Chuyên viên Nhân sự Tổng hợp — Phòng HCNS', unit: 'Tháng', basePrice: 14800000, costRate: 0.12 },
            { name: 'Chuyên viên Phân tích Dữ liệu — Khối Data', unit: 'Tháng', basePrice: 22400000, costRate: 0.16 },
            { name: 'Trưởng nhóm Triển khai Dự án — Vận hành', unit: 'Tháng', basePrice: 31000000, costRate: 0.21 },
            { name: 'Chuyên viên Chăm sóc Khách hàng — CSKH', unit: 'Tháng', basePrice: 13200000, costRate: 0.11 },
            { name: 'Kế toán viên Thanh toán — Phòng TCKT', unit: 'Tháng', basePrice: 15600000, costRate: 0.13 },
            { name: 'Chuyên viên Marketing Số — Phòng MKT', unit: 'Tháng', basePrice: 18400000, costRate: 0.15 },
            { name: 'Kiểm thử phần mềm QA/QC — Khối Công nghệ', unit: 'Tháng', basePrice: 19200000, costRate: 0.15 },
            { name: 'Chuyên viên Hành chính Văn phòng — HCNS', unit: 'Tháng', basePrice: 12400000, costRate: 0.11 },
            { name: 'Chuyên viên Thiết kế UI/UX — Khối Sản phẩm', unit: 'Tháng', basePrice: 23800000, costRate: 0.17 },
            { name: 'Trưởng phòng Kinh doanh Khu vực — Khối KD', unit: 'Tháng', basePrice: 42000000, costRate: 0.24 },
            { name: 'Chuyên viên Pháp chế Nội bộ — Ban Pháp chế', unit: 'Tháng', basePrice: 21500000, costRate: 0.16 },
            { name: 'Kỹ sư Hạ tầng Hệ thống DevOps — Khối CNTT', unit: 'Tháng', basePrice: 32500000, costRate: 0.22 },
            { name: 'Chuyên viên Đào tạo L&D — Phòng HCNS', unit: 'Tháng', basePrice: 17200000, costRate: 0.14 },
            { name: 'Nhân viên Điều phối Kho vận — Vận hành', unit: 'Tháng', basePrice: 11800000, costRate: 0.11 }
          ],
          statuses: ['Đã duyệt công', 'Đã chuyển lương', 'Chờ xác nhận', 'Đạt KPI A', 'Đạt KPI B']
        },
        {
          name: 'Danh_gia_KPI_Q4',
          title: 'BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ HIỆU SUẤT KPI QUÝ IV/2026',
          subtitle: 'Điểm số KPI từng nhân sự làm căn cứ tính lương P3 và thưởng cuối năm',
          headers: ['Ngày ĐG', 'Mã NV', 'Họ và tên', 'Mục tiêu KPI trọng tâm', 'Điểm', 'Mức thưởng', 'Thưởng P3', 'Khấu trừ', 'Thực nhận', 'Xếp loại'],
          codePrefix: 'KPI4-',
          rowCount: 280,
          entities: [
            'Nguyễn Minh Tuấn', 'Trần Thị Lan Anh', 'Lê Hoàng Nam', 'Phạm Thu Hương',
            'Võ Quốc Bảo', 'Đặng Thị Mai Phương', 'Bùi Đức Anh', 'Hoàng Ngọc Diệp',
            'Đỗ Văn Khánh', 'Ngô Thanh Thảo', 'Phan Gia Huy', 'Vũ Thị Hồng Nhung'
          ],
          items: [
            { name: 'Hoàn thành chỉ tiêu doanh số và mở rộng khách hàng mới', unit: 'Quý', basePrice: 6500000, costRate: 0.10 },
            { name: 'Đảm bảo tiến độ release sản phẩm và tỷ lệ bug <1%', unit: 'Quý', basePrice: 8200000, costRate: 0.10 },
            { name: 'Đáp ứng SLA tuyển dụng và giữ chân nhân sự thử việc', unit: 'Quý', basePrice: 5400000, costRate: 0.08 },
            { name: 'Tối ưu quy trình vận hành và chỉ số hài lòng CSAT', unit: 'Quý', basePrice: 5800000, costRate: 0.08 },
            { name: 'Hoàn tất đối soát tài chính đúng hạn ngày mùng 05', unit: 'Quý', basePrice: 6100000, costRate: 0.09 },
            { name: 'Triển khai chiến dịch truyền thông đạt KPI chuyển đổi', unit: 'Quý', basePrice: 7200000, costRate: 0.10 }
          ],
          statuses: ['Loại A+', 'Loại A', 'Loại B', 'Đã phản hồi 1-1', 'Chờ ký duyệt']
        },
        {
          name: 'Tuyen_dung_2026',
          title: 'THEO DÕI PHỄU TUYỂN DỤNG & CHI PHÍ ONBOARDING NĂM 2026',
          subtitle: 'Quản lý ứng viên theo từng đợt tuyển dụng và nguồn hồ sơ',
          headers: ['Ngày nhận', 'Mã UV', 'Họ tên ứng viên', 'Vị trí ứng tuyển', 'Vòng', 'Ngân sách', 'Chi phí TD', 'Offer dự kiến', 'Chênh lệch', 'Kết quả'],
          codePrefix: 'TD26-',
          rowCount: 260,
          entities: [
            'Nguyễn Văn Hải', 'Trần Quỳnh Như', 'Lê Minh Khôi', 'Phạm Gia Bảo',
            'Võ Ngọc Hân', 'Đặng Trung Kiên', 'Bùi Thảo Vy', 'Hoàng Anh Tú',
            'Đỗ Nhật Minh', 'Ngô Khánh Linh', 'Phan Tấn Phát', 'Vũ Bảo Trâm'
          ],
          items: [
            { name: 'Kỹ sư Backend Node.js / Go — Khối CNTT', unit: 'Vị trí', basePrice: 12000000, costRate: 0.65 },
            { name: 'Chuyên viên Kinh doanh Doanh nghiệp B2B', unit: 'Vị trí', basePrice: 6500000, costRate: 0.58 },
            { name: 'Chuyên viên Quản trị Hệ thống & Cloud', unit: 'Vị trí', basePrice: 14500000, costRate: 0.70 },
            { name: 'Chuyên viên Phân tích Nghiệp vụ (BA)', unit: 'Vị trí', basePrice: 9200000, costRate: 0.62 },
            { name: 'Nhân viên Chăm sóc Khách hàng & Triển khai', unit: 'Vị trí', basePrice: 4800000, costRate: 0.52 },
            { name: 'Chuyên viên Tuyển dụng & Truyền thông nội bộ', unit: 'Vị trí', basePrice: 5600000, costRate: 0.55 }
          ],
          statuses: ['Đã nhận việc', 'Đã gửi Offer', 'Phỏng vấn V2', 'Lưu hồ sơ', 'Đang thử việc']
        },
        {
          name: 'Tong_hop_Phep',
          title: 'TỔNG HỢP NGÀY PHÉP NĂM & CHI PHÍ PHÚC LỢI 2026',
          subtitle: 'Thống kê quỹ phép năm theo khối phòng ban',
          headers: ['Ngày cập nhật', 'Mã khối', 'Phòng ban', 'Hạng mục phúc lợi', 'Quân số', 'Định mức', 'Ngân sách', 'Đã chi', 'Còn lại', 'Trạng thái'],
          codePrefix: 'PL26-',
          rowCount: 60,
          entities: ['Khối Công nghệ', 'Khối Kinh doanh', 'Khối Vận hành', 'Khối Tài chính', 'Phòng HCNS'],
          items: [
            { name: 'Khám sức khỏe định kỳ tổng quát 2026', unit: 'Người', basePrice: 1850000, costRate: 0.94 },
            { name: 'Bảo hiểm sức khỏe cao cấp nhân sự thâm niên', unit: 'Người', basePrice: 3200000, costRate: 0.96 },
            { name: 'Ngân sách Team Building và du lịch thường niên', unit: 'Người', basePrice: 4500000, costRate: 0.92 },
            { name: 'Quỹ đào tạo chuyên môn & thi chứng chỉ', unit: 'Người', basePrice: 2800000, costRate: 0.88 }
          ],
          statuses: ['Đã quyết toán', 'Đang triển khai', 'Đạt kế hoạch', 'Hoàn thành', 'Ổn định']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN CÔNG NGHỆ & DỊCH VỤ VIỆT PHÁT',
      branch: 'PHÂN HỆ TIỀN LƯƠNG, BHXH & CHI PHÍ HÀNH CHÍNH',
      mst: '0315284910',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '42.680', cash: '890', bank: '41.790', receivable: '14.200', payable: '28.450',
        rev: '18.400', cost: '12.650', profit: '5.750', stock: '1.850',
        arTotal: '14.200', arOverdue: '1.120', arInTerm: '13.080', arPct: 8,
        apTotal: '28.450', apOverdue: '0', apInTerm: '28.450', apPct: 0,
        yearRev: '142.800', yearCost: '118.450', yearProfit: '24.350'
      },
      partners: [
        'BHXH TP. Hồ Chí Minh', 'Cục Thuế TP. Hồ Chí Minh', 'Bảo hiểm PVI Sài Gòn', 'Bệnh viện Quốc tế Vinmec',
        'Công ty CP TopCV Việt Nam', 'VietnamWorks — Navigos Group', 'Tòa nhà Viettel Complex',
        'Công ty CP VPP Thiên Long', 'TNHH Dịch vụ Đào tạo PACE', 'Công ty CP Du lịch Vietravel',
        'Ngân hàng Techcombank — Chi lương', 'Công đoàn Cơ sở Việt Phát', 'TNHH Thiết bị Văn phòng Phong Vũ',
        'Công ty CP Nước uống Lavie', 'TNHH Sự kiện Ánh Dương', 'Khối Công nghệ — Tạm ứng đào tạo'
      ],
      descriptions: [
        { desc: 'Hạch toán bảng lương tháng và phụ cấp CBNV', debit: '6421', credit: '3341', prefix: 'BL' },
        { desc: 'Chuyển khoản chi trả lương qua ngân hàng', debit: '3341', credit: '1121', prefix: 'UNC' },
        { desc: 'Trích nộp BHXH, BHYT, BHTN định kỳ hàng tháng', debit: '3383', credit: '1121', prefix: 'BH' },
        { desc: 'Khấu trừ và nộp thuế TNCN quý vào NSNN', debit: '3335', credit: '1121', prefix: 'TNCN' },
        { desc: 'Thanh toán gói đăng tin tuyển dụng nhân sự', debit: '6427', credit: '331', prefix: 'TD' },
        { desc: 'Chi phí tổ chức khóa đào tạo quản lý cấp trung', debit: '6428', credit: '1121', prefix: 'DT' },
        { desc: 'Thanh toán phí bảo hiểm sức khỏe PVI cho CBNV', debit: '242', credit: '1121', prefix: 'PL' },
        { desc: 'Chi mua sắm văn phòng phẩm và thiết bị làm việc', debit: '6423', credit: '1111', prefix: 'PC' },
        { desc: 'Chi hỗ trợ khám sức khỏe định kỳ toàn công ty', debit: '6428', credit: '331', prefix: 'SK' },
        { desc: 'Thanh toán chi phí tổ chức Year End Party 2026', debit: '3531', credit: '1121', prefix: 'SKN' },
        { desc: 'Trích lập quỹ khen thưởng phúc lợi năm 2026', debit: '4212', credit: '3531', prefix: 'KT' },
        { desc: 'Tạm ứng kinh phí hoạt động Công đoàn cơ sở', debit: '3382', credit: '1121', prefix: 'CD' }
      ],
      inventoryItems: [
        { name: 'Laptop làm việc ThinkPad E14 Gen 6', qty: '18,00', val: '396,00', color: '#0068b7' },
        { name: 'Màn hình Dell UltraSharp 24 inch', qty: '24,00', val: '144,00', color: '#14b8a6' },
        { name: 'Bộ Welcome Kit nhân sự mới 2027', qty: '120,00', val: '78,00', color: '#f97316' },
        { name: 'Thẻ từ chấm công & dây đeo logo', qty: '250,00', val: '18,50', color: '#38bdf8' },
        { name: 'Ghế công thái học văn phòng', qty: '15,00', val: '67,50', color: '#8b5cf6' },
        { name: 'Văn phòng phẩm dự trữ Quý I/2027', qty: '45,00', val: '32,00', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'BÁO CÁO QUẢN TRỊ NGUỒN NHÂN LỰC 2026 & KẾ HOẠCH 2027', subtitle: 'Phòng Tổ chức Nhân sự – Hành chính • Công ty CP Việt Phát', tag: 'TRANG BÌA', bullets: ['Tổng quy mô nhân sự cuối năm 2026: 312 CBNV chính thức', 'Trình bày: Lê Minh Ngọc — Trưởng phòng HCNS', 'Mục tiêu: Tổng kết hiệu quả tổ chức và thông qua Quy chế 3P mới', 'Thời gian trình bày: Cuộc họp Ban Lãnh đạo tháng 12/2026'], chartTitle: 'TĂNG TRƯỞNG QUY MÔ NHÂN SỰ 2023–2026', chartBars: [{ label: '2023', val: 58 }, { label: '2024', val: 72 }, { label: '2025', val: 86 }, { label: '2026', val: 100 }], notes: 'Tổng quan chặng đường phát triển đội ngũ Việt Phát.' },
      { title: '2. Nội dung trình bày trọng tâm', subtitle: '05 trụ cột chiến lược Con người & Tổ chức', tag: 'MỤC LỤC', bullets: ['1. Cơ cấu tổ chức, định biên và hiệu quả tuyển dụng 2026', '2. Kết quả đánh giá hiệu suất KPI/OKR và phân bổ thưởng', '3. Kết quả khảo sát gắn kết nhân viên eNPS và Đào tạo L&D', '4. Đề xuất Quy chế lương 3P và Kế hoạch định biên 2027'], chartTitle: 'MỨC ĐỘ HOÀN THÀNH KPI PHÒNG HCNS (%)', chartBars: [{ label: 'Tuyển dụng', val: 94 }, { label: 'Giữ chân', val: 105 }, { label: 'Đào tạo', val: 96 }, { label: 'eNPS', val: 108 }], notes: 'Phòng HCNS hoàn thành vượt 3/4 chỉ tiêu trọng yếu.' },
      { title: '3. Toàn cảnh Cơ cấu Nhân sự cuối năm 2026', subtitle: '312 CBNV — Độ tuổi bình quân 28,6 — Tỷ lệ Đại học trở lên 94%', tag: 'CƠ CẤU', bullets: ['Khối Công nghệ & Sản phẩm: 112 nhân sự (35,9%)', 'Khối Kinh doanh & CSKH: 104 nhân sự (33,3%)', 'Khối Vận hành & Dự án: 55 nhân sự (17,6%)', 'Khối Hỗ trợ (TCKT, HCNS, Pháp chế): 41 nhân sự (13,2%)'], chartTitle: 'PHÂN BỔ NHÂN SỰ THEO KHỐI (%)', chartBars: [{ label: 'Công nghệ', val: 95 }, { label: 'Kinh doanh', val: 88 }, { label: 'Vận hành', val: 48 }, { label: 'Hỗ trợ', val: 36 }], notes: 'Tỷ lệ nhân sự khối hỗ trợ tối ưu dưới ngưỡng 14%.' },
      { title: '4. Kết quả Tuyển dụng & Phễu ứng viên 2026', subtitle: 'Tuyển mới 74 nhân sự — Đạt 94% định biên kế hoạch', tag: 'TUYỂN DỤNG', bullets: ['Tiếp nhận 2.840 hồ sơ từ các kênh chủ lực (LinkedIn, TopCV, Giới thiệu)', 'Nguồn nhân sự nội bộ giới thiệu chiếm 28% với tỷ lệ gắn bó cao nhất', 'Thời gian lấp đầy vị trí giảm từ 34 ngày xuống còn 27 ngày', 'Tỷ lệ ứng viên chấp nhận thư mời nhận việc (Offer Acceptance) đạt 86%'], chartTitle: 'TỶ LỆ TUYỂN MỚI THEO NGUỒN (%)', chartBars: [{ label: 'Giới thiệu', val: 78 }, { label: 'Job Board', val: 96 }, { label: 'LinkedIn', val: 64 }, { label: 'Headhunt', val: 32 }], notes: 'Chương trình thưởng giới thiệu nội bộ tiết kiệm 42% chi phí tuyển.' },
      { title: '5. Kiểm soát Biến động & Tỷ lệ nghỉ việc (Attrition)', subtitle: 'Giảm tỷ lệ nghỉ việc tự nguyện từ 12,4% xuống 8,6%', tag: 'GIỮ CHÂN', bullets: ['Tỷ lệ nghỉ việc tự nguyện thấp hơn 4,2 điểm % so trung bình ngành', 'Tỷ lệ vượt qua thử việc 60 ngày tăng mạnh lên 89,2%', 'Tỷ lệ giữ chân nhóm nhân sự chủ chốt (Key Talents) đạt 96,5%', '100% nhân sự nghỉ việc đều được phỏng vấn Exit Interview phân tích nguyên nhân'], chartTitle: 'TỶ LỆ NGHỈ VIỆC TỰ NGUYỆN Q1–Q4 (%)', chartBars: [{ label: 'Q1', val: 68 }, { label: 'Q2', val: 54 }, { label: 'Q3', val: 46 }, { label: 'Q4', val: 38 }], notes: 'Xu hướng ổn định dần qua từng quý.' },
      { title: '6. Tổng kết Đánh giá Hiệu suất KPI năm 2026', subtitle: '80,4% nhân sự đạt mức hoàn thành tốt và vượt kỳ vọng', tag: 'KPI 2026', bullets: ['Loại A+ (Xuất sắc): 38 CBNV (12,2%) — dẫn dắt các dự án trọng điểm', 'Loại A (Vượt kỳ vọng): 108 CBNV (34,6%)', 'Loại B (Đạt yêu cầu): 143 CBNV (45,8%)', '73,9% nhân sự tham gia chương trình hỗ trợ PIP đã cải thiện đạt chuẩn'], chartTitle: 'PHÂN BỔ XẾP LOẠI KPI TOÀN CÔNG TY (%)', chartBars: [{ label: 'A+', val: 28 }, { label: 'A', val: 76 }, { label: 'B', val: 100 }, { label: 'C', val: 18 }], notes: 'Đảm bảo kỷ luật phân loại, không đánh giá cào bằng.' },
      { title: '7. Cải tiến Hệ thống Lương 3P áp dụng 2027', subtitle: 'Công bằng nội bộ — Cạnh tranh thị trường — Gắn kết hiệu suất', tag: 'LƯƠNG 3P', bullets: ['P1 (65%): Lương theo giá trị vị trí công việc dựa trên 8 ngạch bậc', 'P2 (15%): Lương theo mức độ thành thạo khung năng lực cá nhân', 'P3 (20%): Lương hiệu suất biến đổi trực tiếp theo điểm KPI quý', 'Rà soát khung lương hàng năm theo khảo sát lương Mercer/Anphabe'], chartTitle: 'CƠ CẤU THU NHẬP THEO MÔ HÌNH 3P (%)', chartBars: [{ label: 'P1 Vị trí', val: 100 }, { label: 'P2 Năng lực', val: 28 }, { label: 'P3 KPI', val: 36 }, { label: 'Phúc lợi', val: 18 }], notes: 'Minh bạch hóa công thức tính thu nhập giúp tăng động lực.' },
      { title: '8. Chính sách Thưởng cuối năm & Phúc lợi toàn diện', subtitle: 'Tăng cường gói chăm sóc sức khỏe và cân bằng công việc', tag: 'PHÚC LỢI', bullets: ['Tháng lương thứ 13 cố định + Thưởng hiệu quả kinh doanh 0,5–3 tháng', 'Bảo hiểm sức khỏe cao cấp PVI mở rộng quyền lợi cho người thân cấp quản lý', 'Phụ cấp ăn trưa, gửi xe, điện thoại và chế độ làm việc Hybrid 2 ngày/tháng', 'Học bổng khuyến học và quà tặng các dịp lễ Tết cho gia đình CBNV'], chartTitle: 'MỨC ĐỘ HÀI LÒNG CÁC GÓI PHÚC LỢI (/5)', chartBars: [{ label: 'Thưởng Tết', val: 92 }, { label: 'BH Sức khỏe', val: 95 }, { label: 'Hybrid', val: 90 }, { label: 'Du lịch', val: 88 }], notes: 'Bảo hiểm sức khỏe là phúc lợi được đánh giá cao nhất.' },
      { title: '9. Hoạt động Đào tạo & Phát triển Năng lực (L&D)', subtitle: '7.840 giờ đào tạo — Bình quân 25,1 giờ/nhân sự/năm', tag: 'ĐÀO TẠO', bullets: ['Triển khai 32 khóa đào tạo chuyên môn, kỹ năng mềm và quản trị', 'Ra mắt cổng học trực tuyến LMS nội bộ với 48 học phần chuẩn hóa', 'Tài trợ 70% chi phí thi chứng chỉ quốc tế cho 18 chuyên viên xuất sắc', 'Điểm hài lòng sau đào tạo bình quân đạt 4,62/5,0'], chartTitle: 'SỐ GIỜ ĐÀO TẠO BÌNH QUÂN THEO QUÝ', chartBars: [{ label: 'Q1', val: 55 }, { label: 'Q2', val: 72 }, { label: 'Q3', val: 84 }, { label: 'Q4', val: 96 }], notes: 'Tập trung nâng cao năng lực ứng dụng AI và quản trị dự án.' },
      { title: '10. Quy hoạch Lộ trình Nghề nghiệp & Kế cận', subtitle: '68% vị trí quản lý cấp trung được bổ nhiệm từ nguồn nội bộ', tag: 'KẾ CẬN', bullets: ['Áp dụng lộ trình thăng tiến hai nhánh: Quản lý và Chuyên gia', 'Chương trình hạt giống lãnh đạo (HiPo) quy tụ 25 nhân sự tiềm năng', '34 CBNV được nâng bậc chuyên môn trong hai kỳ đánh giá năm 2026', 'Giảm phụ thuộc tuyển dụng cấp quản lý từ bên ngoài'], chartTitle: 'TỶ LỆ BỔ NHIỆM NỘI BỘ 2024–2026 (%)', chartBars: [{ label: '2024', val: 48 }, { label: '2025', val: 58 }, { label: '2026', val: 68 }, { label: 'KH 2027', val: 75 }], notes: 'Giúp giữ gìn bản sắc văn hóa và rút ngắn thời gian thích nghi.' },
      { title: '11. Kết quả Khảo sát Gắn kết Nhân viên (eNPS 2026)', subtitle: 'Tỷ lệ tham gia 94,2% — Chỉ số eNPS đạt +44 điểm (+9 điểm YoY)', tag: 'GẮN KẾT', bullets: ['61% nhân sự thuộc nhóm Ủng hộ mạnh mẽ (Promoters)', 'Văn hóa đồng đội và sự hỗ trợ của quản lý đạt điểm cao nhất (4,65/5)', 'Đề xuất cải thiện: bổ sung phòng họp nhỏ và công cụ tự động hóa', 'Cam kết công bố kế hoạch hành động sau khảo sát trong tháng 01/2027'], chartTitle: 'XU HƯỚNG CHỈ SỐ eNPS 2023–2026', chartBars: [{ label: '2023', val: 45 }, { label: '2024', val: 62 }, { label: '2025', val: 78 }, { label: '2026', val: 96 }], notes: 'eNPS +44 thuộc nhóm dẫn đầu trong khối công ty công nghệ VN.' },
      { title: '12. Hiệu quả Công tác Hành chính & Môi trường làm việc', subtitle: 'Số hóa 18 quy trình nội bộ — Tiết kiệm 14% chi phí văn phòng', tag: 'HÀNH CHÍNH', bullets: ['Tỷ lệ xử lý yêu cầu hành chính đúng SLA đạt 97,8%', 'Triển khai chấm công nhận diện khuôn mặt và đơn từ không giấy tờ', 'Hoàn tất diễn tập PCCC và kiểm tra an toàn lao động định kỳ 2 đợt/năm', 'Cải tạo khu vực Pantry và không gian nghỉ trưa cho nhân sự'], chartTitle: 'TỶ LỆ HỒ SƠ HÀNH CHÍNH SỐ HÓA (%)', chartBars: [{ label: 'Q1', val: 62 }, { label: 'Q2', val: 76 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 96 }], notes: 'Giảm 65% lượng giấy in ấn tiêu thụ trong năm.' },
      { title: '13. Kế hoạch Định biên Nhân sự năm 2027 (+48 vị trí)', subtitle: 'Tập trung nhân lực cho sản phẩm lõi và mở rộng thị trường', tag: 'ĐỊNH BIÊN', bullets: ['Tổng quy mô mục tiêu cuối năm 2027: 360 CBNV (+15,4%)', 'Khối Công nghệ & Dữ liệu tăng thêm 26 kỹ sư và chuyên viên BA', 'Khối Kinh doanh tăng thêm 17 chuyên viên tư vấn B2B & CSKH', 'Khối Vận hành & Hỗ trợ chỉ tăng chọn lọc 5 vị trí tối ưu năng suất'], chartTitle: 'PHÂN BỔ 48 VỊ TRÍ TUYỂN MỚI 2027', chartBars: [{ label: 'Công nghệ', val: 100 }, { label: 'Kinh doanh', val: 65 }, { label: 'Vận hành', val: 15 }, { label: 'Hỗ trợ', val: 8 }], notes: 'Ưu tiên tuyển dụng hoàn tất 60% chỉ tiêu trong nửa đầu năm.' },
      { title: '14. Dự toán Ngân sách Quỹ lương & Phúc lợi 2027', subtitle: 'Tổng ngân sách 118,5 tỷ đồng — Giữ tỷ lệ CPNS/Doanh thu <18,5%', tag: 'NGÂN SÁCH', bullets: ['Quỹ lương cố định và phụ cấp: 78,2 tỷ đồng', 'Quỹ thưởng KPI quý và tháng lương 13: 23,6 tỷ đồng', 'Các khoản trích nộp BHXH, BHYT, BHTN, Công đoàn: 12,8 tỷ đồng', 'Ngân sách đào tạo, tuyển dụng và phúc lợi: 3,9 tỷ đồng'], chartTitle: 'CƠ CẤU NGÂN SÁCH HR 2027 (%)', chartBars: [{ label: 'Lương', val: 100 }, { label: 'Thưởng', val: 34 }, { label: 'Bảo hiểm', val: 18 }, { label: 'L&D/PL', val: 8 }], notes: 'Quỹ thưởng tăng theo đà tăng trưởng lợi nhuận cam kết.' },
      { title: '15. Lộ trình Chuyển đổi Số Quản trị Nhân sự 2027', subtitle: 'Triển khai Hợp đồng lao động điện tử và Dashboard HR Analytics', tag: 'SỐ HÓA HR', bullets: ['Q1/2027: Áp dụng 100% hợp đồng lao động điện tử có chữ ký số', 'Q2/2027: Ra mắt cổng tự phục vụ nhân viên (ESS Mobile App)', 'Q3/2027: Tích hợp dữ liệu đánh giá KPI trực tiếp sang bảng lương', 'Q4/2027: Hoàn thiện hệ thống cảnh báo sớm nguy cơ nghỉ việc'], chartTitle: 'MỨC ĐỘ TỰ ĐỘNG HÓA QUY TRÌNH HR (%)', chartBars: [{ label: 'Q1', val: 72 }, { label: 'Q2', val: 82 }, { label: 'Q3', val: 91 }, { label: 'Q4', val: 98 }], notes: 'Giải phóng 40% thời gian nhập liệu thủ công cho đội C&B.' },
      { title: '16. Quản trị Rủi ro Nhân sự & Tuân thủ Pháp luật', subtitle: 'Không để xảy ra tranh chấp lao động hay vi phạm bảo mật', tag: 'RỦI RO HR', bullets: ['Rà soát định kỳ 100% mẫu hợp đồng, phụ lục và nội quy đã đăng ký Sở LĐ', 'Đào tạo nhận thức an toàn thông tin và bảo mật dữ liệu cá nhân (NĐ 13)', 'Xây dựng phương án dự phòng nhân sự cho 15 vị trí trọng yếu', 'Tổ chức đối thoại định kỳ tại nơi làm việc mỗi quý'], chartTitle: 'CHỈ SỐ TUÂN THỦ QUY ĐỊNH LAO ĐỘNG (%)', chartBars: [{ label: 'Hợp đồng', val: 100 }, { label: 'BHXH', val: 100 }, { label: 'ATVSLĐ', val: 96 }, { label: 'Bảo mật', val: 94 }], notes: 'Đảm bảo sẵn sàng trước mọi đợt thanh tra chuyên ngành.' },
      { title: '17. Kiến nghị Trình Ban Tổng Giám đốc Phê duyệt', subtitle: '04 quyết định triển khai áp dụng từ ngày 01/01/2027', tag: 'ĐỀ XUẤT', bullets: ['Ban hành Nội quy lao động cập nhật và Quy chế lương 3P phiên bản 2027', 'Phê duyệt định biên tăng mới 48 nhân sự và ngân sách HR 118,5 tỷ', 'Phê duyệt ngân sách cải tạo 04 phòng họp nhỏ Phone Booth tại VP', 'Thông qua kế hoạch đào tạo AI ứng dụng cho 100% CBNV trong Q1/2027'], chartTitle: 'MỨC ĐỘ ĐỒNG THUẬN CÁC KHỐI (%)', chartBars: [{ label: 'Công nghệ', val: 96 }, { label: 'Kinh doanh', val: 94 }, { label: 'Vận hành', val: 92 }, { label: 'Hỗ trợ', val: 98 }], notes: 'Đã lấy ý kiến đóng góp từ toàn bộ Trưởng bộ phận.' },
      { title: '18. Tổng kết & Cam kết Đồng hành 2027', subtitle: 'Con người hạnh phúc — Tổ chức hiệu suất — Tăng trưởng bền vững', tag: 'TỔNG KẾT', bullets: ['Xây dựng môi trường làm việc công bằng, minh bạch và giàu cơ hội học hỏi', 'Đồng hành sát sao cùng các Trưởng khối trong tuyển dụng và phát triển đội ngũ', 'Cảm ơn Ban Lãnh đạo đã luôn ưu tiên đầu tư cho nguồn nhân lực', 'Liên hệ Phòng HCNS: hr@vietphatcorp.vn • Cổng nội bộ: portal.vietphat.vn'], chartTitle: 'CHỈ SỐ MỤC TIÊU NHÂN SỰ 2027', chartBars: [{ label: 'eNPS', val: 95 }, { label: 'Giữ chân', val: 96 }, { label: 'Lấp đầy', val: 95 }, { label: 'Đào tạo', val: 92 }], notes: 'Kết thúc phần trình bày, mở phiên thảo luận.' }
    ],
    forms: {
      title: 'Khảo sát Mức độ Gắn kết Nhân viên (eNPS) & Môi trường làm việc 2026',
      description: 'Khảo sát hoàn toàn ẩn danh nhằm lắng nghe phản hồi chân thực của toàn thể CBNV về chế độ đãi ngộ, văn hóa đội nhóm, đào tạo và cơ sở vật chất văn phòng cho kế hoạch cải tiến năm 2027.',
      responseCount: 294,
      mediaCaption: 'Hình minh họa: Lộ trình phát triển nghề nghiệp & Chính sách 3P tại Việt Phát 2027',
      flowTitle: 'CHU TRÌNH QUẢN TRỊ HIỆU SUẤT & PHÁT TRIỂN NHÂN SỰ',
      flowSteps: [
        { title: '1. Thiết lập KPI', sub: 'Đầu mỗi quý (SMART)' },
        { title: '2. Kèm cặp & Đào tạo', sub: 'Review 1-1 hàng tháng' },
        { title: '3. Đánh giá 360°', sub: 'Xếp loại minh bạch' },
        { title: '4. Thưởng & Thăng tiến', sub: 'Lương P3 & Quy hoạch' }
      ],
      pieLabels: ['Ủng hộ mạnh mẽ (61,2%)', 'Trung lập tích cực (24,5%)', 'Cần cải thiện thêm (10,2%)', 'Ý kiến khác (4,1%)'],
      barLabels: ['Bổ sung phòng họp trực tuyến', 'Khóa đào tạo AI thực chiến', 'Mở rộng chính sách Hybrid', 'Tăng ngân sách sức khỏe'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin phân nhóm (Ẩn danh)',
          desc: 'Thông tin chỉ phục vụ thống kê tổng hợp theo khối, không lưu định danh cá nhân.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị đang làm việc tại khối phòng ban nào?', required: true, options: ['Khối Công nghệ & Sản phẩm', 'Khối Kinh doanh & CSKH', 'Khối Vận hành & Dự án', 'Khối Tài chính – HCNS – Pháp chế'] },
            { type: 'media', title: 'Câu 2. Đánh giá mức độ dễ hiểu của mô hình lộ trình phát triển và lương thưởng 3P mới', required: true, options: ['Rất rõ ràng và tạo động lực làm việc', 'Khá rõ, mong muốn có thêm buổi Q&A giải đáp', 'Cần làm rõ thêm tiêu chí xét bậc năng lực P2'] },
            { type: 'radio', title: 'Câu 3. Thâm niên công tác hiện tại của Anh/Chị tại Công ty?', required: true, options: ['Dưới 06 tháng', 'Từ 06 tháng đến dưới 02 năm', 'Từ 02 năm đến dưới 05 năm', 'Từ 05 năm trở lên'] },
            { type: 'checkbox', title: 'Câu 4. Những yếu tố nào giữ chân Anh/Chị gắn bó lâu dài nhất với Công ty?', options: ['Môi trường đồng nghiệp thân thiện, hỗ trợ', 'Thu nhập và thưởng hiệu suất minh bạch', 'Cơ hội học hỏi và thăng tiến rõ ràng', 'Chính sách giờ làm linh hoạt và phúc lợi sức khỏe', 'Sự tin tưởng vào định hướng của Ban Lãnh đạo'] }
          ]
        },
        {
          title: 'Phần 2/4: Văn hóa Đội nhóm & Quản lý trực tiếp',
          desc: 'Đánh giá chất lượng phối hợp hàng ngày và sự đồng hành từ cấp quản lý.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ sẵn sàng giới thiệu Công ty là nơi làm việc tốt cho bạn bè, người thân?', lowLabel: '1 — Không sẵn sàng', highLabel: '5 — Rất sẵn sàng', required: true },
            { type: 'scale', title: 'Câu 6. Quản lý trực tiếp thường xuyên phản hồi mang tính xây dựng và hỗ trợ Anh/Chị tháo gỡ khó khăn?', lowLabel: '1 — Hoàn toàn không đồng ý', highLabel: '5 — Hoàn toàn đồng ý', required: true },
            { type: 'grid', title: 'Câu 7. Mức độ hài lòng với môi trường và văn hóa làm việc hiện tại', rows: ['Tinh thần hợp tác giữa các phòng ban', 'Tính công bằng trong đánh giá KPI', 'Sự lắng nghe ý kiến từ cấp trên', 'Cân bằng giữa công việc và cuộc sống'], cols: ['Chưa hài lòng', 'Bình thường', 'Hài lòng', 'Rất hài lòng'], required: true },
            { type: 'radio', title: 'Câu 8. Tần suất trao đổi 1-1 giữa Anh/Chị và quản lý trực tiếp hiện nay?', options: ['Định kỳ 2 tuần hoặc 1 tháng/lần', 'Mỗi quý một lần khi đánh giá KPI', 'Chỉ trao đổi khi có việc phát sinh', 'Chưa duy trì trao đổi 1-1 định kỳ'] },
            { type: 'text', title: 'Câu 9. Điều gì trong cách phối hợp nội bộ cần cải thiện sớm nhất?', placeholder: 'Chia sẻ đề xuất cải thiện phối hợp liên phòng ban...' }
          ]
        },
        {
          title: 'Phần 3/4: Đãi ngộ, Phúc lợi & Đào tạo Phát triển',
          desc: 'Cơ sở để Phòng HCNS tối ưu gói phúc lợi và chương trình đào tạo năm 2027.',
          questions: [
            { type: 'scale', title: 'Câu 10. Mức độ hài lòng của Anh/Chị đối với tổng thu nhập và chế độ phúc lợi hiện tại?', lowLabel: '1 — Chưa hài lòng', highLabel: '5 — Rất hài lòng' },
            { type: 'grid', title: 'Câu 11. Đánh giá mức độ hữu ích của các chương trình phúc lợi & đào tạo', rows: ['Gói bảo hiểm sức khỏe cao cấp PVI', 'Chính sách làm việc Hybrid linh hoạt', 'Nền tảng học trực tuyến LMS nội bộ', 'Hoạt động gắn kết Team Building & YEP'], cols: ['Ít sử dụng', 'Bình thường', 'Hữu ích', 'Rất hữu ích'] },
            { type: 'checkbox', title: 'Câu 12. Kỹ năng nào Anh/Chị mong muốn được Công ty tổ chức đào tạo trong năm 2027?', options: ['Ứng dụng AI tăng năng suất công việc', 'Quản trị dự án và quản lý thời gian', 'Kỹ năng thuyết trình & đàm phán khách hàng', 'Phân tích dữ liệu và lập báo cáo trực quan', 'Kỹ năng lãnh đạo dành cho quản lý mới'] },
            { type: 'radio', title: 'Câu 13. Hình thức đào tạo nào phù hợp nhất với lịch trình của Anh/Chị?', options: ['Workshop thực hành trực tiếp 1 buổi', 'Học trực tuyến ngắn (Micro-learning 30 phút)', 'Cố vấn kèm cặp 1-1 theo dự án thực tế', 'Tài trợ học phí khóa học chuyên sâu bên ngoài'] },
            { type: 'radio', title: 'Câu 14. Đánh giá mức độ nhanh chóng của bộ phận C&B khi giải đáp thắc mắc lương, BHXH, thuế?', options: ['Rất nhanh và nhiệt tình', 'Đáp ứng đúng hạn quy định', 'Cần phản hồi nhanh hơn vào kỳ chốt lương'] }
          ]
        },
        {
          title: 'Phần 4/4: Cơ sở vật chất Văn phòng & Đề xuất 2027',
          desc: 'Đóng góp nâng cấp không gian làm việc và các dịch vụ hành chính.',
          questions: [
            { type: 'scale', title: 'Câu 15. Mức độ hài lòng về không gian làm việc, ánh sáng, điều hòa và trang thiết bị?', lowLabel: '1 — Chưa đạt', highLabel: '5 — Rất tốt' },
            { type: 'checkbox', title: 'Câu 16. Hạng mục văn phòng nào nên ưu tiên nâng cấp trong Quý I/2027?', options: ['Bổ sung buồng họp nhỏ cách âm (Phone Booth)', 'Nâng cấp tốc độ Wifi tại khu vực phòng họp lớn', 'Đa dạng hóa đồ uống và đồ ăn nhẹ tại Pantry', 'Bổ sung ghế công thái học và giá đỡ laptop'] },
            { type: 'text', title: 'Câu 17. Anh/Chị mong muốn chủ đề hoặc hoạt động gì cho sự kiện Year End Party & Team Building tới?', placeholder: 'Nhập ý tưởng sự kiện gắn kết...' },
            { type: 'text', title: 'Câu 18. Lời nhắn gửi hoặc đề xuất trực tiếp tới Ban Giám đốc & Phòng HCNS', placeholder: 'Mọi ý kiến ẩn danh đều được trân trọng tiếp thu...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'CẢI TẠO KHÔNG GIAN VĂN PHÒNG LÀM VIỆC TẦNG 5 — VIỆT PHÁT',
      drawingName: 'MẶT BẰNG BỐ TRÍ BÀN LÀM VIỆC, PHÒNG ĐÀO TẠO & PANTRY',
      drawingCode: 'KT-VP05 / REV.03',
      designer: 'KTS. PHẠM HOÀNG LONG',
      checker: 'KTS. LÊ MINH CHÂU',
      scale: '1:100',
      rooms: [
        'SẢNH LỄ TÂN CHÍNH', 'PHÒNG PHỎNG VẤN 01', 'PHÒNG PHỎNG VẤN 02', 'PHÒNG HCNS & LƯU HỒ SƠ',
        'KHU LÀM VIỆC KHỐI CNTT', 'KHU LÀM VIỆC KINH DOANH', 'PHÒNG ĐÀO TẠO 60 CHỖ', 'PHONE BOOTH CÁCH ÂM',
        'KHU VỰC PANTRY & RELAX', 'PHÒNG HỌP BAN GIÁM ĐỐC', 'KHO VĂN PHÒNG PHẨM', 'LÕI THANG MÁY & PCCC'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ NỘI THẤT & VÁCH NGĂN VĂN PHÒNG',
      scheduleRows: [
        ['B01', 'Cụm bàn làm việc 4 chỗ có vách nỉ', '2800×1200', '42', 'Gỗ MDF An Cường'],
        ['G01', 'Ghế công thái học lưng lưới', '650×650', '168', 'Bảo hành 5 năm'],
        ['PB1', 'Buồng họp cách âm Phone Booth', '1200×1200', '04', 'Kính hộp 2 lớp'],
        ['VK1', 'Vách kính cường lực phòng họp', 'H=2800mm', '64m²', 'Kính 12mm dán film'],
        ['T01', 'Tủ locker cá nhân khóa mã số', '400×450', '180', 'Thép sơn tĩnh điện'],
        ['AC1', 'Hệ thống kiểm soát cửa FaceID', 'Cửa chính', '04', 'Đồng bộ chấm công']
      ]
    },
    ps: {
      brandBadge: 'VIỆT PHÁT CAREERS',
      tagText: 'CHIẾN DỊCH TUYỂN DỤNG',
      promoBadge: 'Q1 / 2027',
      headline: 'CHIÊU MỘ NHÂN TÀI 2027',
      subhead: '48 Vị trí Công nghệ & Kinh doanh • Thu nhập 3P • Môi trường Hybrid',
      footerLeft: 'Phòng Nhân sự: hr@vietphatcorp.vn',
      footerRight: 'careers.vietphat.vn',
      gradient: 'linear-gradient(145deg, #064e3b 0%, #0f766e 50%, #115e59 100%)',
      accentColor: '#34d399',
      heroTitle: 'WE ARE HIRING — JOIN OUR TEAM',
      layers: [
        { type: 'group', name: 'Brand_Header', expanded: true, children: [
          { id: 'logo', name: 'Logo_VietPhat_White', color: '#34d399', kind: 'shape' },
          { id: 'badge', name: 'Pill_Q1_2027_Hiring', color: '#facc15', kind: 'shape' },
          { id: 'tag', name: 'Text_Careers_Tagline', color: '#d1fae5', kind: 'text' }
        ]},
        { type: 'group', name: 'Headline_Copy', expanded: true, children: [
          { id: 'text', name: 'Headline_ChieuMoNhanTai', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subcopy_Benefits_3P', color: '#a7f3d0', kind: 'text' },
          { id: 'cta', name: 'CTA_Apply_Now_Btn', color: '#10b981', kind: 'shape' }
        ]},
        { type: 'group', name: 'Hero_Photo_Composite', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#059669,#34d399)', isVideoLayer: true },
          { id: 'mockup', name: 'Team_Office_Backdrop', color: '#047857', kind: 'shape' },
          { id: 'frame', name: 'Highlight_Stroke_Emerald', color: '#6ee7b7', kind: 'shape' },
          { id: 'colorlut', name: 'Color_Balance_Warm', color: '#14b8a6', kind: 'shape' }
        ]},
        { type: 'group', name: 'Background_Layout', expanded: true, children: [
          { id: 'shapes', name: 'Abstract_Dots_Pattern', color: '#34d399', kind: 'shape' },
          { id: 'glow', name: 'Radial_Light_Center', color: '#2dd4bf', kind: 'shape' },
          { id: 'foot', name: 'Footer_QR_Contact', color: '#99f6e4', kind: 'text' },
          { id: 'bg', name: 'Background_Teal_Gradient', color: 'linear-gradient(135deg,#064e3b,#0f766e)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
