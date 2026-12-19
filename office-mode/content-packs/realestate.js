(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('realestate', {
    id: 'realestate',
    name: 'Bất động sản – Đầu tư – Quản lý dự án',
    orgName: 'TẬP ĐOÀN ĐẦU TƯ & PHÁT TRIỂN BẤT ĐỘNG SẢN AN THỊNH LAND',
    deptName: 'Ban Đầu tư Phát triển Dự án & Kinh doanh Bất động sản',
    docCode: 'Số: 368/BC-ĐTDA',
    docDate: 'TP. Hồ Chí Minh, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bang_hang_va_tien_do_giao_dich_Du_an_T12.xlsx', 'Mo_hinh_dong_tien_kha_thi_NPV_IRR_2027.xlsx', 'Theo_doi_phap_ly_va_tien_do_cap_so_hong.xlsx', 'Tinh_gia_ban_chinh_sach_chiet_khau_Thap_A.xlsx', 'Tong_hop_hoa_hong_san_lien_ket_Q4_2026.xlsx'],
      misa: ['Hach_toan_thu_tien_theo_tien_do_can_ho_131', 'Giai_ngan_chi_phi_giai_phong_mat_bang_242', 'Thanh_toan_hoa_hong_moi_gioi_san_F1_T12', 'Nop_tien_su_dung_dat_va_le_phi_truoc_ba', 'Theo_doi_lai_suat_ho_tro_vay_mua_nha_2026'],
      autocad: ['Tong_mat_bang_quy_hoach_1_500_An_Thinh_City.dwg', 'Mat_bang_phan_lo_biet_thu_va_shophouse_Khu_B.dwg', 'Mat_bang_can_ho_dien_hinh_2PN_3PN_Thap_Ruby.dwg', 'So_do_ha_tang_giao_thong_va_cong_vien_trung_tam.dwg', 'Mat_bang_nha_mau_va_san_giao_dich_B2C.dwg'],
      photoshop: ['Key_Visual_Mo_ban_Phan_khu_Ruby_City_2027.psd', 'Brochure_Mat_bang_Can_ho_Cao_cap_A4.psd', 'Banner_Chinh_sach_Ho_tro_Lai_suat_0_Phan_tram.psd', 'Billboard_Du_an_Khu_Do_thi_Sinh_thai.psd', 'Thiep_Moi_Su_kien_Kickoff_Dai_ly_F1_2027.psd'],
      word: ['Bao_cao_nghien_cuu_kha_thi_du_an_dau_tu_v3.docx', 'Phan_tich_thi_truong_bat_dong_san_khu_vuc_2026.docx', 'Hop_dong_mua_ban_can_ho_hinh_thanh_tuong_lai.docx', 'Ho_so_phap_ly_va_tien_do_chap_thuan_dau_tu.docx', 'Chinh_sach_ban_hang_va_uu_dai_thanh_toan_Q1.docx'],
      powerpoint: ['Bao_cao_Nghien_cuu_Kha_thi_Du_an_Ruby_City.pptx', 'Phan_tich_Thi_truong_BDS_Phia_Nam_2026_2027.pptx', 'Kickoff_Mo_ban_Phan_khu_Moi_San_F1.pptx', 'Review_Tien_do_Phap_ly_va_Dong_tien_Q4.pptx', 'De_xuat_Phuong_an_Huy_dong_Von_Hop_tac.pptx'],
      canva: ['Sales_Kit_Du_an_An_Thinh_Ruby_City_2027', 'Infographic_7_Loi_the_Dau_tu_Ha_tang_Vanh_dai_3', 'Bang_tin_Tien_do_Thi_cong_va_Phap_ly_Thang_12', 'Slide_Training_Chuyen_vien_Tu_van_BDS', 'Poster_Su_kien_Trai_nghiem_Nha_Mau_Cuoi_tuan'],
      gdocs: ['Bao_cao_nghien_cuu_thi_truong_BDS_Q4_2026', 'Quy_trinh_ky_HDMB_va_Ban_giao_Giay_chung_nhan', 'Ghi_chu_lam_viec_Ngan_hang_bao_lanh_du_an', 'Kich_ban_tu_van_khach_hang_dau_tu_Shophouse', 'Tong_hop_kien_nghi_cua_Cu_dan_Giai_doan_1'],
      gsheets: ['Bang_hang_320_Can_ho_Thap_Ruby_A_B_T12', 'Theo_doi_tien_do_thanh_toan_8_dot_khach_hang', 'Phan_tich_gia_ban_doi_thu_canh_tranh_khu_Dong', 'Danh_sach_San_moi_gioi_F1_va_KPI_Booking', 'Dong_tien_du_an_IRR_NPV_theo_quy_2026_2029'],
      gforms: ['Dang_ky_giu_cho_Booking_Phan_khu_Ruby_City', 'Khao_sat_nhu_cau_khach_hang_mua_o_va_dau_tu', 'Dang_ky_tham_quan_nha_mau_va_nhan_bang_gia', 'Phieu_tiep_nhan_yeu_cau_ban_giao_va_cap_so_hong', 'Danh_gia_chat_luong_tu_van_chuyen_vien_BDS']
    },
    doc: {
      headerText: 'BÁO CÁO NGHIÊN CỨU KHẢ THI DỰ ÁN ĐẦU TƯ & PHÂN TÍCH THỊ TRƯỜNG BĐS 2026–2027',
      footerLeft: 'Bảo mật Dự án — Ban Đầu tư & Quản lý Dự án An Thịnh Land (Luật KDBĐS 2023)',
      coverTitle: 'BÁO CÁO NGHIÊN CỨU KHẢ THI DỰ ÁN ĐẦU TƯ\nPHÂN TÍCH THỊ TRƯỜNG & PHÁP LÝ KHU ĐÔ THỊ AN THỊNH RUBY CITY',
      coverSubtitle: 'Quy mô: 18,4 ha • 1.240 Căn hộ & 148 Nhà phố Thương mại • Tổng vốn đầu tư: 3.420 Tỷ VNĐ',
      coverMeta: [
        ['Chủ đầu tư:', 'Tập đoàn Đầu tư & Phát triển Bất động sản An Thịnh Land'],
        ['Vị trí dự án:', 'Mặt tiền Vành đai 3 — Khu Đông TP. Hồ Chí Minh'],
        ['Chỉ tiêu tài chính:', 'IRR dự kiến: 21,4%/năm • NPV dương 684 tỷ đồng (chiết khấu 11%)'],
        ['Giám đốc Dự án:', 'Ông Trần Quốc Khánh — Giám đốc Ban Quản lý Dự án'],
        ['Ngày phát hành:', '17/12/2026 (Hồ sơ rà soát thông qua Hội đồng Đầu tư)']
      ],
      execSummary: [
        'Báo cáo Nghiên cứu Khả thi (Feasibility Study) đánh giá toàn diện tính khả thi về thị trường, quy hoạch kiến trúc, tiến độ pháp lý theo Luật Đất đai 2024 & Luật Kinh doanh Bất động sản 2023, cấu trúc nguồn vốn và hiệu quả tài chính của Dự án Khu đô thị phức hợp An Thịnh Ruby City (giai đoạn II mở rộng quy mô 18,4 ha).',
        'Trong bối cảnh nguồn cung căn hộ có pháp lý hoàn chỉnh tại khu Đông TP.HCM ghi nhận tỷ lệ hấp thụ đạt 78% trong năm 2026 và đường Vành đai 3 bước vào giai đoạn thông xe kỹ thuật, dự án sở hữu lợi thế cạnh tranh vượt trội về vị trí kết nối, giá bán hợp lý 52–58 triệu/m² và đã hoàn thành đóng tiền sử dụng đất giai đoạn I.'
      ],
      chartTitle: 'Biểu đồ Tốc độ Hấp thụ Giỏ hàng & Dòng tiền Bán hàng Dự kiến 2026–2028 (Tỷ VNĐ)',
      chartLabels: ['GĐ1 (2026)', 'GĐ2 (Q2/27)', 'GĐ3 (Q4/27)', 'Bàn giao (28)'],
      chartValues: [540, 820, 1080, 1340],
      chart2Title: 'Cơ cấu Tổng Mức Đầu tư Dự án Ruby City — 3.420 Tỷ VNĐ (%)',
      chart2Labels: ['Chi phí Đất/PL', 'Xây dựng & M&E', 'Hạ tầng Cảnh quan', 'Lãi vay & Tư vấn', 'Bán hàng/DP'],
      chart2Values: [29, 44, 11, 9, 7],
      pages: [
        {
          id: 're-p1', chapter: 'CHƯƠNG 1: TỔNG QUAN THỊ TRƯỜNG BẤT ĐỘNG SẢN KHU VỰC 2026', tocLabel: '1.1. Phân tích cung – cầu, tỷ lệ hấp thụ và xu hướng giá bán',
          heading: '1.1. Phân tích cung – cầu, tỷ lệ hấp thụ và xu hướng giá bán',
          paragraphs: [
            'Báo cáo thị trường Quý IV/2026 khu vực phía Đông TP.HCM và vùng phụ cận ghi nhận sự phục hồi rõ nét của nhu cầu ở thực đối với phân khúc căn hộ trung – cao cấp (giá 45–65 triệu đồng/m²) và nhà phố thương mại nằm gần các trục hạ tầng giao thông lớn như Metro số 1 và Vành đai 3.',
            'Tổng nguồn cung mở bán mới năm 2026 tăng 18% so với năm 2025 nhưng vẫn thấp hơn 35% so với giai đoạn 2018–2019 do yêu cầu siết chặt pháp lý dự án. Tỷ lệ hấp thụ các dự án có giấy phép xây dựng và bảo lãnh ngân hàng đầy đủ đạt 78% ngay trong 02 quý đầu mở bán.'
          ],
          table: {
            headers: ['Dự án so sánh khu Đông', 'Khoảng cách trung tâm', 'Đơn giá (Triệu/m²)', 'Tỷ lệ hấp thụ 2026'],
            rows: [
              ['An Thịnh Ruby City (Mục tiêu)', '22 phút qua Cao tốc / VĐ3', '52 – 58 Tr/m²', 'Mở bán GĐ2 Q1/2027'],
              ['Dự án Đối thủ Lân cận A', '20 phút — Đã cất nóc', '61 – 68 Tr/m²', '82% (Còn căn lớn)'],
              ['Dự án Đối thủ Lân cận B', '28 phút — Sắp bàn giao', '48 – 53 Tr/m²', '76% (Đã bán 2/3 tháp)'],
              ['Dự án Phức hợp Ven sông C', '18 phút — Hạng sang', '75 – 89 Tr/m²', '64% (Kén khách ở thực)']
            ]
          }
        },
        {
          id: 're-p2', tocLabel: '1.2. Đánh giá động lực hạ tầng giao thông & Phân khúc khách hàng',
          heading: '1.2. Đánh giá động lực hạ tầng giao thông & Phân khúc khách hàng',
          paragraphs: [
            'Ba công trình hạ tầng trọng điểm tác động trực tiếp tới biên độ tăng giá tài sản khu vực gồm: Nút giao Vành đai 3 hoàn thành các nhánh kết nối trong năm 2026, tuyến Metro số 1 vận hành ổn định tạo thói quen di chuyển giao thông công cộng và mở rộng tuyến cao tốc kết nối Sân bay Quốc tế Long Thành.',
            'Phân tích tệp người mua thực tế giai đoạn 1 cho thấy 64% là khách hàng mua để ở (gia đình trẻ thu nhập 45–80 triệu/tháng và chuyên gia khu công nghệ cao) và 36% là nhà đầu tư trung – dài hạn tìm kiếm dòng tiền cho thuê 6%–7%/năm.'
          ],
          bullets: [
            'Nhu cầu căn hộ 02 phòng ngủ (65–74 m²) chiếm 58% tổng lượt đặt giữ chỗ trên thị trường.',
            'Khách hàng ưu tiên các khu đô thị có công viên cây xanh, trường học nội khu và phí quản lý hợp lý.',
            'Gói hỗ trợ lãi suất 0% trong 24 tháng giúp giảm đáng kể áp lực dòng tiền giai đoạn đầu của người mua.'
          ]
        },
        {
          id: 're-p3', tocLabel: '1.3. Định vị sản phẩm và Lợi thế cạnh tranh cốt lõi của Dự án',
          heading: '1.3. Định vị sản phẩm và Lợi thế cạnh tranh cốt lõi của Dự án',
          paragraphs: [
            'Dự án An Thịnh Ruby City được định vị là "Khu đô thị Sinh thái Thông minh — Chuẩn sống Xanh cạnh Vành đai 3" với mật độ xây dựng toàn khu chỉ 28,5%, dành tới 4,2 ha cho hồ điều hòa trung tâm, công viên dạo bộ và tổ hợp tiện ích thể thao.',
            'Toàn bộ 100% căn hộ thiết kế có logia phơi đồ riêng, phòng khách và phòng ngủ đều đón gió, ánh sáng tự nhiên cùng hệ thống bàn giao hoàn thiện cơ bản thương hiệu châu Âu.'
          ],
          quote: 'Theo Điều 24 Luật Kinh doanh Bất động sản 2023: Dự án chỉ được mở bán nhà ở hình thành trong tương lai khi đã hoàn thành nghiệm thu phần móng, đóng tiền sử dụng đất và có văn bản thông báo đủ điều kiện của Sở Xây dựng.'
        },
        {
          id: 're-p4', chapter: 'CHƯƠNG 2: QUY HOẠCH KIẾN TRÚC & TIẾN ĐỘ PHÁP LÝ DỰ ÁN', tocLabel: '2.1. Chỉ tiêu quy hoạch kiến trúc 1/500 và Cơ cấu sản phẩm',
          heading: '2.1. Chỉ tiêu quy hoạch kiến trúc 1/500 và Cơ cấu sản phẩm',
          paragraphs: [
            'Đồ án quy hoạch chi tiết tỷ lệ 1/500 đã được UBND Thành phố phê duyệt điều chỉnh tổng thể, phân chia khu đất 18,4 ha thành 03 phân khu chức năng: Phân khu Cao tầng Ruby (04 tháp 28 tầng — 1.240 căn hộ), Phân khu Thấp tầng Shophouse & Biệt thự (148 căn) và Phân khu Tiện ích Giáo dục – Thương mại.',
            'Tổng diện tích sàn thương phẩm (NSA) đạt 122.400 m², đảm bảo tỷ lệ hiệu quả sử dụng đất tối ưu và giữ hành lang cây xanh cách ly tiếng ồn 30m dọc tuyến đường vành đai.'
          ],
          table: {
            headers: ['Loại hình Sản phẩm', 'Số lượng căn', 'Diện tích điển hình', 'Tổng DT Thương phẩm (m²)'],
            rows: [
              ['Căn hộ 1PN+ & 2PN (Tháp Ruby A–D)', '780 căn', '52 – 74 m²', '52.260 m²'],
              ['Căn hộ 3PN & Duplex góc', '460 căn', '88 – 126 m²', '44.620 m²'],
              ['Shophouse thương mại trục chính', '96 căn', '100 – 125 m² đất', '16.320 m²'],
              ['Biệt thự Song lập Ven hồ', '52 căn', '160 – 220 m² đất', '9.200 m²']
            ]
          }
        },
        {
          id: 're-p5', tocLabel: '2.2. Hiện trạng Hồ sơ Pháp lý Dự án & Lộ trình Cấp Sổ hồng',
          heading: '2.2. Hiện trạng Hồ sơ Pháp lý Dự án & Lộ trình Cấp Sổ hồng',
          paragraphs: [
            'Đến thời điểm tháng 12/2026, Dự án đã hoàn tất 07 cột mốc pháp lý quan trọng nhất gồm: Chấp thuận chủ trương đầu tư, Phê duyệt quy hoạch 1/500, Hoàn thành bồi thường giải phóng mặt bằng 100%, Quyết định giao đất, Hoàn thành nghĩa vụ tài chính tiền sử dụng đất GĐ1 và Giấy phép xây dựng hạ tầng kỹ thuật cùng phần ngầm.',
            'Ngân hàng TMCP Ngoại thương (Vietcombank) đã phát hành cam kết bảo lãnh nghĩa vụ tài chính của Chủ đầu tư đối với người mua nhà hình thành trong tương lai theo quy định.'
          ],
          table: {
            headers: ['Hồ sơ Pháp lý Dự án', 'Cơ quan phê duyệt', 'Tình trạng đến 17/12/2026'],
            rows: [
              ['Quyết định Chấp thuận Chủ trương Đầu tư', 'UBND Thành phố', 'Đã cấp — Hiệu lực đầy đủ'],
              ['Phê duyệt Quy hoạch chi tiết 1/500', 'Sở Quy hoạch – Kiến trúc', 'Đã duyệt bản chính thức'],
              ['Hoàn thành nghĩa vụ Tiền sử dụng đất', 'Cục Thuế & Sở TNMT', 'Đã nộp 100% GĐ1 (540 tỷ)'],
              ['Giấy phép Xây dựng Phần ngầm & Tháp A-B', 'Sở Xây dựng', 'Đã cấp GPXD số 142/GPXD'],
              ['Văn bản đủ điều kiện bán nhà tương lai', 'Sở Xây dựng', 'Dự kiến cấp tháng 02/2027']
            ]
          }
        },
        {
          id: 're-p6', tocLabel: '2.3. Kế hoạch bàn giao và cam kết cấp Giấy chứng nhận (Sổ hồng)',
          heading: '2.3. Kế hoạch bàn giao và cam kết cấp Giấy chứng nhận (Sổ hồng)',
          paragraphs: [
            'Ban Pháp chế Dự án thiết lập bộ phận chuyên trách hoàn công và làm thủ tục cấp Giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà ở (Sổ hồng) ngay từ giai đoạn nghiệm thu hoàn thành công trình.',
            'Theo cam kết trong Hợp đồng mua bán (HĐMB), Chủ đầu tư thực hiện nộp hồ sơ đề nghị cấp Sổ hồng cho cư dân trong vòng 50 ngày kể từ ngày bàn giao căn hộ và hoàn thành nghĩa vụ tài chính.'
          ],
          bullets: [
            'Giai đoạn 1 (Đã bàn giao 320 căn): Đã cấp Sổ hồng đạt tỷ lệ 94% tới tháng 12/2026.',
            'Giai đoạn 2 (Tháp Ruby A-B): Đang thi công phần móng hầm, dự kiến cất nóc Q1/2028 và bàn giao Q4/2028.',
            'Phân khu Shophouse thấp tầng: Dự kiến bàn giao hoàn thiện mặt ngoài từ Quý II/2027.'
          ]
        },
        {
          id: 're-p7', chapter: 'CHƯƠNG 3: MÔ HÌNH TÀI CHÍNH KHẢ THI & DÒNG TIỀN DỰ ÁN', tocLabel: '3.1. Tổng mức đầu tư (CAPEX) và Cấu trúc Huy động Vốn',
          heading: '3.1. Tổng mức đầu tư (CAPEX) và Cấu trúc Huy động Vốn',
          hasSecondFigure: true,
          paragraphs: [
            'Tổng mức đầu tư dự kiến của Giai đoạn II là 3.420 tỷ đồng, bao gồm chi phí đất & pháp lý (992 tỷ), chi phí xây dựng kết cấu – M&E (1.505 tỷ), hạ tầng cảnh quan tiện ích (376 tỷ), chi phí lãi vay – quản lý dự án (308 tỷ) và chi phí bán hàng – dự phòng trượt giá (239 tỷ).',
            'Cơ cấu nguồn vốn được cân đối an toàn gồm 30% Vốn chủ sở hữu tự có (1.026 tỷ đồng), 35% Vốn vay tín dụng dự án dài hạn từ liên minh ngân hàng (1.197 tỷ đồng) và 35% Nguồn tiền thu trước theo tiến độ của khách hàng (1.197 tỷ đồng).'
          ],
          table: {
            headers: ['Nguồn vốn Tài trợ Dự án', 'Giá trị (Tỷ VNĐ)', 'Tỷ trọng', 'Chi phí vốn / Điều kiện'],
            rows: [
              ['Vốn chủ sở hữu An Thịnh Land', '1.026', '30,0%', 'Đã giải ngân 640 tỷ vào đất & hạ tầng'],
              ['Tín dụng Dự án (Vietcombank / BIDV)', '1.197', '35,0%', 'Lãi suất ưu đãi 8,4%/năm, ân hạn 24T'],
              ['Dòng tiền khách hàng nộp theo tiến độ', '1.197', '35,0%', 'Thu theo 08 đợt gắn tiến độ xây lắp']
            ]
          }
        },
        {
          id: 're-p8', tocLabel: '3.2. Dự báo Doanh thu, Lợi nhuận và Các Chỉ tiêu NPV, IRR',
          heading: '3.2. Dự báo Doanh thu, Lợi nhuận và Các Chỉ tiêu NPV, IRR',
          paragraphs: [
            'Với đơn giá bán bình quân thận trọng 55 triệu/m² cho khối căn hộ và 95 triệu/m² cho Shophouse thấp tầng, tổng doanh thu thuần toàn dự án ước đạt 5.180 tỷ đồng trong vòng 36 tháng (2027–2029). Lợi nhuận trước thuế dự kiến đạt 1.120 tỷ đồng (biên lợi nhuận ròng trước thuế 21,6%).',
            'Tính toán dòng tiền chiết khấu (DCF) với suất chiết khấu WACC = 11,0%/năm cho kết quả Giá trị hiện tại ròng NPV = +684 tỷ đồng, Tỷ suất hoàn vốn nội bộ dự án IRR = 21,4%/năm và Thời gian hoàn vốn có chiết khấu là 2,7 năm kể từ ngày mở bán chính thức.'
          ],
          bullets: [
            'Điểm hòa vốn bán hàng (Break-even Sales): Chỉ cần tiêu thụ 58% giỏ hàng là đủ trả toàn bộ nợ vay ngân hàng.',
            'Biên độ an toàn dòng tiền duy trì số dư tiền tối thiểu >= 120 tỷ đồng tại mọi quý thi công.',
            'Giá trị tài sản còn lại sau bàn giao (Trung tâm thương mại khối đế) tạo dòng thu cho thuê 38 tỷ/năm.'
          ]
        },
        {
          id: 're-p9', tocLabel: '3.3. Phân tích Độ nhạy (Sensitivity Analysis) khi Chi phí & Tốc độ Bán biến động',
          heading: '3.3. Phân tích Độ nhạy (Sensitivity Analysis) khi Chi phí & Tốc độ Bán biến động',
          paragraphs: [
            'Mô hình tài chính thực hiện kiểm tra độ nhạy hai chiều khi giá bán giảm -5% đến -10% hoặc chi phí vật tư xây dựng tăng +8%. Ngay cả trong kịch bản bất lợi nhất (Giá bán giảm 8% đồng thời Chi phí xây dựng tăng 6%), dự án vẫn duy trì IRR = 15,2%/năm (cao hơn suất chiết khấu 11%) và đảm bảo đầy đủ khả năng trả nợ gốc lãi ngân hàng.',
            'Để khóa chặt rủi ro tăng giá thép/vật liệu, Ban Đầu tư áp dụng hình thức hợp đồng tổng thầu trọn gói (Lump-sum) cho phần kết cấu chính.'
          ],
          table: {
            headers: ['Kịch bản Phân tích Độ nhạy', 'Doanh thu (Tỷ)', 'LNTT (Tỷ)', 'IRR Dự án (%)'],
            rows: [
              ['Kịch bản Tích cực (Giá +5%, Bán nhanh 18T)', '5.439', '1.345', '25,8% / năm'],
              ['Kịch bản Cơ sở (Đơn giá 55 Tr/m²)', '5.180', '1.120', '21,4% / năm'],
              ['Kịch bản Thận trọng (Giá -5%, Chi phí +5%)', '4.921', '786', '16,8% / năm'],
              ['Kịch bản Căng thẳng (Giá -8%, Chi phí +6%)', '4.765', '612', '15,2% / năm']
            ]
          }
        },
        {
          id: 're-p10', chapter: 'CHƯƠNG 4: CHIẾN LƯỢC BÁN HÀNG, BẢNG HÀNG & CHÍNH SÁCH THANH TOÁN', tocLabel: '4.1. Kế hoạch mở bán theo 03 Đợt và Quản lý Giỏ hàng',
          heading: '4.1. Kế hoạch mở bán theo 03 Đợt và Quản lý Giỏ hàng',
          paragraphs: [
            'Giỏ hàng 1.388 sản phẩm được chia làm 03 đợt mở bán chiến lược nhằm tối ưu hóa biên lợi nhuận tăng giá theo tiến độ thi công: Đợt 1 (Quý I/2027) tung 450 căn Tháp Ruby A & 48 Shophouse; Đợt 2 (Quý III/2027) mở bán 460 căn Tháp Ruby B–C và Đợt 3 (Quý I/2028) hoàn tất 330 căn Tháp Ruby D & Biệt thự ven hồ.',
            'Hệ thống 12 sàn giao dịch đại lý chiến lược (F1) đã hoàn tất ký thỏa thuận phân phối độc quyền giỏ hàng và cam kết chỉ tiêu Booking tối thiểu đạt 120% giỏ hàng Đợt 1.'
          ],
          bullets: [
            'Đặt giữ chỗ có hoàn lại (Booking): 50 triệu đồng/căn hộ và 100 triệu đồng/Shophouse.',
            'Áp dụng phần mềm quản lý bảng hàng thời gian thực tránh trùng lặp đặt cọc giữa 12 sàn F1.',
            'Mở cửa khu Nhà mẫu & Sa bàn thực tế ảo 3D tại công trường đón hơn 400 lượt khách tham quan mỗi cuối tuần.'
          ]
        },
        {
          id: 're-p11', tocLabel: '4.2. Chính sách Thanh toán Linh hoạt & Gói Hỗ trợ Lãi suất Ngân hàng',
          heading: '4.2. Chính sách Thanh toán Linh hoạt & Gói Hỗ trợ Lãi suất Ngân hàng',
          paragraphs: [
            'Khách hàng mua nhà được lựa chọn 03 phương thức thanh toán linh hoạt: (1) Thanh toán chuẩn 08 đợt giãn cách 24 tháng (mỗi đợt 5%–10%); (2) Thanh toán nhanh 70% nhận ngay chiết khấu 6,5% vào giá bán; (3) Gói vay ngân hàng 70% giá trị căn hộ được Chủ đầu tư hỗ trợ lãi suất 0% và ân hạn nợ gốc đến khi nhận nhà.',
            'Chính sách này giúp tối đa hóa khả năng tiếp cận của nhóm khách hàng mua ở thực đồng thời đảm bảo nguồn thu đều đặn cho tiến độ xây dựng.'
          ],
          table: {
            headers: ['Tiến độ Thanh toán Chuẩn (08 Đợt)', 'Tỷ lệ thanh toán', 'Thời điểm dự kiến'],
            rows: [
              ['Đợt 1: Ký Hợp đồng Mua bán (Đủ ĐK mở bán)', '15% giá trị (đã gồm cọc)', 'Quý I/2027'],
              ['Đợt 2 – 5: Thi công sàn Tầng 5, 12, 20 & Cất nóc', '40% (10% mỗi đợt)', 'Q2/2027 – Q1/2028'],
              ['Đợt 6: Hoàn thiện mặt ngoài & M&E căn hộ', '15% giá trị HĐMB', 'Quý III/2028'],
              ['Đợt 7: Thông báo bàn giao căn hộ + 2% KPBT', '25% + 2% KPBT', 'Quý IV/2028'],
              ['Đợt 8: Thông báo nhận Giấy chứng nhận (Sổ hồng)', '5% còn lại', 'Quý I/2029']
            ]
          }
        },
        {
          id: 're-p12', tocLabel: '4.3. Chính sách Hoa hồng Đại lý F1 & Kiểm soát Tỷ lệ Hủy cọc',
          heading: '4.3. Chính sách Hoa hồng Đại lý F1 & Kiểm soát Tỷ lệ Hủy cọc',
          paragraphs: [
            'Mức phí môi giới chuẩn áp dụng cho hệ thống đại lý phân phối F1 là 2,5% trên giá trị chưa VAT đối với căn hộ và 3,0% đối với Shophouse/Biệt thự, cộng thêm 0,5% thưởng nóng khi sàn vượt 120% chỉ tiêu quý. Hoa hồng được giải ngân làm 02 đợt (70% ngay khi khách ký HĐMB đóng đủ 15% và 30% khi đóng đủ 30%).',
            'Nhờ quy trình thẩm định hồ sơ tín dụng khách hàng ngay từ bước Booking, tỷ lệ khách hàng không đủ điều kiện vay dẫn đến hủy giao dịch được kiểm soát dưới mức 4%.'
          ],
          quote: 'Mọi thông tin truyền thông về giá bán, tiện ích và tiến độ của chuyên viên môi giới phải khớp 100% với tài liệu Sales Kit chính thức do Chủ đầu tư ban hành.'
        },
        {
          id: 're-p13', chapter: 'CHƯƠNG 5: QUẢN TRỊ RỦI RO DỰ ÁN & LỘ TRÌNH TRIỂN KHAI 2027', tocLabel: '5.1. Ma trận Nhận diện Rủi ro Pháp lý, Thi công & Thanh khoản',
          heading: '5.1. Ma trận Nhận diện Rủi ro Pháp lý, Thi công & Thanh khoản',
          paragraphs: [
            'Ban Quản lý Dự án thiết lập cơ chế theo dõi 04 nhóm rủi ro trọng yếu theo tuần: Rủi ro chậm cấp văn bản đủ điều kiện bán hàng; Rủi ro gián đoạn giải ngân ngân hàng; Rủi ro trượt tiến độ phần hầm/thân và Rủi ro cạnh tranh giảm giá từ dự án lân cận.',
            'Với mỗi rủi ro đều có phương án dự phòng chủ động (Plan B), bao gồm hạn mức dự phòng 180 tỷ đồng từ Tập đoàn mẹ để đảm bảo tiến độ thi công không phụ thuộc hoàn toàn vào tốc độ bán hàng Đợt 1.'
          ],
          bullets: [
            'Rủi ro Pháp lý: Tổ công tác chuyên trách bám sát Sở Xây dựng hoàn tất nghiệm thu móng trước 20/01/2027.',
            'Rủi ro Nhà thầu: Yêu cầu bảo lãnh thực hiện hợp đồng 10% và áp dụng phạt trễ mốc tiến độ 0,1%/ngày.',
            'Rủi ro Thanh khoản: Đa dạng hóa giỏ căn hộ diện tích vừa 55–68 m² dễ giao dịch và cho thuê.'
          ]
        },
        {
          id: 're-p14', tocLabel: '5.2. Kế hoạch Hành động Trọng tâm 06 Tháng Đầu Năm 2027',
          heading: '5.2. Kế hoạch Hành động Trọng tâm 06 Tháng Đầu Năm 2027',
          paragraphs: [
            'Trong 06 tháng đầu năm 2027, Ban Quản lý Dự án tập trung hoàn tất 03 mục tiêu then chốt: Đóng nắp hầm Tháp Ruby A–B và nhận văn bản đủ điều kiện bán hàng trong Quý I; Tổ chức sự kiện Kick-off quy mô 1.500 chuyên viên kinh doanh vào đầu tháng 02/2027; Đạt tỷ lệ ký HĐMB Đợt 1 tối thiểu 85% (380/450 căn hộ) trước ngày 30/06/2027.',
            'Song song, triển khai hạng mục công viên hồ điều hòa trung tâm trước để tạo cảnh quan thực tế nâng cao trải nghiệm khách hàng tham quan dự án.'
          ],
          table: {
            headers: ['Cột mốc Thực thi 2027', 'Thời hạn hoàn thành', 'Đơn vị chủ trì'],
            rows: [
              ['Nghiệm thu đóng nắp hầm B1–B2 Tháp Ruby A–B', '30/01/2027', 'Ban QLDA & Tổng thầu'],
              ['Nhận Văn bản Đủ ĐK bán hàng Sở Xây dựng', '20/02/2027', 'Ban Pháp chế Dự án'],
              ['Sự kiện Kick-off Hệ thống Sàn F1 & Mở bán Đợt 1', '08/03/2027', 'Khối Kinh doanh BĐS'],
              ['Ký HĐMB đạt >= 380 căn hộ & 35 Shophouse', '30/06/2027', 'Khối KD & 12 Sàn F1']
            ]
          }
        },
        {
          id: 're-p15', chapter: 'PHỤ LỤC BẢNG GIÁ THAM CHIẾU & PHÊ DUYỆT ĐẦU TƯ', tocLabel: 'Phụ lục 1: Khung Giá bán Tham chiếu theo Tầng & Loại Căn hộ Tháp Ruby A',
          heading: 'Phụ lục 1: Khung Giá bán Tham chiếu theo Tầng & Loại Căn hộ Tháp Ruby A',
          paragraphs: [
            'Khung giá dự kiến dưới đây chưa bao gồm thuế GTGT và Kinh phí bảo trì 2%, áp dụng hệ số tầng (tầng trung 8–18 có hệ số 1,03; view hồ điều hòa cộng 4%) để xây dựng bảng hàng mở bán Đợt 1.'
          ],
          table: {
            headers: ['Loại sản phẩm', 'Diện tích tim tường', 'Đơn giá TB (Triệu/m²)', 'Tổng giá dự kiến (Tỷ ₫)'],
            rows: [
              ['Căn hộ 1PN+ (Ruby A)', '52,4 m²', '52,5', '2,75 tỷ đồng'],
              ['Căn hộ 2PN – 2WC Chuẩn', '68,8 m²', '54,8', '3,77 tỷ đồng'],
              ['Căn hộ 3PN Góc View Hồ', '96,5 m²', '58,2', '5,62 tỷ đồng'],
              ['Shophouse Trục Đại lộ 30m', '110,0 m² đất', '95,0', '10,45 tỷ đồng']
            ]
          }
        },
        {
          id: 're-p16', tocLabel: 'Căn cứ pháp lý Dự án và Xác nhận Hội đồng Đầu tư',
          heading: 'Danh mục Căn cứ Pháp lý và Xác nhận Hội đồng Đầu tư',
          paragraphs: [
            'Báo cáo Nghiên cứu Khả thi Dự án An Thịnh Ruby City (Giai đoạn II) được lập trên cơ sở số liệu khảo sát thị trường thực tế và khung quy định pháp luật về đầu tư, đất đai và kinh doanh bất động sản hiện hành.'
          ],
          bullets: [
            'Luật Đất đai số 31/2024/QH15 và các Nghị định hướng dẫn thi hành.',
            'Luật Kinh doanh Bất động sản số 29/2023/QH15 và Luật Nhà ở số 27/2023/QH15.',
            'Quy chuẩn kỹ thuật quốc gia về Quy hoạch xây dựng QCVN 01:2021/BXD.',
            'Hồ sơ thẩm định tài chính và Cam kết tài trợ tín dụng dự án của Ngân hàng Vietcombank.'
          ],
          table: {
            headers: ['Giám đốc QLDA', 'Giám đốc Kinh doanh BĐS', 'Giám đốc Tài chính', 'Chủ tịch HĐ Đầu tư'],
            rows: [
              ['(Đã kiểm tra tiến độ)', '(Đã thẩm định giá bán)', '(Đã duyệt dòng tiền IRR)', '(Ký duyệt triển khai)'],
              ['Trần Quốc Khánh', 'Nguyễn Minh Thảo', 'Lê Hoàng Phương', 'Đỗ Thành Đạt']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Giá trị Giao dịch Mở bán & Thu tiền Theo Tiến độ 2026 (Tỷ VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [110, 128, 145, 168, 192, 218],
        s2: [72, 84, 96, 108, 122, 138],
        s1Name: 'Doanh số ký HĐMB',
        s2Name: 'Thực thu tiền mặt'
      },
      tabs: [
        {
          name: 'Bang_hang_Ruby_A',
          title: 'BẢNG HÀNG CHI TIẾT & THEO DÕI GIAO DỊCH 320 CĂN HỘ THÁP RUBY A – AN THỊNH CITY',
          subtitle: 'Ban Kinh doanh Bất động sản • Diện tích, đơn giá tim tường, chính sách chiết khấu và trạng thái giữ chỗ/HĐMB',
          headers: ['Ngày GD', 'Mã Căn', 'Tầng / Hướng / Sàn F1', 'Loại căn hộ & Đặc điểm', 'DT (m²)', 'Đơn giá/m²', 'Giá trị HĐ', 'Đã thu Đ1', 'Còn lại', 'Trạng thái'],
          codePrefix: 'RB-A',
          rowCount: 320,
          entities: [
            'Sàn F1 Đất Xanh Miền Nam', 'Sàn F1 CenLand Sài Gòn', 'Sàn F1 DKRA Vietnam',
            'Sàn F1 Era Realty', 'Sàn F1 Khải Hoàn Land', 'Sàn F1 An Thịnh Direct',
            'Sàn F1 Rever Luxury', 'Sàn F1 Phú Đông Real Estate'
          ],
          items: [
            { name: 'Căn hộ 1PN+ — View Công viên Nội khu (Ban công Đông Nam)', unit: 'm²', basePrice: 52500000, costRate: 0.15 },
            { name: 'Căn hộ 2PN 2WC — Căn tiêu chuẩn View Thành phố', unit: 'm²', basePrice: 54800000, costRate: 0.25 },
            { name: 'Căn hộ 2PN+ — Góc thoáng View Hồ Điều hòa 4,2 ha', unit: 'm²', basePrice: 56900000, costRate: 0.30 },
            { name: 'Căn hộ 3PN Góc — Hai mặt thoáng View Sông & Công viên', unit: 'm²', basePrice: 58400000, costRate: 0.30 },
            { name: 'Shophouse Khối đế — Mặt tiền Đại lộ Vành đai 3', unit: 'm²', basePrice: 92000000, costRate: 0.35 },
            { name: 'Duplex Thông tầng — Tầng 27–28 Penthouse View Toàn cảnh', unit: 'm²', basePrice: 68500000, costRate: 0.30 }
          ],
          statuses: ['Đã ký HĐMB', 'Đã đặt cọc 50Tr', 'Booking Ưu tiên', 'Đang làm HS vay', 'Giỏ hàng mở']
        },
        {
          name: 'Tien_do_Thu_tien',
          title: 'THEO DÕI TIẾN ĐỘ THANH TOÁN 08 ĐỢT THEO HỢP ĐỒNG MUA BÁN (280 CĂN GĐ1–GĐ2)',
          subtitle: 'Kiểm soát công nợ khách hàng, giải ngân ngân hàng hỗ trợ lãi suất 0% và phạt chậm trả',
          headers: ['Ngày đến hạn', 'Số HĐMB', 'Khách hàng sở hữu', 'Đợt thanh toán & Mã căn', 'Đợt số', 'Giá trị căn', 'Số phải thu', 'Đã thanh toán', 'Còn nợ', 'Trạng thái'],
          codePrefix: 'HDMB-',
          rowCount: 280,
          entities: [
            'Ông Nguyễn Hoàng Anh', 'Bà Trần Thị Minh Châu', 'Ông Lê Quốc Việt', 'Bà Phạm Ngọc Bích',
            'Ông Võ Tuấn Kiệt', 'Bà Đặng Thị Thu Hà', 'Ông Bùi Văn Sơn', 'Bà Hoàng Mai Lan',
            'Ông Đỗ Minh Quang', 'Bà Ngô Phương Thảo', 'Công ty CP Đầu tư Hưng Gia', 'Ông Phan Tấn Lộc'
          ],
          items: [
            { name: 'Thanh toán Đợt 1 (15%) ký Hợp đồng Mua bán chính thức', unit: 'Đợt', basePrice: 485000000, costRate: 0.96 },
            { name: 'Thanh toán Đợt 2–4 (10%) theo tiến độ thi công tầng 12', unit: 'Đợt', basePrice: 360000000, costRate: 0.92 },
            { name: 'Giải ngân Ngân hàng Vietcombank (70% — Gói HTLS 0%)', unit: 'Đợt', basePrice: 1850000000, costRate: 0.98 },
            { name: 'Thanh toán Đợt 7 bàn giao căn hộ & 2% Kinh phí bảo trì', unit: 'Đợt', basePrice: 720000000, costRate: 0.95 }
          ],
          statuses: ['Đã thu đủ', 'Ngân hàng giải ngân', 'Đến hạn T12', 'Đã xuất HĐĐT', 'Sẵn sàng Sổ hồng']
        },
        {
          name: 'Phap_ly_Giai_ngan',
          title: 'BẢNG TỔNG HỢP CHI PHÍ ĐẦU TƯ, PHÁP LÝ & HOA HỒNG ĐẠI LÝ (260 BÚT TOÁN)',
          subtitle: 'Kiểm soát giải ngân theo dự toán CAPEX 3.420 tỷ đồng',
          headers: ['Ngày chi', 'Mã CP', 'Đơn vị thụ hưởng / Đối tác', 'Hạng mục đầu tư dự án', 'SL', 'Đơn giá', 'Dự toán', 'Đã giải ngân', 'Còn lại', 'Trạng thái'],
          codePrefix: 'DA26-',
          rowCount: 260,
          entities: [
            'Tổng thầu Xây dựng Coteccons', 'Sở Tài nguyên & Môi trường', 'Sở Quy hoạch Kiến trúc',
            'Tư vấn Thiết kế Ong & Ong', 'Sàn Phân phối Đất Xanh', 'Sàn Phân phối CenLand',
            'Ngân hàng Bảo lãnh Vietcombank', 'Đơn vị Quản lý Vận hành Savills'
          ],
          items: [
            { name: 'Thanh toán khối lượng thi công hạ tầng & phần ngầm hầm', unit: 'Đợt', basePrice: 95000000, costRate: 0.88 },
            { name: 'Chi trả phí môi giới Đợt 1 (70% hoa hồng) cho sàn F1', unit: 'Đợt', basePrice: 64000000, costRate: 0.95 },
            { name: 'Chi phí tư vấn thiết kế kiến trúc cảnh quan & nhà mẫu', unit: 'Đợt', basePrice: 42000000, costRate: 0.90 },
            { name: 'Nộp lệ phí thẩm định quy hoạch, PCCC & cấp Giấy chứng nhận', unit: 'Hồ sơ', basePrice: 28000000, costRate: 0.98 }
          ],
          statuses: ['Đã giải ngân', 'Đúng dự toán', 'Chờ nghiệm thu', 'Hồ sơ hợp lệ', 'Đã hạch toán']
        },
        {
          name: 'Mo_hinh_IRR_NPV',
          title: 'DÒNG TIỀN DỰ ÁN THEO QUÝ (2026–2029) & PHÂN TÍCH CHỈ SỐ IRR / NPV',
          subtitle: 'Tổng hợp dòng tiền vào/ra phục vụ báo cáo Hội đồng Đầu tư và Ngân hàng tài trợ',
          headers: ['Kỳ Quý', 'Mã kỳ', 'Phân khu dự án', 'Hạng mục Dòng tiền ròng', 'Hệ số', 'Kế hoạch', 'Dòng tiền vào', 'Dòng tiền ra', 'Dòng tiền ròng', 'Đánh giá'],
          codePrefix: 'DCF-',
          rowCount: 60,
          entities: ['Tháp Ruby A', 'Tháp Ruby B–C', 'Tháp Ruby D', 'Shophouse Đại lộ', 'Biệt thự Ven hồ'],
          items: [
            { name: 'Dòng tiền thu bán hàng căn hộ & Shophouse theo tiến độ', unit: 'Quý', basePrice: 180000000, costRate: 0.68 },
            { name: 'Giải ngân vốn vay tín dụng đối ứng thi công phần thân', unit: 'Quý', basePrice: 140000000, costRate: 0.74 },
            { name: 'Thu hoàn vốn & lợi nhuận giai đoạn bàn giao căn hộ', unit: 'Quý', basePrice: 240000000, costRate: 0.62 }
          ],
          statuses: ['IRR = 21,4%', 'NPV Dương', 'Dư tiền an toàn', 'Đạt chuẩn Ngân hàng', 'Khả thi cao']
        }
      ]
    },
    misa: {
      company: 'TẬP ĐOÀN ĐẦU TƯ & PHÁT TRIỂN BẤT ĐỘNG SẢN AN THỊNH LAND',
      branch: 'THEO DÕI CÔNG NỢ KHÁCH HÀNG MUA NHÀ, CHI PHÍ DỰ ÁN & HOA HỒNG SÀN',
      mst: '0308472915',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '284.600', cash: '3.200', bank: '281.400', receivable: '412.500', payable: '196.800',
        rev: '218.400', cost: '148.200', profit: '70.200', stock: '1.124.000',
        arTotal: '412.500', arOverdue: '16.400', arInTerm: '396.100', arPct: 4,
        apTotal: '196.800', apOverdue: '4.500', apInTerm: '192.300', apPct: 2,
        yearRev: '1.482.000', yearCost: '1.084.000', yearProfit: '398.000'
      },
      partners: [
        'Tổng thầu Xây dựng Coteccons', 'Ngân hàng TMCP Ngoại thương Vietcombank', 'Sở Tài nguyên & Môi trường TP.HCM',
        'Sàn Giao dịch Đất Xanh Miền Nam', 'Sàn Giao dịch CenLand Sài Gòn', 'Sàn Giao dịch DKRA Vietnam',
        'Công ty Tư vấn Thiết kế Ong & Ong', 'Savills Việt Nam (Quản lý Vận hành)', 'Công ty Thẩm định giá Hoàng Quân',
        'Khách hàng mua căn hộ Tháp Ruby A', 'Khách hàng mua Shophouse Khu B', 'Cục Thuế TP. Hồ Chí Minh'
      ],
      descriptions: [
        { desc: 'Thu tiền đặt cọc giữ chỗ & thanh toán Đợt 1 HĐMB căn hộ', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Ngân hàng giải ngân gói vay mua nhà hỗ trợ lãi suất 0%', debit: '1121', credit: '131', prefix: 'GN' },
        { desc: 'Tập hợp chi phí đầu tư xây dựng phần ngầm & hạ tầng (TK 154)', debit: '154', credit: '331', prefix: 'DA' },
        { desc: 'Thanh toán hoa hồng môi giới Đợt 1 cho Sàn phân phối F1', debit: '6417', credit: '1121', prefix: 'HH' },
        { desc: 'Ghi nhận doanh thu bàn giao căn hộ & xuất hóa đơn ĐT', debit: '131', credit: '5117', prefix: 'BG' },
        { desc: 'Thu 2% Kinh phí bảo trì chung cư chuyển tài khoản riêng', debit: '1121', credit: '3388', prefix: 'KPBT' },
        { desc: 'Thanh toán lãi vay tín dụng dự án & phí bảo lãnh ngân hàng', debit: '154', credit: '1121', prefix: 'LV' },
        { desc: 'Nộp tiền sử dụng đất bổ sung và lệ phí cấp Sổ hồng cư dân', debit: '154', credit: '1121', prefix: 'SDD' }
      ],
      inventoryItems: [
        { name: 'Quỹ căn hộ 2PN Tháp Ruby A (Đang mở bán)', qty: '142,00', val: '535.340', color: '#0068b7' },
        { name: 'Quỹ căn hộ 3PN Góc View Hồ (Ruby B)', qty: '68,00', val: '382.160', color: '#14b8a6' },
        { name: 'Quỹ Shophouse Đại lộ Vành đai 3', qty: '18,00', val: '188.100', color: '#f97316' },
        { name: 'Căn hộ Biệt thự Song lập Ven hồ (GĐ2)', qty: '06,00', val: '94.200', color: '#38bdf8' },
        { name: 'Chi phí dở dang hạ tầng cảnh quan 18,4 ha', qty: '1,00', val: '184.500', color: '#8b5cf6' },
        { name: 'Tài sản thiết bị Nhà mẫu & Sa bàn 3D', qty: '1,00', val: '18.400', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'NGHIÊN CỨU KHẢ THI & MỞ BÁN AN THỊNH RUBY CITY', subtitle: 'Tập đoàn An Thịnh Land • Quy mô 18,4 ha • Khu Đông TP.HCM (12/2026)', tag: 'TRANG BÌA', bullets: ['1.240 Căn hộ cao cấp + 148 Shophouse & Biệt thự ven hồ', 'Tổng mức đầu tư: 3.420 tỷ • Doanh thu dự kiến: 5.180 tỷ đồng', 'Hiệu quả tài chính: IRR = 21,4%/năm • NPV = +684 tỷ đồng', 'Đã đóng 100% tiền sử dụng đất GĐ1 & cấp GPXD phần ngầm'], chartTitle: 'DOANH THU BÁN HÀNG DỰ KIẾN 2026–2028 (TỶ ₫)', chartBars: [{ label: 'GĐ1 2026', val: 40 }, { label: 'GĐ2 Q2/27', val: 62 }, { label: 'GĐ3 Q4/27', val: 81 }, { label: '2028', val: 100 }], notes: 'Hồ sơ trình Hội đồng Đầu tư và giới thiệu Hệ thống Sàn F1.' },
      { title: '2. Nội dung Thuyết minh Dự án', subtitle: 'Từ Phân tích Thị trường, Pháp lý đến Dòng tiền và Chiến lược Bán hàng', tag: 'MỤC LỤC', bullets: ['1. Bức tranh thị trường BĐS Khu Đông 2026 & Lợi thế hạ tầng VĐ3', '2. Quy hoạch 1/500, Cơ cấu 1.388 sản phẩm & Thiết kế sinh thái', '3. Tiến độ hồ sơ pháp lý & Cam kết bảo lãnh ngân hàng Vietcombank', '4. Mô hình tài chính IRR 21,4% & Kế hoạch mở bán 3 đợt 2027'], chartTitle: 'MỨC ĐỘ HOÀN THIỆN CÁC TRỤ CỘT DỰ ÁN (%)', chartBars: [{ label: 'Thị trường', val: 95 }, { label: 'Pháp lý', val: 96 }, { label: 'Tài chính', val: 100 }, { label: 'Sàn F1', val: 92 }], notes: 'Dự án hội tụ đầy đủ yếu tố pháp lý sạch và giá bán cạnh tranh.' },
      { title: '3. Tổng quan Thị trường BĐS Khu Đông TP.HCM 2026', subtitle: 'Tỷ lệ hấp thụ đạt 78% tại các dự án có pháp lý chuẩn & giá hợp lý', tag: 'THỊ TRƯỜNG', bullets: ['Nguồn cung căn hộ pháp lý chuẩn vẫn khan hiếm (-35% so với 2019)', 'Nhu cầu ở thực chiếm 64% tập trung phân khúc 45–65 triệu/m²', 'Các dự án cận kề trục Vành đai 3 & Metro số 1 giữ thanh khoản cao nhất', 'Lãi suất vay mua nhà ổn định tạo tâm lý tự tin quay lại thị trường'], chartTitle: 'SO SÁNH ĐƠN GIÁ CÁC DỰ ÁN KHU ĐÔNG (TRIỆU/M²)', chartBars: [{ label: 'Đối thủ B', val: 62 }, { label: 'Ruby City', val: 68 }, { label: 'Đối thủ A', val: 80 }, { label: 'Hạng sang C', val: 100 }], notes: 'Đơn giá 52–58 triệu/m² của Ruby City cực kỳ cạnh tranh.' },
      { title: '4. Động lực Hạ tầng Chiến lược & Kết nối Vùng', subtitle: 'Nút giao Vành đai 3 + Metro số 1 + Cao tốc Sân bay Long Thành', tag: 'HẠ TẦNG', bullets: ['Tọa lạc mặt tiền đường kết nối trực tiếp Nút giao Vành đai 3', '22 phút di chuyển vào Trung tâm Quận 1 và 15 phút tới Khu CNC', 'Hưởng lợi trực tiếp từ làn sóng dịch chuyển chuyên gia & kỹ sư', 'Hệ sinh thái tiện ích sẵn có: Đại học Quốc gia, Bệnh viện quốc tế'], chartTitle: 'CHỈ SỐ KẾT NỐI TIỆN ÍCH TRONG BÁN KÍNH 15 PHÚT', chartBars: [{ label: 'Cao tốc/VĐ3', val: 100 }, { label: 'Metro/Bus', val: 88 }, { label: 'Trường/BV', val: 92 }, { label: 'TTTM', val: 85 }], notes: 'Vị trí kết nối liên vùng là điểm bán hàng mạnh nhất của dự án.' },
      { title: '5. Quy hoạch 1/500 & Định vị Chuẩn sống Xanh (28,5% Mật độ)', subtitle: 'Dành 4,2 ha cho Hồ điều hòa trung tâm, Công viên & Trường học', tag: 'QUY HOẠCH', bullets: ['Tổng diện tích 18,4 ha: 04 Tháp 28 tầng + 148 Nhà phố/Biệt thự', 'Mật độ xây dựng toàn khu chỉ 28,5% — 71,5% cảnh quan & giao thông', 'Hành lang xanh cách âm 30m dọc trục Vành đai đảm bảo yên tĩnh', '100% căn hộ có logia riêng, 2 mặt thoáng đón gió và nắng tự nhiên'], chartTitle: 'CƠ CẤU SỬ DỤNG ĐẤT KHU ĐÔ THỊ 18,4 HA (%)', chartBars: [{ label: 'Cây xanh/Hồ', val: 100 }, { label: 'Đất ở CT/TT', val: 76 }, { label: 'Giao thông', val: 64 }, { label: 'Giáo dục/TM', val: 38 }], notes: 'Mật độ xanh vượt chuẩn khu đô thị sinh thái hiện đại.' },
      { title: '6. Cơ cấu 1.388 Sản phẩm — Tối ưu Thanh khoản Thị trường', subtitle: '58% Giỏ hàng là Căn hộ 2PN diện tích vàng 65–74 m²', tag: 'SẢN PHẨM', bullets: ['780 Căn hộ 1PN+ & 2PN (52–74 m²): Vừa túi tiền gia đình trẻ', '460 Căn hộ 3PN & Duplex góc (88–126 m²): Phục vụ gia đình đa thế hệ', '96 Shophouse thương mại trục 30m: Vừa ở vừa kinh doanh/cho thuê', '52 Biệt thự Song lập ven hồ (160–220 m²): Sản phẩm giới hạn cao cấp'], chartTitle: 'PHÂN BỔ 1.388 CĂN THEO LOẠI HÌNH', chartBars: [{ label: '1PN+/2PN', val: 100 }, { label: '3PN/Duplex', val: 59 }, { label: 'Shophouse', val: 18 }, { label: 'Biệt thự', val: 10 }], notes: 'Tỷ trọng căn hộ 2PN cao giúp đảm bảo tốc độ bán hàng nhanh.' },
      { title: '7. Tiến độ Pháp lý Minh bạch — Đóng 100% Tiền Sử dụng Đất GĐ1', subtitle: '05 Văn bản Pháp lý Lõi đã hoàn tất — Sẵn sàng mở bán Q1/2027', tag: 'PHÁP LÝ', bullets: ['Đã có Chủ trương Đầu tư & Phê duyệt Quy hoạch chi tiết 1/500', 'Hoàn thành 100% giải phóng mặt bằng sạch không còn tranh chấp đất', 'Đã nộp 540 tỷ tiền sử dụng đất GĐ1 & được cấp GPXD số 142/GPXD', 'Dự kiến nhận Văn bản đủ điều kiện bán nhà tương lai vào 20/02/2027'], chartTitle: 'HOÀN THÀNH CÁC MỐC PHÁP LÝ LÕI (%)', chartBars: [{ label: '1/500 & GPMB', val: 100 }, { label: 'Tiền SDĐ GĐ1', val: 100 }, { label: 'GPXD Hầm', val: 100 }, { label: 'Đủ ĐK Bán', val: 85 }], notes: 'Pháp lý sạch là cam kết lớn nhất với khách hàng và ngân hàng.' },
      { title: '8. Bảo lãnh Ngân hàng & Lộ trình Cấp Sổ hồng (50 Ngày)', subtitle: 'Vietcombank phát hành cam kết bảo lãnh theo Luật KDBĐS 2023', tag: 'BẢO LÃNH', bullets: ['GĐ1 đã bàn giao 320 căn với tỷ lệ cấp Sổ hồng đạt 94% tới T12/2026', 'Vietcombank bảo lãnh nghĩa vụ tài chính của Chủ đầu tư với người mua', 'Quy trình nộp hồ sơ cấp Sổ hồng trong vòng 50 ngày sau khi bàn giao', 'Khách hàng giữ lại 5% cuối cùng đến khi có thông báo nhận Sổ hồng'], chartTitle: 'TỶ LỆ CẤP SỔ HỒNG CƯ DÂN GIAI ĐOẠN 1 (%)', chartBars: [{ label: 'Đã nộp HS', val: 100 }, { label: 'Đã có sổ', val: 94 }, { label: 'Đang ký', val: 6 }, { label: 'Trễ hạn', val: 0 }], notes: 'Uy tín bàn giao sổ đúng hạn từ GĐ1 tạo niềm tin cho GĐ2.' },
      { title: '9. Tổng Mức Đầu tư 3.420 Tỷ & Cấu trúc Nguồn Vốn 30–35–35', subtitle: 'Vốn tự có 1.026 tỷ + Tín dụng Liên minh NH 1.197 tỷ + KH 1.197 tỷ', tag: 'NGUỒN VỐN', bullets: ['Chi phí Đất & Pháp lý: 992 tỷ (29%) — Chi phí Xây lắp M&E: 1.505 tỷ (44%)', 'Hạ tầng Cảnh quan: 376 tỷ (11%) — Lãi vay/TV: 308 tỷ — BH/DP: 239 tỷ', 'Vốn chủ sở hữu 30% đã giải ngân trước 640 tỷ vào quỹ đất sạch', 'Liên minh Vietcombank/BIDV cấp tín dụng lãi suất ưu đãi 8,4%/năm'], chartTitle: 'CƠ CẤU TỔNG MỨC ĐẦU TƯ 3.420 TỶ (%)', chartBars: [{ label: 'Xây dựng', val: 100 }, { label: 'Đất/Pháp lý', val: 66 }, { label: 'Cảnh quan', val: 25 }, { label: 'Vốn/BH/DP', val: 36 }], notes: 'Tỷ lệ đòn bẩy vay ngân hàng tối đa 35% giữ an toàn tài chính cao.' },
      { title: '10. Chỉ số Hiệu quả Tài chính Khả thi (IRR 21,4% — NPV +684 Tỷ)', subtitle: 'Doanh thu thuần 5.180 tỷ • LNTT 1.120 tỷ • Hoàn vốn 2,7 năm', tag: 'HIỆU QUẢ DCF', bullets: ['Đơn giá bán cơ sở: Căn hộ 55 Tr/m² & Shophouse 95 Tr/m²', 'Biên lợi nhuận trước thuế đạt 21,6% — Điểm hòa vốn bán hàng chỉ 58%', 'NPV đạt +684 tỷ đồng (tại WACC 11%/năm) — IRR dự án 21,4%/năm', 'Khối đế thương mại giữ lại tạo dòng thu cho thuê ổn định 38 tỷ/năm'], chartTitle: 'LỢI NHUẬN & DÒNG TIỀN RÒNG THEO NĂM (TỶ)', chartBars: [{ label: '2026', val: 22 }, { label: '2027', val: 58 }, { label: '2028', val: 100 }, { label: '2029', val: 64 }], notes: 'Đạt điểm đỉnh ghi nhận doanh thu bàn giao vào năm 2028.' },
      { title: '11. Phân tích Độ nhạy Biến động Thị trường & Giá Vật tư', subtitle: 'Vẫn đạt IRR 15,2% trong kịch bản căng thẳng (Giá -8% & Chi phí +6%)', tag: 'ĐỘ NHẠY', bullets: ['Kịch bản Tích cực (+5% giá, bán 18 tháng): LNTT 1.345 tỷ — IRR 25,8%', 'Kịch bản Cơ sở (Giá 55 Tr/m²): LNTT 1.120 tỷ — IRR 21,4%', 'Kịch bản Thận trọng (-5% giá, +5% chi phí): LNTT 786 tỷ — IRR 16,8%', 'Khóa chặt trượt giá vật liệu bằng Hợp đồng tổng thầu trọn gói Lump-sum'], chartTitle: 'SO SÁNH IRR QUA 04 KỊCH BẢN (%/NĂM)', chartBars: [{ label: 'Tích cực', val: 100 }, { label: 'Cơ sở', val: 83 }, { label: 'Thận trọng', val: 65 }, { label: 'Căng thẳng', val: 59 }], notes: 'Dự án có biên an toàn cao trước biến động vĩ mô.' },
      { title: '12. Chiến lược Mở bán 03 Đợt & Mạng lưới 12 Sàn Đại lý F1', subtitle: 'Khởi động Đợt 1 (450 Căn + 48 Shophouse) vào Tháng 03/2027', tag: 'MỞ BÁN', bullets: ['Đợt 1 (Q1/2027): 450 căn Ruby A & 48 Shophouse tạo sức hút thị trường', 'Đợt 2 (Q3/2027): 460 căn Ruby B–C nâng giá bán +4% theo tiến độ tầng', 'Đợt 3 (Q1/2028): 330 căn Ruby D & Biệt thự ven hồ chốt biên lợi nhuận', '12 Sàn F1 chiến lược đã cam kết chỉ tiêu Booking 120% giỏ Đợt 1'], chartTitle: 'SẢN LƯỢNG BÁN HÀNG MỤC TIÊU QUA 3 ĐỢT (CĂN)', chartBars: [{ label: 'Đợt 1 (498)', val: 100 }, { label: 'Đợt 2 (460)', val: 92 }, { label: 'Đợt 3 (382)', val: 77 }, { label: 'Còn lại (48)', val: 10 }], notes: 'Áp dụng phần mềm Booking thời gian thực tránh trùng cọc.' },
      { title: '13. Chính sách Thanh toán & Hỗ trợ Lãi suất 0% (24 Tháng)', subtitle: '03 Gói lựa chọn linh hoạt cho Khách ở thực & Nhà đầu tư', tag: 'CHÍNH SÁCH', bullets: ['Gói 1 (Chuẩn): Đóng 08 đợt giãn cách 24 tháng (15% ký HĐMB)', 'Gói 2 (Thanh toán nhanh 70%): Chiết khấu thẳng 6,5% vào giá hợp đồng', 'Gói 3 (Vay Ngân hàng 70%): Hỗ trợ lãi suất 0% & ân hạn gốc 24 tháng', 'Ưu đãi khách hàng thân thiết GĐ1 & cư dân giới thiệu thêm 1,5%'], chartTitle: 'DỰ BÁO TỶ LỆ CHỌN CÁC GÓI THANH TOÁN (%)', chartBars: [{ label: 'Vay HTLS 0%', val: 100 }, { label: 'Chuẩn 8 đợt', val: 64 }, { label: 'Nhanh 70%', val: 38 }, { label: 'Khác', val: 12 }], notes: 'Gói HTLS 0% giải quyết bài toán vốn ban đầu cho gia đình trẻ.' },
      { title: '14. Khung Giá bán Tham chiếu & Chính sách Hoa hồng Sàn F1', subtitle: 'Căn hộ từ 2,75 tỷ (1PN+) • 3,77 tỷ (2PN) • Hoa hồng 2,5%–3,0%', tag: 'BẢNG GIÁ', bullets: ['Căn 1PN+ (52,4 m²): ~2,75 tỷ đồng — Phù hợp đầu tư cho thuê', 'Căn 2PN 2WC (68,8 m²): ~3,77 tỷ đồng — Sản phẩm chủ lực ở thực', 'Căn 3PN Góc (96,5 m²): ~5,62 tỷ đồng — Hai mặt thoáng view hồ', 'Phí môi giới F1: 2,5% (Căn hộ) & 3,0% (Shophouse) + 0,5% thưởng vượt'], chartTitle: 'TỶ TRỌNG BOOKING SỚM THEO LOẠI CĂN (%)', chartBars: [{ label: '2PN 2WC', val: 100 }, { label: '1PN+', val: 48 }, { label: '3PN Góc', val: 34 }, { label: 'Shophouse', val: 26 }], notes: 'Kiểm tra sơ bộ hồ sơ tín dụng ngay khi Booking giữ tỷ lệ hủy <4%.' },
      { title: '15. Tiến độ Thi công Tổng thể & Công viên Trung tâm 4,2 ha', subtitle: 'Làm đẹp cảnh quan trước — Đóng nắp hầm Tháp Ruby A–B tháng 01/2027', tag: 'THI CÔNG', bullets: ['Đã hoàn thiện hạ tầng đường trục chính, điện âm và Nhà mẫu 3D', 'Thi công trước Hồ điều hòa & Công viên cảnh quan đón khách tham quan', '30/01/2027: Nghiệm thu đóng nắp hầm Tháp Ruby A–B làm cơ sở mở bán', 'Q4/2028: Hoàn thiện bàn giao đồng bộ cả 04 tháp cùng trường học nội khu'], chartTitle: 'TIẾN ĐỘ THI CÔNG CÁC PHÂN KHU ĐẾN T12/2026 (%)', chartBars: [{ label: 'Hạ tầng GĐ2', val: 92 }, { label: 'Nhà mẫu', val: 100 }, { label: 'Hầm Ruby A-B', val: 84 }, { label: 'Công viên', val: 76 }], notes: 'Khách hàng tận mắt kiểm chứng chất lượng thi công khi tham quan.' },
      { title: '16. Ma trận Kiểm soát Rủi ro Pháp lý, Nhà thầu & Thanh khoản', subtitle: 'Quỹ dự phòng 180 tỷ từ Tập đoàn Mẹ & Bảo lãnh Thực hiện 10%', tag: 'RỦI RO', bullets: ['Tổ pháp chế bám sát hồ sơ nghiệm thu móng với Sở Xây dựng tháng 01/27', 'Tổng thầu nộp bảo lãnh 10% & điều khoản phạt chậm tiến độ 0,1%/ngày', 'Quỹ dự phòng 180 tỷ đảm bảo thi công liên tục bất chấp nhịp bán hàng', 'Truyền thông đồng nhất theo bộ Sales Kit chính thức kiểm duyệt nội bộ'], chartTitle: 'MỨC ĐỘ KIỂM SOÁT RỦI RO DỰ ÁN (%)', chartBars: [{ label: 'Pháp lý', val: 96 }, { label: 'Trượt giá', val: 92 }, { label: 'Tiến độ', val: 90 }, { label: 'Thanh khoản', val: 94 }], notes: 'Báo cáo giao ban rủi ro dự án hàng tuần trình Chủ tịch Tập đoàn.' },
      { title: '17. Lộ trình Hành động 06 Tháng Đầu Năm 2027', subtitle: 'Từ Nghiệm thu Hầm (T01) -> Đủ ĐK Mở bán (T02) -> Bán >= 380 Căn (Q2)', tag: 'LỘ TRÌNH 2027', bullets: ['30/01/2027: Nghiệm thu đóng nắp hầm B1–B2 Tháp Ruby A–B', '20/02/2027: Nhận Văn bản đủ điều kiện bán nhà tương lai Sở Xây dựng', '08/03/2027: Sự kiện Kick-off 1.500 Sales F1 & Mở bán chính thức Đợt 1', '30/06/2027: Mục tiêu ký HĐMB đạt tối thiểu 380 căn hộ & 35 Shophouse'], chartTitle: 'MỤC TIÊU KÝ HĐMB LŨY KẾ Q1–Q2/2027 (CĂN)', chartBars: [{ label: 'Tháng 3', val: 42 }, { label: 'Tháng 4', val: 65 }, { label: 'Tháng 5', val: 84 }, { label: 'Tháng 6', val: 100 }], notes: 'Mọi khâu chuẩn bị Marketing, Nhà mẫu và Sàn F1 đã sẵn sàng.' },
      { title: '18. Tổng kết & Xin Phê duyệt Kế hoạch Mở bán Đợt 1', subtitle: 'Pháp lý Vững vàng — Vị trí Đắc địa — Dòng tiền Khả thi Bền vững', tag: 'TỔNG KẾT', bullets: ['Xin Hội đồng Đầu tư thông qua Báo cáo Nghiên cứu Khả thi 3.420 tỷ', 'Phê duyệt Khung giá bán 52–58 Tr/m² & Chính sách HTLS 0% 24 tháng', 'Phê duyệt Ngân sách Kick-off & Chi phí hoa hồng sàn F1 (2,5%–3,0%)', 'Liên hệ Ban QLDA: duan@anthinhland.vn • Sàn Direct: 1900 6688'], chartTitle: 'CHỈ SỐ KỲ VỌNG DỰ ÁN RUBY CITY', chartBars: [{ label: 'IRR 21.4%', val: 96 }, { label: 'NPV +684T', val: 94 }, { label: 'Hấp thụ 85%', val: 92 }, { label: 'Pháp lý 100%', val: 100 }], notes: 'Cảm ơn Hội đồng Đầu tư & Ban Lãnh đạo Tập đoàn.' }
    ],
    forms: {
      title: 'Phiếu Đăng ký Tham quan Nhà mẫu, Giữ chỗ (Booking) & Khảo sát Nhu cầu Dự án Ruby City',
      description: 'Biểu mẫu tiếp nhận đăng ký tham quan khu Nhà mẫu – Sa bàn 3D cuối tuần, tư vấn gói vay hỗ trợ lãi suất 0% và khảo sát nhu cầu thực tế của Khách hàng / Chuyên viên Sàn F1.',
      responseCount: 328,
      mediaCaption: 'Hình minh họa: Quy trình Đăng ký Giữ chỗ, Tư vấn Tài chính & Ký HĐMB chuẩn Luật KDBĐS',
      flowTitle: 'QUY TRÌNH GIAO DỊCH BẤT ĐỘNG SẢN MINH BẠCH TẠI AN THỊNH LAND',
      flowSteps: [
        { title: '1. Tham quan 3D', sub: 'Xem Nhà mẫu & Pháp lý' },
        { title: '2. Booking giữ chỗ', sub: 'Có hoàn lại 100%' },
        { title: '3. Chọn căn & Vay', sub: 'Gói HTLS 0% / 24 tháng' },
        { title: '4. Ký HĐMB & Sổ', sub: 'Bảo lãnh Vietcombank' }
      ],
      pieLabels: ['Mua để ở thực lâu dài (58,5%)', 'Đầu tư cho thuê dòng tiền (23,8%)', 'Đầu tư tăng giá trung hạn (14,0%)', 'Tìm hiểu dự án tham khảo (3,7%)'],
      barLabels: ['Vị trí kết nối Vành đai 3', 'Pháp lý hoàn chỉnh có bảo lãnh', 'Chính sách hỗ trợ lãi suất 0%', 'Mật độ xanh và công viên 4,2 ha'],
      sections: [
        {
          title: 'Phần 1/4: Nhu cầu Sản phẩm & Mục đích Giao dịch',
          desc: 'Giúp chuyên viên tư vấn chuẩn bị đúng mặt bằng tầng và bảng tính dòng tiền phù hợp.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị tìm hiểu dự án An Thịnh Ruby City với mục đích chính nào?', required: true, options: ['Mua để gia đình sinh sống lâu dài (Ở thực)', 'Đầu tư khai thác dòng tiền cho thuê hàng tháng', 'Đầu tư tích lũy tài sản trung – dài hạn (2–4 năm)', 'Chuyên viên Sàn F1 cập nhật thông tin giỏ hàng khách'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Anh/Chị về quy trình 4 bước giao dịch minh bạch & pháp lý bảo lãnh ngân hàng', required: true, options: ['Rất yên tâm vì được xem đủ hồ sơ pháp lý trước khi đặt cọc', 'Quy trình rõ ràng, mong muốn nhận thêm bảng tính lịch trả góp', 'Cần hỗ trợ kiểm tra trước hạn mức vay ngân hàng'] },
            { type: 'checkbox', title: 'Câu 3. Loại hình sản phẩm nào tại Dự án đang nằm trong tầm quan tâm của Anh/Chị?', options: ['Căn hộ 1PN+ (52,4 m² — Khoảng 2,75 tỷ)', 'Căn hộ 2PN 2WC (68,8 m² — Khoảng 3,77 tỷ)', 'Căn hộ 3PN Góc View Hồ (96,5 m² — Khoảng 5,62 tỷ)', 'Shophouse thương mại mặt tiền Đại lộ 30m', 'Biệt thự Song lập Ven hồ (Phiên bản giới hạn)'] },
            { type: 'radio', title: 'Câu 4. Khoảng tài chính tự có dự kiến ban đầu Anh/Chị sẵn sàng chuẩn bị?', options: ['Dưới 900 triệu đồng (Ưu tiên vay gói HTLS 0%)', 'Từ 900 triệu đến 1,5 tỷ đồng', 'Từ 1,5 tỷ đến 3,0 tỷ đồng', 'Trên 3,0 tỷ đồng (Có thể thanh toán nhanh nhận CK 6,5%)'] }
          ]
        },
        {
          title: 'Phần 2/4: Tiêu chí Lựa chọn Dự án & Chính sách Thanh toán',
          desc: 'Đo lường các yếu tố quyết định lựa chọn bất động sản của Anh/Chị.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ quan trọng của yếu tố "Pháp lý hoàn chỉnh & Lịch sử cấp Sổ hồng đúng hạn"?', lowLabel: '1 — Ít quan tâm', highLabel: '5 — Yếu tố tiên quyết', required: true },
            { type: 'scale', title: 'Câu 6. Mức độ hấp dẫn của gói Hỗ trợ lãi suất 0% & Ân hạn nợ gốc 24 tháng đến khi nhận nhà?', lowLabel: '1 — Bình thường', highLabel: '5 — Rất hấp dẫn', required: true },
            { type: 'grid', title: 'Câu 7. Mức độ hài lòng của Anh/Chị đối với các yếu tố sản phẩm An Thịnh Ruby City', rows: ['Vị trí kết nối trục Vành đai 3 & Cao tốc', 'Mật độ xây dựng thấp 28,5% và Hồ điều hòa 4,2 ha', 'Thiết kế mặt bằng căn hộ có logia & ánh sáng tự nhiên', 'Uy tín Chủ đầu tư An Thịnh Land từ Giai đoạn 1'], cols: ['Chưa ấn tượng', 'Khá ổn', 'Hài lòng', 'Rất hài lòng'], required: true },
            { type: 'radio', title: 'Câu 8. Anh/Chị ưu tiên lựa chọn phương thức thanh toán nào nhất?', options: ['Gói vay Ngân hàng 70% — Hỗ trợ lãi suất 0% 24 tháng', 'Thanh toán chuẩn 08 đợt giãn cách theo tiến độ xây dựng', 'Thanh toán nhanh 70% để hưởng chiết khấu trực tiếp 6,5%'] }
          ]
        },
        {
          title: 'Phần 3/4: Trải nghiệm Tư vấn & Thời điểm Tham quan Nhà mẫu',
          desc: 'Sắp xếp lịch đón tiếp riêng tại Khu Nhà mẫu và Sa bàn 3D.',
          questions: [
            { type: 'radio', title: 'Câu 9. Anh/Chị mong muốn đặt lịch tham quan Nhà mẫu & Công trường thực tế vào thời gian nào?', options: ['Thứ Bảy tuần này (Khung giờ sáng 09:00 – 11:30)', 'Chủ Nhật tuần này (Khung giờ chiều 14:30 – 17:00)', 'Ngày thường trong tuần theo lịch hẹn riêng', 'Nhận bộ tài liệu Mặt bằng & Video VR 360° trước qua Zalo'] },
            { type: 'grid', title: 'Câu 10. Đánh giá chất lượng hỗ trợ thông tin từ đội ngũ tư vấn (nếu đã liên hệ)', rows: ['Tốc độ phản hồi yêu cầu bảng giá & mặt bằng', 'Kiến thức pháp lý, chính sách vay và tính dòng tiền', 'Thái độ tư vấn trung thực, không chèo kéo'], cols: ['Chưa tốt', 'Bình thường', 'Tốt', 'Xuất sắc'] },
            { type: 'checkbox', title: 'Câu 11. Tài liệu nào Anh/Chị muốn được gửi kèm ngay sau khi điền biểu mẫu?', options: ['Bảng tính dòng tiền vay ngân hàng chi tiết từng tháng', 'Mặt bằng layout từng tầng Tháp Ruby A bản nét cao', 'Hồ sơ pháp lý dự án (GPXD, 1/500, Nộp tiền SDĐ)', 'Thư mời tham dự Sự kiện Mở bán Đợt 1 tháng 03/2027'] }
          ]
        },
        {
          title: 'Phần 4/4: Đăng ký Giữ chỗ / Đặt lịch Hẹn & Yêu cầu Riêng',
          desc: 'Thông tin của Anh/Chị được bảo mật tuyệt đối và chỉ dùng cho bộ phận tư vấn dự án.',
          questions: [
            { type: 'radio', title: 'Câu 12. Anh/Chị có nhu cầu đăng ký giữ chỗ ưu tiên chọn tầng đẹp (Booking hoàn lại 100% nếu không mua)?', options: ['Có — Tôi muốn giữ chỗ ưu tiên chọn căn sớm Đợt 1', 'Cân nhắc — Muốn xem Nhà mẫu trước khi quyết định', 'Chỉ tìm hiểu thông tin tham khảo'] },
            { type: 'scale', title: 'Câu 13. Mức độ sẵn sàng quyết định giao dịch nếu được chọn đúng căn hộ phù hợp nhu cầu?', lowLabel: '1 — Tìm hiểu thêm', highLabel: '5 — Sẵn sàng chốt sớm' },
            { type: 'radio', title: 'Câu 14. Nếu là Cư dân Giai đoạn 1 đang chờ nhận Sổ hồng / Bàn giao: Tình trạng hồ sơ hiện tại?', options: ['Đã nhận Sổ hồng hài lòng', 'Đang trong tiến độ nộp hồ sơ cấp Sổ', 'Khách hàng tìm hiểu mới (Chưa mua GĐ1)'] },
            { type: 'text', title: 'Câu 15. Yêu cầu cụ thể về Khoảng tầng, Hướng ban công hoặc Mã căn quan tâm', placeholder: 'Ví dụ: Căn 2PN tầng trung 10–18, ban công Đông Nam view hồ...' },
            { type: 'text', title: 'Câu 16. Tên Chuyên viên / Sàn F1 hỗ trợ (nếu Anh/Chị đang làm việc qua đại lý)', placeholder: 'Ví dụ: Sàn Đất Xanh — Chuyên viên Nguyễn Văn A...' },
            { type: 'text', title: 'Câu 17. Số điện thoại Zalo / Email nhận Bộ Mặt bằng & Bảng giá tham chiếu', placeholder: 'Nhập Email hoặc SĐT để nhận tài liệu chính thức...' },
            { type: 'text', title: 'Câu 18. Câu hỏi hoặc góp ý riêng gửi tới Ban Phát triển Dự án An Thịnh Land', placeholder: 'Nhập câu hỏi về pháp lý, tiện ích hoặc chính sách ưu đãi...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'KHU ĐÔ THỊ PHỨC HỢP AN THỊNH RUBY CITY (18,4 HA — KHU ĐÔNG)',
      drawingName: 'MẶT BẰNG ĐIỂN HÌNH TẦNG CĂN HỘ THÁP RUBY A & KHU TIỆN ÍCH',
      drawingCode: 'AR-MB12 / REV.05',
      designer: 'KTS. TRẦN QUANG KHẢI',
      checker: 'KTS. TRẦN QUỐC KHÁNH',
      scale: '1:100',
      rooms: [
        'SẢNH THANG MÁY TỐC ĐỘ CAO', 'CĂN HỘ A1 (2PN — 68,8M²)', 'CĂN HỘ A2 (3PN GÓC — 96,5M²)', 'CĂN HỘ A3 (1PN+ — 52,4M²)',
        'CĂN HỘ A4 (2PN+ — 74,2M²)', 'HÀNH LANG THÔNG GIÓ TỰ NHIÊN', 'LÕI CẦU THANG BỘ THOÁT HIỂM', 'PHÒNG THU GOM RÁC KÍN 2 LỚP',
        'TRỤC KỸ THUẬT ĐIỆN & NƯỚC', 'LOGIA KỸ THUẬT ĐIỀU HÒA', 'SẢNH ĐỆM CĂN HỘ VIEW HỒ', 'CĂN HỘ A5 (2PN — 68,8M²)'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ DIỆN TÍCH & CỬA CĂN HỘ ĐIỂN HÌNH THÁP RUBY A',
      scheduleRows: [
        ['A1', 'Căn hộ 2PN – 2WC (08 căn/sàn)', '68,8 m²', '224', '2 Logia riêng biệt'],
        ['A2', 'Căn hộ 3PN Góc View Hồ (04 căn/sàn)', '96,5 m²', '112', '2 Mặt thoáng tự nhiên'],
        ['A3', 'Căn hộ 1PN+ Linh hoạt (04 căn/sàn)', '52,4 m²', '112', 'Tối ưu công năng trẻ'],
        ['C1', 'Cửa chính căn hộ gỗ chống cháy EI-70', '1100×2200', '16/sàn', 'Khóa thông minh 4 trong 1'],
        ['K1', 'Vách kính cường lực ban công Low-E', 'H=2400mm', '280m²/sàn', 'Cách âm 38dB'],
        ['TM', 'Hệ thống 06 Thang máy Schindler tốc độ 3m/s', '1350 kg', '06 bộ', 'Thẻ từ phân tầng']
      ]
    },
    ps: {
      brandBadge: 'AN THỊNH LAND',
      tagText: 'MỞ BÁN PHÂN KHU RUBY CITY',
      promoBadge: 'HTLS 0% / 24T',
      headline: 'CHUẨN SỐNG XANH KHU ĐÔNG',
      subhead: 'Chỉ từ 2,75 Tỷ/Căn • Pháp lý Hoàn chỉnh • Hồ Điều hòa 4,2 Ha',
      footerLeft: 'An Thịnh Ruby City — Vành đai 3',
      footerRight: 'www.anthinhland.vn',
      gradient: 'linear-gradient(145deg, #022c22 0%, #065f46 50%, #115e59 100%)',
      accentColor: '#fbbf24',
      heroTitle: 'AN THỊNH RUBY CITY — ECOPARK LIVING',
      layers: [
        { type: 'group', name: 'Developer_Branding', expanded: true, children: [
          { id: 'logo', name: 'Logo_AnThinhLand_Gold', color: '#fbbf24', kind: 'shape' },
          { id: 'badge', name: 'Badge_HTLS_0Pct_24M', color: '#f59e0b', kind: 'shape' },
          { id: 'tag', name: 'Text_Launching_RubyCity', color: '#d1fae5', kind: 'text' }
        ]},
        { type: 'group', name: 'Luxury_Typography', expanded: true, children: [
          { id: 'text', name: 'Headline_ChuanSongXanh', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subhead_Price_2_75Ty', color: '#a7f3d0', kind: 'text' },
          { id: 'foot', name: 'Footer_Website_Address', color: '#6ee7b7', kind: 'text' }
        ]},
        { type: 'group', name: 'Aerial_View_Render', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#059669,#d97706)', isVideoLayer: true },
          { id: 'mockup', name: 'Towers_Lake_Masterplan', color: '#047857', kind: 'shape' },
          { id: 'gold', name: 'Luxury_Gold_Frame_Border', color: '#facc15', kind: 'shape' },
          { id: 'sun', name: 'Golden_Hour_Sunlight', color: '#fde047', kind: 'shape' }
        ]},
        { type: 'group', name: 'Emerald_Backdrop', expanded: true, children: [
          { id: 'shapes', name: 'Architectural_Lines_Gold', color: '#fbbf24', kind: 'shape' },
          { id: 'leaf', name: 'Botanical_Shadow_Overlay', color: '#064e3b', kind: 'shape' },
          { id: 'vignette', name: 'Dark_Emerald_Edges', color: '#022c22', kind: 'shape' },
          { id: 'bg', name: 'Background_Emerald_Gold', color: 'linear-gradient(135deg,#022c22,#065f46)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
