(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('construction', {
    id: 'construction',
    name: 'Xây dựng – Kiến trúc – Kỹ thuật',
    orgName: 'CÔNG TY CỔ PHẦN XÂY DỰNG & KẾT CẤU ĐÔNG DƯƠNG',
    deptName: 'Ban Quản lý Thi công & Thiết kế Kỹ thuật',
    docCode: 'Số: 309/TMTC-KT',
    docDate: 'Hà Nội, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Du_toan_chi_phi_cong_trinh_Chung_cu_B2.xlsx', 'Khoi_luong_thep_va_betong_Goi_thau_04.xlsx', 'Nhat_ky_nghiem_thu_vat_tu_cong_truong.xlsx', 'Tong_hop_thanh_toan_cai_tao_ME_T12.xlsx', 'Tien_do_giai_ngan_nha_thau_phu_Q4.xlsx'],
      misa: ['Hach_toan_chi_phi_cong_trinh_154_2026', 'Tam_ung_doi_thi_cong_betong_cot_thep', 'Thanh_toan_nha_thau_phu_co_dien_ME', 'Theo_doi_gia_thanh_xay_lap_T12_2026', 'Nhap_xuat_vat_tu_sat_thep_xi_mang'],
      autocad: ['Mat_bang_kien_truc_tang_dien_hinh_v5.dwg', 'Ban_ve_ket_cau_mong_coc_khoan_nhoi_M1.dwg', 'Mat_cat_doc_truc_1_8_tang_ham_B2.dwg', 'He_thong_cap_thoat_nuoc_va_PCCC_T1.dwg', 'Ban_ve_hoan_cong_ket_cau_san_tang_12.dwg'],
      photoshop: ['Phoi_canh_Mat_dung_Du_an_Dong_Duong_Tower.psd', 'Bang_thong_tin_Cong_truong_An_toan_5S.psd', 'Profile_Nang_luc_Nha_thau_Xay_dung_2027.psd', 'Brochure_Giai_phap_Thi_cong_Top_Down.psd', 'Layout_Ho_so_Du_thau_Ky_thuat_A3.psd'],
      word: ['Thuyet_minh_bien_phap_to_chuc_thi_cong_v4.docx', 'Ho_so_hoan_cong_nghiem_thu_hang_muc_B2.docx', 'Bien_ban_nghiem_thu_cot_thep_san_tang_10.docx', 'Quy_trinh_an_toan_lao_dong_cong_truong.docx', 'Bao_cao_tien_do_thi_cong_thang_12_2026.docx'],
      powerpoint: ['Bao_cao_Tien_do_Thi_cong_Du_an_T12.pptx', 'Thuyet_minh_Bien_phap_Thi_cong_Ham.pptx', 'Review_An_toan_Lao_dong_va_QA_QC_Q4.pptx', 'Ho_so_Nang_luc_Dau_thau_Xay_lap_2027.pptx', 'Ke_hoach_Vat_tu_va_Nhan_luc_Quy_I.pptx'],
      canva: ['Slide_Nang_luc_Thi_cong_Dong_Duong_2027', 'Infographic_Quy_trinh_An_toan_Cong_truong', 'Bao_cao_Hinh_anh_Tien_do_Tuan_50', 'Poster_Tuan_thu_Bao_ho_Lao_dong_3K', 'Profile_Du_an_Cong_nghiep_Tieu_bieu'],
      gdocs: ['Thuyet_minh_bien_phap_thi_cong_phan_than', 'Nhat_ky_cong_trinh_va_xu_ly_ky_thuat', 'Checklist_nghiem_thu_he_thong_ME_PCCC', 'Bien_ban_hop_giao_ban_cong_truong_Tuan50', 'Quy_trinh_kiem_dinh_mau_betong_va_thep'],
      gsheets: ['Tracking_Khoi_luong_BOQ_Goi_thau_04', 'Theo_doi_tien_do_nha_thau_phu_ME', 'Bang_nhap_xuat_ton_vat_tu_cong_truong', 'Lich_kiem_tra_an_toan_thiet_bi_nang', 'Chi_phi_nhan_cong_to_doi_theo_tuan'],
      gforms: ['Phieu_kiem_tra_an_toan_lao_dong_hang_ngay', 'Yeu_cau_nghiem_thu_noi_bo_QA_QC', 'De_xuat_cap_phat_vat_tu_cong_truong', 'Bao_cao_su_co_ky_thuat_va_khac_phuc', 'Dang_ky_ra_vao_cong_truong_nha_thau']
    },
    doc: {
      headerText: 'THUYẾT MINH BIỆN PHÁP TỔ CHỨC THI CÔNG & NGHIỆM THU HOÀN CÔNG — GÓI THẦU XD-04',
      footerLeft: 'Ban Quản lý Thi công & QA/QC — CTCP Xây dựng & Kết cấu Đông Dương (TCVN 4055:2012)',
      coverTitle: 'THUYẾT MINH BIỆN PHÁP TỔ CHỨC THI CÔNG\nVÀ BÁO CÁO NGHIỆM THU HOÀN CÔNG PHẦN THÂN – CƠ ĐIỆN M&E',
      coverSubtitle: 'Dự án: Tổ hợp Văn phòng & Thương mại Đông Dương Plaza • Quy mô: 02 Tầng hầm + 18 Tầng nổi',
      coverMeta: [
        ['Chủ đầu tư:', 'Tổng Công ty Phát triển Hạ tầng Đô thị Mới'],
        ['Tổng thầu thi công:', 'Công ty Cổ phần Xây dựng & Kết cấu Đông Dương'],
        ['Tư vấn giám sát:', 'Công ty CP Tư vấn Kiểm định Xây dựng Việt Nam (CONINCO)'],
        ['Chỉ huy trưởng:', 'Kỹ sư Lê Hoàng Minh — Chứng chỉ hành nghề hạng I'],
        ['Ngày phát hành:', '17/12/2026 (Hồ sơ rà soát nghiệm thu giai đoạn III)']
      ],
      execSummary: [
        'Tài liệu thuyết minh trình bày toàn bộ giải pháp kỹ thuật, trình tự tổ chức thi công, biện pháp đảm bảo chất lượng (QA/QC), an toàn lao động – vệ sinh môi trường và tổng hợp khối lượng nghiệm thu hoàn công đối với Gói thầu XD-04 thuộc Dự án Tổ hợp Văn phòng & Thương mại Đông Dương Plaza (tổng diện tích sàn xây dựng 34.800 m²).',
        'Tính đến ngày 17/12/2026, công trình đã hoàn thành 100% kết cấu phần ngầm (02 tầng hầm Top-Down), cất nóc phần thô 18 tầng vượt tiến độ 08 ngày và hoàn tất nghiệm thu 82% khối lượng hệ thống cơ điện (M&E), cấp thoát nước và PCCC. Tỷ lệ mẫu nén bê tông thương phẩm B35 đạt chuẩn 100% và 0 xảy ra tai nạn lao động mất ngày công.'
      ],
      chartTitle: 'Biểu đồ Tiến độ Hoàn thành Khối lượng Các Hạng mục Chính đến 17/12/2026 (%)',
      chartLabels: ['Phần Ngầm', 'Kết cấu Thô', 'Hoàn thiện', 'Cơ điện M&E'],
      chartValues: [100, 100, 78, 82],
      chart2Title: 'Cơ cấu Dự toán Giá trị Xây lắp Gói thầu XD-04 (%)',
      chart2Labels: ['Bê tông/Thép', 'Cơ điện M&E', 'Hoàn thiện', 'Nhân công', 'Thiết bị/ATLĐ'],
      chart2Values: [38, 24, 19, 13, 6],
      pages: [
        {
          id: 'con-p1', chapter: 'CHƯƠNG 1: TỔNG QUAN DỰ ÁN VÀ ĐIỀU KIỆN THI CÔNG', tocLabel: '1.1. Quy mô kiến trúc, kết cấu và địa chất công trình',
          heading: '1.1. Quy mô kiến trúc, kết cấu và địa chất công trình',
          paragraphs: [
            'Công trình Tổ hợp Văn phòng & Thương mại Đông Dương Plaza được xây dựng trên khu đất rộng 3.850 m² với mật độ xây dựng khối đế 54% và khối tháp 42%. Kết cấu móng sử dụng hệ cọc khoan nhồi đường kính D1000 – D1200mm mũi cọc ngàm sâu vào lớp cát cuội chặt ở độ sâu -42,5m so với cốt tự nhiên ±0.000.',
            'Hệ khung chịu lực chính của phần thân là kết cấu bê tông cốt thép toàn khối kết hợp lõi cứng thang máy chịu tải trọng ngang động đất và gió bão cấp 12 theo TCVN 2737:2023. Hai tầng hầm cao trình -8,40m được chống vách bằng tường vây Diaphragm Wall dày 800mm.'
          ],
          table: {
            headers: ['Thông số Kỹ thuật Chính', 'Giá trị thiết kế', 'Tiêu chuẩn áp dụng'],
            rows: [
              ['Tổng diện tích sàn xây dựng', '34.800 m² (2 hầm + 18 tầng)', 'QCVN 06:2022/BXD'],
              ['Cấp độ bền bê tông móng & cột vách', 'B35 – B40 (Mác 450–500)', 'TCVN 5574:2018'],
              ['Thép chịu lực chủ yếu', 'CB400-V & CB500-V Hòa Phát', 'TCVN 1651-2:2018'],
              ['Chiều cao tổng thể công trình', '+74,60 m so với cốt vỉa hè', 'QCVN 04:2021/BXD']
            ]
          }
        },
        {
          id: 'con-p2', tocLabel: '1.2. Tổng mặt bằng tổ chức công trường và phân luồng giao thông',
          heading: '1.2. Tổng mặt bằng tổ chức công trường và phân luồng giao thông',
          paragraphs: [
            'Mặt bằng thi công được bố trí theo từng giai đoạn nhằm tối ưu đường vận chuyển vật tư trong điều kiện đô thị mặt tiền đường lớn. Hai cần trục tháp QTZ63 tầm với 55m và 02 vận thăng lồng đôi tải trọng 2.000 kg được neo cố định vào kết cấu lõi bê tông tầng 6, 12 và 16.',
            'Khu vực cổng ra vào bố trí cầu rửa xe tự động tuần hoàn nước, bảng nội quy an toàn, trạm cân điện tử kiểm soát tải trọng và kho bãi tập kết thép có mái che cách nền 30cm tránh gỉ sét do thời tiết.'
          ],
          bullets: [
            'Bố trí riêng lối đi bộ an toàn có mái che bảo vệ cho công nhân tách biệt hoàn toàn với luồng xe tải.',
            'Lắp đặt 06 camera giám sát toàn cảnh và cảm biến đo độ ồn, bụi PM2.5 kết nối về Ban Chỉ huy.',
            'Tủ điện tổng công trường sử dụng hệ thống aptomat chống giật ELCB độ nhạy 30mA kiểm tra hàng tuần.'
          ]
        },
        {
          id: 'con-p3', tocLabel: '1.3. Cơ cấu Ban Chỉ huy Công trường và Trách nhiệm các bên',
          heading: '1.3. Cơ cấu Ban Chỉ huy Công trường và Trách nhiệm các bên',
          paragraphs: [
            'Ban Chỉ huy công trường làm việc thường trực 100% thời gian gồm 01 Chỉ huy trưởng, 02 Chỉ huy phó phụ trách kết cấu & M&E, 04 Kỹ sư QA/QC, 03 Kỹ sư trắc đạc – shopdrawing, 02 Cán bộ an toàn (HSE) và bộ phận kho vận, kế toán công trường.',
            'Mọi thay đổi thiết kế tại hiện trường (RFI) đều được lập biên bản hiện trường có chữ ký xác nhận giữa Nhà thầu, Tư vấn giám sát và Chủ đầu tư trước khi triển khai thi công nhằm loại trừ phát sinh sai lệch hoàn công.'
          ],
          quote: 'Căn cứ Nghị định 06/2021/NĐ-CP về quản lý chất lượng, thi công xây dựng và bảo trì công trình: Nhà thầu chỉ được chuyển bước thi công sau khi hoàn tất nghiệm thu nội bộ và có xác nhận của Tư vấn giám sát.'
        },
        {
          id: 'con-p4', chapter: 'CHƯƠNG 2: BIỆN PHÁP THI CÔNG KẾT CẤU PHẦN NGẦM & PHẦN THÂN', tocLabel: '2.1. Thi công tường vây, cọc khoan nhồi và hệ chống văng tầng hầm',
          heading: '2.1. Thi công tường vây, cọc khoan nhồi và hệ chống văng tầng hầm',
          paragraphs: [
            'Công tác cọc khoan nhồi được thực hiện bằng dung dịch giữ thành Bentonite tuần hoàn kết hợp kiểm soát độ nghiêng hố khoan bằng thiết bị siêu âm Koden trước khi hạ lồng thép. 100% cọc sau thi công được kiểm tra khuyết tật thân cọc bằng phương pháp siêu âm truyền qua (Sonic Logging) và thử tải tĩnh đạt tải trọng 200% thiết kế.',
            'Quá trình đào đất 02 tầng hầm sử dụng biện pháp kết hợp giếng bơm hạ mực nước ngầm và quan trắc chuyển vị tường vây bằng ống Inclinometer đặt sâu 28m, giữ giá trị chuyển vị ngang tối đa chỉ ở mức 14,2mm (an toàn tuyệt đối so với giới hạn cho phép 35mm).'
          ],
          table: {
            headers: ['Hạng mục Phần ngầm', 'Khối lượng thực tế', 'Kết quả thí nghiệm', 'Nghiệm thu'],
            rows: [
              ['Cọc khoan nhồi D1000 & D1200', '94 cọc (4.120 md)', '100% cọc loại I (Siêu âm)', 'Đã nghiệm thu'],
              ['Tường vây Diaphragm Wall D800', '248 md × sâu 26m', 'Chuyển vị max 14,2mm', 'Đã nghiệm thu'],
              ['Đào đất & Hệ chống Shoring H350', '31.400 m³ đất', 'Căng kích kiểm soát ứng suất', 'Đã nghiệm thu'],
              ['Bê tông bản đáy & sàn hầm B1, B2', '4.860 m³ B35 chống thấm B8', 'Không thấm dột mạch ngừng', 'Đã nghiệm thu']
            ]
          }
        },
        {
          id: 'con-p5', tocLabel: '2.2. Công nghệ cốp pha nhôm, ván khuôn trượt và chu kỳ sàn 06 ngày',
          heading: '2.2. Công nghệ cốp pha nhôm, ván khuôn trượt và chu kỳ sàn 06 ngày',
          paragraphs: [
            'Từ tầng 3 đến tầng 18 khối tháp điển hình, Nhà thầu áp dụng hệ cốp pha nhôm định hình kết hợp giàn giáo chống nêm (Ringlock) và thanh chống đơn chống lại 02 tầng sàn liên tiếp bên dưới. Biện pháp này cho phép rút ngắn chu kỳ thi công mỗi sàn xuống còn 06 ngày với bề mặt bê tông phẳng mịn không cần trát.',
            'Công tác đổ bê tông cột vách và dầm sàn sử dụng 02 bơm cần áp lực cao kết hợp đầm dùi tần số cao, bảo dưỡng giữ ẩm bề mặt liên tục trong 07 ngày bằng bao tải ướt và phun hợp chất dưỡng hộ màng mỏng.'
          ],
          bullets: [
            'Cốt thép đường kính >= D20 được nối bằng khớp nối ren Coupler đảm bảo 100% khả năng chịu kéo.',
            'Kiểm tra độ sụt bê tông tại xe trộn 12±2cm và đúc đủ 03 tổ mẫu nén tuổi 7 ngày và 28 ngày cho mỗi đợt đổ.',
            'Sai số tim trục và cao độ tầng bằng máy toàn đạc điện tử Leica kiểm soát trong phạm vi ±3mm.'
          ]
        },
        {
          id: 'con-p6', tocLabel: '2.3. Kiểm soát chống thấm, mạch ngừng và khe co giãn kết cấu',
          heading: '2.3. Kiểm soát chống thấm, mạch ngừng và khe co giãn kết cấu',
          paragraphs: [
            'Toàn bộ mạch ngừng giữa bản đáy với tường vây và cổ ống xuyên vách được lắp đặt băng cản nước PVC bản rộng 250mm kết hợp thanh trương nở thủy lực gốc Bentonite. Sau khi tháo cốp pha sàn hầm và sàn mái, tiến hành thử nước ngâm liên tục trong 72 giờ trước khi chuyển bước lát gạch bảo vệ.',
            'Khu vực khu vệ sinh, ban công và bể nước ngầm được quét 02 lớp màng chống thấm đàn hồi gốc xi măng – polymer hai thành phần gia cường lưới thủy tinh tại các góc chân tường.'
          ],
          bullets: [
            'Xử lý cổ ống xuyên sàn bằng vữa không co ngót SikaGrout 214-11 cường độ cao.',
            'Thử áp lực và ngâm nước thử thấm 100% khu vực sàn mái, sân thượng và phòng vệ sinh các tầng.',
            'Lưu đầy đủ ảnh chụp nghiệm thu khuất lấp trước khi trát và lát hoàn thiện.'
          ]
        },
        {
          id: 'con-p7', chapter: 'CHƯƠNG 3: THI CÔNG HOÀN THIỆN & HỆ THỐNG CƠ ĐIỆN (M&E)', tocLabel: '3.1. Công tác xây trát, ốp lát và lắp dựng vách kính mặt đứng',
          heading: '3.1. Công tác xây trát, ốp lát và lắp dựng vách kính mặt đứng',
          hasSecondFigure: true,
          paragraphs: [
            'Tường ngăn căn hộ và văn phòng sử dụng gạch bê tông khí chưng áp (AAC) kết hợp vữa xây chuyên dụng mỏng 3–5mm nhằm giảm tải trọng bản thân công trình và tăng khả năng cách âm, cách nhiệt. Tại các vị trí tiếp giáp giữa tường gạch và cột bê tông đều đóng lưới thép chống nứt bản rộng 150mm.',
            'Mặt đứng công trình lắp đặt hệ vách kính bán lắp ghép Semi-Unitized sử dụng kính hộp Low-E 24mm cản nhiệt, được kiểm tra độ kín khít bằng thử phun nước áp lực ngoài trời theo tiêu chuẩn AAMA 501.2.'
          ],
          table: {
            headers: ['Hạng mục Hoàn thiện', 'Khối lượng thiết kế', 'Đã thực hiện T12/2026', 'Tỷ lệ hoàn thành'],
            rows: [
              ['Xây tường gạch AAC & trát bả nội thất', '28.400 m²', '26.120 m²', '92,0%'],
              ['Hệ vách kính mặt đứng Low-E 24mm', '6.850 m²', '5.340 m²', '78,0%'],
              ['Ốp lát gạch Granite & sàn nâng văn phòng', '21.600 m²', '15.980 m²', '74,0%'],
              ['Trần thạch cao chống ẩm & sơn hoàn thiện', '24.200 m²', '16.450 m²', '68,0%']
            ]
          }
        },
        {
          id: 'con-p8', tocLabel: '3.2. Triển khai hệ thống Điện, Điều hòa Chiller & Cấp thoát nước',
          heading: '3.2. Triển khai hệ thống Điện, Điều hòa Chiller & Cấp thoát nước',
          paragraphs: [
            'Hệ thống cơ điện được triển khai đồng bộ theo mô hình phối hợp BIM 3D (Revit MEP) để phát hiện và xử lý sớm 100% điểm giao cắt (Clash Detection) giữa máng cáp điện, ống gió điều hòa trung tâm VRV/Chiller và đường ống cấp thoát nước trước khi sản xuất giá đỡ.',
            'Tủ điện tổng MSB, máy biến áp khô 2×2000kVA và máy phát điện dự phòng 1800kVA đã hoàn tất lắp đặt dưới tầng hầm B1 và thông mạch thử tải nguội đạt thông số cách điện theo TCVN 9206:2012.'
          ],
          bullets: [
            'Thử áp lực đường ống cấp nước PPR & ống đồng VRV ở mức 1,5 lần áp suất làm việc trong 24 giờ.',
            'Đo điện trở tiếp địa hệ thống chống sét và an toàn điện đạt giá trị < 0,8 Ohm (chuẩn < 4 Ohm).',
            'Lắp đặt đồng bộ hệ thống quản lý tòa nhà thông minh BMS giám sát tiêu thụ điện năng từng tầng.'
          ]
        },
        {
          id: 'con-p9', tocLabel: '3.3. Hệ thống Phòng cháy Chữa cháy (PCCC) & Thử nghiệm liên động',
          heading: '3.3. Hệ thống Phòng cháy Chữa cháy (PCCC) & Thử nghiệm liên động',
          paragraphs: [
            'Hệ thống PCCC tuân thủ nghiêm ngặt QCVN 06:2022/BXD và TCVN 3890:2023, bao gồm chữa cháy tự động Sprinkler toàn bộ các tầng, trạm bơm chữa cháy 03 bơm (điện, diesel, bù áp), hệ thống tăng áp cầu thang bộ, hút khói hành lang tầng hầm và báo cháy địa chỉ tự động.',
            'Hiện Nhà thầu đã hoàn tất lắp đặt trục chính và nhánh đến tầng 16, đồng thời phối hợp với đơn vị kiểm định chuẩn bị bộ hồ sơ thử nghiệm liên động phục vụ công tác nghiệm thu với Cục Cảnh sát PCCC trong tháng 01/2027.'
          ],
          bullets: [
            'Cửa chống cháy buồng thang bộ đạt chuẩn EI-90 có tay co thủy lực và thanh thoát hiểm Panic Bar.',
            'Sơn chống cháy kết cấu thép hầm và bọc bảo vệ ống hút khói bằng vật liệu chịu lửa EI-120.',
            'Kiểm tra lưu lượng và cột áp đầu phun ở tầng cao nhất đảm bảo áp suất dư >= 0,15 MPa.'
          ]
        },
        {
          id: 'con-p10', chapter: 'CHƯƠNG 4: QUẢN LÝ CHẤT LƯỢNG (QA/QC), AN TOÀN & DỰ TOÁN', tocLabel: '4.1. Tổng hợp kết quả thí nghiệm vật liệu & Nghiệm thu QA/QC',
          heading: '4.1. Tổng hợp kết quả thí nghiệm vật liệu & Nghiệm thu QA/QC',
          paragraphs: [
            'Toàn bộ vật tư đầu vào công trường (thép, xi măng, bê tông, dây cáp điện, ống thép PCCC, gạch kính) đều có chứng chỉ xuất xưởng CO/CQ và được lấy mẫu thí nghiệm tại phòng LAS-XD độc lập trước khi đưa vào lắp đặt.',
            'Tính đến ngày 17/12/2026, Ban QA/QC đã thực hiện 1.240 lượt nghiệm thu công việc xây dựng và 184 lượt nghiệm thu giai đoạn, tỷ lệ đạt ngay lần kiểm tra đầu tiên đạt 96,8%; 100% phiếu yêu cầu sửa chữa nhỏ (NCR) đã được khắc phục đóng hồ sơ trong vòng 48 giờ.'
          ],
          table: {
            headers: ['Loại thí nghiệm kiểm định LAS-XD', 'Số lượng mẫu', 'Tỷ lệ đạt chuẩn', 'Ghi chú kiểm soát'],
            rows: [
              ['Nén mẫu bê tông thương phẩm B35–B40', '420 tổ mẫu', '100,0%', 'R28 vượt mác thiết kế 8–12%'],
              ['Kéo uốn cốt thép CB400-V / CB500-V', '86 tổ mẫu', '100,0%', 'Mối nối Coupler đạt chuẩn'],
              ['Thử áp lực đường ống PCCC & cấp nước', '54 phân đoạn', '100,0%', 'Giữ áp 12–16 bar trong 24h'],
              ['Đo điện trở cách điện & tiếp địa', '38 điểm đo', '100,0%', 'Đạt < 0,8 Ohm theo quy chuẩn']
            ]
          }
        },
        {
          id: 'con-p11', tocLabel: '4.2. Công tác An toàn Lao động, PCCN & Vệ sinh Môi trường (HSE)',
          heading: '4.2. Công tác An toàn Lao động, PCCN & Vệ sinh Môi trường (HSE)',
          paragraphs: [
            'Công trường duy trì giao ban an toàn đầu ca 15 phút mỗi sáng (Toolbox Meeting) và kiểm tra thẻ an toàn lao động làm việc trên cao đối với 100% công nhân trước khi vào vị trí thi công. Hệ thống lưới an toàn hứng vật rơi và lan can bảo vệ được lắp đặt khép kín từ tầng 2 tới tầng thi công cao nhất.',
            'Đến nay công trình đạt thành tích 1.180.000 giờ công an toàn tuyệt đối, không để xảy ra tai nạn lao động nghiêm trọng hay sự cố cháy nổ tại công trường.'
          ],
          quote: 'An toàn lao động là điều kiện tiên quyết trước mọi mục tiêu tiến độ. Bất kỳ cá nhân hay tổ đội nào vi phạm quy định dây đai an toàn trên cao đều bị đình chỉ công việc ngay lập tức.'
        },
        {
          id: 'con-p12', tocLabel: '4.3. Tổng hợp giá trị thanh toán và kiểm soát chi phí dự toán',
          heading: '4.3. Tổng hợp giá trị thanh toán và kiểm soát chi phí dự toán',
          paragraphs: [
            'Tổng giá trị hợp đồng gói thầu XD-04 là 286,40 tỷ đồng (đã bao gồm VAT 8%). Đến hết kỳ thanh toán đợt 10 tháng 12/2026, giá trị khối lượng hoàn thành được Tư vấn giám sát xác nhận đạt 248,60 tỷ đồng (tương đương 86,8% giá trị hợp đồng).',
            'Nhờ kiểm soát chặt hao hụt cốt thép (giữ mức 1,4% so với định mức 2,0%) và tối ưu luân chuyển ván khuôn nhôm, biên lợi nhuận thực tế của gói thầu cải thiện thêm 1,8% so với dự toán ban đầu.'
          ],
          table: {
            headers: ['Nhóm Hạng mục Dự toán (Tỷ ₫)', 'Giá trị Hợp đồng', 'Lũy kế TH T12/2026', 'Còn lại hoàn thành'],
            rows: [
              ['1. Chi phí phần ngầm & Cọc móng', '68,20', '68,20 (100%)', '0,00'],
              ['2. Kết cấu phần thân 18 tầng', '96,50', '96,50 (100%)', '0,00'],
              ['3. Hoàn thiện kiến trúc & Mặt đứng', '54,80', '41,10 (75%)', '13,70'],
              ['4. Hệ thống Cơ điện M&E & PCCC', '66,90', '42,80 (64%)', '24,10']
            ]
          }
        },
        {
          id: 'con-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH VỀ ĐÍCH QUÝ I–II/2027 & BÀN GIAO', tocLabel: '5.1. Tiến độ hoàn thiện mặt đứng, M&E và chạy thử liên động',
          heading: '5.1. Tiến độ hoàn thiện mặt đứng, M&E và chạy thử liên động',
          paragraphs: [
            'Mục tiêu trọng tâm trong Quý I/2027 là hoàn tất 100% lắp đặt vách kính mặt đứng khối tháp trước ngày 15/02/2027 để đóng kín công trình, tạo điều kiện thi công nội thất, sàn gỗ, trần thạch cao và đóng điện chính thức trạm biến áp.',
            'Công tác chạy thử đơn động và liên động (Testing & Commissioning) cho toàn bộ hệ thống thang máy, điều hòa trung tâm Chiller, BMS và PCCC dự kiến triển khai từ ngày 01/03 đến 15/04/2027.'
          ],
          bullets: [
            'Tháng 01/2027: Hoàn thành trục kỹ thuật M&E tầng 12–18 và lắp đặt 06 thang máy tốc độ cao.',
            'Tháng 02/2027: Khép kín mặt đứng Low-E, hoàn thiện sảnh tầng 1 và cảnh quan ngoài nhà.',
            'Tháng 03/2027: Nghiệm thu PCCC với cơ quan chức năng và chạy thử toàn tải hệ thống tòa nhà.'
          ]
        },
        {
          id: 'con-p14', tocLabel: '5.2. Công tác hoàn thiện hồ sơ hoàn công và bàn giao đưa vào sử dụng',
          heading: '5.2. Công tác hoàn thiện hồ sơ hoàn công và bàn giao đưa vào sử dụng',
          paragraphs: [
            'Bộ phận kỹ thuật hoàn công (As-built Team) đang cập nhật song song bản vẽ hoàn công theo từng tầng đã nghiệm thu, đảm bảo toàn bộ 18 tập hồ sơ quản lý chất lượng và bản vẽ hoàn công được hoàn thiện ngay khi kết thúc thi công mà không bị dồn ứ cuối dự án.',
            'Song song, Nhà thầu chuẩn bị bộ tài liệu hướng dẫn vận hành bảo trì (O&M Manual) và kế hoạch đào tạo chuyển giao công nghệ cho đội ngũ kỹ sư quản lý tòa nhà của Chủ đầu tư trong 14 ngày trước khi ký biên bản bàn giao chính thức.'
          ],
          bullets: [
            'Lập danh mục lỗi hoàn thiện (Punch List) qua ứng dụng di động theo từng phòng trước khi nghiệm thu bàn giao.',
            'Cam kết bảo hành công trình 24 tháng kể từ ngày bàn giao và trực kỹ thuật hỗ trợ trong 90 ngày đầu vận hành.',
            'Hoàn tất hồ sơ thanh quyết toán A–B trong vòng 45 ngày sau khi ký biên bản nghiệm thu đưa vào sử dụng.'
          ]
        },
        {
          id: 'con-p15', chapter: 'PHỤ LỤC HỒ SƠ & BẢNG KHỐI LƯỢNG NGHIỆM THU', tocLabel: 'Phụ lục 1: Bảng tổng hợp vật tư và thiết bị chính đưa vào công trình',
          heading: 'Phụ lục 1: Bảng tổng hợp vật tư và thiết bị chính đưa vào công trình',
          paragraphs: [
            'Tổng hợp chủng loại, xuất xứ và số lượng các vật tư thiết bị chủ lực đã được Tư vấn giám sát kiểm tra CO/CQ và chấp thuận đưa vào lắp đặt tại dự án Đông Dương Plaza.'
          ],
          table: {
            headers: ['Hạng mục vật tư / thiết bị', 'Nhãn hiệu / Xuất xứ', 'Đơn vị', 'Khối lượng lũy kế'],
            rows: [
              ['Thép thanh vằn CB400-V / CB500-V', 'Hòa Phát / Việt Nam', 'Tấn', '4.680'],
              ['Bê tông thương phẩm B35 – B40', 'Bê tông Việt Hàn / Chèm', 'm³', '19.450'],
              ['Kính hộp Low-E 24mm cản nhiệt', 'VFG / Gia công Hải Long', 'm²', '6.850'],
              ['Cáp điện hạ thế chống cháy CXV/FR', 'Cadivi / Việt Nam', 'md', '84.500'],
              ['Máy bơm chữa cháy & Hệ Sprinkler', 'Pentax Ý / Tyco Mỹ', 'Hệ thống', '01 trọn bộ']
            ]
          }
        },
        {
          id: 'con-p16', tocLabel: 'Phụ lục 2: Tiêu chuẩn áp dụng và Xác nhận các bên tham gia',
          heading: 'Phụ lục 2: Tiêu chuẩn kỹ thuật áp dụng và Xác nhận phê duyệt',
          paragraphs: [
            'Hồ sơ thuyết minh biện pháp thi công và báo cáo hoàn công giai đoạn III được lập đúng quy chuẩn xây dựng hiện hành, làm căn cứ kiểm tra hiện trường và nghiệm thu thanh toán khối lượng hoàn thành.'
          ],
          bullets: [
            'TCVN 4055:2012 — Tổ chức thi công công trình xây dựng.',
            'TCVN 4453:1995 & TCVN 5574:2018 — Kết cấu bê tông và bê tông cốt thép toàn khối.',
            'QCVN 06:2022/BXD — Quy chuẩn kỹ thuật quốc gia về An toàn cháy cho nhà và công trình.',
            'QCVN 18:2021/BXD — Quy chuẩn kỹ thuật quốc gia về An toàn trong thi công xây dựng.'
          ],
          table: {
            headers: ['Chỉ huy trưởng Công trường', 'Trưởng ban QA/QC', 'Tư vấn Giám sát (TVGS)', 'Đại diện Chủ đầu tư'],
            rows: [
              ['(Đã ký lập hồ sơ)', '(Đã kiểm tra LAS-XD)', '(Đã soát xét hiện trường)', '(Xác nhận giai đoạn)'],
              ['KS. Lê Hoàng Minh', 'KS. Đặng Quốc Việt', 'ThS. Phạm Văn Hùng', 'Ông Nguyễn Đức Thọ']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Giá trị Dự toán vs Giải ngân Nghiệm thu Theo Tháng 2026 (Tỷ VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [24, 28, 32, 36, 40, 44],
        s2: [22, 26, 29, 33, 37, 41],
        s1Name: 'Sản lượng TH',
        s2Name: 'Đã nghiệm thu'
      },
      tabs: [
        {
          name: 'Du_toan_BOQ_CT',
          title: 'DỰ TOÁN CHI PHÍ XÂY DỰNG & KHỐI LƯỢNG NGHIỆM THU GÓI THẦU XD-04 (ĐVT: VNĐ)',
          subtitle: 'Ban Quản lý Thi công Đông Dương • 320 đầu mục BOQ kết cấu, hoàn thiện & M&E theo Định mức 12/2021/TT-BXD',
          headers: ['Ngày NT', 'Mã BOQ', 'Hạng mục / Khu vực thi công', 'Nội dung công việc chi tiết', 'Khối lượng', 'Đơn giá', 'Thành tiền DT', 'Chi phí thực tế', 'Chênh lệch', 'Trạng thái'],
          codePrefix: 'BOQ-',
          rowCount: 320,
          entities: [
            'Móng cọc & Tường vây B1–B2', 'Kết cấu Sàn tầng 1–5 (Khối đế)', 'Kết cấu Sàn tầng 6–12 (Tháp A)',
            'Kết cấu Sàn tầng 13–18 (Tháp A)', 'Lõi thang máy & Cầu thang bộ', 'Hệ vách kính mặt đứng Low-E',
            'Xây trát gạch AAC nội thất', 'Hệ thống Cấp thoát nước trục chính', 'Hệ thống Điện tổng MSB & Trạm BA',
            'Hệ thống Điều hòa trung tâm VRV', 'Hệ thống PCCC Sprinkler & Hút khói', 'Chống thấm hầm, mái & khu WC'
          ],
          items: [
            { name: 'Đổ bê tông thương phẩm B35 cột, vách, dầm sàn', unit: 'm³', basePrice: 1650000, costRate: 0.84 },
            { name: 'Gia công lắp dựng cốt thép CB400-V D10–D28', unit: 'Tấn', basePrice: 19400000, costRate: 0.87 },
            { name: 'Lắp dựng và tháo dỡ cốp pha nhôm định hình', unit: 'm²', basePrice: 285000, costRate: 0.78 },
            { name: 'Xây tường gạch bê tông khí chưng áp AAC dày 150', unit: 'm²', basePrice: 420000, costRate: 0.81 },
            { name: 'Lắp đặt vách kính hộp Low-E 24mm khung nhôm', unit: 'm²', basePrice: 3450000, costRate: 0.83 },
            { name: 'Thi công kéo rải cáp điện chống cháy & máng cáp', unit: 'md', basePrice: 680000, costRate: 0.79 },
            { name: 'Lắp đặt ống thép đúc PCCC & đầu phun Sprinkler', unit: 'md', basePrice: 540000, costRate: 0.77 },
            { name: 'Thi công màng chống thấm đàn hồi 2 thành phần', unit: 'm²', basePrice: 320000, costRate: 0.76 }
          ],
          statuses: ['Đã nghiệm thu A-B', 'Đạt QA/QC', 'Chờ TVGS ký', 'Đang thi công', 'Hoàn tất 100%']
        },
        {
          name: 'Vat_tu_Cong_truong',
          title: 'THEO DÕI NHẬP – XUẤT – TỒN VẬT TƯ & THÉP XÂY DỰNG TẠI CÔNG TRƯỜNG',
          subtitle: 'Kiểm soát chứng chỉ CO/CQ, hao hụt thép và định mức cấp phát tổ đội',
          headers: ['Ngày nhập', 'Số PN', 'Nhà cung cấp vật tư', 'Chủng loại vật tư xây dựng', 'SL Nhập', 'Đơn giá', 'Giá trị nhập', 'Đã xuất dùng', 'Tồn tại bãi', 'Kiểm định'],
          codePrefix: 'VTCT-',
          rowCount: 280,
          entities: [
            'Thép Hòa Phát — Chi nhánh Hà Nội', 'Bê tông Việt Hàn', 'Xi măng Bỉm Sơn', 'Gạch AAC Viglacera',
            'Nhôm kính Hải Long Glass', 'Dây cáp điện Cadivi', 'Ống nhựa Tiền Phong', 'Sika Việt Nam'
          ],
          items: [
            { name: 'Thép thanh vằn D16–D25 CB400-V có chứng chỉ CQ', unit: 'Tấn', basePrice: 15800000, costRate: 0.86 },
            { name: 'Bê tông thương phẩm B35 độ sụt 12±2cm', unit: 'm³', basePrice: 1380000, costRate: 0.92 },
            { name: 'Gạch bê tông khí chưng áp 600x200x150mm', unit: 'm³', basePrice: 1520000, costRate: 0.85 },
            { name: 'Vữa chống thấm gốc xi măng SikaTop Seal 107', unit: 'Bộ', basePrice: 980000, costRate: 0.80 },
            { name: 'Cáp đồng chống cháy 4x50mm² đạt chuẩn TCVN', unit: 'Cuộn', basePrice: 28500000, costRate: 0.78 }
          ],
          statuses: ['Đạt LAS-XD', 'Có đủ CO/CQ', 'Đã nhập kho', 'Đang sử dụng', 'Tồn an toàn']
        },
        {
          name: 'Nha_thau_phu_ME',
          title: 'BẢNG THANH TOÁN KHỐI LƯỢNG TỔ ĐỘI & NHÀ THẦU PHỤ NĂM 2026',
          subtitle: 'Tổng hợp giá trị đề nghị thanh toán kỳ và giữ lại bảo hành 5%',
          headers: ['Ngày TT', 'Mã HS', 'Tổ đội / Nhà thầu phụ', 'Gói công việc phụ trách', 'Đợt', 'Giá trị HĐ', 'Kỳ này TT', 'Giữ lại 5%', 'Thực chi', 'Tình trạng'],
          codePrefix: 'NTP-',
          rowCount: 260,
          entities: [
            'Đội thi công Kết cấu Minh Hùng', 'Công ty Cơ điện Lạnh Á Đông', 'Tổ xây trát hoàn thiện Phú Thọ',
            'Công ty PCCC An Toàn Việt', 'Nhà thầu Mặt đứng Kính Toàn Cầu', 'Đội thi công Chống thấm Bách Khoa'
          ],
          items: [
            { name: 'Nhân công lắp dựng cốt thép, cốp pha tầng điển hình', unit: 'Đợt', basePrice: 48000000, costRate: 0.05 },
            { name: 'Thi công lắp đặt hệ thống ống gió & máy lạnh VRV', unit: 'Đợt', basePrice: 64000000, costRate: 0.05 },
            { name: 'Thi công hệ thống chữa cháy tự động các tầng', unit: 'Đợt', basePrice: 52000000, costRate: 0.05 },
            { name: 'Thi công xây trát và ốp lát gạch khu văn phòng', unit: 'Đợt', basePrice: 36000000, costRate: 0.05 }
          ],
          statuses: ['Đã giải ngân', 'Chờ KTT duyệt', 'Đã trừ 5% BH', 'Hợp lệ', 'Hoàn thành']
        },
        {
          name: 'Tien_do_Tang',
          title: 'BẢNG THEO DÕI TIẾN ĐỘ HOÀN THÀNH THEO TỪNG TẦNG CÔNG TRÌNH',
          subtitle: 'Kiểm soát cột mốc thi công từ Tầng hầm B2 đến Tầng mái',
          headers: ['Ngày HT', 'Mã tầng', 'Khu vực tầng', 'Hạng mục nghiệm thu', 'Số lần', 'Dự toán', 'Sản lượng', 'Thực chi', 'Tiết kiệm', 'Trạng thái'],
          codePrefix: 'FLR-',
          rowCount: 60,
          entities: ['Tầng hầm B2', 'Tầng hầm B1', 'Khối đế T1–T5', 'Khối tháp T6–T12', 'Khối tháp T13–T18 & Mái'],
          items: [
            { name: 'Nghiệm thu kết cấu bê tông cốt thép sàn tầng', unit: 'Tầng', basePrice: 85000000, costRate: 0.88 },
            { name: 'Nghiệm thu xây tường, ống âm tường & chống thấm', unit: 'Tầng', basePrice: 46000000, costRate: 0.86 },
            { name: 'Nghiệm thu lắp đặt cơ điện & trần thạch cao', unit: 'Tầng', basePrice: 58000000, costRate: 0.85 }
          ],
          statuses: ['Hoàn thành 100%', 'Đang nghiệm thu', 'Đúng tiến độ', 'Vượt tiến độ', 'An toàn']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN XÂY DỰNG & KẾT CẤU ĐÔNG DƯƠNG',
      branch: 'BAN QUẢN LÝ DỰ ÁN & GIÁ THÀNH CÔNG TRÌNH (TK 154)',
      mst: '0107392841',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '64.200', cash: '1.850', bank: '62.350', receivable: '92.400', payable: '78.600',
        rev: '44.200', cost: '36.850', profit: '7.350', stock: '28.900',
        arTotal: '92.400', arOverdue: '8.400', arInTerm: '84.000', arPct: 9,
        apTotal: '78.600', apOverdue: '4.200', apInTerm: '74.400', apPct: 5,
        yearRev: '482.600', yearCost: '412.800', yearProfit: '69.800'
      },
      partners: [
        'Thép Hòa Phát — Chi nhánh Hà Nội', 'Công ty Bê tông Việt Hàn', 'Xi măng Bỉm Sơn',
        'Công ty Cơ điện Lạnh Á Đông', 'Công ty PCCC An Toàn Việt', 'Nhôm kính Hải Long Glass',
        'Công ty Thiết bị Nâng Hạ PLC', 'Tư vấn Kiểm định LAS-XD 128', 'Đội thi công Kết cấu Minh Hùng',
        'Tổng Công ty Hạ tầng Đô thị Mới', 'Sika Việt Nam', 'Dây cáp điện Cadivi'
      ],
      descriptions: [
        { desc: 'Xuất vật tư thép, xi măng tập kết cho hạng mục sàn tầng', debit: '154', credit: '1521', prefix: 'XK' },
        { desc: 'Thanh toán tiền bê tông thương phẩm đợt đổ sàn', debit: '331', credit: '1121', prefix: 'UNC' },
        { desc: 'Ghi nhận doanh thu nghiệm thu giai đoạn với Chủ đầu tư', debit: '131', credit: '5111', prefix: 'BH' },
        { desc: 'Chi tạm ứng lương nhân công tổ đội thi công hiện trường', debit: '154', credit: '1111', prefix: 'PC' },
        { desc: 'Thanh toán khối lượng nhà thầu phụ cơ điện M&E', debit: '154', credit: '331', prefix: 'MH' },
        { desc: 'Chi phí thuê cần trục tháp và vận thăng lồng hàng tháng', debit: '627', credit: '331', prefix: 'TB' },
        { desc: 'Chi phí thí nghiệm nén mẫu bê tông và siêu âm cọc', debit: '627', credit: '1121', prefix: 'TN' },
        { desc: 'Kết chuyển giá thành công trình bàn giao giai đoạn', debit: '632', credit: '154', prefix: 'GT' }
      ],
      inventoryItems: [
        { name: 'Thép thanh vằn D16–D25 CB400-V', qty: '185,00', val: '2.920', color: '#0068b7' },
        { name: 'Gạch bê tông khí chưng áp AAC', qty: '420,00', val: '638', color: '#14b8a6' },
        { name: 'Ống thép đúc PCCC DN50–DN150', qty: '1.250,00', val: '540', color: '#f97316' },
        { name: 'Cáp điện chống cháy Cadivi CXV/FR', qty: '4.800,00', val: '1.120', color: '#38bdf8' },
        { name: 'Kính hộp Low-E 24mm bán lắp ghép', qty: '1.510,00', val: '5.210', color: '#8b5cf6' },
        { name: 'Vật tư chống thấm & phụ kiện Coupler', qty: '680,00', val: '490', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'BÁO CÁO TIẾN ĐỘ THI CÔNG & NGHIỆM THU GÓI THẦU XD-04', subtitle: 'Dự án Đông Dương Plaza (2 Hầm + 18 Tầng) • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Tổng thầu: Công ty CP Xây dựng & Kết cấu Đông Dương', 'Tư vấn giám sát: CONINCO • Quy mô sàn: 34.800 m²', 'Tình trạng: Cất nóc 18 tầng vượt tiến độ 08 ngày', 'Thành tích an toàn: 1.180.000 giờ công không tai nạn'], chartTitle: 'TIẾN ĐỘ HOÀN THÀNH CÁC HẠNG MỤC (%)', chartBars: [{ label: 'Phần Ngầm', val: 100 }, { label: 'Phần Thô', val: 100 }, { label: 'Cơ điện M&E', val: 82 }, { label: 'Hoàn thiện', val: 78 }], notes: 'Báo cáo giao ban tháng 12 giữa Tổng thầu, TVGS và Chủ đầu tư.' },
      { title: '2. Nội dung Báo cáo Kỹ thuật', subtitle: 'Bao quát từ Biện pháp thi công, QA/QC đến Kế hoạch Bàn giao', tag: 'MỤC LỤC', bullets: ['1. Quy mô kết cấu, địa chất và tổ chức tổng mặt bằng', '2. Tổng kết biện pháp thi công Phần ngầm & Thân cốp pha nhôm', '3. Tiến độ Hoàn thiện, Mặt đứng Low-E và Cơ điện M&E / PCCC', '4. Kết quả thí nghiệm QA/QC, An toàn HSE & Kế hoạch về đích'], chartTitle: 'TỶ LỆ NGHIỆM THU ĐẠT CHUẨN LẦN ĐẦU (%)', chartBars: [{ label: 'Cọc/Vây', val: 100 }, { label: 'Bê tông', val: 100 }, { label: 'Hoàn thiện', val: 95 }, { label: 'M&E/PCCC', val: 96 }], notes: 'Toàn bộ chỉ tiêu chất lượng đạt mức cao.' },
      { title: '3. Thông số Kỹ thuật & Quy mô Kết cấu', subtitle: 'Tuân thủ QCVN 06:2022/BXD & Tiêu chuẩn Kết cấu TCVN 5574:2018', tag: 'KỸ THUẬT', bullets: ['94 cọc khoan nhồi D1000–D1200 ngàm sâu -42,5m', 'Tường vây B1–B2 dày 800mm, bê tông chống thấm B8', 'Kết cấu khung lõi cứng chịu động đất bằng bê tông B35–B40', 'Chiều cao đỉnh mái +74,60m — Tổng diện tích sàn 34.800 m²'], chartTitle: 'PHÂN BỔ KHỐI LƯỢNG BÊ TÔNG THEO PHẦN (m³)', chartBars: [{ label: 'Móng/Cọc', val: 68 }, { label: 'Tầng hầm', val: 58 }, { label: 'Khối đế', val: 46 }, { label: 'Khối tháp', val: 100 }], notes: 'Đã đổ an toàn 19.450 m³ bê tông thương phẩm.' },
      { title: '4. Tổ chức Tổng Mặt bằng & An toàn Cổng công trường', subtitle: '02 Cần trục tháp QTZ63 + 02 Vận thăng lồng đôi + Cầu rửa xe', tag: 'MẶT BẰNG', bullets: ['Tách biệt hoàn toàn luồng giao thông xe tải và lối đi bộ có mái che', 'Trạm cân điện tử & cầu rửa xe tuần hoàn nước tại cổng chính', '06 Camera giám sát toàn cảnh + cảm biến bụi PM2.5 theo giờ', 'Kho bãi thép kê cao 30cm chống ẩm và tủ điện công trường ELCB 30mA'], chartTitle: 'HIỆU SUẤT SỬ DỤNG THIẾT BỊ NÂNG HẠ (%)', chartBars: [{ label: 'Cẩu tháp 1', val: 92 }, { label: 'Cẩu tháp 2', val: 88 }, { label: 'Vận thăng A', val: 94 }, { label: 'Vận thăng B', val: 86 }], notes: 'Bảo trì kiểm định thiết bị nâng định kỳ đúng hạn.' },
      { title: '5. Nghiệm thu Kết cấu Phần ngầm (02 Tầng hầm)', subtitle: 'Chuyển vị tường vây tối đa 14,2mm (< giới hạn 35mm)', tag: 'PHẦN NGẦM', bullets: ['100% cọc khoan nhồi đạt loại I qua siêu âm truyền qua', 'Thử tải tĩnh đạt 200% tải trọng thiết kế với độ lún cho phép', 'Bản đáy 4.860 m³ bê tông B35 không phát sinh nứt co ngót', 'Mạch ngừng băng cản nước PVC và thanh trương nở hoàn toàn khô ráo'], chartTitle: 'QUAN TRẮC CHUYỂN VỊ TƯỜNG VÂY (MM)', chartBars: [{ label: 'Vách Bắc', val: 38 }, { label: 'Vách Nam', val: 42 }, { label: 'Vách Đông', val: 34 }, { label: 'Giới hạn', val: 100 }], notes: 'Chuyển vị thực tế chưa tới 45% ngưỡng cảnh báo.' },
      { title: '6. Thi công Phần thân Cốp pha Nhôm — Chu kỳ 06 ngày/sàn', subtitle: 'Cất nóc 18 tầng vượt tiến độ 08 ngày — Không cần trát trần', tag: 'PHẦN THÂN', bullets: ['Hệ cốp pha nhôm định hình kết hợp giàn giáo Ringlock', 'Nối thép đường kính lớn D20+ bằng khớp nối Coupler đồng bộ', 'Kiểm soát sai số tim trục & cao độ bằng máy toàn đạc Leica (±3mm)', 'Bảo dưỡng ẩm liên tục 07 ngày đạt cường độ R28 vượt mác 8–12%'], chartTitle: 'RÚT NGẮN CHU KỲ SÀN TỪ TẦNG 3 ĐẾN 18 (NGÀY)', chartBars: [{ label: 'Tầng 1-2', val: 100 }, { label: 'Tầng 3-6', val: 65 }, { label: 'Tầng 7-12', val: 56 }, { label: 'Tầng 13-18', val: 52 }], notes: 'Tối ưu tổ đội giúp đạt chu kỳ 5,8–6 ngày/sàn điển hình.' },
      { title: '7. Chống thấm & Thử nước Ngâm 72 Giờ', subtitle: 'Kiểm soát 100% điểm xuyên vách, khu WC, ban công và sân mái', tag: 'CHỐNG THẤM', bullets: ['Vữa không co ngót SikaGrout 214-11 cho toàn bộ cổ ống xuyên sàn', '2 lớp màng chống thấm đàn hồi gia cường lưới thủy tinh góc tường', 'Ngâm thử nước liên tục 72 giờ có TVGS kiểm tra trần tầng dưới', 'Lưu trữ 100% hồ sơ ảnh nghiệm thu khuất lấp theo từng căn/phòng'], chartTitle: 'TỶ LỆ ĐẠT THỬ NƯỚC 72H LẦN ĐẦU (%)', chartBars: [{ label: 'Hầm B1-B2', val: 100 }, { label: 'Khu WC', val: 97 }, { label: 'Ban công', val: 98 }, { label: 'Tầng mái', val: 100 }], notes: 'Khắc phục triệt để 100% điểm ẩm trước khi lát gạch.' },
      { title: '8. Tiến độ Xây trát Gạch AAC & Mặt đứng Kính Low-E', subtitle: 'Hoàn thành 92% xây trát nội thất và 78% vách kính mặt đứng', tag: 'HOÀN THIỆN', bullets: ['Gạch bê tông khí chưng áp AAC vữa mỏng giảm tải & cách âm tốt', 'Đóng lưới thép chống nứt 150mm tại toàn bộ vị trí tiếp giáp cột', 'Kính hộp Low-E 24mm bán lắp ghép đạt thử phun nước AAMA 501.2', 'Đang lắp hoàn thiện tầng 14–18 và kiểm tra keo Silicone kết cấu'], chartTitle: 'TIẾN ĐỘ CÁC HẠNG MỤC HOÀN THIỆN (%)', chartBars: [{ label: 'Xây AAC', val: 92 }, { label: 'Kính Low-E', val: 78 }, { label: 'Ốp lát sàn', val: 74 }, { label: 'Trần/Sơn', val: 68 }], notes: 'Dự kiến khép kín toàn bộ mặt đứng trước 15/02/2027.' },
      { title: '9. Triển khai Hệ thống Cơ điện M&E trên Nền tảng BIM 3D', subtitle: 'Xử lý 100% xung đột ống gió, cáp điện, PCCC trước khi lắp đặt', tag: 'CƠ ĐIỆN M&E', bullets: ['Phối hợp mô hình Revit MEP giảm 65% sửa đổi tại hiện trường', 'Lắp đặt hoàn chỉnh 02 máy biến áp 2000kVA & máy phát 1800kVA', 'Thử áp lực đường ống đồng VRV & cấp nước ở 1,5x áp suất làm việc', 'Điện trở tiếp địa an toàn đạt < 0,8 Ohm toàn hệ thống'], chartTitle: 'TIẾN ĐỘ LẮP ĐẶT HỆ THỐNG M&E (%)', chartBars: [{ label: 'Trạm điện', val: 95 }, { label: 'Ống nước', val: 88 }, { label: 'Điều hòa', val: 80 }, { label: 'BMS/ELV', val: 70 }], notes: 'Chuẩn bị đóng điện thử tải tổng vào đầu tháng 02/2027.' },
      { title: '10. Hệ thống Phòng cháy Chữa cháy (PCCC) & Cửa Chống cháy', subtitle: 'Tuân thủ QCVN 06:2022/BXD — Sẵn sàng nghiệm thu Cục PCCC', tag: 'PCCC', bullets: ['Lắp đặt xong trạm bơm 03 bơm (Điện – Diesel – Bù áp) dưới tầng hầm', 'Trục chính Sprinkler và hút khói hành lang đã hoàn thiện đến tầng 16', 'Cửa thoát hiểm buồng thang EI-90 và hệ tăng áp cầu thang hoàn tất 85%', 'Sơn chống cháy kết cấu và bọc ống chịu lửa EI-120 đạt kiểm định'], chartTitle: 'MỨC ĐỘ SẴN SÀNG HỒ SƠ PCCC (%)', chartBars: [{ label: 'Trạm bơm', val: 96 }, { label: 'Sprinkler', val: 84 }, { label: 'Hút khói', val: 80 }, { label: 'Báo cháy', val: 78 }], notes: 'Hồ sơ kiểm định phương tiện PCCC đã tập hợp đầy đủ.' },
      { title: '11. Tổng hợp Kết quả Thí nghiệm Kiểm định LAS-XD', subtitle: '100% tổ mẫu bê tông, thép, Coupler và thử áp lực đạt chuẩn', tag: 'QA / QC', bullets: ['420 tổ mẫu bê tông B35–B40 nén 28 ngày đều vượt mác thiết kế', '86 tổ mẫu thép và khớp nối Coupler đạt 100% giới hạn chảy kéo', '1.240 lượt nghiệm thu công việc — Tỷ lệ đạt lần đầu 96,8%', '100% phiếu NCR được đóng xử lý trong vòng 48 giờ'], chartTitle: 'TỶ LỆ ĐẠT CHUẨN THÍ NGHIỆM (%)', chartBars: [{ label: 'Bê tông', val: 100 }, { label: 'Cốt thép', val: 100 }, { label: 'PCCC/Áp', val: 100 }, { label: 'Tiếp địa', val: 100 }], notes: 'Không có bất kỳ sự cố chất lượng kết cấu nào phát sinh.' },
      { title: '12. Thành tích An toàn Lao động & Vệ sinh Môi trường (HSE)', subtitle: '1.180.000 Giờ công An toàn Tuyệt đối — 0 Tai nạn mất ngày công', tag: 'AN TOÀN HSE', bullets: ['100% công nhân được huấn luyện ATLĐ và điểm danh đầu ca hàng ngày', 'Kiểm soát chặt làm việc trên cao bằng dây an toàn 2 móc & lưới hứng', 'Dọn dẹp vệ sinh công trường theo quy chuẩn 5S vào 16:30 hàng ngày', 'Nồng độ bụi và tiếng ồn ngoài hàng rào đạt QCVN môi trường đô thị'], chartTitle: 'CHỈ SỐ AN TOÀN LAO ĐỘNG THEO QUÝ (ĐIỂM)', chartBars: [{ label: 'Q1', val: 94 }, { label: 'Q2', val: 96 }, { label: 'Q3', val: 98 }, { label: 'Q4', val: 99 }], notes: 'Tiếp tục giữ kỷ luật an toàn trong giai đoạn hoàn thiện cao điểm.' },
      { title: '13. Tình hình Giải ngân & Kiểm soát Chi phí Gói thầu', subtitle: 'Sản lượng nghiệm thu lũy kế 248,6 / 286,4 tỷ đồng (86,8%)', tag: 'GIẢI NGÂN', bullets: ['Đã hoàn thành 100% giá trị phần ngầm (68,2 tỷ) và phần thân (96,5 tỷ)', 'Tỷ lệ hao hụt thép thực tế chỉ 1,4% so với định mức cho phép 2,0%', 'Thanh toán đúng hạn cho 100% tổ đội & nhà thầu phụ theo tiến độ tuần', 'Giá trị khối lượng còn lại 37,8 tỷ tập trung hoàn thiện & chạy thử M&E'], chartTitle: 'LŨY KẾ SẢN LƯỢNG NGHIỆM THU (TỶ ₫)', chartBars: [{ label: 'Q1', val: 38 }, { label: 'Q2', val: 58 }, { label: 'Q3', val: 78 }, { label: 'Q4', val: 100 }], notes: 'Chênh lệch tiết kiệm vật tư đóng góp +1,8% biên lợi nhuận.' },
      { title: '14. Giải pháp Kiểm soát Rủi ro Giai đoạn Về đích', subtitle: 'Chủ động điều phối nguồn lực trong đợt cao điểm giáp Tết 2027', tag: 'RỦI RO', bullets: ['Ký giữ chân 180 công nhân nòng cốt làm việc ổn định sau Tết Âm lịch', 'Tập kết sớm 100% kính Low-E, thiết bị đóng cắt và đầu phun PCCC tại kho', 'Bố trí ca đêm tăng cường cho hạng mục lắp dựng trần & đi ống hành lang', 'Phối hợp chặt với EVN và Sở PCCC để đảm bảo lịch đóng điện & nghiệm thu'], chartTitle: 'MỨC ĐỘ ĐẢM BẢO VẬT TƯ QUÝ I/2027 (%)', chartBars: [{ label: 'Kính Low-E', val: 96 }, { label: 'Thiết bị điện', val: 94 }, { label: 'Thang máy', val: 92 }, { label: 'Nội thất', val: 88 }], notes: 'Không để tình trạng chờ vật tư nhập khẩu làm trễ tiến độ.' },
      { title: '15. Lộ trình Về đích Quý I–II/2027 (Cột mốc Bàn giao)', subtitle: 'Hoàn thành đóng kín 15/02 — Chạy thử liên động 03–04/2027', tag: 'LỘ TRÌNH', bullets: ['15/01/2027: Hoàn thành 100% lắp đặt 06 thang máy & trục M&E', '15/02/2027: Khép kín mặt đứng vách kính Low-E toàn tòa nhà', '15/03/2027: Nghiệm thu hệ thống PCCC và đóng điện chính thức', '30/04/2027: Hoàn tất Testing & Commissioning và Bàn giao sử dụng'], chartTitle: 'DỰ KIẾN HOÀN THÀNH LŨY KẾ Q1–Q2/2027 (%)', chartBars: [{ label: 'Tháng 1', val: 91 }, { label: 'Tháng 2', val: 95 }, { label: 'Tháng 3', val: 98 }, { label: 'Tháng 4', val: 100 }], notes: 'Bám sát đường găng tiến độ (Critical Path) hàng ngày.' },
      { title: '16. Quy trình Chạy thử Liên động (Testing & Commissioning)', subtitle: 'Kiểm tra toàn tải hệ thống điện, điều hòa, thang máy và BMS', tag: 'T&C', bullets: ['Chạy thử chuyển nguồn tự động ATS từ lưới EVN sang máy phát <10s', 'Cân chỉnh lưu lượng gió và áp suất phòng cho hệ thống VRV/Chiller', 'Diễn tập giả lập tín hiệu cháy kiểm tra tự động gọi thang máy về tầng 1', 'Đào tạo vận hành thực tế 14 ngày cho đội ngũ kỹ thuật của Chủ đầu tư'], chartTitle: 'KẾ HOẠCH KIỂM THỬ CÁC HỆ THỐNG (%)', chartBars: [{ label: 'Điện/ATS', val: 100 }, { label: 'PCCC/Khói', val: 100 }, { label: 'Điều hòa', val: 100 }, { label: 'Thang máy', val: 100 }], notes: 'Có chứng kiến đầy đủ của Tư vấn Giám sát & Chủ đầu tư.' },
      { title: '17. Hồ sơ Hoàn công (As-built) & Bàn giao Bảo hành', subtitle: 'Cập nhật song song theo từng tầng — Hoàn thành 18 tập hồ sơ chuẩn', tag: 'HOÀN CÔNG', bullets: ['Số hóa toàn bộ bản vẽ hoàn công CAD/BIM và phiếu nghiệm thu điện tử', 'Lập danh sách Punch List bằng ứng dụng hiện trường xử lý dứt điểm', 'Bàn giao đầy đủ tài liệu hướng dẫn vận hành bảo trì O&M Manual', 'Cam kết bảo hành 24 tháng và hỗ trợ kỹ thuật trực 24/7'], chartTitle: 'TIẾN ĐỘ LẬP HỒ SƠ HOÀN CÔNG (%)', chartBars: [{ label: 'Phần ngầm', val: 100 }, { label: 'Phần thô', val: 98 }, { label: 'Hoàn thiện', val: 76 }, { label: 'M&E', val: 74 }], notes: 'Hồ sơ hoàn công phần thô đã được TVGS ký xác nhận 98%.' },
      { title: '18. Tổng kết & Kiến nghị Phối hợp', subtitle: 'Chất lượng Bền vững — An toàn Tuyệt đối — Bàn giao Đúng hẹn', tag: 'TỔNG KẾT', bullets: ['Đề nghị Chủ đầu tư phê duyệt kịp thời các mẫu vật liệu hoàn thiện sảnh', 'Đề nghị TVGS hỗ trợ nghiệm thu cuốn chiếu theo từng tầng hoàn thiện', 'Cam kết bàn giao công trình đạt chuẩn chất lượng hạng A trước 30/04/2027', 'Ban Chỉ huy Đông Dương Plaza • Hotline kỹ thuật: 0904 686 812'], chartTitle: 'CHỈ SỐ ĐÁNH GIÁ DỰ ÁN TỔNG THỂ (%)', chartBars: [{ label: 'Tiến độ', val: 104 }, { label: 'Chất lượng', val: 98 }, { label: 'An toàn', val: 100 }, { label: 'Hoàn công', val: 92 }], notes: 'Cảm ơn Chủ đầu tư và Tư vấn Giám sát đã đồng hành.' }
    ],
    forms: {
      title: 'Phiếu Kiểm tra An toàn Lao động (HSE) & Yêu cầu Nghiệm thu Nội bộ QA/QC Công trường',
      description: 'Biểu mẫu thực địa dành cho Kỹ sư hiện trường, Cán bộ An toàn HSE và Tổ đội thi công thực hiện kiểm tra đầu ca, báo cáo nguy cơ mất an toàn và đăng ký nghiệm thu công việc xây dựng.',
      responseCount: 186,
      mediaCaption: 'Hình minh họa: Quy trình 4 bước Kiểm tra An toàn & Nghiệm thu chuyển bước thi công',
      flowTitle: 'QUY TRÌNH KIỂM SOÁT CHẤT LƯỢNG QA/QC & NGHIỆM THU CÔNG TRƯỜNG',
      flowSteps: [
        { title: '1. Tự kiểm tra', sub: 'Tổ đội & KS hiện trường' },
        { title: '2. Nghiệm thu NB', sub: 'Ban QA/QC công trường' },
        { title: '3. Mời TVGS', sub: 'Kiểm tra ngoài thực địa' },
        { title: '4. Ký biên bản', sub: 'Cho phép chuyển bước' }
      ],
      pieLabels: ['Đạt chuẩn an toàn 100% (64,5%)', 'Đạt nhưng cần nhắc nhở 5S (22,6%)', 'Cần bổ sung lan can/lưới (9,7%)', 'Tạm dừng khắc phục ngay (3,2%)'],
      barLabels: ['Kiểm tra dây an toàn 2 móc', 'Kiểm tra giàn giáo Ringlock', 'Kiểm tra tủ điện ELCB/nối đất', 'Kiểm tra đường ống & cốp pha'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Khu vực Thi công & Tổ đội',
          desc: 'Xác định chính xác tầng, trục định vị và hạng mục đang kiểm tra.',
          questions: [
            { type: 'radio', title: 'Câu 1. Khu vực công trường thực hiện kiểm tra / nghiệm thu?', required: true, options: ['Tầng hầm B1 – B2 (Hệ thống M&E & Hoàn thiện)', 'Khối đế Tầng 1 – Tầng 5 (Xây trát & Mặt đứng)', 'Khối tháp Tầng 6 – Tầng 12 (Ốp lát & Trần)', 'Khối tháp Tầng 13 – Tầng 18 & Sân mái'] },
            { type: 'media', title: 'Câu 2. Đánh giá việc tuân thủ quy trình 4 bước nghiệm thu chuyển bước thi công trên công trường', required: true, options: ['Tuân thủ đầy đủ, TVGS phối hợp nghiệm thu nhanh', 'Đã kiểm tra nội bộ đầy đủ, đang chờ ký xác nhận hiện trường', 'Cần tăng cường kỹ sư QA/QC trực tiếp theo ca đêm'] },
            { type: 'checkbox', title: 'Câu 3. Những hạng mục nào đang được triển khai đồng thời tại khu vực này?', options: ['Công tác xây trát gạch AAC & đóng lưới thép', 'Lắp đặt vách kính mặt đứng & bơm keo kết cấu', 'Thi công máng cáp điện, ống gió & PCCC', 'Vận chuyển vật tư bằng cần trục tháp / vận thăng', 'Hàn cắt kim loại phát sinh tia lửa điện'] },
            { type: 'text', title: 'Câu 4. Ghi rõ số hiệu Trục / Phòng / Số phiếu yêu cầu nghiệm thu (nếu có)', placeholder: 'Ví dụ: Trục A-D / 1-5 Tầng 12 — Phiếu NT-184...' }
          ]
        },
        {
          title: 'Phần 2/4: Kiểm tra An toàn Lao động & Phòng chống Cháy nổ (HSE)',
          desc: 'Bắt buộc rà soát hàng ngày trước khi cho phép tổ đội làm việc.',
          questions: [
            { type: 'grid', title: 'Câu 5. Bảng kiểm tra điều kiện an toàn tại vị trí thi công', rows: ['Công nhân trang bị đủ mũ, giày, áo phản quang, dây đai 2 móc', 'Lan can bảo vệ biên sàn & che chắn lỗ mở thông tầng', 'Tủ điện thi công có aptomat chống giật ELCB & dây tiếp địa', 'Bình chữa cháy xách tay & giấy phép hàn cắt (nếu phát sinh nhiệt)'], cols: ['Đạt chuẩn', 'Cần nhắc nhở', 'Không đạt (Dừng ngay)', 'Không áp dụng'], required: true },
            { type: 'scale', title: 'Câu 6. Đánh giá mức độ gọn gàng, sạch sẽ và thu gom phế thải (5S) tại mặt bằng tầng?', lowLabel: '1 — Bừa bộn nhiều xà bần', highLabel: '5 — Rất gọn gàng sạch sẽ', required: true },
            { type: 'radio', title: 'Câu 7. Trạng thái kiểm định thẻ an toàn đối với thiết bị nâng (cẩu tháp, vận thăng, sàn treo)?', options: ['Còn hạn kiểm định, đã kiểm tra phanh & cáp sáng nay', 'Đang thực hiện bảo dưỡng định kỳ theo lịch tuần', 'Phát hiện dấu hiệu bất thường cần kỹ thuật kiểm tra'] }
          ]
        },
        {
          title: 'Phần 3/4: Kiểm soát Chất lượng Kỹ thuật (QA/QC)',
          desc: 'Đánh giá thông số kỹ thuật trước khi mời Tư vấn giám sát nghiệm thu.',
          questions: [
            { type: 'scale', title: 'Câu 8. Độ chính xác về kích thước hình học, tim trục và cao độ so với bản vẽ Shopdrawing?', lowLabel: '1 — Cần chỉnh sửa', highLabel: '5 — Chuẩn xác tuyệt đối' },
            { type: 'grid', title: 'Câu 9. Đánh giá hồ sơ và chất lượng thi công hiện trường', rows: ['Chứng chỉ CO/CQ và kết quả thí nghiệm LAS-XD vật tư', 'Bề mặt bê tông, độ phẳng tường trát & mạch gạch', 'Độ kín khít mối nối ống gió, ống cấp nước & PCCC', 'Ảnh chụp lưu trữ khuất lấp trước khi đóng trần/trát'], cols: ['Chưa đủ', 'Đạt cơ bản', 'Đạt chuẩn tốt', 'Xuất sắc'] },
            { type: 'checkbox', title: 'Câu 10. Các lỗi nhỏ phổ biến (nếu phát hiện) cần tổ đội xử lý trong ngày?', options: ['Chưa dọn sạch vữa rơi tại chân tường AAC', 'Thiếu tem đánh dấu vị trí van khóa PCCC', 'Ống luồn dây điện chưa gắn hộp nối bảo vệ', 'Không phát hiện lỗi tồn đọng'] }
          ]
        },
        {
          title: 'Phần 4/4: Yêu cầu Vật tư & Đề xuất Hiện trường',
          desc: 'Tổng hợp nhu cầu vật tư cho ca làm việc tiếp theo và kiến nghị xử lý kỹ thuật.',
          questions: [
            { type: 'radio', title: 'Câu 11. Tình hình đáp ứng vật tư và bản vẽ thiết kế cho 03 ngày thi công tới?', options: ['Đầy đủ 100% vật tư và bản vẽ đã duyệt', 'Đủ vật tư chính, cần bổ sung phụ kiện giá đỡ/coupler', 'Cần làm rõ chi tiết giao cắt M&E với bộ phận Shopdrawing'] },
            { type: 'scale', title: 'Câu 12. Mức độ phối hợp nhịp nhàng giữa các tổ đội kết cấu, hoàn thiện và M&E?', lowLabel: '1 — Chồng chéo mặt bằng', highLabel: '5 — Rất nhịp nhàng' },
            { type: 'checkbox', title: 'Câu 13. Các điều kiện thời tiết / hiện trường ảnh hưởng đến tiến độ ca làm việc hôm nay?', options: ['Bình thường, mặt bằng khô ráo thuận lợi', 'Ảnh hưởng gió lớn — Tạm dừng cẩu tháp trên cao', 'Chờ nghiệm thu cốt thép trước khi bơm bê tông', 'Thiếu điểm đấu nối nguồn điện thi công tạm'] },
            { type: 'grid', title: 'Câu 14. Đánh giá tiến độ hoàn thành so với Đường găng (Critical Path) tuần hiện tại', rows: ['Công tác cốt thép, cốp pha & bê tông dầm sàn', 'Xây trát tường ngăn & chống thấm khu vực ướt', 'Lắp đặt ống chờ M&E, PCCC xuyên sàn'], cols: ['Chậm > 2 ngày', 'Chậm 1 ngày', 'Đúng tiến độ', 'Vượt tiến độ'] },
            { type: 'radio', title: 'Câu 15. Đề xuất kế hoạch tăng ca ban đêm để đảm bảo mốc bàn giao sàn tầng?', options: ['Không cần tăng ca — Thi công theo ca hành chính', 'Cần tăng ca 19:00–22:00 cho tổ hoàn thiện', 'Cần trực đổ bê tông xuyên đêm (đã có giấy phép)'] },
            { type: 'scale', title: 'Câu 16. Mức độ sẵn sàng mặt bằng sạch để bàn giao chuyển bước thi công tiếp theo?', lowLabel: '1 — Chưa sẵn sàng', highLabel: '5 — Đạt chuẩn bàn giao' },
            { type: 'text', title: 'Câu 17. Ghi nhận kiến nghị kỹ thuật (RFI) hoặc vật tư cần cấp gấp trong ngày mai', placeholder: 'Nhập mã vật tư, khối lượng hoặc nội dung RFI...' },
            { type: 'text', title: 'Câu 18. Họ tên Kỹ sư / Cán bộ An toàn thực hiện kiểm tra', placeholder: 'Ví dụ: KS. Nguyễn Văn An — Ban QA/QC...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'TỔ HỢP VĂN PHÒNG & THƯƠNG MẠI ĐÔNG DƯƠNG PLAZA (2 HẦM + 18 TẦNG)',
      drawingName: 'MẶT BẰNG KẾT CẤU & KIẾN TRÚC TẦNG ĐIỂN HÌNH (TRỤC 1–7 / A–E)',
      drawingCode: 'KC-TT12 / REV.04',
      designer: 'KS. TRẦN MINH ĐỨC',
      checker: 'KS. LÊ HOÀNG MINH',
      scale: '1:100',
      rooms: [
        'SẢNH THANG MÁY CHÍNH', 'PHÒNG KỸ THUẬT ĐIỆN LV', 'TRỤC ỐNG GIÓ & PCCC', 'VĂN PHÒNG HẠNG A — KHU ĐÔNG',
        'VĂN PHÒNG HẠNG A — KHU TÂY', 'PHÒNG HỌP HỘI TRƯỜNG', 'KHU VỰC WC NAM / NỮ', 'PHÒNG RÁC & VỆ SINH',
        'LÕI VÁCH CỨNG CẦU THANG', 'BAN CÔNG KỸ THUẬT VRV', 'HÀNH LANG THOÁT HIỂM', 'CẦU THANG BỘ CHỐNG KHÓI'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ CỬA CHỐNG CHÁY & THÉP KẾT CẤU SÀN',
      scheduleRows: [
        ['CD1', 'Cửa thép chống cháy buồng thang EI-90', '1200×2200', '04', 'Sơn tĩnh điện'],
        ['CD2', 'Cửa gỗ chống cháy phòng kỹ thuật EI-60', '900×2200', '06', 'Khóa tay gạt'],
        ['VK1', 'Vách kính mặt đứng Low-E 24mm', 'H=3600mm', '480m²', 'Hệ Semi-Unitized'],
        ['C-1', 'Cột bê tông cốt thép B40', '800×800', '24', 'Thép chủ 16D28'],
        ['D-1', 'Dầm chính khung chịu lực B35', '400×750', '18', 'Đai D10a150'],
        ['S-1', 'Sàn phẳng không dầm dự ứng lực', 'Dày 220mm', '1650m²', 'Bê tông B35']
      ]
    },
    ps: {
      brandBadge: 'ĐÔNG DƯƠNG CONST',
      tagText: 'HỒ SƠ NĂNG LỰC & DỰ ÁN',
      promoBadge: 'TCVN 2026',
      headline: 'ĐÔNG DƯƠNG PLAZA',
      subhead: 'Tổ hợp 2 Tầng hầm + 18 Tầng nổi • 34.800 m² Sàn • Chuẩn Công trình Xanh',
      footerLeft: 'CTCP Xây dựng & Kết cấu Đông Dương',
      footerRight: 'www.dongduongconst.vn',
      gradient: 'linear-gradient(145deg, #1e293b 0%, #334155 55%, #0f172a 100%)',
      accentColor: '#f59e0b',
      heroTitle: 'PHỐI CẢNH MẶT ĐỨNG CÔNG TRÌNH',
      layers: [
        { type: 'group', name: 'Project_Header', expanded: true, children: [
          { id: 'logo', name: 'Logo_DongDuong_Gold', color: '#f59e0b', kind: 'shape' },
          { id: 'badge', name: 'Badge_TCVN_Grade_I', color: '#fbbf24', kind: 'shape' },
          { id: 'tag', name: 'Text_Project_Spec', color: '#e2e8f0', kind: 'text' }
        ]},
        { type: 'group', name: 'Architectural_Titles', expanded: true, children: [
          { id: 'text', name: 'Title_DongDuongPlaza', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subtitle_2Ham_18Tang', color: '#cbd5e1', kind: 'text' },
          { id: 'foot', name: 'Footer_Company_Info', color: '#94a3b8', kind: 'text' }
        ]},
        { type: 'group', name: 'Render_3D_Building', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#d97706,#f59e0b)', isVideoLayer: true },
          { id: 'mockup', name: 'Facade_LowE_Glass_Render', color: '#475569', kind: 'shape' },
          { id: 'sky', name: 'Atmosphere_Light_Beam', color: '#fbbf24', kind: 'shape' },
          { id: 'refl', name: 'Glass_Reflection_Pass', color: '#38bdf8', kind: 'shape' }
        ]},
        { type: 'group', name: 'Blueprint_Background', expanded: true, children: [
          { id: 'shapes', name: 'Technical_Grid_Lines', color: '#f59e0b', kind: 'shape' },
          { id: 'coord', name: 'Axis_Markers_Overlay', color: '#94a3b8', kind: 'shape' },
          { id: 'shadow', name: 'Vignette_Slate_Dark', color: '#0f172a', kind: 'shape' },
          { id: 'bg', name: 'Background_Slate_900', color: 'linear-gradient(135deg,#1e293b,#0f172a)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
