(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('logistics', {
    id: 'logistics',
    name: 'Logistics – Xuất nhập khẩu – Chuỗi cung ứng',
    orgName: 'CÔNG TY CỔ PHẦN GIAO NHẬN VẬN TẢI & CHUỖI CUNG ỨNG Á CHÂU',
    deptName: 'Trung tâm Điều phối Vận tải & Khai báo Hải quan',
    docCode: 'Số: 275/QT-LOG',
    docDate: 'Hải Phòng, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bang_tinh_cuoc_Container_va_kho_bai_T12.xlsx', 'Bao_cao_ton_kho_va_dieu_phoi_van_tai_2026.xlsx', 'Theo_doi_to_khai_VNACCS_XNK_Q4.xlsx', 'Lich_tau_bien_E_booking_Tuyen_Chau_A.xlsx', 'Dinh_muc_nhien_lieu_va_hieu_suat_doi_xe.xlsx'],
      misa: ['Hach_toan_cuoc_van_tai_bien_FCL_LCL', 'Thu_ho_chi_ho_le_phi_hai_quan_cang_Hai_Phong', 'Chi_phi_luu_bai_DEM_DET_kho_ngoai_quan', 'Doanh_thu_dich_vu_Forwarder_XNK_T12', 'Cong_no_hang_tau_MSC_Maersk_COSCO'],
      autocad: ['Mat_bang_kho_ngoai_quan_WMS_12000m2.dwg', 'So_do_bai_Container_ICD_va_Cau_cang.dwg', 'Bo_tri_ke_Selective_Rack_6_tang_Kho_A.dwg', 'So_do_luong_xe_Container_ra_vao_Dock_leveler.dwg', 'Mat_bang_khu_vuc_dong_goi_Cross_Docking.dwg'],
      photoshop: ['Brochure_Dich_vu_Logistics_Tron_goi_2027.psd', 'Ban_do_Tuyen_Van_tai_Da_phuong_thuc_VN.psd', 'Banner_Chuyen_tuyen_XNK_Trung_Quoc_ASEAN.psd', 'Profile_Nang_luc_Kho_bai_va_Doi_xe_Container.psd', 'Poster_Quy_trinh_Xep_do_An_toan_Kho_Hang.psd'],
      word: ['Quy_trinh_khai_bao_hai_quan_XNK_VNACCS_v4.docx', 'Bao_cao_ton_kho_va_dieu_phoi_van_tai_2026.docx', 'Hop_dong_dich_vu_giao_nhan_kho_ngoai_quan.docx', 'SOP_xu_ly_hang_nguy_hiem_va_kiem_dich_TV.docx', 'Phuong_an_toi_uu_tuyen_van_tai_Bac_Nam.docx'],
      powerpoint: ['Bao_cao_Hoat_dong_Chuoi_Cung_ung_2026.pptx', 'Toi_uu_Chi_phi_Cuoc_Bien_va_Kho_bai_2027.pptx', 'Quy_trinh_Thong_quan_Dien_tu_VNACCS.pptx', 'De_xuat_Mo_rong_Kho_lanh_va_ICD_Mien_Nam.pptx', 'Review_KPI_Giao_hang_Dung_hen_OTIF_Q4.pptx'],
      canva: ['Slide_Gioi_thieu_Chuoi_Cung_ung_A_Chau', 'Infographic_Quy_trinh_Xuat_Nhap_Khau_7_Buoc', 'Ban_do_Mang_luoi_Cang_Bien_va_Kho_Bai', 'Poster_Quy_tac_Xep_do_Pallet_Trong_Kho', 'Bao_gia_Dich_vu_Van_tai_Container_2027'],
      gdocs: ['SOP_Khai_bao_hai_quan_luong_Xanh_Vang_Do', 'Checklist_kiem_tra_chung_tu_BL_CO_Invoice', 'Bao_cao_tinh_trang_tac_nghen_cang_T12', 'Huong_dan_su_dung_he_thong_WMS_TMS', 'Bien_ban_xu_ly_sai_lech_ton_kho_Q4'],
      gsheets: ['Tracking_180_Lo_hang_XNK_Thang_12', 'Bang_gia_cuoc_Ocean_Freight_va_Local_Charges', 'Theo_doi_chi_so_OTIF_doi_xe_Container', 'Kiem_ke_ton_kho_Pallet_Kho_Hai_Phong_HCM', 'Lich_cap_cang_va_han_tra_vo_Container'],
      gforms: ['Khao_sat_chat_luong_dich_vu_van_tai_2026', 'Yeu_cau_bao_gia_cuoc_XNK_va_Thong_quan', 'Phieu_kiem_tra_an_toan_xe_dau_keo_truoc_chuyen', 'Bao_cao_hu_hong_hang_hoa_va_Boi_thuong', 'Dang_ky_lich_nhap_xuat_hang_tai_Dock_Kho']
    },
    doc: {
      headerText: 'QUY TRÌNH KHAI BÁO HẢI QUAN XNK & BÁO CÁO ĐIỀU PHỐI CHUỖI CUNG ỨNG 2026',
      footerLeft: 'Lưu hành nội bộ — Trung tâm Điều phối Vận tải & Hải quan (Chuẩn Incoterms 2020)',
      coverTitle: 'QUY TRÌNH NGHIỆP VỤ KHAI BÁO HẢI QUAN XNK\nVÀ BÁO CÁO TỒN KHO, ĐIỀU PHỐI VẬN TẢI NĂM 2026',
      coverSubtitle: 'Chuẩn hóa quy trình VNACCS/VCIS • Tối ưu chi phí cước Container FCL/LCL & Quản trị kho thông minh WMS',
      coverMeta: [
        ['Đơn vị vận hành:', 'Công ty Cổ phần Giao nhận Vận tải & Chuỗi cung ứng Á Châu'],
        ['Mã đại lý Hải quan:', 'HQ-HP-0492 (Được Tổng cục Hải quan công nhận)'],
        ['Hệ thống kho bãi:', 'Kho Hải Phòng (12.000 m²) • Kho Bình Dương (15.500 m²) • ICD Mỹ Đình'],
        ['Giám đốc Chuỗi cung ứng:', 'Ông Nguyễn Trọng Nghĩa — Supply Chain Director'],
        ['Ngày phát hành:', '17/12/2026 (Phiên bản cập nhật biểu thuế XNK 2027)']
      ],
      execSummary: [
        'Năm 2026, Trung tâm Giao nhận Vận tải & Chuỗi cung ứng Á Châu đã xử lý thông quan thành công 6.840 tờ khai xuất nhập khẩu (tổng kim ngạch hàng hóa ủy thác đạt 412 triệu USD), điều phối 14.250 lượt container nguyên chuyến (FCL) và quản lý bình quân 28.400 vị trí pallet tại 03 trung tâm kho bãi chiến lược.',
        'Tỷ lệ giao hàng đúng hẹn và đầy đủ (OTIF) đạt 96,4%, thời gian thông quan bình quân tờ khai luồng Vàng rút ngắn xuống còn 4,8 giờ và chi phí lưu container/lưu bãi phát sinh ngoài định mức (DEM/DET) giảm 42% so với năm 2025. Tài liệu chuẩn hóa quy trình nghiệp vụ XNK và định hướng tối ưu mạng lưới vận tải năm 2027.'
      ],
      chartTitle: 'Biểu đồ Sản lượng Container (TEU) & Tỷ lệ Giao hàng Đúng hẹn OTIF (%) theo Quý 2026',
      chartLabels: ['Quý I/2026', 'Quý II/2026', 'Quý III/2026', 'Quý IV/2026'],
      chartValues: [72, 84, 93, 100],
      chart2Title: 'Cơ cấu Chi phí Chuỗi Cung ứng Trung bình trên 01 Lô hàng XNK (%)',
      chart2Labels: ['Cước biển/Bay', 'Vận tải nội địa', 'Lưu kho WMS', 'Thủ tục HQ', 'Local Charges'],
      chart2Values: [42, 24, 16, 10, 8],
      pages: [
        {
          id: 'log-p1', chapter: 'CHƯƠNG 1: QUY TRÌNH KHAI BÁO HẢI QUAN & XUẤT NHẬP KHẨU', tocLabel: '1.1. Tiếp nhận bộ chứng từ và kiểm tra mã HS, C/O ưu đãi',
          heading: '1.1. Tiếp nhận bộ chứng từ và kiểm tra mã HS, C/O ưu đãi',
          paragraphs: [
            'Ngay khi nhận được thông báo hàng đến (Arrival Notice) hoặc kế hoạch xuất hàng từ khách hàng trước tối thiểu 48 giờ, chuyên viên chứng từ (CusDocs) tiến hành đối chiếu đồng bộ 06 chứng từ gốc gồm: Hợp đồng ngoại thương, Hóa đơn thương mại (Commercial Invoice), Phiếu đóng gói (Packing List), Vận đơn (Bill of Lading/AWB), Giấy chứng nhận xuất xứ (C/O Form E, D, AK, EUR.1) và Giấy phép chuyên ngành nếu có.',
            'Việc tra cứu áp mã HS Code tuân thủ Quy tắc phân loại 6 bước theo Danh mục hàng hóa XNK Việt Nam hiện hành, đảm bảo hưởng đúng thuế suất ưu đãi đặc biệt các hiệp định FTA (EVFTA, CPTPP, RCEP, ACFTA) và tránh tuyệt đối rủi ro ấn định thuế sau thông quan.'
          ],
          table: {
            headers: ['Loại chứng từ XNK', 'Điểm kiểm tra bắt buộc', 'Thời hạn hoàn tất'],
            rows: [
              ['Commercial Invoice & Packing List', 'Khớp số lượng, trọng lượng tịnh/bì, Incoterms 2020', 'Trước tàu cập 48h'],
              ['Bill of Lading (MBL / HBL)', 'Kiểm tra tên người nhận, số cont/seal, cảng dỡ', 'Trước tàu cập 24h'],
              ['Giấy chứng nhận xuất xứ (C/O)', 'Kiểm tra tiêu chí xuất xứ, con dấu, chữ ký điện tử', 'Trước khi truyền TK'],
              ['Kiểm tra chuyên ngành / Công bố', 'Đăng kiểm, kiểm dịch thực vật, hợp quy Bộ TTTT/KHCN', 'Trước khi kéo cont']
            ]
          }
        },
        {
          id: 'log-p2', tocLabel: '1.2. Quy trình truyền tờ khai VNACCS và xử lý phân luồng (Xanh/Vàng/Đỏ)',
          heading: '1.2. Quy trình truyền tờ khai VNACCS và xử lý phân luồng (Xanh/Vàng/Đỏ)',
          paragraphs: [
            'Chuyên viên khai báo lập tờ khai nháp (IDA/EDA) trên phần mềm ECUS5/VNACCS, kiểm tra chéo trị giá tính thuế, thuế suất GTGT và các khoản phí cộng/trừ trước khi gửi khách hàng xác nhận và truyền chính thức (IDC/EDC).',
            'Sau khi hệ thống Hải quan tự động phân luồng: Tờ khai luồng Xanh được nộp thuế điện tử 24/7 và lấy mã vạch qua khu vực giám sát trong 30 phút; Luồng Vàng nộp bộ hồ sơ điện tử qua V5 để công chức kiểm tra chứng từ; Luồng Đỏ phối hợp kiểm hóa thực tế tại bãi hoặc máy soi container.'
          ],
          bullets: [
            'Tỷ lệ tờ khai phân luồng năm 2026: Luồng Xanh 68,4% — Luồng Vàng 27,2% — Luồng Đỏ 4,4%.',
            'Thời gian thông quan trung bình luồng Xanh đạt 1,2 giờ và luồng Vàng đạt 4,8 giờ.',
            '100% tờ khai kiểm hóa đều có biên bản ghi nhận tình trạng niêm phong seal mới sau kiểm tra.'
          ]
        },
        {
          id: 'log-p3', tocLabel: '1.3. Xử lý ngoại lệ hải quan, kiểm tra sau thông quan & lưu trữ',
          heading: '1.3. Xử lý ngoại lệ hải quan, kiểm tra sau thông quan & lưu trữ',
          paragraphs: [
            'Đối với các lô hàng phát sinh tham vấn giá hoặc nghi vấn mã HS, bộ phận Pháp chế Hải quan phối hợp với khách hàng chuẩn bị hồ sơ chứng minh giao dịch (Lệnh chuyển tiền T/T, L/C, thư trao đổi chào giá, catalogue kỹ thuật) để giải trình trực tiếp trong thời hạn quy định 05 ngày làm việc.',
            'Toàn bộ hồ sơ hoàn thành thông quan được quét lưu trữ điện tử theo số tờ khai trên hệ thống DMS tối thiểu 05 năm theo đúng Điều 18 Thông tư 38/2015/TT-BTC và Thông tư 39/2018/TT-BTC.'
          ],
          quote: 'Mọi bộ hồ sơ tờ khai XNK phải được kiểm tra đối chiếu 02 lớp (Maker – Checker) trước khi truyền chính thức để loại trừ sai sót khai sửa bổ sung AMA.'
        },
        {
          id: 'log-p4', chapter: 'CHƯƠNG 2: BÁO CÁO QUẢN TRỊ KHO BÃI (WMS) & TỒN KHO 2026', tocLabel: '2.1. Công suất khai thác 03 Trung tâm Kho bãi và Kho Ngoại quan',
          heading: '2.1. Công suất khai thác 03 Trung tâm Kho bãi và Kho Ngoại quan',
          paragraphs: [
            'Hệ thống 03 kho hàng tại Hải Phòng (12.000 m²), Bình Dương (15.500 m²) và ICD Mỹ Đình (6.200 m²) được trang bị hệ thống kệ Selective 6 tầng, 18 cửa xuất nhập có sàn nâng thủy lực (Dock Leveler) và khu vực kho mát 18–22°C phục vụ hàng linh kiện điện tử và dược phẩm.',
            'Công suất lấp đầy bình quân năm 2026 đạt 86,4%, sản lượng thông qua đạt 184.000 pallet xuất/nhập. Hệ thống phần mềm quản trị kho WMS kết nối máy quét RF cầm tay giúp cập nhật tồn kho chính xác theo thời gian thực.'
          ],
          table: {
            headers: ['Trung tâm Kho bãi', 'Diện tích & Sức chứa', 'Tỷ lệ lấp đầy', 'Độ chính xác tồn kho'],
            rows: [
              ['Kho Ngoại quan Hải Phòng (Cảng Đình Vũ)', '12.000 m² • 11.500 Pallet', '88,2%', '99,94%'],
              ['Kho Phân phối Bình Dương (VSIP II)', '15.500 m² • 14.200 Pallet', '89,5%', '99,92%'],
              ['Kho Trung chuyển ICD Mỹ Đình (Hà Nội)', '6.200 m² • 4.800 Pallet', '78,6%', '99,96%']
            ]
          }
        },
        {
          id: 'log-p5', tocLabel: '2.2. Quản lý tồn kho theo nguyên tắc FEFO/FIFO & Vòng quay hàng hóa',
          heading: '2.2. Quản lý tồn kho theo nguyên tắc FEFO/FIFO & Vòng quay hàng hóa',
          paragraphs: [
            'Hệ thống WMS tự động gán vị trí lưu trữ (Put-away) và lập phiếu soạn hàng (Picking List) theo quy tắc Nhập trước – Xuất trước (FIFO) đối với hàng công nghiệp và Hết hạn trước – Xuất trước (FEFO) đối với hàng tiêu dùng nhanh, thực phẩm, hóa mỹ phẩm.',
            'Nhờ kiểm kê tuần hoàn hàng ngày (Cycle Count) trên 5% số lượng vị trí kệ mỗi ngày, độ chính xác số liệu tồn kho giữa sổ sách và thực tế đạt 99,94%, cắt giảm thời gian đóng kho kiểm kê tổng cuối năm từ 03 ngày xuống còn 08 giờ.'
          ],
          bullets: [
            'Tốc độ soạn hàng trung bình đạt 42 dòng đơn hàng/giờ/nhân viên kho.',
            'Tỷ lệ hư hỏng hàng hóa trong quá trình xếp dỡ lưu kho giữ ở mức rất thấp 0,03%.',
            'Cảnh báo tự động danh mục hàng hóa tồn quá 120 ngày hoặc cận hạn sử dụng dưới 90 ngày.'
          ]
        },
        {
          id: 'log-p6', tocLabel: '2.3. Dịch vụ giá trị gia tăng (VAS) & Đóng ghép hàng LCL tại kho',
          heading: '2.3. Dịch vụ giá trị gia tăng (VAS) & Đóng ghép hàng LCL tại kho',
          paragraphs: [
            'Ngoài dịch vụ lưu trữ thuần túy, các kho hàng mở rộng khu vực đóng gói giá trị gia tăng (Cross-docking & Co-packing): dán tem phụ tiếng Việt, quấn màng co Pallet xuất khẩu chuẩn ISPM 15, chia nhỏ kiện hàng cho các sàn thương mại điện tử và gom hàng lẻ (Consolidation) đi tuyến Nhật Bản, Hàn Quốc, Châu Âu.',
            'Doanh thu từ mảng dịch vụ gia tăng tại kho năm 2026 đạt 38,4 tỷ đồng, tăng 34% và đóng góp biên lợi nhuận gộp 41% cho trung tâm kho vận.'
          ],
          bullets: [
            'Xử lý trung bình 3.200 đơn hàng Cross-docking mỗi ngày cho khách hàng chuỗi bán lẻ.',
            '100% pallet gỗ xuất khẩu được hun trùng và cấp chứng thư đạt chuẩn quốc tế.',
            'Cung cấp cổng truy cập trực tuyến giúp khách hàng xem ảnh chụp đóng container ngay lập tức.'
          ]
        },
        {
          id: 'log-p7', chapter: 'CHƯƠNG 3: ĐIỀU PHỐI VẬN TẢI ĐA PHƯƠNG THỨC & KIỂM SOÁT CƯỚC', tocLabel: '3.1. Hiệu suất vận hành đội xe Đầu kéo Container & Xe tải nội địa',
          heading: '3.1. Hiệu suất vận hành đội xe Đầu kéo Container & Xe tải nội địa',
          hasSecondFigure: true,
          paragraphs: [
            'Đội xe vận tải trực thuộc gồm 42 đầu kéo Container 20/40 feet đạt chuẩn khí thải Euro 5 và 35 xe tải thùng kín từ 2,5 đến 15 tấn, kết hợp mạng lưới 18 nhà xe vệ tinh theo hợp đồng khung dài hạn. Toàn bộ xe được lắp đặt giám sát hành trình GPS, camera cabin và cảm biến mức tiêu thụ nhiên liệu.',
            'Nhờ thuật toán ghép chuyến hai chiều (Backhaul Matching) giữa khu công nghiệp Bắc Ninh/Hải Phòng và Bình Dương/Cảng Cát Lái, tỷ lệ xe chạy rỗng chiều về giảm từ 28% xuống còn 14,5%, giúp giá cước vận tải nội địa cạnh tranh hơn thị trường 8%–10%.'
          ],
          table: {
            headers: ['Tuyến vận tải trọng điểm', 'Sản lượng 2026', 'Thời gian chuẩn', 'Tỷ lệ đúng hẹn (OTIF)'],
            rows: [
              ['Cảng Hải Phòng <-> KCN Bắc Ninh / Thái Nguyên', '5.840 cont', '3,5 – 5,0 giờ', '97,8%'],
              ['Cảng Cát Lái / Cái Mép <-> KCN Bình Dương / ĐN', '6.120 cont', '2,5 – 4,5 giờ', '96,2%'],
              ['Vận tải trục Bắc – Nam (Đường bộ & Đường sắt)', '1.480 chuyến', '48 – 60 giờ', '95,1%'],
              ['Vận tải xuyên biên giới (Hữu Nghị – Bằng Tường)', '810 chuyến', '18 – 24 giờ', '94,6%']
            ]
          }
        },
        {
          id: 'log-p8', tocLabel: '3.2. Phân tích biến động cước biển (Ocean Freight) & Đàm phán Hãng tàu',
          heading: '3.2. Phân tích biến động cước biển (Ocean Freight) & Đàm phán Hãng tàu',
          paragraphs: [
            'Thị trường vận tải biển quốc tế năm 2026 ghi nhận biên độ dao động cước tuyến Nội Á (Thượng Hải/Ningbo – Hải Phòng/Cát Lái) từ 280–520 USD/TEU và tuyến Âu/Mỹ từ 2.400–4.100 USD/FEU tùy theo mùa cao điểm trước Tết và Quý III.',
            'Nhờ ký hợp đồng sản lượng cam kết (Service Contract) trực tiếp với 06 hãng tàu lớn (Maersk, MSC, COSCO, ONE, CMA-CGM, Yang Ming), Á Châu chủ động được chỗ tàu ổn định (Allocation) ngay cả trong tuần cao điểm cuối năm và kéo giãn thời gian miễn lưu container tại bãi (Free Time DEM/DET) lên 10–14 ngày.'
          ],
          bullets: [
            'Tiết kiệm bình quân 120–180 USD/container đối với các tuyến nhập khẩu Trung Quốc & Hàn Quốc.',
            'Cắt giảm 42% phí phạt lưu container quá hạn (DEM/DET) thông qua cảnh báo tự động trước hạn trả vỏ 48h.',
            'Cung cấp giải pháp gom hàng LCL hàng tuần kết nối thẳng 14 cảng trung tâm châu Á và châu Âu.'
          ]
        },
        {
          id: 'log-p9', tocLabel: '3.3. Số hóa điều phối vận tải trên TMS & Giao nhận không giấy tờ (e-POD)',
          heading: '3.3. Số hóa điều phối vận tải trên TMS & Giao nhận không giấy tờ (e-POD)',
          paragraphs: [
            'Phần mềm Quản trị Vận tải (TMS) tự động phân bổ lệnh điều xe cho tài xế qua ứng dụng di động, cập nhật trạng thái 05 chặng theo thời gian thực (Nhận vỏ -> Đóng hàng -> Hạ bãi/Xuất cảng -> Đang vận chuyển -> Đã giao hàng) kèm biên bản giao nhận điện tử (e-POD) có ảnh chụp và chữ ký người nhận.',
            'Khách hàng có thể tự tra cứu vị trí lô hàng và tải chứng từ e-POD trực tiếp qua đường link bảo mật mà không cần gọi điện xác minh thủ công.'
          ],
          bullets: [
            'Giảm 70% cuộc gọi hỏi thăm lộ trình xe giữa bộ phận CSKH và tài xế.',
            'Rút ngắn thời gian lập bảng kê đối soát thanh toán cuối tháng từ 07 ngày xuống 01 ngày.',
            'Kiểm soát định mức dầu tiêu hao chính xác đến từng km hành trình và tải trọng hàng.'
          ]
        },
        {
          id: 'log-p10', chapter: 'CHƯƠNG 4: KIỂM SOÁT CHẤT LƯỢNG DỊCH VỤ (KPI) & RỦI RO', tocLabel: '4.1. Đánh giá Bộ chỉ số KPI Chuỗi cung ứng năm 2026',
          heading: '4.1. Đánh giá Bộ chỉ số KPI Chuỗi cung ứng năm 2026',
          paragraphs: [
            'Tổng hợp 04 quý năm 2026 cho thấy toàn bộ 05 chỉ số KPI vận hành cốt lõi đều đạt hoặc vượt mục tiêu kế hoạch. Chỉ số giao hàng đúng hẹn và nguyên vẹn (OTIF) đạt 96,4%, tỷ lệ tổn thất hàng hóa trong vận chuyển dưới 0,04% và mức độ hài lòng khách hàng doanh nghiệp đạt 4,68/5,0.',
            'Trong các sự cố phát sinh ngoài ý muốn (ách tắc cửa khẩu hoặc đổi lịch tàu đột xuất từ hãng tàu), 98% trường hợp được thông báo phương án chuyển tải thay thế tới khách hàng trong vòng 02 giờ.'
          ],
          table: {
            headers: ['Chỉ số KPI Chuỗi cung ứng', 'Mục tiêu 2026', 'Thực đạt 2026', 'Đánh giá'],
            rows: [
              ['Giao hàng đúng hẹn đầy đủ (OTIF)', '>= 95,0%', '96,4%', 'Vượt mục tiêu'],
              ['Thời gian thông quan luồng Vàng TB', '< 6,0 giờ', '4,8 giờ', 'Vượt mục tiêu'],
              ['Độ chính xác tồn kho WMS', '>= 99,8%', '99,94%', 'Xuất sắc'],
              ['Tỷ lệ tổn thất / đền bù hàng hóa', '< 0,10%', '0,035%', 'Kiểm soát tốt']
            ]
          }
        },
        {
          id: 'log-p11', tocLabel: '4.2. Kiểm soát rủi ro hàng hải, bảo hiểm hàng hóa & an toàn vận tải',
          heading: '4.2. Kiểm soát rủi ro hàng hải, bảo hiểm hàng hóa & an toàn vận tải',
          paragraphs: [
            '100% lô hàng có giá trị cao hoặc vận tải đường dài đều được tư vấn mua bảo hiểm hàng hóa mọi rủi ro (ICC A) qua đối tác Bảo Việt/PVI với mức phí ưu đãi 0,08%–0,12%. Khi xảy ra sự cố, bộ phận Bồi thường hỗ trợ giám định hiện trường trong 24 giờ.',
            'Đối với đội xe đường dài Bắc – Nam, quy định nghiêm ngặt thời gian lái xe liên tục không quá 04 giờ và bố trí 02 tài xế luân phiên cho chặng trên 500km nhằm đảm bảo an toàn giao thông tuyệt đối.'
          ],
          quote: 'Mỗi lô hàng giao nhận không chỉ là khối lượng vật lý mà là cam kết giữ vững nhịp sản xuất của khách hàng — tuyệt đối không chủ quan với tình trạng niêm phong seal và chứng từ bảo hiểm.'
        },
        {
          id: 'log-p12', tocLabel: '4.3. Phân tích biên lợi nhuận dịch vụ Logistics theo mảng kinh doanh',
          heading: '4.3. Phân tích biên lợi nhuận dịch vụ Logistics theo mảng kinh doanh',
          paragraphs: [
            'Tổng doanh thu dịch vụ chuỗi cung ứng năm 2026 đạt 428,5 tỷ đồng (tăng 22,4% so với 2025). Mảng Kho bãi & VAS mang lại biên lợi nhuận gộp cao nhất (34,2%), tiếp theo là Thủ tục Hải quan trọn gói (29,5%), Giao nhận quốc tế FCL/LCL (18,6%) và Vận tải đường bộ nội địa (16,4%).',
            'Việc chuyển dịch cơ cấu khách hàng từ thuê đơn lẻ từng chặng sang hợp đồng 3PL trọn gói từ cảng đến kho nhà máy giúp gia tăng giá trị hợp đồng trung bình lên gấp 2,8 lần.'
          ],
          table: {
            headers: ['Mảng dịch vụ Logistics', 'Doanh thu 2026 (Tỷ)', 'Biên lợi nhuận gộp', 'Xu hướng 2027'],
            rows: [
              ['Giao nhận Đường biển & Hàng không', '186,4', '18,6%', 'Mở rộng tuyến Nội Á'],
              ['Vận tải Container & Xe tải nội địa', '118,2', '16,4%', 'Tăng ghép chuyến 2 chiều'],
              ['Kho bãi WMS & Dịch vụ giá trị VAS', '76,5', '34,2%', 'Đầu tư thêm kho lạnh'],
              ['Đại lý Thủ tục Hải quan & Kiểm tra CN', '47,4', '29,5%', 'Tự động hóa e-Docs']
            ]
          }
        },
        {
          id: 'log-p13', chapter: 'CHƯƠNG 5: CHIẾN LƯỢC MỞ RỘNG MẠNG LƯỚI & TỐI ƯU 2027', tocLabel: '5.1. Dự án mở rộng Kho lạnh Bình Dương & Đội xe 2027',
          heading: '5.1. Dự án mở rộng Kho lạnh Bình Dương & Đội xe 2027',
          paragraphs: [
            'Để đón đầu làn sóng tăng trưởng xuất khẩu nông thủy sản, thực phẩm và linh kiện điện tử công nghệ cao năm 2027, Công ty phê duyệt dự án mở rộng thêm 6.000 m² kho lạnh đa dải nhiệt độ (-18°C đến +15°C) tại KCN VSIP II Bình Dương, dự kiến vận hành từ Quý III/2027.',
            'Đồng thời, đầu tư bổ sung 12 đầu kéo container thế hệ mới tiết kiệm nhiên liệu và 15 xe tải điện nhẹ phục vụ giao hàng chặng cuối (Last-mile Green Logistics) trong nội đô TP.HCM và Hà Nội.'
          ],
          bullets: [
            'Tổng ngân sách đầu tư mở rộng hạ tầng Logistics 2027: 46,5 tỷ đồng.',
            'Mục tiêu nâng tổng doanh thu toàn hệ thống lên 525 tỷ đồng (+22,5% YoY).',
            'Mở văn phòng đại diện mới tại Cửa khẩu Hữu Nghị (Lạng Sơn) và Cảng Cái Mép – Thị Vải.'
          ]
        },
        {
          id: 'log-p14', tocLabel: '5.2. Lộ trình Logistics Xanh & Tự động hóa Chuỗi cung ứng',
          heading: '5.2. Lộ trình Logistics Xanh & Tự động hóa Chuỗi cung ứng',
          paragraphs: [
            'Năm 2027 đánh dấu bước chuyển sang mô hình Green Logistics thông qua lắp đặt điện mặt trời áp mái công suất 800kWp trên toàn bộ mái kho Hải Phòng và Bình Dương để cấp điện cho hệ thống xe nâng điện và chiếu sáng kho, giúp cắt giảm 35% chi phí điện năng.',
            'Trên nền tảng công nghệ, nâng cấp hệ thống kết nối EDI trực tiếp với hãng tàu và hệ thống Hải quan, đồng thời ứng dụng mô hình dự báo nhu cầu lưu kho theo mùa vụ cho khách hàng FMCG.'
          ],
          bullets: [
            'Chuyển đổi 100% xe nâng dầu trong kho kín sang xe nâng điện Lithium sạch.',
            'Cung cấp báo cáo phát thải Carbon (CO2 Emission Report) cho các khách hàng FDI xuất khẩu đi EU/Mỹ.',
            'Đạt chứng nhận an ninh chuỗi cung ứng quốc tế TAPA FSR & ISO 9001:2015 tái cấp.'
          ]
        },
        {
          id: 'log-p15', chapter: 'PHỤ LỤC BIỂU PHÍ & CĂN CỨ QUY ĐỊNH XNK', tocLabel: 'Phụ lục 1: Bảng khung cước vận tải và phí dịch vụ Kho bãi chuẩn 2027',
          heading: 'Phụ lục 1: Bảng khung cước vận tải và phí dịch vụ Kho bãi chuẩn 2027',
          paragraphs: [
            'Khung giá tham chiếu dưới đây áp dụng cho khách hàng doanh nghiệp ký hợp đồng nguyên tắc 3PL năm 2027 (chưa bao gồm thuế GTGT 8% và phí cầu đường phát sinh ngoài tuyến chuẩn).'
          ],
          table: {
            headers: ['Dịch vụ / Tuyến tiêu chuẩn', 'Quy cách / Đơn vị', 'Đơn giá tham chiếu (VNĐ)', 'Ghi chú áp dụng'],
            rows: [
              ['Kéo Cont 40ft Hải Phòng <-> Bắc Ninh', 'Chuyến khứ hồi', '4.850.000 ₫', 'Chưa gồm phí nâng hạ cảng'],
              ['Kéo Cont 40ft Cát Lái <-> VSIP Bình Dương', 'Chuyến khứ hồi', '3.950.000 ₫', 'Miễn phí chờ 04 giờ'],
              ['Thủ tục Hải quan Trọn gói (Xanh/Vàng)', 'Tờ khai (<=10 dòng)', '1.450.000 ₫', 'Không gồm phí kiểm hóa'],
              ['Lưu kho tiêu chuẩn WMS (Nhiệt độ thường)', 'Pallet / Ngày', '14.500 ₫', 'Bao gồm bảo hiểm PCCC kho'],
              ['Dịch vụ bốc xếp, đóng rút hàng Container', 'Cont 40ft', '2.200.000 ₫', 'Đã gồm xe nâng & nhân công']
            ]
          }
        },
        {
          id: 'log-p16', tocLabel: 'Văn bản pháp quy XNK tham chiếu và Xác nhận ban hành',
          heading: 'Danh mục văn bản pháp quy XNK và Xác nhận phê duyệt',
          paragraphs: [
            'Quy trình khai báo hải quan và báo cáo điều phối chuỗi cung ứng được cập nhật phù hợp với quy định mới nhất của Tổng cục Hải quan và Bộ Giao thông Vận tải.'
          ],
          bullets: [
            'Luật Hải quan số 54/2014/QH13 và Nghị định 08/2015/NĐ-CP (sửa đổi bởi NĐ 59/2018/NĐ-CP).',
            'Thông tư 38/2015/TT-BTC và Thông tư 39/2018/TT-BTC về thủ tục hải quan, kiểm tra giám sát hải quan.',
            'Quy tắc thương mại quốc tế Incoterms 2020 (ICC) và Công ước quốc tế về vận đơn đường biển.',
            'Bộ quy chuẩn an toàn kho bãi PCCC và vận tải hàng nguy hiểm IMDG / ADR.'
          ],
          table: {
            headers: ['Trưởng bộ phận Hải quan', 'Trưởng khối Kho bãi WMS', 'Giám đốc Chuỗi cung ứng', 'Tổng Giám đốc'],
            rows: [
              ['(Đã rà soát Thông tư 39)', '(Đã chốt số liệu tồn)', '(Trình phê duyệt)', '(Ký duyệt ban hành)'],
              ['Trần Quốc Tuấn', 'Lê Thị Thanh Mai', 'Nguyễn Trọng Nghĩa', 'Phạm Văn Khải']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Sản lượng Cước Container & Chi phí Kho bãi theo Tháng 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [3250, 3480, 3720, 4050, 4380, 4720],
        s2: [2480, 2610, 2790, 2980, 3210, 3450],
        s1Name: 'Doanh thu Logistics',
        s2Name: 'Chi phí Cước & Kho'
      },
      tabs: [
        {
          name: 'Cuoc_Cont_KhoBai',
          title: 'BẢNG TÍNH CHI PHÍ CƯỚC CONTAINER, LOCAL CHARGES & LƯU KHO BÃI NĂM 2026 (ĐVT: VNĐ)',
          subtitle: 'Trung tâm Điều phối Vận tải Á Châu • 320 lô hàng FCL/LCL & kho ngoại quan • Incoterms 2020',
          headers: ['Ngày tàu', 'Số B/L - TK', 'Khách hàng XNK', 'Tuyến vận chuyển & Loại dịch vụ', 'Số TEU', 'Đơn giá', 'Tổng thu', 'Chi phí cước/cảng', 'Lợi nhuận', 'Trạng thái'],
          codePrefix: 'LOG26-',
          rowCount: 320,
          entities: [
            'Công ty CP Dệt may Phong Phú', 'TNHH Điện tử Samil Vina', 'Công ty CP Gỗ An Cường',
            'TNHH Cơ khí Chính xác Juki VN', 'Công ty CP Thủy sản Minh Hải', 'TNHH Nhựa Tân Đại Hưng',
            'Công ty CP Bao bì Biên Hòa', 'TNHH Thiết bị Y tế Nihon', 'Công ty CP Nông sản Tây Nguyên',
            'TNHH Hóa chất Công nghiệp Việt Đức', 'Công ty CP Gạch Men Ý Mỹ', 'TNHH Thời trang May Mặc Sông Hồng'
          ],
          items: [
            { name: 'Cước biển FCL 40ft HC (Thượng Hải -> Hải Phòng) + HQ', unit: 'Cont', basePrice: 18500000, costRate: 0.78 },
            { name: 'Vận chuyển kéo Cont 40ft Cát Lái <-> VSIP Bình Dương', unit: 'Chuyến', basePrice: 4200000, costRate: 0.76 },
            { name: 'Khai báo Hải quan trọn gói + Kiểm tra chuyên ngành', unit: 'Lô', basePrice: 6400000, costRate: 0.58 },
            { name: 'Cước hàng lẻ LCL (Busan -> Cát Lái) + Lưu kho ngoại quan', unit: 'CBM', basePrice: 5800000, costRate: 0.72 },
            { name: 'Vận chuyển đường bộ Bắc – Nam xe tải 15 tấn + Bảo hiểm', unit: 'Chuyến', basePrice: 28500000, costRate: 0.81 },
            { name: 'Cước hàng không Air Freight (Narita -> Nội Bài) + D/O', unit: 'Lô', basePrice: 34200000, costRate: 0.79 },
            { name: 'Dịch vụ đóng ghép hàng xuất khẩu + Hun trùng Pallet', unit: 'Cont', basePrice: 7600000, costRate: 0.64 },
            { name: 'Vận chuyển xuyên biên giới Hữu Nghị <-> Bắc Ninh', unit: 'Chuyến', basePrice: 16800000, costRate: 0.77 }
          ],
          statuses: ['Đã thông quan', 'Đã giao e-POD', 'Đang trên biển', 'Chờ trả vỏ', 'Hoàn tất TT']
        },
        {
          name: 'Ton_kho_WMS_T12',
          title: 'BÁO CÁO NHẬP – XUẤT – TỒN KHO PALLET TẠI CÁC TRUNG TÂM WMS THÁNG 12/2026',
          subtitle: 'Quản lý theo mã SKU, số lô FEFO/FIFO và chi phí lưu kho hàng ngày',
          headers: ['Ngày nhập', 'Mã Pallet', 'Chủ hàng (Khách hàng 3PL)', 'Tên nhóm hàng hóa lưu kho', 'SL Pallet', 'Giá trị lưu/ngày', 'Phí lưu kho', 'Phí bốc xếp', 'Thực thu', 'Tình trạng'],
          codePrefix: 'WMS-',
          rowCount: 280,
          entities: [
            'Samil Vina Electronics', 'Gỗ An Cường', 'Thực phẩm Á Châu', 'Dược phẩm Việt Mỹ',
            'Nhựa Tân Đại Hưng', 'Hóa mỹ phẩm Unilever VN', 'Linh kiện Ô tô Trường Hải', 'Bao bì Biên Hòa'
          ],
          items: [
            { name: 'Linh kiện điện tử đóng thùng Pallet tiêu chuẩn 1.2x1.0m', unit: 'Pallet', basePrice: 680000, costRate: 0.45 },
            { name: 'Hàng tiêu dùng nhanh (FMCG) quản lý hạn FEFO kho mát', unit: 'Pallet', basePrice: 740000, costRate: 0.48 },
            { name: 'Hạt nhựa nguyên sinh đóng bao 25kg xuất khẩu', unit: 'Pallet', basePrice: 520000, costRate: 0.42 },
            { name: 'Nguyên phụ liệu may mặc kiện lớn đóng ghép Cross-dock', unit: 'Pallet', basePrice: 590000, costRate: 0.44 }
          ],
          statuses: ['Tồn chuẩn FIFO', 'Sẵn sàng xuất', 'Đã quét Cycle', 'Kho mát 20°C', 'Hoàn tất']
        },
        {
          name: 'To_khai_VNACCS',
          title: 'SỔ THEO DÕI 260 TỜ KHAI XUẤT NHẬP KHẨU VNACCS & THUẾ XNK QUÝ IV/2026',
          subtitle: 'Theo dõi phân luồng Xanh / Vàng / Đỏ, mã HS và thời gian giải phóng hàng',
          headers: ['Ngày ĐK', 'Số Tờ khai', 'Doanh nghiệp ủy thác', 'Mô tả hàng hóa XNK & Mã HS', 'Số kiện', 'Trị giá lô (Tr)', 'Thuế & Phí HQ', 'Phí dịch vụ', 'Thực thu', 'Phân luồng'],
          codePrefix: 'TK26-',
          rowCount: 260,
          entities: [
            'Dệt may Phong Phú', 'Điện tử Samil', 'Cơ khí Juki', 'Thủy sản Minh Hải',
            'Thiết bị Y tế Nihon', 'Gạch Men Ý Mỹ', 'Nông sản Tây Nguyên', 'May Mặc Sông Hồng'
          ],
          items: [
            { name: 'Nhập khẩu máy móc dây chuyền tự động (HS 8479) — C/O Form E', unit: 'Lô', basePrice: 14500000, costRate: 0.65 },
            { name: 'Xuất khẩu hàng dệt may & giày dép (HS 6204) — EUR.1', unit: 'Lô', basePrice: 8200000, costRate: 0.55 },
            { name: 'Nhập khẩu linh kiện bán dẫn & cảm biến (HS 8541)', unit: 'Lô', basePrice: 11400000, costRate: 0.62 },
            { name: 'Xuất khẩu thủy sản đông lạnh sang Nhật (HS 0306) — VJEPA', unit: 'Lô', basePrice: 12800000, costRate: 0.60 }
          ],
          statuses: ['Luồng Xanh', 'Luồng Vàng', 'Luồng Đỏ', 'Đã thông quan', 'Đã lưu hồ sơ']
        },
        {
          name: 'Hieu_suat_Doi_xe',
          title: 'THEO DÕI HIỆU SUẤT ĐỘI XE CONTAINER, NHIÊN LIỆU & OTIF THÁNG 12/2026',
          subtitle: 'Giám sát ghép chuyến hai chiều và định mức dầu trên hệ thống TMS',
          headers: ['Ngày', 'Số xe / BKS', 'Tuyến chạy hai chiều', 'Loại hành trình', 'Số chuyến', 'Định mức', 'Doanh thu xe', 'Chi phí dầu/lương', 'Lãi chuyến', 'Đánh giá'],
          codePrefix: 'XE-',
          rowCount: 60,
          entities: ['15C-348.21', '15C-412.08', '51D-629.45', '51D-718.92', '29H-542.19'],
          items: [
            { name: 'Kéo Cont 40ft ghép 2 chiều Hải Phòng <-> Bắc Ninh', unit: 'Tuần', basePrice: 28000000, costRate: 0.68 },
            { name: 'Kéo Cont 40ft ghép 2 chiều Cát Lái <-> VSIP II', unit: 'Tuần', basePrice: 26500000, costRate: 0.66 },
            { name: 'Vận chuyển trục Bắc – Nam xe tải thùng 15T', unit: 'Tuần', basePrice: 36000000, costRate: 0.72 }
          ],
          statuses: ['OTIF 100%', 'Ghép 2 chiều', 'Đạt định mức dầu', 'Bảo dưỡng tốt', 'Xuất sắc']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CP GIAO NHẬN VẬN TẢI & CHUỖI CUNG ỨNG Á CHÂU',
      branch: 'TRUNG TÂM HẠCH TOÁN CƯỚC XNK, THU HỘ CHI HỘ & KHO BÃI',
      mst: '0201684523',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '72.450', cash: '1.920', bank: '70.530', receivable: '86.200', payable: '54.800',
        rev: '47.200', cost: '34.500', profit: '12.700', stock: '3.480',
        arTotal: '86.200', arOverdue: '6.400', arInTerm: '79.800', arPct: 7,
        apTotal: '54.800', apOverdue: '2.100', apInTerm: '52.700', apPct: 4,
        yearRev: '428.500', yearCost: '334.200', yearProfit: '94.300'
      },
      partners: [
        'Hãng tàu Maersk Việt Nam', 'Hãng tàu COSCO Shipping', 'Hãng tàu MSC Mediterranean',
        'Cảng Hải Phòng — Xí nghiệp Xếp dỡ Tân Vũ', 'Tổng Công ty Tân Cảng Sài Gòn (Cát Lái)',
        'Chi cục Hải quan Cửa khẩu Cảng Hải Phòng KV1', 'Công ty CP Dệt may Phong Phú',
        'TNHH Điện tử Samil Vina', 'Công ty CP Gỗ An Cường', 'Tập đoàn Petrolimex (Nhiên liệu đội xe)',
        'Bảo hiểm Hàng hóa Bảo Việt', 'Vietnam Airlines Cargo'
      ],
      descriptions: [
        { desc: 'Thanh toán cước biển Ocean Freight & Local Charges hãng tàu', debit: '154', credit: '1121', prefix: 'OF' },
        { desc: 'Chi hộ phí nâng hạ cảng và lưu bãi cho khách hàng XNK', debit: '1388', credit: '1121', prefix: 'CH' },
        { desc: 'Ghi nhận doanh thu dịch vụ thông quan & vận tải Container', debit: '131', credit: '5113', prefix: 'DV' },
        { desc: 'Thu tiền cước vận tải và hoàn ứng chi hộ từ khách hàng', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Thanh toán hóa đơn xăng dầu và phí cầu đường VETC đội xe', debit: '621', credit: '331', prefix: 'XD' },
        { desc: 'Chi tạm ứng phí kiểm hóa và lấy lệnh D/O tại hãng tàu', debit: '141', credit: '1111', prefix: 'PC' },
        { desc: 'Hạch toán doanh thu cho thuê kho ngoại quan & bốc xếp WMS', debit: '131', credit: '5113', prefix: 'WMS' },
        { desc: 'Trích khấu hao đội xe đầu kéo Container & xe nâng điện kho', debit: '627', credit: '2141', prefix: 'KH' }
      ],
      inventoryItems: [
        { name: 'Pallet gỗ chuẩn xuất khẩu ISPM 15', qty: '1.450,00', val: '435,00', color: '#0068b7' },
        { name: 'Chì niêm phong Container (Bolt Seal)', qty: '4.200,00', val: '92,40', color: '#14b8a6' },
        { name: 'Màng quấn PE & dây đai đóng kiện', qty: '620,00', val: '186,00', color: '#f97316' },
        { name: 'Lốp xe đầu kéo Container dự phòng', qty: '36,00', val: '306,00', color: '#38bdf8' },
        { name: 'Phụ tùng bảo dưỡng xe nâng điện kho', qty: '85,00', val: '148,00', color: '#8b5cf6' },
        { name: 'Tem nhãn mã vạch nhiệt WMS', qty: '950,00', val: '47,50', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'BÁO CÁO CHUỖI CUNG ỨNG 2026 & MẠNG LƯỚI VẬN TẢI 2027', subtitle: 'Trung tâm Điều phối Vận tải & Khai báo Hải quan Á Châu • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Thông quan 6.840 tờ khai XNK — Kim ngạch ủy thác 412 triệu USD', 'Điều phối 14.250 lượt Container (FCL) — Chỉ số OTIF đạt 96,4%', 'Quản lý 28.400 vị trí Pallet tại 03 trung tâm kho bãi WMS', 'Doanh thu toàn khối đạt 428,5 tỷ đồng (+22,4% YoY)'], chartTitle: 'SẢN LƯỢNG CONTAINER ĐIỀU PHỐI Q1–Q4 (TEU)', chartBars: [{ label: 'Q1', val: 72 }, { label: 'Q2', val: 84 }, { label: 'Q3', val: 93 }, { label: 'Q4', val: 100 }], notes: 'Báo cáo tổng kết hoạt động Chuỗi cung ứng và kế hoạch mở rộng 2027.' },
      { title: '2. Nội dung Trình bày Trọng tâm', subtitle: 'Từ Thủ tục Hải quan, Quản trị Kho WMS đến Vận tải Đa phương thức', tag: 'MỤC LỤC', bullets: ['1. Chuẩn hóa quy trình Hải quan VNACCS & giảm thời gian thông quan', '2. Hiệu suất vận hành 03 kho bãi WMS & dịch vụ giá trị gia tăng VAS', '3. Tối ưu đội xe Container hai chiều, cước biển & hệ thống TMS e-POD', '4. Dự án Kho lạnh 6.000 m² & Lộ trình Green Logistics 2027'], chartTitle: 'TỶ LỆ HOÀN THÀNH KPI VẬN HÀNH 2026 (%)', chartBars: [{ label: 'OTIF', val: 96 }, { label: 'Tồn kho', val: 100 }, { label: 'Thông quan', val: 105 }, { label: 'Giảm DEM', val: 112 }], notes: 'Toàn bộ chỉ số vận hành lõi đều vượt ngưỡng cam kết.' },
      { title: '3. Hiệu quả Khai báo Hải quan & Thông quan Điện tử', subtitle: '6.840 Tờ khai XNK — Thời gian luồng Vàng rút còn 4,8 giờ', tag: 'HẢI QUAN', bullets: ['Kiểm tra đối chiếu 06 chứng từ gốc trước tàu cập tối thiểu 48h', 'Tỷ lệ phân luồng 2026: Xanh 68,4% — Vàng 27,2% — Đỏ 4,4%', 'Tối ưu thuế suất ưu đãi FTA (Form E, D, AK, EUR.1) cho 94% lô hàng', '100% hồ sơ lưu trữ điện tử theo chuẩn Thông tư 39/2018/TT-BTC'], chartTitle: 'THỜI GIAN THÔNG QUAN TRUNG BÌNH (GIỜ)', chartBars: [{ label: 'Xanh (1.2h)', val: 15 }, { label: 'Vàng (4.8h)', val: 48 }, { label: 'Đỏ (14h)', val: 85 }, { label: 'TB Ngành', val: 100 }], notes: 'Kiểm soát 2 lớp Maker-Checker giảm lỗi sửa tờ khai xuống dưới 0,8%.' },
      { title: '4. Năng lực Khai thác 03 Trung tâm Kho bãi WMS', subtitle: '33.700 m² tổng diện tích — Tỷ lệ lấp đầy 86,4% — Độ chính xác 99,94%', tag: 'KHO BÃI WMS', bullets: ['Kho Hải Phòng (12.000 m²): Cửa ngõ hàng nhập KCN miền Bắc', 'Kho Bình Dương (15.500 m²): Phân phối hàng tiêu dùng & xuất khẩu', 'Kho ICD Mỹ Đình (6.200 m²): Trung chuyển nhanh nội đô Hà Nội', 'Trang bị 18 sàn nâng Dock Leveler và khu kho mát 18–22°C'], chartTitle: 'TỶ LỆ LẤP ĐẦY KHO BÃI THEO KHU VỰC (%)', chartBars: [{ label: 'Hải Phòng', val: 88 }, { label: 'Bình Dương', val: 90 }, { label: 'Mỹ Đình', val: 79 }, { label: 'Mục tiêu', val: 85 }], notes: 'Chuẩn bị mở rộng thêm diện tích kho lạnh tại Bình Dương.' },
      { title: '5. Quản trị Tồn kho Chính xác theo FEFO/FIFO', subtitle: 'Cycle Count hàng ngày — Tỷ lệ hư hỏng giữ ở mức 0,03%', tag: 'TỒN KHO', bullets: ['Hệ thống WMS RF tự động chỉ dẫn Put-away và Picking FEFO/FIFO', 'Kiểm kê cuốn chiếu 5% vị trí mỗi ngày giữ độ lệch < 0,06%', 'Tốc độ soạn hàng đạt 42 dòng đơn/giờ/nhân sự kho', 'Rút ngắn thời gian đóng kho kiểm kê cuối năm từ 3 ngày còn 8 giờ'], chartTitle: 'ĐỘ CHÍNH XÁC TỒN KHO WMS Q1–Q4 (%)', chartBars: [{ label: 'Q1 (99.82)', val: 86 }, { label: 'Q2 (99.88)', val: 92 }, { label: 'Q3 (99.91)', val: 96 }, { label: 'Q4 (99.94)', val: 100 }], notes: 'Khách hàng 3PL hoàn toàn tin tưởng số liệu tồn kho trực tuyến.' },
      { title: '6. Tăng trưởng Dịch vụ Giá trị gia tăng tại Kho (VAS)', subtitle: 'Doanh thu 38,4 tỷ (+34% YoY) — Biên lợi nhuận gộp đạt 41%', tag: 'DỊCH VỤ VAS', bullets: ['Xử lý 3.200 đơn Cross-docking/ngày cho hệ thống siêu thị & sàn TMĐT', 'Dán tem phụ tiếng Việt, chia kit khuyến mãi và quấn màng Pallet', 'Gom hàng lẻ LCL đi thẳng Nhật Bản, Hàn Quốc, EU hàng tuần', '100% Pallet gỗ đóng gói đạt chuẩn hun trùng xuất khẩu ISPM 15'], chartTitle: 'TĂNG TRƯỞNG DOANH THU VAS THEO QUÝ (TỶ)', chartBars: [{ label: 'Q1', val: 68 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 90 }, { label: 'Q4', val: 100 }], notes: 'VAS giúp tăng biên lợi nhuận tổng thể cho khối kho vận.' },
      { title: '7. Vận hành Đội xe Đầu kéo Container & Ghép chuyến 2 Chiều', subtitle: '42 Đầu kéo Euro 5 + 35 Xe tải — Giảm chạy rỗng về 14,5%', tag: 'VẬN TẢI BỘ', bullets: ['Thuật toán ghép chuyến Backhaul cắt giảm một nửa quãng đường rỗng', '100% xe lắp GPS, camera hành trình và cảm biến nhiên liệu thời gian thực', 'Sản lượng chính: Cát Lái <-> Bình Dương (6.120 cont) & HP <-> BN (5.840 cont)', 'Đạt tỷ lệ giao hàng đúng hẹn tổng hợp OTIF 96,4% toàn năm'], chartTitle: 'GIẢM TỶ LỆ XE CHẠY RỖNG CHIỀU VỀ (%)', chartBars: [{ label: '2024 (32%)', val: 100 }, { label: '2025 (28%)', val: 88 }, { label: 'H1-26 (19%)', val: 60 }, { label: 'Q4-26 (14.5%)', val: 45 }], notes: 'Giá cước vận tải bộ cạnh tranh hơn mặt bằng chung 8–10%.' },
      { title: '8. Đàm phán Cước biển (Ocean Freight) & Giảm Phí DEM/DET', subtitle: 'Hợp đồng cam kết trực tiếp với 06 Hãng tàu Top 10 Thế giới', tag: 'CƯỚC BIỂN', bullets: ['Ký Service Contract trực tiếp với Maersk, MSC, COSCO, ONE, CMA, YML', 'Đảm bảo giữ chỗ (Space Allocation) trong mùa cao điểm trước Tết', 'Đàm phán kéo dài Free Time DEM/DET lên 10–14 ngày tại cảng đích', 'Hệ thống cảnh báo trước 48h giúp giảm 42% phí phạt lưu cont/lưu bãi'], chartTitle: 'MỨC GIẢM CHI PHÍ PHẠT DEM/DET (%)', chartBars: [{ label: '2025 (Gốc)', val: 100 }, { label: 'Q2-2026', val: 74 }, { label: 'Q3-2026', val: 62 }, { label: 'Q4-2026', val: 58 }], notes: 'Tiết kiệm trực tiếp hàng tỷ đồng phí phát sinh cho khách hàng.' },
      { title: '9. Số hóa Vận tải với TMS & Giao nhận Điện tử (e-POD)', subtitle: 'Minh bạch 05 chặng hành trình — Giảm 70% cuộc gọi hỏi xe', tag: 'SỐ HÓA TMS', bullets: ['Tài xế cập nhật trạng thái và ảnh ký nhận e-POD ngay trên Mobile App', 'Khách hàng tra cứu vị trí container theo thời gian thực qua link riêng', 'Rút ngắn thời gian đối soát bảng kê cước cuối tháng từ 7 ngày còn 1 ngày', 'Kiểm soát chặt định mức nhiên liệu theo từng đầu xe và tải trọng thực tế'], chartTitle: 'TỶ LỆ ĐƠN HÀNG DÙNG e-POD ĐIỆN TỬ (%)', chartBars: [{ label: 'Q1', val: 58 }, { label: 'Q2', val: 74 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 97 }], notes: 'Loại bỏ thất lạc chứng từ giấy ký nhận giao hàng.' },
      { title: '10. Đánh giá Chất lượng Dịch vụ (KPI) & An toàn Vận tải', subtitle: 'Tổn thất hàng hóa 0,035% — Điểm hài lòng Khách hàng 4,68/5', tag: 'CHẤT LƯỢNG', bullets: ['Tất cả lô hàng giá trị cao được bảo hiểm ICC A mức phí ưu đãi 0,08%', 'Phản hồi phương án xử lý khi tàu đổi lịch/tắc cảng trong vòng 2 giờ', 'Bố trí 02 tài xế luân phiên cho tuyến đường dài >500km Bắc – Nam', '0 sự cố tai nạn nghiêm trọng ảnh hưởng đến hàng hóa khách hàng'], chartTitle: 'ĐIỂM ĐÁNH GIÁ HÀI LÒNG KHÁCH HÀNG (/5)', chartBars: [{ label: 'Hải quan', val: 96 }, { label: 'Kho WMS', val: 94 }, { label: 'Đội xe', val: 92 }, { label: 'CSKH', val: 95 }], notes: 'Tỷ lệ gia hạn hợp đồng khách hàng 3PL năm 2026 đạt 93%.' },
      { title: '11. Cơ cấu Doanh thu 428,5 Tỷ & Biên Lợi nhuận theo Mảng', subtitle: 'Dịch vụ 3PL trọn gói giúp giá trị hợp đồng tăng gấp 2,8 lần', tag: 'TÀI CHÍNH', bullets: ['Giao nhận Biển & Hàng không: 186,4 tỷ (Biên gộp 18,6%)', 'Vận tải Container & Xe tải nội địa: 118,2 tỷ (Biên gộp 16,4%)', 'Kho bãi WMS & Dịch vụ VAS: 76,5 tỷ (Biên gộp 34,2%)', 'Đại lý Hải quan & Kiểm tra chuyên ngành: 47,4 tỷ (Biên gộp 29,5%)'], chartTitle: 'BIÊN LỢI NHUẬN GỘP TỪNG MẢNG (%)', chartBars: [{ label: 'Kho & VAS', val: 100 }, { label: 'Hải quan', val: 86 }, { label: 'Sea/Air', val: 54 }, { label: 'Trucking', val: 48 }], notes: 'Đẩy mạnh bán chéo dịch vụ Kho + Hải quan kèm Cước vận tải.' },
      { title: '12. Dự án Đầu tư Kho lạnh Bình Dương (6.000 m² — Q3/2027)', subtitle: 'Đáp ứng nhu cầu bảo quản lạnh từ -18°C đến +15°C cho xuất khẩu', tag: 'MỞ RỘNG', bullets: ['Đón đầu tăng trưởng xuất khẩu thực phẩm, thủy sản và nông sản chế biến', 'Trang bị hệ thống giám sát nhiệt độ IoT tự động cảnh báo qua SMS/App', 'Tích hợp 08 cửa xuất nhập Dock có đệm kín hơi ngăn thất thoát nhiệt', 'Kỳ vọng đóng góp 55 tỷ doanh thu mới mỗi năm khi đạt 80% công suất'], chartTitle: 'TIẾN ĐỘ TRIỂN KHAI KHO LẠNH 2027 (%)', chartBars: [{ label: 'Q1 Thiết kế', val: 100 }, { label: 'Q2 Thi công', val: 65 }, { label: 'Q3 Go-Live', val: 100 }, { label: 'Q4 Lấp đầy', val: 80 }], notes: 'Đã hoàn tất thuê quỹ đất mở rộng liền kề VSIP II.' },
      { title: '13. Kế hoạch Bổ sung Đội xe & Văn phòng Cửa khẩu 2027', subtitle: '12 Đầu kéo mới + 15 Xe tải điện nội đô + VP Hữu Nghị & Cái Mép', tag: 'ĐỘI XE', bullets: ['Đầu tư 12 đầu kéo tiết kiệm nhiên liệu phục vụ luồng hàng FDI mới', 'Đưa vào vận hành 15 xe tải điện Last-mile giao hàng xanh trong nội đô', 'Mở trạm điều phối tại Cửa khẩu Hữu Nghị (Lạng Sơn) & Cảng Cái Mép', 'Tổng vốn đầu tư hạ tầng Logistics năm 2027 là 46,5 tỷ đồng'], chartTitle: 'PHÂN BỔ VỐN ĐẦU TƯ LOGISTICS 2027 (TỶ)', chartBars: [{ label: 'Kho lạnh', val: 100 }, { label: 'Đầu kéo/Điện', val: 72 }, { label: 'NMS/IoT', val: 28 }, { label: 'VP Cảng', val: 20 }], notes: 'Tăng năng lực phục vụ các tuyến xuất đi Mỹ/EU tại Cái Mép.' },
      { title: '14. Lộ trình Chuyển đổi Xanh (Green Logistics & Điện Mặt trời)', subtitle: 'Cắt giảm 35% chi phí điện kho & Cung cấp Báo cáo Carbon cho FDI', tag: 'XANH HÓA', bullets: ['Lắp đặt hệ thống điện mặt trời áp mái 800kWp tại Kho HP & Bình Dương', 'Chuyển đổi 100% xe nâng trong kho kín sang xe nâng điện Lithium', 'Tự động tính toán và cấp Chứng nhận phát thải Carbon cho khách hàng EU', 'Hướng tới chứng nhận Kho Xanh & an ninh chuỗi cung ứng TAPA FSR'], chartTitle: 'MỤC TIÊU GIẢM PHÁT THẢI CARBON (%)', chartBars: [{ label: '2026', val: 18 }, { label: 'Q2-2027', val: 28 }, { label: 'Q4-2027', val: 42 }, { label: '2028', val: 58 }], notes: 'Lợi thế lớn khi đấu thầu khách hàng tập đoàn đa quốc gia.' },
      { title: '15. Tự động hóa Kết nối Dữ liệu (EDI & Hải quan Thông minh)', subtitle: 'Kết nối thẳng API hãng tàu & Tự động đọc chứng từ Invoice/BL bằng AI', tag: 'CÔNG NGHỆ', bullets: ['Ứng dụng nhận diện OCR đọc tự động Invoice/Packing List giảm 60% nhập liệu', 'Kết nối EDI cập nhật lịch tàu trễ chuyến trực tiếp vào hệ thống TMS', 'Mở rộng mô hình dự báo nhu cầu đặt chỗ và lưu kho cho khách FMCG', 'Đồng bộ tự động chứng từ chi hộ vào hệ thống kế toán MISA'], chartTitle: 'TIẾT KIỆM THỜI GIAN XỬ LÝ CHỨNG TỪ (%)', chartBars: [{ label: 'Thủ công', val: 100 }, { label: 'ECUS5', val: 68 }, { label: 'OCR + EDI', val: 34 }, { label: 'Full API', val: 22 }], notes: 'Nâng năng suất chuyên viên chứng từ lên 1,6 lần.' },
      { title: '16. Quản trị Rủi ro Chuỗi cung ứng & Phương án Dự phòng', subtitle: 'Đảm bảo mạch thông quan và vận tải liên tục mùa cao điểm', tag: 'RỦI RO', bullets: ['Phương án chuyển tuyến linh hoạt giữa Cát Lái <-> Cái Mép khi kẹt bãi', 'Ký hợp đồng dự phòng với 18 nhà xe vệ tinh cho mùa cao điểm Tết', 'Kiểm tra chặt điều kiện vận chuyển hàng hóa nguy hiểm (DG Class)', 'Diễn tập PCCC và bảo vệ an ninh kho ngoại quan định kỳ 2 lần/năm'], chartTitle: 'CHỈ SỐ SẴN SÀNG PHƯƠNG ÁN DỰ PHÒNG (%)', chartBars: [{ label: 'Kẹt cảng', val: 94 }, { label: 'Thiếu xe', val: 96 }, { label: 'Hải quan', val: 98 }, { label: 'An toàn kho', val: 99 }], notes: 'Luôn có tuyến dự phòng cho 100% khách hàng chuỗi sản xuất.' },
      { title: '17. Mục tiêu Kinh doanh Chuỗi cung ứng 525 Tỷ Năm 2027', subtitle: 'Tăng trưởng +22,5% — Tập trung Hợp đồng 3PL Trọn gói', tag: 'MỤC TIÊU 2027', bullets: ['Doanh thu mục tiêu 2027: 525 tỷ đồng (+22,5% so với 2026)', 'Thông quan đạt 8.200 tờ khai XNK & điều phối 17.500 TEU container', 'Giữ vững chỉ số OTIF >= 96,5% và độ chính xác tồn kho >= 99,9%', 'Ký mới tối thiểu 18 hợp đồng đối tác 3PL toàn diện quy mô >5 tỷ/năm'], chartTitle: 'MỤC TIÊU TĂNG TRƯỞNG 2025–2027 (TỶ ₫)', chartBars: [{ label: '2025 (350)', val: 67 }, { label: '2026 (428)', val: 82 }, { label: 'KH 2027 (525)', val: 100 }, { label: 'Tầm nhìn 28', val: 118 }], notes: 'Kế hoạch chi tiết đã phân bổ tới từng đầu cảng và kho.' },
      { title: '18. Tổng kết & Xin Phê duyệt Đầu tư 2027', subtitle: 'Kết nối Thông suốt — Tối ưu Chi phí — Chuỗi cung ứng Bền vững', tag: 'TỔNG KẾT', bullets: ['Xin phê duyệt gói đầu tư 46,5 tỷ cho Kho lạnh, Đội xe điện & Solar', 'Xin phê duyệt khung giá hợp đồng 3PL & chính sách Free Time 2027', 'Mở trạm điều phối mới tại Cửa khẩu Hữu Nghị & Cảng Cái Mép trong Q1', 'Liên hệ Điều phối: ops@achau-logistics.vn • Hotline 24/7: 1900 9268'], chartTitle: 'CHỈ SỐ CAM KẾT VẬN HÀNH 2027 (%)', chartBars: [{ label: 'OTIF 96.5', val: 97 }, { label: 'Kho 99.9', val: 100 }, { label: 'Xanh -35%', val: 90 }, { label: 'DT 525 Tỷ', val: 98 }], notes: 'Cảm ơn Ban Lãnh đạo và toàn thể đội ngũ vận tải kho bãi.' }
    ],
    forms: {
      title: 'Biểu mẫu Đánh giá Chất lượng Dịch vụ Logistics & Yêu cầu Báo giá / Đặt Lịch Kho 2027',
      description: 'Dành cho Khách hàng XNK & Chủ hàng đánh giá chất lượng dịch vụ Hải quan, Kho vận, Đội xe Container hoặc gửi yêu cầu báo giá tuyến vận chuyển / đặt lịch Dock nhập xuất hàng.',
      responseCount: 192,
      mediaCaption: 'Hình minh họa: Chuỗi Quy trình Thông quan VNACCS, Lưu kho WMS & Giao hàng e-POD',
      flowTitle: 'QUY TRÌNH XỬ LÝ LÔ HÀNG XUẤT NHẬP KHẨU TRỌN GÓI 3PL',
      flowSteps: [
        { title: '1. Booking & Docs', sub: 'Kiểm HS Code & C/O 48h' },
        { title: '2. Truyền VNACCS', sub: 'Thông quan Xanh/Vàng' },
        { title: '3. Điều xe / Kho', sub: 'Định vị GPS & Nhập WMS' },
        { title: '4. Giao e-POD', sub: 'Đối soát chứng từ điện tử' }
      ],
      pieLabels: ['Rất hài lòng (56,8%)', 'Hài lòng (29,7%)', 'Cần cải thiện giờ cao điểm (10,4%)', 'Ý kiến khác (3,1%)'],
      barLabels: ['Báo giá nhanh và cạnh tranh', 'Tư vấn mã HS & C/O chuẩn xác', 'Theo dõi xe GPS & e-POD tiện lợi', 'Kho hàng sạch sẽ, kiểm đếm đủ'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Lô hàng & Loại hình Dịch vụ sử dụng',
          desc: 'Giúp Trung tâm Điều phối phân loại đúng tuyến cảng và dịch vụ liên quan.',
          questions: [
            { type: 'radio', title: 'Câu 1. Quý Doanh nghiệp đang sử dụng nhóm dịch vụ nào chủ yếu tại Á Châu Logistics?', required: true, options: ['Vận tải biển FCL/LCL & Khai báo Hải quan XNK', 'Kéo Container cảng và Vận tải bộ nội địa', 'Thuê Kho bãi WMS, Kho ngoại quan & Dịch vụ VAS', 'Dịch vụ Chuỗi cung ứng 3PL trọn gói'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Quý Doanh nghiệp về quy trình 4 bước xử lý lô hàng & giao nhận điện tử e-POD', required: true, options: ['Rất minh bạch, theo dõi tiến độ hàng hóa thuận tiện', 'Đáp ứng tốt, mong muốn thêm cảnh báo qua Zalo OA tự động', 'Cần rút ngắn thời gian gửi bảng kê chi hộ cuối tháng'] },
            { type: 'checkbox', title: 'Câu 3. Tuyến cảng hoặc khu vực kho bãi Quý Doanh nghiệp giao dịch thường xuyên nhất?', options: ['Cụm cảng Hải Phòng — KCN Miền Bắc', 'Cảng Cát Lái / Cái Mép — KCN Miền Nam', 'Cửa khẩu đường bộ Lạng Sơn / Móng Cái', 'Sân bay Nội Bài / Tân Sơn Nhất (Hàng Air)', 'Kho Ngoại quan / Kho Phân phối WMS'] },
            { type: 'radio', title: 'Câu 4. Tần suất phát sinh lô hàng XNK hoặc đơn vận chuyển hàng tháng của Quý Doanh nghiệp?', options: ['Dưới 10 lô / chuyến mỗi tháng', 'Từ 10 đến 30 lô / chuyến mỗi tháng', 'Trên 30 lô / chuyến mỗi tháng', 'Gửi lưu kho thường xuyên hàng ngày'] }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá Chất lượng Thông quan, Đội xe & Kho bãi',
          desc: 'Phản hồi thực tế giúp chúng tôi nâng cao tỷ lệ giao hàng đúng hẹn OTIF.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ hài lòng về tốc độ xử lý chứng từ, áp mã HS và thông quan tờ khai Hải quan?', lowLabel: '1 — Chậm trễ', highLabel: '5 — Rất nhanh chóng', required: true },
            { type: 'scale', title: 'Câu 6. Mức độ đúng hẹn của đội xe Container và xe tải giao nhận hàng tại nhà máy/kho?', lowLabel: '1 — Hay trễ giờ', highLabel: '5 — Luôn đúng hẹn', required: true },
            { type: 'grid', title: 'Câu 7. Đánh giá chi tiết từng bộ phận phối hợp vận hành', rows: ['Tốc độ báo giá và giữ chỗ tàu (Booking)', 'Tính chính xác chứng từ & tư vấn thuế XNK', 'Thái độ tài xế và an toàn xếp dỡ hàng hóa', 'Độ chính xác tồn kho & soạn hàng tại Kho WMS'], cols: ['Chưa đạt', 'Bình thường', 'Tốt', 'Xuất sắc'], required: true },
            { type: 'radio', title: 'Câu 8. Quý Doanh nghiệp có hài lòng với quy trình xử lý khi phát sinh tham vấn giá hoặc kiểm hóa?', options: ['Rất hài lòng — Chuyên viên đại diện xử lý trọn vẹn', 'Tạm ổn — Cần cập nhật tình trạng thường xuyên hơn', 'Chưa phát sinh kiểm hóa / tham vấn'] }
          ]
        },
        {
          title: 'Phần 3/4: Nhu cầu Năng lực Cước, Kho lạnh & Chuyển đổi Xanh 2027',
          desc: 'Cơ sở để Á Châu bố trí Allocation tàu biển và không gian kho năm 2027.',
          questions: [
            { type: 'checkbox', title: 'Câu 9. Dịch vụ mới nào Quý Doanh nghiệp dự kiến có nhu cầu sử dụng trong năm 2027?', options: ['Thuê kho lạnh kiểm soát nhiệt độ tại Bình Dương', 'Gom hàng lẻ LCL tuyến Nội Á / Châu Âu hàng tuần', 'Vận chuyển xe tải điện xanh trong nội đô', 'Cung cấp Báo cáo phát thải Carbon cho hàng xuất khẩu', 'Tích hợp API đồng bộ đơn hàng ERP vào kho WMS'] },
            { type: 'grid', title: 'Câu 10. Yếu tố ưu tiên hàng đầu của Quý Doanh nghiệp khi lựa chọn đối tác Logistics 2027', rows: ['Cước phí trọn gói ổn định ít phụ phí phát sinh', 'Thời gian miễn lưu container (Free Time DEM/DET) dài', 'Cam kết thời gian giao hàng đúng hẹn (OTIF)', 'Năng lực xử lý thông quan các mặt hàng chuyên ngành khó'], cols: ['Ít quan trọng', 'Bình thường', 'Quan trọng', 'Cực kỳ quan trọng'] },
            { type: 'scale', title: 'Câu 11. Mức độ cạnh tranh của biểu phí Á Châu Logistics so với mặt bằng thị trường hiện nay?', lowLabel: '1 — Cao hơn thị trường', highLabel: '5 — Rất cạnh tranh' },
            { type: 'radio', title: 'Câu 12. Dự kiến sản lượng hàng hóa XNK & lưu kho của Quý Doanh nghiệp trong Quý I/2027?', options: ['Tăng mạnh >20% so với Quý IV/2026', 'Ổn định tương đương hiện tại', 'Giảm nhẹ theo tính chất mùa vụ sau Tết'] }
          ]
        },
        {
          title: 'Phần 4/4: Yêu cầu Báo giá / Đặt Lịch Dock Kho & Góp ý',
          desc: 'Bộ phận Kinh doanh & Điều phối sẽ phản hồi báo giá trong vòng 02 giờ làm việc.',
          questions: [
            { type: 'radio', title: 'Câu 13. Quý Doanh nghiệp có cần nhận Báo giá tuyến cước biển & trucking Quý I/2027 ngay tuần này?', options: ['Có — Xin gửi báo giá tuyến Nội Á / Âu – Mỹ', 'Có — Tôi cần đặt lịch nhập/xuất hàng tại Dock kho', 'Chưa cần — Chỉ gửi góp ý đánh giá chất lượng'] },
            { type: 'scale', title: 'Câu 14. Mức độ sẵn sàng tiếp tục ký gia hạn hợp đồng dịch vụ 3PL với Á Châu Logistics?', lowLabel: '1 — Cân nhắc', highLabel: '5 — Tiếp tục hợp tác' },
            { type: 'radio', title: 'Câu 15. Quý Doanh nghiệp mong muốn nhận bảng tổng hợp công nợ & chứng từ e-POD qua hình thức nào?', options: ['Tự động xuất qua Cổng khách hàng / Email định kỳ', 'Gửi theo từng lô hàng ngay khi hoàn tất thông quan', 'Tổng hợp 02 đợt/tháng vào ngày 15 và 30'] },
            { type: 'text', title: 'Câu 16. Thông tin tuyến vận chuyển cần báo giá (Cảng đi – Cảng đến – Loại Cont – Số lượng)', placeholder: 'Ví dụ: Ningbo -> Hải Phòng, 4x40HC/tháng + kéo về Bắc Ninh...' },
            { type: 'text', title: 'Câu 17. Mã số lô hàng / Số tờ khai cần tra cứu hoặc phản ánh trực tiếp', placeholder: 'Nhập số B/L hoặc số Tờ khai VNACCS (nếu có)...' },
            { type: 'text', title: 'Câu 18. Góp ý chi tiết để Á Châu Logistics phục vụ Quý Doanh nghiệp tốt hơn trong năm 2027', placeholder: 'Nhập đề xuất cải tiến của Quý Doanh nghiệp...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'TRUNG TÂM KHO NGOẠI QUAN WMS & BÃI CONTAINER ICD Á CHÂU',
      drawingName: 'MẶT BẰNG TỔNG THỂ KHO KỆ SELECTIVE 6 TẦNG & BÃI DOCK CONTAINER',
      drawingCode: 'LG-WMS01 / REV.04',
      designer: 'KS. ĐẶNG QUANG HUY',
      checker: 'NGUYỄN TRỌNG NGHĨA',
      scale: '1:200',
      rooms: [
        'KHU KỆ SELECTIVE A1–A6', 'KHU KỆ SELECTIVE B1–B6', 'KHO MÁT 18–22°C (LINH KIỆN)', 'KHO LẠNH MỞ RỘNG (-18°C)',
        'KHU CROSS-DOCKING & ĐÓNG GÓI', 'KHU VỰC KIỂM ĐẾM & DÁN TEM', 'DÃY SÀN NÂNG DOCK LEVELER 01–09', 'DÃY SÀN NÂNG DOCK LEVELER 10–18',
        'PHÒNG ĐIỀU HÀNH WMS & HẢI QUAN', 'TRẠM SẠC XE NÂNG ĐIỆN LITHIUM', 'KHU TẬP KẾT PALLET & HUN TRÙNG', 'CỔNG CÂN ĐIỆN TỬ 80 TẤN'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ HỆ THỐNG KỆ KHO & THIẾT BỊ XẾP DỠ',
      scheduleRows: [
        ['SK1', 'Hệ kệ Selective 6 tầng tải 2.500kg/tầng', 'H=11.5m', '14.200 v.t', 'Thép sơn tĩnh điện'],
        ['DL1', 'Sàn nâng thủy lực Dock Leveler + Đệm khí', '2000×2500', '18 bộ', 'Tải trọng 10 tấn'],
        ['XE1', 'Xe nâng điện đứng lái Reach Truck 2T', 'Nâng 10,5m', '08 chiếc', 'Pin Lithium-ion'],
        ['CN1', 'Trạm cân xe tải Container điện tử', '18m × 3m', '02 bộ', 'Tải max 80 tấn'],
        ['PCCC', 'Hệ thống chữa cháy ESFR đầu phun sớm', 'Kho cao', '01 hệ', 'Chuẩn NFPA 13'],
        ['WMS', 'Mạng Wifi công nghiệp & Đầu đọc RF', 'Phủ 100%', '24 AP', 'Đồng bộ Real-time']
      ]
    },
    ps: {
      brandBadge: 'Á CHÂU LOGISTICS',
      tagText: 'GIẢI PHÁP CHUỖI CUNG ỨNG 3PL',
      promoBadge: 'OTIF 96,4%',
      headline: 'VẬN TẢI XUYÊN BIÊN GIỚI',
      subhead: 'Thông quan Hải quan VNACCS • Kho Ngoại quan WMS • Đội xe Container 24/7',
      footerLeft: 'Trung tâm Điều phối Á Châu',
      footerRight: 'www.achau-logistics.vn',
      gradient: 'linear-gradient(145deg, #0c4a6e 0%, #0369a1 52%, #1e3a8a 100%)',
      accentColor: '#38bdf8',
      heroTitle: 'GLOBAL FREIGHT & SMART WAREHOUSE',
      layers: [
        { type: 'group', name: 'Logistics_Brand', expanded: true, children: [
          { id: 'logo', name: 'Logo_AChau_Cargo', color: '#38bdf8', kind: 'shape' },
          { id: 'badge', name: 'Badge_OTIF_96_4', color: '#facc15', kind: 'shape' },
          { id: 'tag', name: 'Text_3PL_Solution_Tag', color: '#bae6fd', kind: 'text' }
        ]},
        { type: 'group', name: 'Campaign_Headlines', expanded: true, children: [
          { id: 'text', name: 'Title_VanTaiXuyenBienGioi', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subhead_VNACCS_WMS_FCL', color: '#e0f2fe', kind: 'text' },
          { id: 'foot', name: 'Footer_Website_Hotline', color: '#7dd3fc', kind: 'text' }
        ]},
        { type: 'group', name: 'Cargo_Visual_Frame', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#0284c7,#38bdf8)', isVideoLayer: true },
          { id: 'mockup', name: 'Container_Vessel_Port_Render', color: '#0369a1', kind: 'shape' },
          { id: 'route', name: 'Shipping_Route_Arcs', color: '#fde047', kind: 'shape' },
          { id: 'glow', name: 'Ocean_Rim_Highlight', color: '#38bdf8', kind: 'shape' }
        ]},
        { type: 'group', name: 'Sea_Grid_Background', expanded: true, children: [
          { id: 'shapes', name: 'World_Map_Dot_Matrix', color: '#38bdf8', kind: 'shape' },
          { id: 'wave', name: 'Horizon_Gradient_Mask', color: '#0284c7', kind: 'shape' },
          { id: 'vignette', name: 'Edge_Navy_Shadow', color: '#082f49', kind: 'shape' },
          { id: 'bg', name: 'Background_Ocean_Blue', color: 'linear-gradient(135deg,#0c4a6e,#1e3a8a)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
