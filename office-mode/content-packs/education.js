(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('education', {
    id: 'education',
    name: 'Giáo dục – Nghiên cứu – Đào tạo',
    orgName: 'HỌC VIỆN ĐÀO TẠO & NGHIÊN CỨU QUẢN TRỊ EDUVIET',
    deptName: 'Phòng Đào tạo Sau Đại học & Hội đồng Khoa học',
    docCode: 'Số: 68/ĐC-ĐT',
    docDate: 'Hà Nội, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bang_diem_tong_ket_hoc_phan_HK1_2026.xlsx', 'Du_toan_kinh_phi_de_tai_NCKH_2027.xlsx', 'Thong_ke_ket_qua_khao_sat_giang_vien.xlsx', 'Ke_hoach_giang_day_va_gio_chuan_2027.xlsx', 'Theo_doi_tien_do_luan_van_thac_si_K28.xlsx'],
      misa: ['Hach_toan_thu_hoc_phi_khoa_K28_2026', 'Chi_thu_lao_giang_vien_thinh_giang_T12', 'Giai_ngan_kinh_phi_de_tai_NCKH_cap_bo', 'Chi_phi_mua_ban_quyen_co_so_du_lieu_IEEE', 'Hoc_bong_khuyen_hoc_sinh_vien_xuat_sac'],
      autocad: ['Mat_bang_giang_duong_da_nang_300_cho.dwg', 'Thiet_ke_phong_thi_nghiem_AI_Robotics.dwg', 'Mat_bang_thu_vien_so_va_khu_tu_hoc.dwg', 'Bo_tri_hoi_truong_bao_ve_luan_an_tien_si.dwg', 'So_do_ky_tuc_xa_va_khu_nghi_giang_vien.dwg'],
      photoshop: ['Bia_Giao_trinh_Quan_tri_Chien_luoc_2027.psd', 'Poster_Hoi_thao_Khoa_hoc_Quoc_gia_2027.psd', 'Banner_Tuyen_sinh_Thac_si_MBA_Khoa_29.psd', 'Standee_Chuong_trinh_Hoc_bong_Tai_nang.psd', 'Certificate_Chung_nhan_Hoan_thanh_Khoa_hoc.psd'],
      word: ['De_cuong_chi_tiet_hoc_phan_Quan_tri_So.docx', 'Bao_cao_de_tai_NCKH_cap_co_so_2026.docx', 'Luan_van_nghien_cuu_chuyen_nganh_v5.docx', 'Ke_hoach_dao_tao_noi_bo_giang_vien_2027.docx', 'Quy_che_kiem_dinh_chat_luong_chuong_trinh.docx'],
      powerpoint: ['Bai_giang_Chuong_1_Chuyen_doi_So_DN.pptx', 'Bao_cao_Nghiem_thu_De_tai_NCKH_2026.pptx', 'Bao_ve_Luan_van_Tot_nghiep_K28_Final.pptx', 'Tong_ket_Cong_tac_Dao_tao_va_Tuyen_sinh.pptx', 'Gioi_thieu_Chuong_trinh_Dao_tao_Chuan_AUN.pptx'],
      canva: ['Slide_Bai_giang_Thiet_ke_Chuong_trinh_Moi', 'Infographic_Lo_trinh_Hoc_tap_4_Nam_CNTT', 'Ban_tin_Nghien_cuu_Khoa_hoc_Thang_12', 'Poster_Tuyen_sinh_Khoa_Dao_tao_Ngan_han', 'Template_Bao_cao_Khoa_luan_Sinh_vien'],
      gdocs: ['De_cuong_chi_tiet_mon_Phan_tich_Du_lieu', 'Tai_lieu_huong_dan_trinh_bay_Luan_van_APA', 'Bien_ban_hoi_dong_xet_duyet_de_tai_NCKH', 'Ke_hoach_to_chuc_Semina_Khoa_hoc_Thang_1', 'Tong_hop_nhan_xet_phan_bien_bai_bao_ISI'],
      gsheets: ['Bang_diem_qua_trinh_va_thi_het_mon_K28', 'Theo_doi_bai_bao_khoa_hoc_Scopus_2026', 'Lich_phan_cong_giang_day_HK2_2026_2027', 'Danh_sach_hoc_vien_va_hoc_phi_Q4', 'Tracking_Ho_so_Kiem_dinh_Chat_luong_AUN'],
      gforms: ['Khao_sat_chat_luong_giang_day_hoc_phan_HK1', 'Dang_ky_de_tai_nghien_cuu_khoa_hoc_2027', 'Phieu_danh_gia_sau_khoa_dao_tao_noi_bo', 'Dang_ky_tham_du_Hoi_thao_Khoa_hoc_2027', 'Thu_thap_y_kien_cuu_hoc_vien_ve_chuong_trinh']
    },
    doc: {
      headerText: 'ĐỀ CƯƠNG CHI TIẾT HỌC PHẦN & BÁO CÁO ĐỀ TÀI NGHIÊN CỨU KHOA HỌC 2026',
      footerLeft: 'Học viện Đào tạo & Nghiên cứu Quản trị EduViet — Chuẩn kiểm định AUN-QA',
      coverTitle: 'ĐỀ CƯƠNG CHI TIẾT HỌC PHẦN ĐÀO TẠO SAU ĐẠI HỌC\nVÀ BÁO CÁO TỔNG KẾT ĐỀ TÀI NGHIÊN CỨU KHOA HỌC 2026',
      coverSubtitle: 'Chuyên ngành: Quản trị Hệ thống Thông tin & Chuyển đổi Số Doanh nghiệp • Mã học phần: MGT-704',
      coverMeta: [
        ['Cơ sở đào tạo:', 'Học viện Đào tạo & Nghiên cứu Quản trị EduViet'],
        ['Đơn vị chủ trì:', 'Khoa Quản trị & Công nghệ — Phòng Đào tạo Sau Đại học'],
        ['Chủ nhiệm đề tài:', 'PGS.TS. Nguyễn Minh Trí — Giảng viên cao cấp'],
        ['Thành viên biên soạn:', 'TS. Lê Thị Hồng Hạnh • ThS. Trần Văn Khánh'],
        ['Ngày nghiệm thu bản thảo:', '17/12/2026 (Trình Hội đồng Khoa học & Đào tạo)']
      ],
      execSummary: [
        'Tài liệu kết hợp Đề cương chi tiết học phần cốt lõi "Quản trị Chuyển đổi Số và Phân tích Dữ liệu Doanh nghiệp (MGT-704)" cùng Báo cáo tổng kết kết quả nghiên cứu khoa học cấp cơ sở năm 2026 về "Tác động của tự động hóa quy trình và phân tích dữ liệu đến năng suất lao động tại các doanh nghiệp vừa và nhỏ Việt Nam".',
        'Trong năm học 2025–2026, Học viện đã đào tạo 1.480 học viên cao học và 2.650 học viên các chương trình đào tạo nội bộ doanh nghiệp, công bố 24 bài báo trên các tạp chí uy tín trong nước và danh mục Scopus/WoS, đồng thời đạt tỷ lệ hài lòng của người học 4,71/5,0 điểm qua khảo sát cuối kỳ.'
      ],
      chartTitle: 'Biểu đồ Tỷ lệ Đạt Chuẩn đầu ra Học phần & Điểm Đánh giá Học viên Theo Khóa (2026)',
      chartLabels: ['K26-HN', 'K27-HCM', 'K28-HN', 'DN-Inhouse'],
      chartValues: [91, 93, 95, 97],
      chart2Title: 'Phân bổ Thời lượng Giảng dạy Theo Phương pháp Sư phạm Chuẩn AUN-QA (%)',
      chart2Labels: ['Lý thuyết nền', 'Case Study thực tế', 'Thảo luận nhóm', 'Thực hành Lab', 'Đồ án cuối kỳ'],
      chart2Values: [28, 26, 18, 16, 12],
      pages: [
        {
          id: 'edu-p1', chapter: 'CHƯƠNG 1: THÔNG TIN CHUNG & MỤC TIÊU CHUẨN ĐẦU RA HỌC PHẦN', tocLabel: '1.1. Mô tả học phần, số tín chỉ và điều kiện tiên quyết',
          heading: '1.1. Mô tả học phần, số tín chỉ và điều kiện tiên quyết',
          paragraphs: [
            'Học phần MGT-704 (03 tín chỉ — 45 tiết chuẩn quy đổi, gồm 25 tiết lý thuyết chuyên sâu và 20 tiết thảo luận tình huống thực tiễn/thực hành phân tích số liệu) trang bị cho học viên tư duy hệ thống về chuyển đổi mô hình kinh doanh, quản trị dữ liệu doanh nghiệp và phương pháp đánh giá hiệu quả đầu tư công nghệ (ROI).',
            'Học phần đóng vai trò cầu nối giữa khối kiến thức nền tảng (Quản trị chiến lược, Nguyên lý kế toán quản trị) với nhóm học phần chuyên đề nâng cao và Luận văn tốt nghiệp thạc sĩ.'
          ],
          table: {
            headers: ['Thông số Học phần', 'Quy định chi tiết', 'Ghi chú triển khai'],
            rows: [
              ['Mã học phần & Số tín chỉ', 'MGT-704 • 03 Tín chỉ (3,0 ECTS x 2)', 'Bắt buộc đối với chuyên ngành QTKD Số'],
              ['Phân bổ thời lượng (45 tiết)', '25 Lý thuyết + 12 Case Study + 8 Lab', 'Yêu cầu tự học ngoài giờ: 90 giờ'],
              ['Học phần tiên quyết', 'MGT-601 (Quản trị Chiến lược hiện đại)', 'Hoặc có >= 2 năm kinh nghiệm quản lý'],
              ['Ngôn ngữ giảng dạy & Tài liệu', 'Tiếng Việt (Giáo trình song ngữ Anh–Việt)', 'Tài liệu đọc Harvard Business Review']
            ]
          }
        },
        {
          id: 'edu-p2', tocLabel: '1.2. Ma trận Chuẩn đầu ra Học phần (CLO) gắn với PLO Chương trình',
          heading: '1.2. Ma trận Chuẩn đầu ra Học phần (CLO) gắn với PLO Chương trình',
          paragraphs: [
            'Theo khung kiểm định chất lượng AUN-QA, toàn bộ nội dung bài giảng, tình huống thảo luận và câu hỏi kiểm tra đánh giá đều được ánh xạ chặt chẽ tới 04 Chuẩn đầu ra học phần (Course Learning Outcomes — CLO), đảm bảo đo lường chính xác năng lực nhận thức bậc cao theo thang Bloom (Phân tích – Đánh giá – Sáng tạo).',
            'Mỗi CLO tương ứng với tỷ trọng trọng số đánh giá cụ thể trong điểm quá trình và bài thi kết thúc học phần.'
          ],
          table: {
            headers: ['Mã CLO', 'Mô tả Chuẩn đầu ra năng lực người học', 'Mức Bloom', 'Ánh xạ PLO'],
            rows: [
              ['CLO 1', 'Phân tích được các động lực và rào cản của chuyển đổi số doanh nghiệp VN', 'Bậc 4 (Phân tích)', 'PLO 1, PLO 2'],
              ['CLO 2', 'Thiết kế khung kiến trúc dữ liệu và bộ chỉ số KPI ra quyết định điều hành', 'Bậc 5 (Đánh giá)', 'PLO 3, PLO 4'],
              ['CLO 3', 'Xây dựng được lộ trình triển khai giải pháp số kèm dự toán ngân sách ROI', 'Bậc 6 (Sáng tạo)', 'PLO 5'],
              ['CLO 4', 'Thể hiện năng lực làm việc nhóm, phản biện học thuật và đạo đức dữ liệu', 'Thái độ / Kỹ năng', 'PLO 6, PLO 7']
            ]
          }
        },
        {
          id: 'edu-p3', tocLabel: '1.3. Cơ cấu đánh giá kết quả học tập và Thang điểm Rubric',
          heading: '1.3. Cơ cấu đánh giá kết quả học tập và Thang điểm Rubric',
          paragraphs: [
            'Điểm tổng kết học phần được tổng hợp từ 04 thành phần: Chuyên cần & Đóng góp thảo luận trên lớp (10%), Bài tập phân tích dữ liệu cá nhân (20%), Đề án nhóm giải quyết bài toán doanh nghiệp thực tế (30%) và Tiểu luận/Thi hết học phần (40%).',
            'Học viên phải đạt tối thiểu 5,0/10 ở bài đánh giá cuối kỳ và tham dự tối thiểu 80% thời lượng lên lớp mới đủ điều kiện xét đạt học phần.'
          ],
          quote: 'Mọi bài nộp đề án và báo cáo nghiên cứu đều được kiểm tra tỷ lệ trùng lặp học thuật qua phần mềm Turnitin (ngưỡng cho phép tối đa <= 18% không tính danh mục tài liệu tham khảo).'
        },
        {
          id: 'edu-p4', chapter: 'CHƯƠNG 2: NỘI DUNG GIẢNG DẠY CHI TIẾT THEO 15 TUẦN HỌC', tocLabel: '2.1. Học phần Lý thuyết nền tảng & Khung phân tích Chiến lược (Tuần 1–5)',
          heading: '2.1. Học phần Lý thuyết nền tảng & Khung phân tích Chiến lược (Tuần 1–5)',
          paragraphs: [
            'Năm tuần học đầu tiên tập trung hệ thống hóa khung lý thuyết về nền kinh tế số, chuỗi giá trị thông minh của Michael Porter cập nhật thời đại dữ liệu, phương pháp đánh giá mức độ trưởng thành số (Digital Maturity Index) của doanh nghiệp Việt Nam và phân tích bài học thành công/thất bại điển hình từ các tập đoàn trong nước.',
            'Học viên được yêu cầu đọc trước 02 nghiên cứu tình huống (Case Study) mỗi tuần và nộp tóm tắt phản biện 500 chữ trên hệ thống LMS trước buổi học 24 giờ.'
          ],
          bullets: [
            'Tuần 1–2: Khung lý thuyết Chuyển đổi số 3 trụ cột (Trải nghiệm KH — Quy trình — Mô hình KD).',
            'Tuần 3–4: Đánh giá mức độ sẵn sàng tổ chức, văn hóa dữ liệu và quản trị sự thay đổi (ADKAR).',
            'Tuần 5: Kiểm tra giữa kỳ đợt 1 — Phân tích hiện trạng chuyển đổi số tại chính doanh nghiệp học viên.'
          ]
        },
        {
          id: 'edu-p5', tocLabel: '2.2. Thực hành Phân tích Dữ liệu Quản trị & Thiết kế KPI (Tuần 6–10)',
          heading: '2.2. Thực hành Phân tích Dữ liệu Quản trị & Thiết kế KPI (Tuần 6–10)',
          paragraphs: [
            'Giai đoạn giữa học kỳ chuyển trọng tâm sang thực hành tại phòng Lab với bộ dữ liệu giao dịch thực tế đã ẩn danh gồm 50.000 bản ghi bán hàng, tồn kho và nhân sự. Học viên trực tiếp thực hành làm sạch dữ liệu, mô hình hóa bảng dữ liệu chuẩn sao (Star Schema) và xây dựng Dashboard điều hành trực quan.',
            'Giảng viên hướng dẫn chi tiết cách tránh các bẫy diễn giải sai số liệu thống kê (Correlation vs Causation) và thiết kế cảnh báo sớm rủi ro vận hành.'
          ],
          bullets: [
            'Tuần 6–7: Chuẩn hóa dữ liệu đa nguồn, quản trị chất lượng và bảo mật dữ liệu theo NĐ 13/2023.',
            'Tuần 8–9: Thực hành phân tích mô tả, chẩn đoán nguyên nhân và mô hình dự báo xu hướng.',
            'Tuần 10: Trình bày Demo Dashboard KPI theo nhóm trước hội đồng phản biện chéo.'
          ]
        },
        {
          id: 'edu-p6', tocLabel: '2.3. Quản trị Dự án Công nghệ, Đạo đức AI & Bảo vệ Đề án (Tuần 11–15)',
          heading: '2.3. Quản trị Dự án Công nghệ, Đạo đức AI & Bảo vệ Đề án (Tuần 11–15)',
          paragraphs: [
            'Năm tuần cuối kết nối bài toán công nghệ với bài toán tài chính và con người: phương pháp tính chỉ số NPV/IRR/Payback cho dự án đầu tư CNTT, quản lý rủi ro triển khai ERP/CRM, khung ứng dụng Trí tuệ nhân tạo có trách nhiệm (Responsible AI) và buổi bảo vệ Đề án thực tiễn trước giảng viên và khách mời doanh nghiệp.',
            'Giáo trình học phần được cập nhật hàng năm bổ sung các công trình nghiên cứu mới nhất của giảng viên Khoa.'
          ],
          table: {
            headers: ['Giáo trình / Tài liệu tham khảo chính', 'Tác giả / Nhà xuất bản', 'Năm XB'],
            rows: [
              ['Quản trị Chuyển đổi Số Doanh nghiệp Thực tiễn', 'PGS.TS. Nguyễn Minh Trí (Chủ biên)', '2026'],
              ['Competing in the Age of AI', 'Marco Iansiti & Karim Lakhani (HBR Press)', '2022'],
              ['Data Science for Business (Bản dịch chuẩn)', 'Foster Provost & Tom Fawcett', '2023']
            ]
          }
        },
        {
          id: 'edu-p7', chapter: 'CHƯƠNG 3: BÁO CÁO ĐỀ TÀI NGHIÊN CỨU KHOA HỌC NĂM 2026', tocLabel: '3.1. Cơ sở lý thuyết, Mô hình nghiên cứu & Giả thuyết khoa học',
          heading: '3.1. Cơ sở lý thuyết, Mô hình nghiên cứu & Giả thuyết khoa học',
          hasSecondFigure: true,
          paragraphs: [
            'Đề tài nghiên cứu khoa học mã số CS-2026-14 thực hiện khảo sát thực nghiệm trên mẫu 386 doanh nghiệp vừa và nhỏ (SME) tại Hà Nội, Hải Phòng, Đà Nẵng và TP. Hồ Chí Minh trong giai đoạn từ tháng 02 đến tháng 10/2026. Nghiên cứu kế thừa lý thuyết Nguồn lực doanh nghiệp (RBV) và Khung chấp nhận công nghệ (TOE Framework).',
            'Mô hình cấu trúc tuyến tính PLS-SEM kiểm định mối quan hệ giữa 04 biến độc lập (Hạ tầng dữ liệu, Năng lực số nhân sự, Cam kết lãnh đạo, Áp lực cạnh tranh) tác động lên Biến trung gian (Mức độ tự động hóa quy trình) và Biến phụ thuộc (Hiệu quả tài chính & Năng suất lao động).'
          ],
          bullets: [
            'H1: Năng lực quản trị dữ liệu có tác động cùng chiều (+β = 0,342; p < 0,001) tới tự động hóa quy trình.',
            'H2: Cam kết và dẫn dắt của lãnh đạo cấp cao đóng vai trò nhân tố điều tiết mạnh nhất (+β = 0,418).',
            'H3: Tự động hóa quy trình giải thích được 54,6% biến thiên cải thiện năng suất lao động SME.'
          ]
        },
        {
          id: 'edu-p8', tocLabel: '3.2. Phương pháp thu thập mẫu và Kết quả kiểm định mô hình SEM',
          heading: '3.2. Phương pháp thu thập mẫu và Kết quả kiểm định mô hình SEM',
          paragraphs: [
            'Dữ liệu sơ cấp được thu thập bằng bảng hỏi thang đo Likert 5 mức độ kết hợp phỏng vấn sâu 24 Giám đốc điều hành/Quản lý vận hành nhằm giải thích cơ chế đằng sau các hệ số định lượng. Sau khi sàng lọc loại bỏ phiếu không hợp lệ, thu được 362 phiếu sạch đạt tỷ lệ hồi đáp 93,8%.',
            'Kết quả kiểm định độ tin cậy thang đo cho thấy toàn bộ hệ số Cronbach Alpha đạt từ 0,81 đến 0,92 và phương sai trích bình quân AVE đều vượt ngưỡng 0,55, khẳng định tính hội tụ và phân biệt đạt chuẩn học thuật quốc tế.'
          ],
          table: {
            headers: ['Thang đo cấu trúc nghiên cứu', 'Cronbach Alpha', 'Độ tin cậy tổng hợp CR', 'Phương sai trích AVE'],
            rows: [
              ['1. Hạ tầng & Chất lượng Dữ liệu (DQ)', '0,874', '0,912', '0,675'],
              ['2. Năng lực Số của Nhân sự (DC)', '0,842', '0,894', '0,628'],
              ['3. Cam kết Lãnh đạo Cấp cao (LC)', '0,915', '0,936', '0,745'],
              ['4. Tự động hóa & Hiệu quả Vận hành (OP)', '0,889', '0,918', '0,692']
            ]
          }
        },
        {
          id: 'edu-p9', tocLabel: '3.3. Thảo luận kết quả nghiên cứu & Hàm ý quản trị cho Doanh nghiệp',
          heading: '3.3. Thảo luận kết quả nghiên cứu & Hàm ý quản trị cho Doanh nghiệp',
          paragraphs: [
            'Phát hiện đáng chú ý nhất của đề tài là đầu tư phần mềm riêng lẻ mà thiếu đào tạo nâng cao năng lực số cho nhân sự tuyến đầu chỉ mang lại hiệu quả cải thiện năng suất dưới 8%. Ngược lại, nhóm doanh nghiệp kết hợp chuẩn hóa quy trình trước khi số hóa và đào tạo kèm cặp đạt mức tăng năng suất trung bình 26,4% sau 12 tháng.',
            'Kết quả đề tài đã được chấp nhận đăng 02 bài báo trên Tạp chí Kinh tế & Phát triển và 01 bài tham luận kỷ yếu Hội thảo Quốc tế ICBE 2026.'
          ],
          bullets: [
            'Hàm ý 1: Ưu tiên chuẩn hóa dữ liệu gốc và luồng phê duyệt trước khi mua công cụ phức tạp.',
            'Hàm ý 2: Dành tối thiểu 15% ngân sách dự án công nghệ cho hoạt động đào tạo và chuyển giao nội bộ.',
            'Hàm ý 3: Thiết lập bộ chỉ số đo lường lợi ích định lượng hàng quý sau triển khai hệ thống.'
          ]
        },
        {
          id: 'edu-p10', chapter: 'CHƯƠNG 4: TỔNG KẾT HOẠT ĐỘNG ĐÀO TẠO & CHẤT LƯỢNG GIẢNG DẠY', tocLabel: '4.1. Thống kê quy mô đào tạo Cao học & Đào tạo Doanh nghiệp 2026',
          heading: '4.1. Thống kê quy mô đào tạo Cao học & Đào tạo Doanh nghiệp 2026',
          paragraphs: [
            'Trong năm 2026, Học viện duy trì ổn định quy mô 1.480 học viên cao học hệ chính quy/liên kết và mở rộng mạnh mảng đào tạo chuyên sâu cho doanh nghiệp (In-house Corporate Training) với 64 khóa học phục vụ 2.650 lượt học viên từ 38 tập đoàn, ngân hàng và doanh nghiệp lớn.',
            'Tỷ lệ học viên tốt nghiệp đúng hạn đạt 91,4%; 96,2% học viên cao học hài lòng về tính thực tiễn của chương trình giảng dạy và nguồn học liệu số phong phú.'
          ],
          table: {
            headers: ['Chương trình Đào tạo', 'Số khóa / lớp', 'Số lượng Học viên', 'Điểm đánh giá TB'],
            rows: [
              ['Thạc sĩ Quản trị Kinh doanh (MBA)', '12 lớp', '640 học viên', '4,68 / 5,0'],
              ['Thạc sĩ Khoa học Dữ liệu & Hệ thống TT', '08 lớp', '380 học viên', '4,74 / 5,0'],
              ['Bồi dưỡng Nghiệp vụ Ngắn hạn & Chứng chỉ', '24 khóa', '460 học viên', '4,65 / 5,0'],
              ['Đào tạo Nội bộ Doanh nghiệp (In-house)', '64 khóa', '2.650 lượt HV', '4,78 / 5,0']
            ]
          }
        },
        {
          id: 'edu-p11', tocLabel: '4.2. Phát triển Đội ngũ Giảng viên & Chuyển đổi số Học liệu LMS',
          heading: '4.2. Phát triển Đội ngũ Giảng viên & Chuyển đổi số Học liệu LMS',
          paragraphs: [
            'Đội ngũ giảng viên cơ hữu và thỉnh giảng doanh nhân gồm 68 giảng viên (trong đó 78% có học vị Tiến sĩ trở lên hoặc giữ chức vụ Giám đốc điều hành/Chuyên gia cấp cao tại doanh nghiệp). Bình quân giờ nghiên cứu khoa học của giảng viên cơ hữu đạt 118% định mức chuẩn.',
            'Hệ thống Học tập Trực tuyến LMS đã hoàn thành số hóa 100% đề cương, slide bài giảng, ngân hàng 2.400 câu hỏi trắc nghiệm và 160 video bài giảng thu hình chuẩn HD phục vụ học tập kết hợp (Blended Learning).'
          ],
          bullets: [
            '100% học phần thực hành có trợ giảng hướng dẫn trực tiếp trong buổi Lab và qua diễn đàn LMS.',
            'Tổ chức 02 kỳ tập huấn phương pháp giảng dạy lấy người học làm trung tâm (Outcome-Based Education).',
            'Liên kết thư viện số với cơ sở dữ liệu quốc tế IEEE, ScienceDirect và ProQuest phục vụ tra cứu luận văn.'
          ]
        },
        {
          id: 'edu-p12', tocLabel: '4.3. Kết quả Tự đánh giá Kiểm định Chất lượng Chương trình (AUN-QA)',
          heading: '4.3. Kết quả Tự đánh giá Kiểm định Chất lượng Chương trình (AUN-QA)',
          paragraphs: [
            'Báo cáo tự đánh giá định kỳ theo bộ 08 tiêu chuẩn AUN-QA cho thấy 03 chương trình đào tạo trọng điểm của Học viện đều đạt từ 4,8 đến 5,3 điểm trên thang 7 (vượt ngưỡng đạt chuẩn kiểm định cấp khu vực Đông Nam Á).',
            'Hai điểm mạnh nổi bật được đoàn chuyên gia tiền kiểm định đánh giá cao là sự tham gia sâu của Hội đồng Tư vấn Doanh nghiệp vào rà soát chuẩn đầu ra hàng năm và hệ thống hỗ trợ việc làm/khởi nghiệp cho học viên.'
          ],
          quote: 'Chất lượng đào tạo chỉ thực sự bền vững khi chương trình học gắn chặt chuẩn mực học thuật quốc tế với hơi thở quản trị thực tiễn của cộng đồng doanh nghiệp.'
        },
        {
          id: 'edu-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH ĐÀO TẠO & NGHIÊN CỨU NĂM HỌC 2027', tocLabel: '5.1. Kế hoạch mở ngành mới, Đề tài NCKH & Đào tạo nội bộ 2027',
          heading: '5.1. Kế hoạch mở ngành mới, Đề tài NCKH & Đào tạo nội bộ 2027',
          paragraphs: [
            'Năm 2027, Học viện đặt mục tiêu tuyển sinh 1.750 học viên hệ sau đại học và mở mới 02 chuyên ngành gắn với nhu cầu thị trường cao: Phân tích Dữ liệu Kinh doanh Ứng dụng AI và Quản trị Chuỗi cung ứng Bền vững ESG.',
            'Quỹ tài trợ Nghiên cứu Khoa học nội bộ tăng lên 2,8 tỷ đồng nhằm khuyến khích các nhóm nghiên cứu mạnh công bố tối thiểu 30 bài báo quốc tế uy tín (Scopus Q1/Q2) và chuyển giao 06 đề tài ứng dụng trực tiếp cho đối tác doanh nghiệp.'
          ],
          table: {
            headers: ['Chỉ tiêu Kế hoạch Học thuật', 'Thực hiện 2026', 'Mục tiêu 2027', 'Mức tăng trưởng'],
            rows: [
              ['Chỉ tiêu tuyển sinh Sau đại học', '1.480 học viên', '1.750 học viên', '+18,2%'],
              ['Khóa đào tạo Doanh nghiệp (In-house)', '64 khóa', '85 khóa', '+32,8%'],
              ['Công bố bài báo Scopus / Tạp chí uy tín', '24 bài', '32 bài', '+33,3%'],
              ['Kinh phí tài trợ Quỹ NCKH cơ sở', '2,10 tỷ ₫', '2,80 tỷ ₫', '+33,3%']
            ]
          }
        },
        {
          id: 'edu-p14', tocLabel: '5.2. Chương trình Bồi dưỡng Năng lực Giảng viên & Hợp tác Quốc tế',
          heading: '5.2. Chương trình Bồi dưỡng Năng lực Giảng viên & Hợp tác Quốc tế',
          paragraphs: [
            'Phòng Đào tạo triển khai kế hoạch bồi dưỡng nội bộ năm 2027 gồm 04 chuyên đề bắt buộc cho giảng viên: Thiết kế bài giảng tương tác kết hợp mô phỏng kinh doanh (Business Simulation), Ứng dụng AI tạo sinh có kiểm soát trong nghiên cứu giảng dạy, Phương pháp chấm Rubric chuẩn AUN-QA và Tư vấn doanh nghiệp.',
            'Mở rộng mạng lưới trao đổi học thuật và thỉnh giảng với 04 trường đại học đối tác tại Singapore, Nhật Bản và Úc để đồng hướng dẫn luận văn thạc sĩ/tiến sĩ.'
          ],
          bullets: [
            'Tháng 02/2027: Khai trương Phòng Lab AI & Mô phỏng Quản trị với 60 máy trạm cấu hình cao.',
            'Tháng 05/2027: Đăng cai Hội thảo Khoa học Quốc tế về Kinh tế Số & Quản trị Bền vững.',
            'Tháng 09/2027: Đón đoàn đánh giá ngoài chính thức tái công nhận kiểm định AUN-QA.'
          ]
        },
        {
          id: 'edu-p15', chapter: 'PHỤ LỤC CHƯƠNG TRÌNH & TÀI LIỆU THAM KHẢO', tocLabel: 'Phụ lục 1: Phân bổ khung 15 tuần giảng dạy học phần MGT-704',
          heading: 'Phụ lục 1: Khung Lịch trình Giảng dạy 15 Tuần Học phần MGT-704',
          paragraphs: [
            'Lịch trình chi tiết dưới đây giúp giảng viên và học viên chủ động chuẩn bị tài liệu đọc trước (Pre-reading) và hoàn thành đúng tiến độ các bài đánh giá bộ phận.'
          ],
          table: {
            headers: ['Tuần học', 'Chủ đề trọng tâm', 'Hình thức & Hoạt động', 'Chuẩn CLO'],
            rows: [
              ['Tuần 1 – 3', 'Chiến lược Chuyển đổi Số & Chuỗi giá trị', 'Bài giảng + Thảo luận Case Vinamilk/TPBank', 'CLO 1'],
              ['Tuần 4 – 5', 'Quản trị Thay đổi & Kiểm tra Giữa kỳ 1', 'Thuyết trình nhóm + Phản biện', 'CLO 1, CLO 4'],
              ['Tuần 6 – 9', 'Kiến trúc Dữ liệu & Thực hành Dashboard BI', 'Thực hành phòng Lab trên bộ 50k dòng', 'CLO 2'],
              ['Tuần 10 – 12', 'Phân tích ROI Dự án CNTT & Đạo đức AI', 'Bài tập cá nhân + Tư vấn doanh nghiệp', 'CLO 2, CLO 3'],
              ['Tuần 13 – 15', 'Hoàn thiện Đề án & Bảo vệ Cuối kỳ', 'Bảo vệ trước Hội đồng có Khách mời DN', 'CLO 1–4']
            ]
          }
        },
        {
          id: 'edu-p16', tocLabel: 'Danh mục Tài liệu tham khảo học thuật và Xác nhận Hội đồng',
          heading: 'Danh mục Tài liệu tham khảo học thuật và Xác nhận Hội đồng',
          paragraphs: [
            'Đề cương học phần và Báo cáo Nghiên cứu Khoa học được biên soạn theo đúng quy chuẩn trích dẫn APA phiên bản 7 và quy chế đào tạo trình độ thạc sĩ hiện hành của Bộ Giáo dục và Đào tạo.'
          ],
          bullets: [
            'Thông tư 23/2021/TT-BGDĐT ban hành Quy chế tuyển sinh và đào tạo trình độ thạc sĩ.',
            'Hướng dẫn tự đánh giá chất lượng chương trình đào tạo theo tiêu chuẩn AUN-QA v4.0.',
            'Hair, J. F., Hult, G. T. M., Ringle, C. M., & Sarstedt, M. (2022). A Primer on Partial Least Squares Structural Equation Modeling (PLS-SEM). Sage.',
            'Westerman, G., Bonnet, D., & McAfee, A. (2021). Leading Digital: Turning Technology into Business Transformation. HBR Press.'
          ],
          table: {
            headers: ['Giảng viên biên soạn', 'Trưởng Khoa Chuyên môn', 'Trưởng phòng Đào tạo', 'Chủ tịch Hội đồng KH'],
            rows: [
              ['(Đã hoàn thiện đề cương)', '(Đã thẩm định nội dung)', '(Đã khớp chuẩn AUN-QA)', '(Ký duyệt ban hành)'],
              ['TS. Lê Thị Hồng Hạnh', 'PGS.TS. Nguyễn Minh Trí', 'ThS. Trần Văn Khánh', 'GS.TS. Phạm Quốc Tuấn']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Tuyển sinh Học viên & Kinh phí Đề tài Nghiên cứu 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [1850, 2100, 2450, 2680, 2920, 3240],
        s2: [920, 1050, 1180, 1290, 1410, 1520],
        s1Name: 'Thu Học phí & ĐT',
        s2Name: 'Chi Giảng dạy & NCKH'
      },
      tabs: [
        {
          name: 'Bang_diem_K28',
          title: 'BẢNG ĐIỂM TỔNG KẾT HỌC PHẦN & THEO DÕI HỌC PHÍ HỌC VIÊN KHÓA K28 (2026)',
          subtitle: 'Phòng Đào tạo Sau Đại học EduViet • 320 học viên các lớp Cao học & Bồi dưỡng Chuyên sâu',
          headers: ['Ngày nhập', 'Mã HV', 'Họ và tên Học viên', 'Lớp / Học phần đăng ký', 'Số TC', 'Đơn giá/TC', 'Học phí kỳ', 'Đã đóng / HB', 'Còn lại', 'Xếp loại'],
          codePrefix: 'HV28-',
          rowCount: 320,
          entities: [
            'Nguyễn Minh Khang', 'Trần Thị Thu Trang', 'Lê Đức Mạnh', 'Phạm Ngọc Ánh',
            'Võ Hoàng Long', 'Đặng Phương Linh', 'Bùi Quốc Dũng', 'Hoàng Thảo Nhi',
            'Đỗ Tuấn Anh', 'Ngô Thùy Dương', 'Phan Thanh Bình', 'Vũ Bảo Ngọc',
            'Lý Gia Huy', 'Dương Hải Yến', 'Tạ Quang Minh', 'Trịnh Khánh Hòa'
          ],
          items: [
            { name: 'MGT-704: Quản trị Chuyển đổi Số & Phân tích Dữ liệu', unit: 'TC', basePrice: 2850000, costRate: 0.90 },
            { name: 'FIN-702: Tài chính Doanh nghiệp & Thẩm định Đầu tư', unit: 'TC', basePrice: 2850000, costRate: 0.88 },
            { name: 'MKT-705: Chiến lược Thương hiệu & Truyền thông Số', unit: 'TC', basePrice: 2650000, costRate: 0.92 },
            { name: 'OPS-703: Quản trị Chuỗi cung ứng & Vận hành Tinh gọn', unit: 'TC', basePrice: 2750000, costRate: 0.86 },
            { name: 'DAT-708: Trí tuệ Nhân tạo Ứng dụng trong Kinh doanh', unit: 'TC', basePrice: 3100000, costRate: 0.95 },
            { name: 'RES-799: Phương pháp Nghiên cứu Khoa học & Luận văn', unit: 'TC', basePrice: 2950000, costRate: 0.85 }
          ],
          statuses: ['Giỏi (A)', 'Khá giỏi (B+)', 'Đạt chuẩn (B)', 'Đã hoàn thành HP', 'Miễn giảm HB']
        },
        {
          name: 'De_tai_NCKH_2026',
          title: 'DANH MỤC 280 ĐỀ TÀI NGHIÊN CỨU KHOA HỌC, LUẬN VĂN & CÔNG BỐ KHOA HỌC',
          subtitle: 'Quản lý tiến độ thuyết minh, hội đồng phản biện và giải ngân kinh phí NCKH',
          headers: ['Ngày duyệt', 'Mã ĐT', 'Chủ nhiệm đề tài / HV', 'Tên đề tài NCKH / Luận văn chuyên ngành', 'Số kỳ', 'Định mức', 'Kinh phí duyệt', 'Đã giải ngân', 'Còn lại', 'Tiến độ'],
          codePrefix: 'NCKH-',
          rowCount: 280,
          entities: [
            'PGS.TS. Nguyễn Minh Trí', 'TS. Lê Thị Hồng Hạnh', 'TS. Đặng Hoàng Nam', 'ThS. Trần Văn Khánh',
            'NCS. Phạm Thanh Tâm', 'NCS. Võ Minh Quân', 'HV. Nguyễn Thảo Vy', 'HV. Bùi Anh Khoa'
          ],
          items: [
            { name: 'Tác động tự động hóa quy trình tới năng suất doanh nghiệp SME', unit: 'Đợt', basePrice: 38000000, costRate: 0.78 },
            { name: 'Ứng dụng mô hình học máy dự báo rủi ro tín dụng ngân hàng VN', unit: 'Đợt', basePrice: 45000000, costRate: 0.82 },
            { name: 'Nghiên cứu khung chuyển đổi xanh ESG trong chuỗi cung ứng dệt may', unit: 'Đợt', basePrice: 34000000, costRate: 0.74 },
            { name: 'Xây dựng bộ tiêu chí đánh giá năng lực số đội ngũ quản lý cấp trung', unit: 'Đợt', basePrice: 28000000, costRate: 0.85 }
          ],
          statuses: ['Đã nghiệm thu', 'Đăng Scopus Q2', 'Chờ bảo vệ HĐ', 'Đang khảo sát', 'Xuất sắc']
        },
        {
          name: 'Gio_giang_GV_2026',
          title: 'THEO DÕI PHÂN CÔNG GIỜ GIẢNG, THỈNH GIẢNG & THÙ LAO 260 LỚP HỌC PHẦN',
          subtitle: 'Quy đổi giờ chuẩn giảng dạy, hướng dẫn luận văn và chấm phản biện',
          headers: ['Ngày học', 'Mã Lớp', 'Giảng viên phụ trách', 'Tên học phần / Chương trình đào tạo', 'Số tiết', 'Đơn giá/tiết', 'Tổng thù lao', 'Thuế TNCN 10%', 'Thực chi GV', 'Trạng thái'],
          codePrefix: 'GV26-',
          rowCount: 260,
          entities: [
            'PGS.TS. Nguyễn Minh Trí', 'TS. Lê Thị Hồng Hạnh', 'GS.TS. Phạm Quốc Tuấn', 'TS. Vũ Mạnh Cường',
            'ThS. Trần Văn Khánh', 'Chuyên gia Đỗ Hải Âu', 'TS. Ngô Minh Phương', 'Chuyên gia Hoàng Bích Ngọc'
          ],
          items: [
            { name: 'Giảng dạy lớp Cao học cuối tuần — Môn chuyên ngành 45 tiết', unit: 'Tiết', basePrice: 850000, costRate: 0.10 },
            { name: 'Đào tạo In-house cho Doanh nghiệp — Chuyên đề Kỹ năng & Số liệu', unit: 'Tiết', basePrice: 1450000, costRate: 0.10 },
            { name: 'Hướng dẫn Luận văn Thạc sĩ & Chấm phản biện Hội đồng', unit: 'Học viên', basePrice: 4200000, costRate: 0.10 },
            { name: 'Biên soạn Giáo trình điện tử & Ngân hàng đề thi trắc nghiệm', unit: 'Học phần', basePrice: 12000000, costRate: 0.10 }
          ],
          statuses: ['Đã quyết toán', 'Đã chuyển khoản', 'Đang giảng dạy', 'Chờ xác nhận giờ', 'Đánh giá >4.7']
        },
        {
          name: 'Kiem_dinh_AUN',
          title: 'THEO DÕI HỒ SƠ MINH CHỨNG KIỂM ĐỊNH CHẤT LƯỢNG AUN-QA THEO TIÊU CHUẨN',
          subtitle: 'Tổng hợp mức độ sẵn sàng của 08 nhóm tiêu chuẩn kiểm định',
          headers: ['Ngày rà', 'Mã MC', 'Tiêu chuẩn AUN-QA', 'Nội dung minh chứng & Đánh giá', 'Số mục', 'Ngân sách', 'Dự toán', 'Đã chi', 'Còn lại', 'Kết quả'],
          codePrefix: 'AUN-',
          rowCount: 60,
          entities: ['Tiêu chuẩn 1: Chuẩn đầu ra', 'Tiêu chuẩn 2–3: Cấu trúc CT', 'Tiêu chuẩn 4–5: Giảng dạy & ĐG', 'Tiêu chuẩn 6–7: GV & CSVC', 'Tiêu chuẩn 8: Đầu ra'],
          items: [
            { name: 'Rà soát ma trận PLO – CLO và lấy ý kiến cựu học viên, DN', unit: 'Bộ', basePrice: 12000000, costRate: 0.85 },
            { name: 'Hoàn thiện hồ sơ minh chứng đề thi, Rubric và bài làm mẫu', unit: 'Bộ', basePrice: 9500000, costRate: 0.88 },
            { name: 'Nâng cấp thiết bị phòng Lab và tài liệu thư viện số', unit: 'Bộ', basePrice: 24000000, costRate: 0.90 }
          ],
          statuses: ['Đạt 5.2/7', 'Đủ minh chứng', 'Hoàn thành 100%', 'Sẵn sàng kiểm định', 'Tốt']
        }
      ]
    },
    misa: {
      company: 'HỌC VIỆN ĐÀO TẠO & NGHIÊN CỨU QUẢN TRỊ EDUVIET',
      branch: 'QUẢN LÝ HỌC PHÍ, KINH PHÍ ĐỀ TÀI NCKH & THÙ LAO GIẢNG VIÊN',
      mst: '0106482917',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '48.200', cash: '750', bank: '47.450', receivable: '19.400', payable: '14.800',
        rev: '32.400', cost: '15.200', profit: '17.200', stock: '1.240',
        arTotal: '19.400', arOverdue: '1.400', arInTerm: '18.000', arPct: 7,
        apTotal: '14.800', apOverdue: '0', apInTerm: '14.800', apPct: 0,
        yearRev: '264.800', yearCost: '162.400', yearProfit: '102.400'
      },
      partners: [
        'Ngân hàng TMCP Đầu tư và Phát triển BIDV', 'Elsevier / Scopus Database', 'IEEE Xplore Digital Library',
        'Trung tâm Kiểm định Chất lượng Giáo dục', 'Nhà xuất bản Đại học Quốc gia', 'Công ty Thiết bị Phòng Lab VN',
        'Tập đoàn Viettel — Khách hàng In-house', 'Ngân hàng MB — Đào tạo Nội bộ', 'Quỹ Khuyến học Tài năng Trẻ',
        'Hội đồng Giảng viên Thỉnh giảng EduViet', 'Turnitin LLC (Kiểm tra đạo văn)', 'Nhà sách Tri thức Học thuật'
      ],
      descriptions: [
        { desc: 'Thu học phí học kỳ I học viên Cao học khóa K28 chuyển khoản', debit: '1121', credit: '131', prefix: 'HP' },
        { desc: 'Ghi nhận doanh thu hợp đồng đào tạo nội bộ doanh nghiệp', debit: '131', credit: '5113', prefix: 'DT' },
        { desc: 'Chi thù lao giảng viên thỉnh giảng và hướng dẫn luận văn', debit: '622', credit: '3341', prefix: 'GV' },
        { desc: 'Giải ngân tạm ứng kinh phí khảo sát đề tài NCKH cấp cơ sở', debit: '141', credit: '1121', prefix: 'NCKH' },
        { desc: 'Thanh toán phí bản quyền cơ sở dữ liệu tạp chí IEEE / Scopus', debit: '242', credit: '1121', prefix: 'DB' },
        { desc: 'Chi trao học bổng khuyến khích học tập cho học viên xuất sắc', debit: '3531', credit: '1121', prefix: 'HB' },
        { desc: 'Thanh toán chi phí in ấn giáo trình và chứng chỉ khóa học', debit: '627', credit: '331', prefix: 'IN' },
        { desc: 'Khấu trừ và nộp thuế TNCN 10% thù lao giảng viên thỉnh giảng', debit: '3335', credit: '1121', prefix: 'TNCN' }
      ],
      inventoryItems: [
        { name: 'Giáo trình Quản trị Chuyển đổi Số (Bản in)', qty: '850,00', val: '127,50', color: '#0068b7' },
        { name: 'Máy trạm phòng Lab AI & Phân tích dữ liệu', qty: '45,00', val: '945,00', color: '#14b8a6' },
        { name: 'Bộ phôi Bằng & Chứng chỉ có tem chống giả', qty: '1.200,00', val: '60,00', color: '#f97316' },
        { name: 'Thiết bị giảng dạy thông minh & Micro giảng đường', qty: '24,00', val: '192,00', color: '#38bdf8' },
        { name: 'Tài liệu hướng dẫn nghiên cứu APA & Kỷ yếu', qty: '640,00', val: '51,20', color: '#8b5cf6' },
        { name: 'Vật tư văn phòng phục vụ kỳ thi kết thúc môn', qty: '300,00', val: '24,30', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'CHƯƠNG TRÌNH ĐÀO TẠO MGT-704 & BÁO CÁO NCKH 2026', subtitle: 'Học viện Đào tạo & Nghiên cứu Quản trị EduViet • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Đề cương chi tiết chuẩn AUN-QA học phần Quản trị Chuyển đổi Số', 'Nghiệm thu Đề tài NCKH CS-2026-14 (Mẫu khảo sát 386 doanh nghiệp SME)', 'Tổng kết 1.480 học viên Cao học & 64 khóa đào tạo Doanh nghiệp', 'Kế hoạch mở ngành mới & Quỹ NCKH 2,8 tỷ năm học 2027'], chartTitle: 'QUY MÔ HỌC VIÊN ĐÀO TẠO 2024–2027', chartBars: [{ label: '2024', val: 62 }, { label: '2025', val: 78 }, { label: '2026', val: 90 }, { label: 'KH 2027', val: 100 }], notes: 'Báo cáo tổng kết trước Hội đồng Khoa học và Đào tạo Học viện.' },
      { title: '2. Bố cục Trình bày Học thuật & Đào tạo', subtitle: 'Kết nối chặt chẽ giữa Giảng dạy Sau đại học và Nghiên cứu Ứng dụng', tag: 'MỤC LỤC', bullets: ['Phần 1: Đề cương chi tiết MGT-704 & Ma trận chuẩn đầu ra CLO–PLO', 'Phần 2: Phương pháp giảng dạy 15 tuần & Hệ thống đánh giá Rubric', 'Phần 3: Kết quả kiểm định mô hình SEM đề tài NCKH cấp cơ sở 2026', 'Phần 4: Tổng kết chất lượng AUN-QA & Kế hoạch phát triển năm 2027'], chartTitle: 'MỨC ĐỘ HOÀN THÀNH CHỈ TIÊU HỌC THUẬT (%)', chartBars: [{ label: 'Tuyển sinh', val: 102 }, { label: 'Tốt nghiệp', val: 96 }, { label: 'Bài báo', val: 109 }, { label: 'Hài lòng', val: 95 }], notes: 'Vượt chỉ tiêu công bố khoa học quốc tế năm 2026.' },
      { title: '3. Tổng quan Học phần MGT-704 (03 Tín chỉ)', subtitle: 'Quản trị Chuyển đổi Số và Phân tích Dữ liệu Doanh nghiệp', tag: 'HỌC PHẦN', bullets: ['45 tiết chuẩn (25 Lý thuyết + 12 Case Study + 8 Thực hành Lab)', 'Yêu cầu 90 giờ tự học nghiên cứu trước tài liệu HBR & bộ dữ liệu', 'Ánh xạ đầy đủ 04 Chuẩn đầu ra (CLO 1–4) theo thang nhận thức Bloom', 'Cập nhật giáo trình song ngữ mới nhất phát hành tháng 09/2026'], chartTitle: 'PHÂN BỔ THỜI LƯỢNG SƯ PHẠM (%)', chartBars: [{ label: 'Lý thuyết', val: 100 }, { label: 'Case Study', val: 85 }, { label: 'Thảo luận', val: 64 }, { label: 'Lab Data', val: 56 }], notes: 'Tăng tỷ trọng thực hành trên dữ liệu doanh nghiệp thật.' },
      { title: '4. Ma trận Chuẩn đầu ra CLO & Cơ cấu Đánh giá', subtitle: 'Đo lường công bằng qua Rubric & Kiểm tra đạo văn Turnitin <= 18%', tag: 'CHUẨN ĐẦU RA', bullets: ['CLO 1 (Phân tích): Động lực và rào cản chuyển đổi số doanh nghiệp VN', 'CLO 2 (Đánh giá): Kiến trúc dữ liệu & Thiết kế hệ thống KPI điều hành', 'CLO 3 (Sáng tạo): Xây dựng lộ trình triển khai kèm dự toán tài chính ROI', 'Cơ cấu điểm: Chuyên cần 10% — Cá nhân 20% — Đề án nhóm 30% — Cuối kỳ 40%'], chartTitle: 'TỶ LỆ HỌC VIÊN ĐẠT CHUẨN CLO KHÓA K28 (%)', chartBars: [{ label: 'CLO 1', val: 96 }, { label: 'CLO 2', val: 93 }, { label: 'CLO 3', val: 91 }, { label: 'CLO 4', val: 98 }], notes: 'Hơn 91% học viên đạt ngưỡng chuẩn đầu ra ngay lần đầu.' },
      { title: '5. Tiến trình Giảng dạy 15 Tuần Học (Giai đoạn 1–3)', subtitle: 'Từ Tư duy Chiến lược -> Thực hành Lab 50k bản ghi -> Bảo vệ Đề án', tag: 'LỊCH TRÌNH', bullets: ['Tuần 1–5: Chuỗi giá trị thông minh, Digital Maturity & Quản trị ADKAR', 'Tuần 6–10: Lab làm sạch dữ liệu, Star Schema & Thiết kế Dashboard BI', 'Tuần 11–13: Tính NPV/IRR dự án CNTT & Đạo đức AI trong quản trị', 'Tuần 14–15: Bảo vệ Đề án thực tiễn trước Giảng viên & Khách mời DN'], chartTitle: 'MỨC ĐỘ THAM GIA TƯƠNG TÁC TRÊN LMS (%)', chartBars: [{ label: 'Đọc trước', val: 88 }, { label: 'Lab Data', val: 94 }, { label: 'Thảo luận', val: 91 }, { label: 'Đề án nhóm', val: 97 }], notes: 'Khách mời doanh nghiệp đánh giá cao tính thực tế của đề án.' },
      { title: '6. Bối cảnh & Mô hình Nghiên cứu Đề tài CS-2026-14', subtitle: 'Khảo sát 386 Doanh nghiệp SME tại 04 Trung tâm Kinh tế Việt Nam', tag: 'ĐỀ TÀI NCKH', bullets: ['Kế thừa khung lý thuyết Nguồn lực RBV & Mô hình chấp nhận TOE', '04 Nhân tố độc lập: Hạ tầng DL, Năng lực số, Lãnh đạo, Cạnh tranh', 'Biến trung gian: Tự động hóa quy trình — Biến phụ thuộc: Năng suất SME', 'Kết hợp phương pháp định lượng PLS-SEM và phỏng vấn sâu 24 CEO'], chartTitle: 'PHÂN BỔ MẪU KHẢO SÁT 362 PHIẾU SẠCH', chartBars: [{ label: 'Hà Nội', val: 92 }, { label: 'TP.HCM', val: 100 }, { label: 'Đà Nẵng', val: 48 }, { label: 'Hải Phòng', val: 42 }], notes: 'Tỷ lệ phiếu hợp lệ đạt 93,8% sau bước làm sạch dữ liệu.' },
      { title: '7. Kết quả Kiểm định Thang đo & Mô hình Cấu trúc SEM', subtitle: 'Tất cả hệ số Cronbach Alpha > 0,84 — AVE > 0,62 — Độ tin cậy cao', tag: 'KIỂM ĐỊNH SEM', bullets: ['Hạ tầng & Chất lượng Dữ liệu: Alpha = 0,874 • CR = 0,912 • AVE = 0,675', 'Năng lực Số Nhân sự: Alpha = 0,842 • CR = 0,894 • AVE = 0,628', 'Cam kết Lãnh đạo Cấp cao: Alpha = 0,915 • CR = 0,936 • AVE = 0,745', 'R² giải thích được 54,6% mức độ cải thiện năng suất lao động SME'], chartTitle: 'HỆ SỐ TÁC ĐỘNG CHUẨN HÓA (BETA)', chartBars: [{ label: 'Lãnh đạo (.418)', val: 100 }, { label: 'Dữ liệu (.342)', val: 82 }, { label: 'Năng lực (.286)', val: 68 }, { label: 'Cạnh tranh (.194)', val: 46 }], notes: 'Cam kết của người đứng đầu là nhân tố quyết định thành công.' },
      { title: '8. Phát hiện Chính & Hàm ý Quản trị Cho Doanh nghiệp', subtitle: 'Kết hợp Chuẩn hóa Quy trình + Đào tạo Nhân sự giúp tăng +26,4% năng suất', tag: 'HÀM Ý', bullets: ['Mua phần mềm đơn lẻ mà thiếu đào tạo chỉ cải thiện <8% năng suất', 'Nhóm kết hợp chuẩn hóa + đào tạo kèm cặp tăng +26,4% sau 12 tháng', 'Đề tài đã công bố 02 bài Tạp chí Kinh tế & Phát triển + 01 kỷ yếu ICBE', 'Sẵn sàng chuyển giao bộ công cụ đo lường Digital Readiness cho doanh nghiệp'], chartTitle: 'MỨC TĂNG NĂNG SUẤT SAU 12 THÁNG (%)', chartBars: [{ label: 'Chỉ mua Tool', val: 30 }, { label: 'Chuẩn hóa QT', val: 58 }, { label: 'Đào tạo kèm cặp', val: 72 }, { label: 'Kết hợp đồng bộ', val: 100 }], notes: 'Là căn cứ khoa học quý giá cho các khóa đào tạo doanh nghiệp.' },
      { title: '9. Tổng kết Quy mô Đào tạo Cao học & Doanh nghiệp 2026', subtitle: '1.480 Học viên Sau đại học + 2.650 Lượt học viên In-house (64 khóa)', tag: 'QUY MÔ 2026', bullets: ['MBA: 12 lớp (640 HV) — Điểm đánh giá giảng dạy 4,68/5,0', 'MSc Khoa học Dữ liệu & HTTT: 08 lớp (380 HV) — Điểm 4,74/5,0', 'Bồi dưỡng ngắn hạn & Chứng chỉ: 24 khóa (460 HV) — Điểm 4,65/5,0', 'Đào tạo In-house cho 38 Tập đoàn/Ngân hàng: 64 khóa — Điểm 4,78/5,0'], chartTitle: 'ĐIỂM HÀI LÒNG HỌC VIÊN THEO HỆ ĐÀO TẠO (/5)', chartBars: [{ label: 'MBA', val: 94 }, { label: 'MSc Data', val: 95 }, { label: 'Ngắn hạn', val: 93 }, { label: 'In-house', val: 96 }], notes: 'Tỷ lệ học viên tốt nghiệp đúng hạn đạt 91,4%.' },
      { title: '10. Phát triển Đội ngũ Giảng viên & Học liệu Số LMS', subtitle: '68 Giảng viên (78% Tiến sĩ / Chuyên gia cấp cao) — 160 Video HD', tag: 'GIẢNG VIÊN', bullets: ['Đạt bình quân 118% định mức giờ nghiên cứu khoa học toàn Học viện', 'Số hóa 100% đề cương, slide, 2.400 câu hỏi và 160 bài giảng trên LMS', 'Kết nối thư viện số quốc tế IEEE Xplore, ScienceDirect, ProQuest', 'Tổ chức 02 kỳ tập huấn phương pháp giảng dạy lấy người học làm trung tâm'], chartTitle: 'TỶ LỆ SỐ HÓA HỌC LIỆU TRÊN LMS (%)', chartBars: [{ label: 'Đề cương', val: 100 }, { label: 'Video HD', val: 95 }, { label: 'Ngân hàng Đề', val: 100 }, { label: 'Lab Data', val: 92 }], notes: 'Mô hình Blended Learning giúp học viên đi làm học tập linh hoạt.' },
      { title: '11. Công bố Khoa học & Hợp tác Học thuật Quốc tế', subtitle: '24 Bài báo Tạp chí Uy tín & Danh mục Scopus/WoS năm 2026', tag: 'CÔNG BỐ', bullets: ['14 bài báo công bố trên tạp chí danh mục Scopus/WoS (tăng 40% YoY)', '10 bài báo trên các tạp chí chuyên ngành uy tín trong nước (HĐGSNN)', 'Ký kết đồng hướng dẫn luận văn với 04 đại học tại Singapore, Nhật, Úc', 'Tỷ lệ giảng viên cơ hữu có công bố khoa học trong năm đạt 82%'], chartTitle: 'SỐ BÀI BÁO KHOA HỌC CÔNG BỐ 2023–2026', chartBars: [{ label: '2023', val: 48 }, { label: '2024', val: 65 }, { label: '2025', val: 82 }, { label: '2026', val: 100 }], notes: 'Nâng cao vị thế xếp hạng nghiên cứu của Học viện EduViet.' },
      { title: '12. Kết quả Tự đánh giá Kiểm định Chất lượng AUN-QA', subtitle: '03 Chương trình Trọng điểm Đạt 4,8 – 5,3 / 7,0 (Vượt chuẩn khu vực)', tag: 'KIỂM ĐỊNH', bullets: ['Đáp ứng đầy đủ 08 nhóm tiêu chuẩn kiểm định chất lượng AUN-QA v4.0', 'Hội đồng Tư vấn Doanh nghiệp tham gia rà soát chuẩn đầu ra hàng năm', 'Hệ thống phản hồi cựu học viên & nhà tuyển dụng vận hành tự động', 'Chuẩn bị sẵn sàng bộ hồ sơ minh chứng đón đoàn đánh giá ngoài Q3/2027'], chartTitle: 'ĐIỂM TỰ ĐÁNH GIÁ THEO TIÊU CHUẨN AUN (/7)', chartBars: [{ label: 'CLO/CT', val: 86 }, { label: 'Giảng dạy', val: 88 }, { label: 'Giảng viên', val: 92 }, { label: 'Đầu ra', val: 84 }], notes: 'Đoàn tiền kiểm định đánh giá rất cao công tác lưu trữ minh chứng.' },
      { title: '13. Kế hoạch Tuyển sinh & Mở 02 Chuyên ngành Mới 2027', subtitle: 'Chỉ tiêu 1.750 Học viên Sau đại học (+18,2%) — Bắt kịp Xu thế AI & ESG', tag: 'TUYỂN SINH 27', bullets: ['Mở mới chuyên ngành: Phân tích Dữ liệu Kinh doanh Ứng dụng AI', 'Mở mới chuyên ngành: Quản trị Chuỗi cung ứng Bền vững (ESG)', 'Mở rộng đào tạo In-house lên 85 khóa cho các tập đoàn & khối ngân hàng', 'Triển khai gói học bổng Tài năng Trẻ & Nghiên cứu sinh trị giá 1,8 tỷ'], chartTitle: 'CHỈ TIÊU TUYỂN SINH THEO HỆ NĂM 2027', chartBars: [{ label: 'MBA (740)', val: 92 }, { label: 'MSc AI/Data', val: 78 }, { label: 'ESG (240)', val: 54 }, { label: 'In-house', val: 100 }], notes: 'Đã hoàn thành khảo sát nhu cầu nhà tuyển dụng cho 2 ngành mới.' },
      { title: '14. Đầu tư Phòng Lab AI & Mô phỏng Quản trị (02/2027)', subtitle: '60 Máy trạm Cấu hình cao + Phần mềm Mô phỏng Kinh doanh Toàn cầu', tag: 'CƠ SỞ VẬT CHẤT', bullets: ['Khai trương Phòng Lab AI & Simulation trong tháng 02/2027', 'Trang bị 60 máy trạm GPU phục vụ thực hành mô hình dữ liệu lớn', 'Tích hợp phần mềm Business Simulation giúp học viên điều hành công ty ảo', 'Nâng cấp không gian Thư viện số & 06 phòng thảo luận nhóm cho học viên'], chartTitle: 'TIẾN ĐỘ ĐẦU TƯ PHÒNG LAB AI 2027 (%)', chartBars: [{ label: 'Mặt bằng', val: 100 }, { label: 'Thiết bị', val: 85 }, { label: 'Phần mềm', val: 90 }, { label: 'Khai trương', val: 75 }], notes: 'Hợp đồng cung cấp thiết bị đã ký, lắp đặt trong tháng 01/2027.' },
      { title: '15. Tăng Quỹ Tài trợ Nghiên cứu Khoa học lên 2,8 Tỷ đồng', subtitle: 'Mục tiêu 32 Bài báo Quốc tế & 06 Đề tài Chuyển giao Doanh nghiệp', tag: 'QUỸ NCKH', bullets: ['Tăng ngân sách tài trợ nghiên cứu thêm +33,3% so với năm 2026', 'Thưởng công bố Scopus Q1 lên tới 45 triệu đồng/bài cho giảng viên', 'Thành lập 03 nhóm nghiên cứu mạnh (AI Quản trị, Tài chính Xanh, EdTech)', 'Đăng cai Hội thảo Khoa học Quốc tế Kinh tế Số vào tháng 05/2027'], chartTitle: 'PHÂN BỔ NGÂN SÁCH NCKH 2,8 TỶ (TRIỆU ₫)', chartBars: [{ label: 'Đề tài CS', val: 100 }, { label: 'Thưởng ISI', val: 78 }, { label: 'Hội thảo', val: 45 }, { label: 'Cơ sở DL', val: 40 }], notes: 'Thu hút thêm nguồn tài trợ nghiên cứu từ khối doanh nghiệp.' },
      { title: '16. Chương trình Đào tạo Nội bộ Giảng viên & Chuyển đổi Số 2027', subtitle: '04 Chuyên đề Sư phạm Hiện đại & Ứng dụng AI có Kiểm soát', tag: 'BỒI DƯỠNG GV', bullets: ['Chuyên đề 1: Thiết kế bài giảng tương tác với Business Simulation', 'Chuyên đề 2: Ứng dụng AI tạo sinh hỗ trợ soạn học liệu & kiểm soát đạo văn', 'Chuyên đề 3: Phương pháp chấm điểm Rubric đồng bộ chuẩn AUN-QA', 'Chuyên đề 4: Kỹ năng tư vấn giải quyết bài toán thực tế cho doanh nghiệp'], chartTitle: 'TỶ LỆ GIẢNG VIÊN ĐĂNG KÝ THAM GIA (%)', chartBars: [{ label: 'Simulation', val: 94 }, { label: 'AI Edu', val: 100 }, { label: 'Rubric AUN', val: 92 }, { label: 'Tư vấn DN', val: 88 }], notes: 'Giúp đồng bộ chất lượng giảng dạy giữa giảng viên cơ hữu & thỉnh giảng.' },
      { title: '17. Lộ trình Kiểm định & Các Mốc Học thuật 2027', subtitle: 'Từ Khai trương Lab AI (Q1) -> Hội thảo Quốc tế (Q2) -> AUN-QA (Q3)', tag: 'LỘ TRÌNH 2027', bullets: ['Q1/2027: Khai trương Lab AI, tuyển sinh K29 & ban hành 02 ngành mới', 'Q2/2027: Tổ chức Hội thảo Khoa học Quốc tế & tập huấn giảng viên', 'Q3/2027: Đón đoàn đánh giá ngoài tái công nhận AUN-QA cho 03 CT', 'Q4/2027: Nghiệm thu đề tài NCKH 2027 & tổng kết năm học'], chartTitle: 'MỨC ĐỘ SẴN SÀNG CÁC MỐC LỚN (%)', chartBars: [{ label: 'Q1 Lab/TS', val: 96 }, { label: 'Q2 Hội thảo', val: 88 }, { label: 'Q3 AUN-QA', val: 92 }, { label: 'Q4 NCKH', val: 85 }], notes: 'Phân công rõ trưởng tiểu ban phụ trách từng sự kiện học thuật.' },
      { title: '18. Tổng kết & Xin Phê duyệt Hội đồng Khoa học', subtitle: 'Tri thức Thực tiễn — Nghiên cứu Chuẩn mực — Phụng sự Phát triển', tag: 'TỔNG KẾT', bullets: ['Xin Hội đồng thông qua Đề cương MGT-704 & nghiệm thu đề tài CS-2026-14', 'Phê duyệt đề án mở 02 chuyên ngành mới AI Kinh doanh & ESG 2027', 'Phê duyệt Quỹ NCKH 2,8 tỷ và lịch đánh giá ngoài AUN-QA Quý III', 'Liên hệ Phòng Đào tạo: daotao@eduviet.edu.vn • Văn phòng KH: ext. 302'], chartTitle: 'CHỈ SỐ MỤC TIÊU HỌC VIỆN 2027 (%)', chartBars: [{ label: '1.750 HV', val: 96 }, { label: '32 Bài ISI', val: 94 }, { label: 'AUN-QA', val: 100 }, { label: 'CSAT 4.8', val: 97 }], notes: 'Trân trọng cảm ơn Quý Thầy Cô trong Hội đồng Khoa học & Đào tạo.' }
    ],
    forms: {
      title: 'Phiếu Khảo sát Chất lượng Giảng dạy Học phần & Đăng ký Đề tài NCKH / Đào tạo 2027',
      description: 'Biểu mẫu thu thập ý kiến đánh giá học phần sau khi kết thúc môn học (chuẩn AUN-QA) và tiếp nhận đăng ký đề tài nghiên cứu khoa học / nhu cầu bồi dưỡng chuyên môn năm 2027.',
      responseCount: 412,
      mediaCaption: 'Hình minh họa: Quy trình Học tập 4 Giai đoạn & Bảo vệ Đề án Học phần Chuẩn AUN-QA',
      flowTitle: 'QUY TRÌNH ĐÀO TẠO THEO CHUẨN ĐẦU RA (OUTCOME-BASED EDUCATION)',
      flowSteps: [
        { title: '1. Pre-reading LMS', sub: 'Đọc Case & Quiz đầu giờ' },
        { title: '2. Giảng dạy & Lab', sub: 'Thực hành bộ DL thực tế' },
        { title: '3. Đề án Nhóm', sub: 'Giải quyết bài toán DN' },
        { title: '4. Bảo vệ & Rubric', sub: 'Phản hồi chuẩn CLO 1–4' }
      ],
      pieLabels: ['Rất hài lòng — Giảng dạy sâu sắc (62,4%)', 'Hài lòng — Tài liệu cập nhật (26,9%)', 'Cần tăng thêm giờ Lab thực hành (8,3%)', 'Ý kiến khác (2,4%)'],
      barLabels: ['Tăng thời lượng thực hành Lab dữ liệu', 'Mời thêm CEO/Chuyên gia chia sẻ', 'Cung cấp Case Study doanh nghiệp VN', 'Hỗ trợ công cụ AI tra cứu học thuật'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Học phần & Đối tượng Tham gia Khảo sát',
          desc: 'Phiếu đánh giá được bảo mật thông tin người trả lời trước khi công bố bảng điểm.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị hiện đang tham gia chương trình đào tạo nào tại Học viện EduViet?', required: true, options: ['Cao học Quản trị Kinh doanh (MBA)', 'Cao học Khoa học Dữ liệu & Hệ thống Thông tin', 'Khóa Đào tạo Nội bộ Doanh nghiệp (In-house)', 'Nghiên cứu sinh / Học viên Nghiên cứu Khoa học'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Anh/Chị về quy trình giảng dạy kết hợp (Blended Learning) 4 bước chuẩn AUN-QA', required: true, options: ['Rất hiệu quả, giúp hiểu sâu lý thuyết gắn với thực hành', 'Tốt, tài liệu LMS chuẩn bị trước rất hữu ích', 'Cần tăng thêm thời gian hướng dẫn trực tiếp trong buổi thực hành Lab'] },
            { type: 'radio', title: 'Câu 3. Tần suất Anh/Chị truy cập và sử dụng học liệu trên hệ thống LMS hàng tuần?', required: true, options: ['Trên 3 lần/tuần (Đọc đủ tài liệu và làm bài tập)', '1 – 2 lần/tuần trước mỗi buổi học', 'Chỉ truy cập vào giai đoạn ôn thi / nộp đề án'] },
            { type: 'checkbox', title: 'Câu 4. Nguồn tài liệu nào hữu ích nhất cho việc học và nghiên cứu của Anh/Chị?', options: ['Giáo trình song ngữ & Slide bài giảng cập nhật', 'Case Study doanh nghiệp Việt Nam và Harvard Business Review', 'Bộ dữ liệu thực hành 50.000 dòng tại phòng Lab', 'Thư viện số quốc tế IEEE / ScienceDirect / ProQuest', 'Video bài giảng quay sẵn trên LMS để ôn tập'] }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá Chất lượng Giảng dạy, Đề cương & Chuẩn đầu ra',
          desc: 'Căn cứ trực tiếp cho báo cáo tự đánh giá chất lượng AUN-QA hàng năm.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ rõ ràng của Đề cương chi tiết, Chuẩn đầu ra (CLO) và tiêu chí chấm điểm Rubric?', lowLabel: '1 — Chưa rõ ràng', highLabel: '5 — Rất minh bạch, chi tiết', required: true },
            { type: 'scale', title: 'Câu 6. Năng lực truyền đạt, gợi mở tư duy phản biện và gắn kết thực tiễn của Giảng viên?', lowLabel: '1 — Chưa thuyết phục', highLabel: '5 — Rất truyền cảm hứng', required: true },
            { type: 'grid', title: 'Câu 7. Đánh giá chi tiết từng yếu tố đảm bảo chất lượng học phần', rows: ['Kiến thức cập nhật sát xu thế quản trị & công nghệ mới', 'Sự hỗ trợ kịp thời của Giảng viên và Trợ giảng ngoài giờ', 'Tính công bằng, khách quan trong chấm điểm quá trình', 'Chất lượng cơ sở vật chất phòng học, máy chiếu, Wifi & Lab'], cols: ['Chưa đạt', 'Bình thường', 'Tốt', 'Xuất sắc'], required: true },
            { type: 'radio', title: 'Câu 8. Khối lượng kiến thức và bài tập của học phần trong 15 tuần ở mức độ nào?', options: ['Vừa sức, phân bổ hợp lý qua từng tuần', 'Hơi nặng ở giai đoạn thực hành Lab nhưng hữu ích', 'Cần giản lược bớt phần lý thuyết trùng lặp'] }
          ]
        },
        {
          title: 'Phần 3/4: Nhu cầu Đào tạo Mở rộng & Đề xuất Nghiên cứu 2027',
          desc: 'Khảo sát nhu cầu học tập các chuyên ngành mới và chủ đề hội thảo năm 2027.',
          questions: [
            { type: 'checkbox', title: 'Câu 9. Chủ đề đào tạo / chuyên đề Seminar nào Anh/Chị quan tâm nhất trong năm 2027?', options: ['Ứng dụng Trí tuệ Nhân tạo (AI) trong Phân tích Kinh doanh', 'Quản trị Chuỗi cung ứng Bền vững & Báo cáo ESG', 'Phương pháp Nghiên cứu Định lượng nâng cao (PLS-SEM / Python)', 'Quản trị Tài chính Chiến lược và Định giá Doanh nghiệp', 'Kỹ năng Lãnh đạo Sự thay đổi trong Tổ chức'] },
            { type: 'grid', title: 'Câu 10. Đánh giá mức độ đóng góp của học phần đối với công việc thực tế của Anh/Chị', rows: ['Cải thiện tư duy hệ thống và giải quyết vấn đề', 'Áp dụng được công cụ phân tích số liệu vào báo cáo công ty', 'Tăng tự tin khi thuyết trình bảo vệ đề án trước lãnh đạo', 'Mở rộng mạng lưới kết nối bạn học và chuyên gia'], cols: ['Ít tác động', 'Bình thường', 'Hữu ích rõ rệt', 'Rất đột phá'] },
            { type: 'scale', title: 'Câu 11. Mức độ sẵn sàng giới thiệu chương trình đào tạo của Học viện tới đồng nghiệp?', lowLabel: '1 — Không sẵn sàng', highLabel: '5 — Chắc chắn giới thiệu' }
          ]
        },
        {
          title: 'Phần 4/4: Đăng ký Đề tài Nghiên cứu / Góp ý Hoàn thiện Chương trình',
          desc: 'Dành cho học viên/giảng viên đăng ký đề xuất nghiên cứu hoặc góp ý cải tiến môn học.',
          questions: [
            { type: 'radio', title: 'Câu 12. Anh/Chị có dự định đăng ký tham gia Nhóm Nghiên cứu Khoa học hoặc Hội thảo 2027?', options: ['Có — Đăng ký chủ nhiệm/thành viên đề tài cấp cơ sở', 'Có — Tham dự Hội thảo Khoa học Quốc tế tháng 05/2027', 'Hiện tại chưa có kế hoạch, tập trung hoàn thành học phần'] },
            { type: 'scale', title: 'Câu 13. Mức độ hài lòng tổng thể đối với dịch vụ hỗ trợ học vụ của Phòng Đào tạo?', lowLabel: '1 — Chưa hài lòng', highLabel: '5 — Rất hài lòng' },
            { type: 'text', title: 'Câu 14. Nếu đăng ký Đề tài NCKH / Luận văn: Ghi rõ Tên đề tài dự kiến & Giảng viên hướng dẫn mong muốn', placeholder: 'Ví dụ: Ứng dụng AI trong quản trị rủi ro tín dụng — PGS.TS. Nguyễn Minh Trí...' },
            { type: 'text', title: 'Câu 15. Nội dung nào trong học phần cần bổ sung hoặc thay đổi để thực tiễn hơn?', placeholder: 'Nhập đề xuất Case Study hoặc công cụ phần mềm mới...' },
            { type: 'text', title: 'Câu 16. Góp ý chi tiết về cơ sở vật chất Thư viện số, Phòng Lab AI hoặc lịch học', placeholder: 'Ví dụ: Mở cửa phòng tự học cuối tuần đến 21:00...' },
            { type: 'text', title: 'Câu 17. Họ tên học viên / Giảng viên (Không bắt buộc nếu muốn ẩn danh hoàn toàn)', placeholder: 'Nhập họ tên & Mã lớp (nếu cần phản hồi riêng)...' },
            { type: 'text', title: 'Câu 18. Lời cảm ơn hoặc nhận xét gửi riêng tới Giảng viên phụ trách lớp', placeholder: 'Chia sẻ cảm nhận của Anh/Chị sau khóa học...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'TRUNG TÂM NGHIÊN CỨU, GIẢNG ĐƯỜNG & PHÒNG LAB AI EDUVIET',
      drawingName: 'MẶT BẰNG GIẢNG ĐƯỜNG ĐA NĂNG 300 CHỖ, PHÒNG LAB AI & THƯ VIỆN SỐ',
      drawingCode: 'ED-GD03 / REV.02',
      designer: 'KTS. PHẠM QUANG VINH',
      checker: 'PGS.TS. NGUYỄN MINH TRÍ',
      scale: '1:100',
      rooms: [
        'GIẢNG ĐƯỜNG CHÍNH 300 CHỖ', 'PHÒNG HỘI THẢO BẢO VỆ LUẬN ÁN', 'PHÒNG LAB AI & MÔ PHỎNG (60 MÁY)', 'THƯ VIỆN SỐ & KHU TỰ HỌC',
        'PHÒNG THẢO LUẬN NHÓM 01', 'PHÒNG THẢO LUẬN NHÓM 02', 'PHÒNG NGHIÊN CỨU KHOA HỌC', 'STUDIO QUAY BÀI GIẢNG LMS',
        'PHÒNG NGHỈ GIẢNG VIÊN', 'PHÒNG GIÁO VỤ & HỌC VỤ', 'SẢNH TRIỂN LÃM HỌC THUẬT', 'LÕI THANG MÁY & THOÁT HIỂM'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ TRANG THIẾT BỊ GIẢNG ĐƯỜNG & PHÒNG LAB AI',
      scheduleRows: [
        ['GD1', 'Ghế giảng đường hội trường có bàn gập', '550×700', '300', 'Bọc nỉ tiêu âm'],
        ['LAB', 'Máy trạm Workstation GPU RTX thực hành AI', '60 bộ', '60', 'Màn hình 27" 4K'],
        ['AV2', 'Màn hình tương tác thông minh 98 inch', '4K Touch', '04', 'Ghi hình đồng bộ LMS'],
        ['AM1', 'Tấm vách gỗ tiêu âm đục lỗ giảng đường', 'H=3200mm', '180m²', 'Gỗ Veneer chống cháy'],
        ['TV1', 'Hệ thống kệ sách thư viện & Cổng từ RFID', '2400×2100', '18 dãy', 'Mượn trả tự động'],
        ['ST2', 'Bộ thiết bị quay bài giảng 4K & Bảng kính LED', 'Studio LMS', '01 bộ', 'Chống chói ánh sáng']
      ]
    },
    ps: {
      brandBadge: 'EDUVIET ACADEMY',
      tagText: 'HỘI THẢO KHOA HỌC & TUYỂN SINH',
      promoBadge: 'CHUẨN AUN-QA',
      headline: 'CHUYỂN ĐỔI SỐ GIÁO DỤC',
      subhead: 'Thạc sĩ Quản trị Số & AI • NCKH Chuẩn Quốc tế • Tuyển sinh Khóa 29',
      footerLeft: 'Học viện Đào tạo EduViet',
      footerRight: 'www.eduviet.edu.vn',
      gradient: 'linear-gradient(145deg, #1e3a8a 0%, #2563eb 52%, #0284c7 100%)',
      accentColor: '#fbbf24',
      heroTitle: 'GRADUATE PROGRAM & AI RESEARCH LAB',
      layers: [
        { type: 'group', name: 'Academy_Emblem', expanded: true, children: [
          { id: 'logo', name: 'Crest_EduViet_Academic', color: '#fbbf24', kind: 'shape' },
          { id: 'badge', name: 'Seal_AUN_QA_Accredited', color: '#38bdf8', kind: 'shape' },
          { id: 'tag', name: 'Text_Admission_2027', color: '#dbeafe', kind: 'text' }
        ]},
        { type: 'group', name: 'Course_Typography', expanded: true, children: [
          { id: 'text', name: 'Title_ChuyenDoiSoGiaoDuc', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subhead_MBA_MSc_AI_ESG', color: '#e0f2fe', kind: 'text' },
          { id: 'foot', name: 'Footer_EduViet_Portal', color: '#bfdbfe', kind: 'text' }
        ]},
        { type: 'group', name: 'Campus_Media_Frame', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#2563eb,#38bdf8)', isVideoLayer: true },
          { id: 'mockup', name: 'Lecture_Hall_Photo_Frame', color: '#1d4ed8', kind: 'shape' },
          { id: 'border', name: 'Academic_Gold_Stroke', color: '#facc15', kind: 'shape' },
          { id: 'glow', name: 'Highlight_Sky_Soft', color: '#60a5fa', kind: 'shape' }
        ]},
        { type: 'group', name: 'Scholar_Background', expanded: true, children: [
          { id: 'shapes', name: 'Geometric_Hex_Pattern', color: '#38bdf8', kind: 'shape' },
          { id: 'light', name: 'Radial_Glow_TopLeft', color: '#93c5fd', kind: 'shape' },
          { id: 'vignette', name: 'Deep_Royal_Blue_Edges', color: '#172554', kind: 'shape' },
          { id: 'bg', name: 'Background_Royal_Blue', color: 'linear-gradient(135deg,#1e3a8a,#0284c7)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
