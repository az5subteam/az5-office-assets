(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('sales', {
    id: 'sales',
    name: 'Kinh doanh – Bán hàng (Sales)',
    orgName: 'CÔNG TY CỔ PHẦN PHÂN PHỐI & THƯƠNG MẠI ĐẠI PHÁT',
    deptName: 'Khối Kinh doanh Toàn quốc & Phát triển Kênh Đại lý',
    docCode: 'Số: 158/BC-KD',
    docDate: 'TP. Hồ Chí Minh, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bao_cao_doanh_so_KPI_doi_Sale_Q4_2026.xlsx', 'Theo_doi_chi_tieu_dai_ly_khu_vuc.xlsx', 'Pipeline_co_hoi_ban_hang_B2B_T12.xlsx', 'Tinh_hoa_hong_chiet_khau_nha_phan_phoi.xlsx', 'Ke_hoach_doanh_thu_tung_tinh_2027.xlsx'],
      misa: ['Tong_hop_doanh_thu_ban_hang_Q4_2026', 'Cong_no_nha_phan_phoi_cap_1_131', 'Chiet_khau_thuong_mai_dai_ly_T12', 'Hach_toan_hoa_hong_kinh_doanh', 'Bao_cao_lai_lo_theo_kenh_ban_hang'],
      autocad: ['Mat_bang_showroom_trung_bay_san_pham.dwg', 'So_do_phan_bo_vung_ban_hang_toan_quoc.dwg', 'Thiet_ke_gian_hang_trien_lam_B2B_2027.dwg', 'Bo_tri_quay_ke_sieu_thi_MT_Channel.dwg', 'Mat_bang_trung_tam_cham_soc_khach_hang.dwg'],
      photoshop: ['Catalogue_Chinh_sach_Dai_ly_2027.psd', 'Banner_Chuong_trinh_Thuong_Doanh_so_Q1.psd', 'Key_Visual_Hoi_nghi_Khach_hang_2027.psd', 'Standee_Giai_phap_Doanh_nghiep_B2B.psd', 'Brochure_Bang_gia_Si_Nha_phan_phoi.psd'],
      word: ['Bao_cao_ket_qua_kinh_doanh_khu_vuc_2026.docx', 'Ke_hoach_mo_rong_dai_ly_thi_truong_2027.docx', 'Hop_dong_nguyen_tac_phan_phoi_doc_quyen.docx', 'Chinh_sach_thuong_chiet_khau_NPP_2027.docx', 'Kich_ban_ban_hang_va_xu_ly_tu_choi_B2B.docx'],
      powerpoint: ['Tong_ket_Doanh_so_Kinh_doanh_2026.pptx', 'Chien_luoc_Mo_rong_Ken_Dai_ly_2027.pptx', 'Pitch_Deck_Hop_tac_Nha_Phan_phoi.pptx', 'Review_KPI_va_Pipeline_Q4_2026.pptx', 'Ke_hoach_Ban_hang_100_Ngay_Dau_Nam.pptx'],
      canva: ['Pitch_Deck_Doi_tac_Phan_phoi_2027', 'Infographic_Top_10_Dai_ly_Xuat_sac', 'Bang_tin_Chinh_sach_Chiet_khau_Q1', 'Slide_Kickoff_Kinh_doanh_Toan_quoc', 'Poster_Dua_Top_Doanh_so_Cuoi_Nam'],
      gdocs: ['Ke_hoach_kinh_doanh_khu_vuc_Mien_Nam', 'Quy_trinh_cham_soc_khach_hang_Key_Account', 'Bien_ban_dam_phan_hop_dong_chuoi_MT', 'Tai_lieu_dao_tao_ky_nang_chot_Sale', 'Tong_hop_phan_hoi_thi_truong_T12'],
      gsheets: ['CRM_Pipeline_Deal_Thang_12_2026', 'Doanh_so_theo_nhan_vien_Sale_2026', 'Danh_sach_320_Dai_ly_Cap_1_Cap_2', 'Theo_doi_SKU_ban_chay_theo_tinh', 'Du_bao_dat_hang_Nha_phan_phoi_T01'],
      gforms: ['Khao_sat_hai_long_Nha_Phan_phoi_2026', 'Dang_ky_chi_tieu_Sell_in_Quy_I_2027', 'De_xuat_ho_tro_POSM_diem_ban', 'Bao_cao_thong_tin_doi_thu_canh_tranh', 'Dang_ky_tham_du_Hoi_nghi_Khach_hang']
    },
    doc: {
      headerText: 'BÁO CÁO KẾT QUẢ KINH DOANH & KẾ HOẠCH MỞ RỘNG ĐẠI LÝ NĂM 2026–2027',
      footerLeft: 'Lưu hành nội bộ — Khối Kinh doanh Toàn quốc (CTCP Đại Phát)',
      coverTitle: 'BÁO CÁO KẾT QUẢ KINH DOANH KHU VỰC\nVÀ CHIẾN LƯỢC PHÁT TRIỂN KÊNH ĐẠI LÝ 2027',
      coverSubtitle: 'Tổng kết thực hiện chỉ tiêu doanh số 2026 • Hợp đồng nguyên tắc & Chính sách chiết khấu bậc thang',
      coverMeta: [
        ['Đơn vị báo cáo:', 'Công ty Cổ phần Phân phối & Thương mại Đại Phát'],
        ['Bộ phận chủ trì:', 'Khối Kinh doanh Toàn quốc (B2B & Kênh Đại lý)'],
        ['Phạm vi địa bàn:', 'Miền Bắc, Miền Trung – Tây Nguyên, TP.HCM & Đồng bằng Sông Cửu Long'],
        ['Người tổng hợp:', 'Phạm Quốc Bảo — Giám đốc Kinh doanh Toàn quốc'],
        ['Ngày phát hành:', '17/12/2026 (Phục vụ Hội nghị Tổng kết & Giao chỉ tiêu 2027)']
      ],
      execSummary: [
        'Khép lại năm tài chính 2026, Khối Kinh doanh Toàn quốc ghi nhận tổng doanh số thực đạt 842,6 tỷ đồng, hoàn thành 107,4% kế hoạch năm và tăng trưởng 21,8% so với năm 2025. Mạng lưới điểm bán chủ động mở rộng từ 245 lên 318 nhà phân phối và đại lý ký hợp đồng nguyên tắc phủ khắp 52 tỉnh thành.',
        'Đáng chú ý, kênh khách hàng doanh nghiệp (B2B Key Account) đạt tỷ lệ gia hạn hợp đồng 91,5%, trong khi kênh bán hàng hiện đại (MT) tăng trưởng 34,2% nhờ chuẩn hóa trưng bày và cơ chế thưởng doanh số theo quý. Báo cáo này phân tích sâu hiệu quả từng vùng, cấu trúc hoa hồng và lộ trình cán mốc doanh thu 1.050 tỷ đồng năm 2027.'
      ],
      chartTitle: 'Biểu đồ Doanh số bán hàng theo Khu vực từ Quý I đến Quý IV/2026 (Tỷ VNĐ)',
      chartLabels: ['TP.HCM & ĐNB', 'Hà Nội & ĐBSH', 'Miền Trung', 'Miền Tây'],
      chartValues: [348, 276, 114, 104],
      chart2Title: 'Tỷ trọng doanh thu theo Kênh bán hàng năm 2026 (%)',
      chart2Labels: ['Đại lý GT', 'B2B Key', 'Chuỗi MT', 'Thương mại ĐT', 'Dự án'],
      chart2Values: [42, 26, 16, 10, 6],
      pages: [
        {
          id: 'sal-p1', chapter: 'CHƯƠNG 1: TỔNG QUAN KẾT QUẢ KINH DOANH NĂM 2026', tocLabel: '1.1. Đánh giá hoàn thành chỉ tiêu doanh số toàn quốc',
          heading: '1.1. Đánh giá hoàn thành chỉ tiêu doanh số toàn quốc',
          paragraphs: [
            'Năm 2026 chứng kiến sự phục hồi mạnh mẽ sức mua ở nhóm ngành hàng thiết bị và giải pháp thương mại tại các đô thị loại 1 và khu công nghiệp trọng điểm. Nhờ chiến dịch phủ điểm bán sớm từ Quý I và chính sách tín dụng thương mại linh hoạt, Khối Kinh doanh liên tục vượt kế hoạch trong cả 04 quý.',
            'Giá trị đơn hàng trung bình (AOV) kênh B2B tăng từ 145 triệu đồng lên 182 triệu đồng nhờ chiến lược bán kèm gói dịch vụ bảo hành mở rộng 24 tháng và đào tạo đội ngũ tư vấn bán hàng theo giá trị giải pháp.'
          ],
          table: {
            headers: ['Khu vực thị trường', 'Chỉ tiêu 2026 (Tỷ)', 'Thực đạt 2026 (Tỷ)', 'Tỷ lệ HT'],
            rows: [
              ['TP. Hồ Chí Minh & Đông Nam Bộ', '320,0', '348,4', '108,9%'],
              ['Hà Nội & Đồng bằng Sông Hồng', '260,0', '276,2', '106,2%'],
              ['Miền Trung & Tây Nguyên', '108,0', '114,0', '105,6%'],
              ['Đồng bằng Sông Cửu Long', '96,5', '104,0', '107,8%']
            ]
          }
        },
        {
          id: 'sal-p2', tocLabel: '1.2. Hiệu suất theo từng kênh bán hàng (GT, MT, B2B, Online)',
          heading: '1.2. Hiệu suất theo từng kênh bán hàng (GT, MT, B2B, Online)',
          paragraphs: [
            'Kênh phân phối truyền thống (GT) tiếp tục đóng vai trò xương sống với 353,9 tỷ đồng doanh thu từ 260 đại lý cấp 1 và cấp 2. Kênh khách hàng doanh nghiệp trực tiếp (B2B Key Account) đạt 219,1 tỷ đồng với biên lợi nhuận gộp cao hơn mặt bằng chung 6,5 điểm phần trăm.',
            'Kênh bán lẻ hiện đại (MT) và sàn thương mại điện tử B2B ghi nhận bước đột phá với tốc độ tăng trưởng lần lượt +34,2% và +48,5%, giúp đa dạng hóa tệp khách hàng và giảm phụ thuộc vào chu kỳ nhập hàng mùa vụ.'
          ],
          bullets: [
            'Kênh GT: 353,9 tỷ đồng — 92% đại lý đạt mức thưởng doanh số Quý IV.',
            'Kênh B2B Key Account: 219,1 tỷ đồng — chốt thành công 44 hợp đồng khung mới quy mô trên 1 tỷ/năm.',
            'Kênh Chuỗi MT: 134,8 tỷ đồng — hiện diện tại 186 siêu thị và trung tâm thương mại lớn.',
            'Kênh Số & Dự án: 134,8 tỷ đồng — chi phí thu hút khách hàng mới (CAC) giảm 18%.'
          ]
        },
        {
          id: 'sal-p3', tocLabel: '1.3. Cơ cấu danh mục sản phẩm chủ lực và sản phẩm mới',
          heading: '1.3. Cơ cấu danh mục sản phẩm chủ lực và sản phẩm mới',
          paragraphs: [
            'Nhóm 05 dòng sản phẩm chiến lược (Hero SKUs) đóng góp 64,2% tổng doanh thu, đạt mức độ phủ hàng (Numeric Distribution) 88% trên toàn bộ mạng lưới đại lý hoạt động thường xuyên. Sản phẩm mới ra mắt tháng 04/2026 nhanh chóng đạt mốc 78 tỷ đồng chỉ sau 8 tháng thương mại hóa.',
            'Tỷ lệ hàng đổi trả do lỗi thị trường được kiểm soát dưới mức 0,45% nhờ phối hợp chặt chẽ giữa đội ngũ Sales thị trường và bộ phận Kỹ thuật hỗ trợ trước – sau bán hàng.'
          ],
          table: {
            headers: ['Nhóm sản phẩm', 'Doanh số 2026 (Tỷ)', 'Tỷ trọng', 'Biên lợi nhuận gộp'],
            rows: [
              ['Dòng thiết bị tiêu chuẩn Series Pro', '312,5', '37,1%', '26,4%'],
              ['Hệ thống giải pháp tích hợp trọn gói', '228,4', '27,1%', '34,8%'],
              ['Sản phẩm thế hệ mới Smart-X 2026', '146,2', '17,3%', '31,2%'],
              ['Phụ kiện, vật tư & Gói bảo trì SLA', '155,5', '18,5%', '38,6%']
            ]
          }
        },
        {
          id: 'sal-p4', chapter: 'CHƯƠNG 2: HIỆU SUẤT ĐỘI NGŨ SALE & QUẢN TRỊ PIPELINE CRM', tocLabel: '2.1. Năng suất đội ngũ nhân viên kinh doanh theo cấp bậc',
          heading: '2.1. Năng suất đội ngũ nhân viên kinh doanh theo cấp bậc',
          paragraphs: [
            'Lực lượng bán hàng trực tiếp cuối năm 2026 gồm 96 chuyên viên kinh doanh (32 ASM/Sales Supervisor và 64 Sales Executive/AM). Doanh số bình quân trên mỗi nhân sự kinh doanh đạt 8,78 tỷ đồng/năm, tăng 14,2% so với bình quân năm 2025.',
            'Tỷ lệ nhân viên hoàn thành từ 100% chỉ tiêu doanh số quý trở lên đạt 76%, trong đó câu lạc bộ Top Performer (đạt trên 125% KPI) quy tụ 18 gương mặt tiêu biểu trải đều ở cả ba miền.'
          ],
          bullets: [
            'Số cuộc gặp khách hàng chất lượng bình quân: 18 cuộc/tuần/nhân viên B2B.',
            'Chu kỳ chốt hợp đồng B2B rút ngắn từ 38 ngày xuống còn 29 ngày làm việc.',
            'Tỷ lệ chuyển đổi từ cơ hội thẩm định (SQL) sang hợp đồng ký kết (Closed-Won) đạt 24,8%.'
          ]
        },
        {
          id: 'sal-p5', tocLabel: '2.2. Phân tích phễu bán hàng (Sales Funnel) & Dự báo Quý I/2027',
          heading: '2.2. Phân tích phễu bán hàng (Sales Funnel) & Dự báo Quý I/2027',
          paragraphs: [
            'Hệ thống CRM ghi nhận 4.280 cơ hội kinh doanh mới được tạo trong năm 2026. Giá trị giỏ cơ hội đang mở (Open Pipeline) chuyển tiếp sang Quý I/2027 đạt 340 tỷ đồng, trong đó 112 tỷ đồng đã ở giai đoạn đàm phán điều khoản thương mại và chờ ký kết chính thức.',
            'Việc áp dụng chuẩn chấm điểm cơ hội (Lead Scoring) và lịch rà soát Pipeline hàng tuần vào sáng thứ Hai giúp loại bỏ sớm các cơ hội ảo, nâng độ chính xác dự báo doanh thu tháng lên mức 93,5%.'
          ],
          table: {
            headers: ['Giai đoạn Pipeline Q1/2027', 'Số lượng Deal', 'Giá trị dự kiến (Tỷ)', 'Xác suất chốt'],
            rows: [
              ['1. Tiếp cận & Khảo sát nhu cầu', '480', '142,0', '15%'],
              ['2. Đề xuất giải pháp & Báo giá', '215', '96,0', '40%'],
              ['3. Thẩm định & Đàm phán hợp đồng', '94', '64,0', '75%'],
              ['4. Chờ ký & Phát hành đơn hàng', '42', '38,0', '95%']
            ]
          }
        },
        {
          id: 'sal-p6', tocLabel: '2.3. Chính sách hoa hồng, thưởng nóng và động lực đội ngũ',
          heading: '2.3. Chính sách hoa hồng, thưởng nóng và động lực đội ngũ',
          paragraphs: [
            'Cơ chế thu nhập của nhân viên kinh doanh áp dụng tỷ lệ 50% lương cố định và 50% hoa hồng lũy tiến theo doanh số thực thu (tiền đã về tài khoản công ty). Cơ chế này gắn trách nhiệm của nhân viên bán hàng từ khâu chốt đơn đến theo dõi thu hồi công nợ.',
            'Bên cạnh hoa hồng tháng, các chương trình thi đua ngắn hạn (Sales Sprint 45 ngày) và giải thưởng chuyến du lịch nước ngoài cho Top 15 chiến binh doanh số đã tạo không khí cạnh tranh lành mạnh và giữ chân nhân sự giỏi.'
          ],
          quote: 'Nguyên tắc tính thưởng Sales 2027: Chỉ ghi nhận tính hoa hồng khi hợp đồng có biên bản giao nhận hợp lệ và công nợ được thanh toán đúng hạn theo điều khoản cam kết.'
        },
        {
          id: 'sal-p7', chapter: 'CHƯƠNG 3: MẠNG LƯỚI NHÀ PHÂN PHỐI & HỢP ĐỒNG NGUYÊN TẮC', tocLabel: '3.1. Phân hạng hệ thống Đại lý (Kim cương, Vàng, Bạc)',
          heading: '3.1. Phân hạng hệ thống Đại lý (Kim cương, Vàng, Bạc)',
          hasSecondFigure: true,
          paragraphs: [
            'Trong số 318 đối tác phân phối đang hoạt động, 24 nhà phân phối hạng Kim Cương (doanh số trên 10 tỷ/năm) đóng góp 41% tổng doanh thu kênh. Nhóm 68 đại lý hạng Vàng đóng góp 35% và nhóm đại lý hạng Bạc/Thành viên đóng góp 24% còn lại.',
            'Toàn bộ 100% nhà phân phối cấp 1 đều đã ký Hợp đồng nguyên tắc năm 2026–2027 với điều khoản cam kết vùng địa lý bảo hộ, tuân thủ giá bán lẻ đề xuất (RRP) và không kinh doanh hàng giả, hàng nhái.'
          ],
          table: {
            headers: ['Phân hạng Đại lý', 'Doanh số năm (Tỷ)', 'Số lượng ĐL', 'Chiết khấu cơ bản + Thưởng quý'],
            rows: [
              ['Hạng Kim Cương (Diamond)', '>= 10,0 tỷ', '24', '14% + 3,5% thưởng KPI quý'],
              ['Hạng Vàng (Gold)', '4,0 – <10,0 tỷ', '68', '11% + 2,5% thưởng KPI quý'],
              ['Hạng Bạc (Silver)', '1,5 – <4,0 tỷ', '124', '8% + 1,5% thưởng KPI quý'],
              ['Đại lý Thành viên', '< 1,5 tỷ', '102', '6% + hỗ trợ POSM điểm bán']
            ]
          }
        },
        {
          id: 'sal-p8', tocLabel: '3.2. Điều khoản trọng yếu trong Hợp đồng Nguyên tắc Phân phối',
          heading: '3.2. Điều khoản trọng yếu trong Hợp đồng Nguyên tắc Phân phối',
          paragraphs: [
            'Hợp đồng nguyên tắc quy định rõ quyền phân phối có thời hạn 12 tháng tại địa bàn đăng ký, trách nhiệm duy trì mức tồn kho an toàn tối thiểu tương đương 15 ngày bán hàng và nghĩa vụ báo cáo số liệu bán ra (Sell-out) hàng tháng qua cổng đối tác.',
            'Hạn mức công nợ trả chậm (từ 15 đến 30 ngày) được cấp dựa trên lịch sử thanh toán 06 tháng gần nhất và có chứng thư bảo lãnh ngân hàng hoặc ký quỹ đảm bảo đối với các hạn mức vượt trên 1,5 tỷ đồng.'
          ],
          bullets: [
            'Thời gian giao hàng cam kết: 24h nội thành Hà Nội/TP.HCM và 48–72h với các tỉnh khác.',
            'Chính sách bảo vệ giá trong 15 ngày nếu Công ty điều chỉnh giảm giá niêm yết.',
            'Quy định phạt vi phạm bán phá giá hoặc bán lấn vùng: cắt thưởng quý và tạm ngưng cấp hàng 30 ngày.'
          ]
        },
        {
          id: 'sal-p9', tocLabel: '3.3. Hỗ trợ điểm bán, POSM và đồng hành Sell-out',
          heading: '3.3. Hỗ trợ điểm bán, POSM và đồng hành Sell-out',
          paragraphs: [
            'Khối Kinh doanh phối hợp cùng Trade Marketing triển khai 1.450 bộ quầy kệ trưng bày chuẩn nhận diện tại các đại lý trọng điểm trong năm 2026, giúp doanh số bán ra (Sell-out) tại các điểm được đầu tư POSM tăng bình quân 28% so với trước khi lắp đặt.',
            'Đội ngũ Giám sát bán hàng (ASM) thực hiện đi thị trường tối thiểu 04 ngày/tuần để kiểm tra trưng bày, đào tạo nhân viên bán hàng tại điểm bán và xử lý nhanh các khiếu nại bảo hành.'
          ],
          bullets: [
            'Cấp miễn phí bộ tài liệu bán hàng, mẫu thử sản phẩm và đồng phục cho nhân viên đại lý cấp 1.',
            'Tổ chức 08 hội thảo khách hàng địa phương (Roadshow) thu hút hơn 1.200 chủ cửa hàng tham dự.',
            'Áp dụng ứng dụng quét mã QR kích hoạt bảo hành điện tử tích điểm thưởng trực tiếp cho thợ lắp đặt.'
          ]
        },
        {
          id: 'sal-p10', chapter: 'CHƯƠNG 4: PHÂN TÍCH ĐỐI THỦ CẠNH TRANH & THỊ TRƯỜNG', tocLabel: '4.1. Đánh giá định vị giá và thị phần so với đối thủ chính',
          heading: '4.1. Đánh giá định vị giá và thị phần so với đối thủ chính',
          paragraphs: [
            'Khảo sát thị trường Quý IV/2026 cho thấy Đại Phát đang nắm giữ khoảng 19,5% thị phần ở phân khúc trung – cao cấp (tăng 2,3 điểm % so với năm 2025). Ba đối thủ cạnh tranh trực tiếp chủ yếu cạnh tranh bằng chiến thuật giảm giá sâu ngắn hạn nhưng gặp hạn chế về tốc độ giao hàng và mạng lưới bảo hành tại tỉnh.',
            'Lợi thế cốt lõi của Đại Phát nằm ở tỷ lệ sẵn hàng trong kho đạt 98,2%, đội ngũ kỹ thuật hỗ trợ bảo hành trong vòng 24 giờ và chính sách đổi mới 1-1 trong 30 ngày đầu nếu phát sinh lỗi nhà sản xuất.'
          ],
          table: {
            headers: ['Tiêu chí so sánh', 'Đại Phát Corp', 'Đối thủ A (Thị phần 22%)', 'Đối thủ B (Thị phần 15%)'],
            rows: [
              ['Định vị giá bán lẻ', 'Trung – Cao cấp (Ổn định)', 'Cạnh tranh giá thấp', 'Cao cấp (Nhập khẩu)'],
              ['Độ phủ đại lý tỉnh', '318 ĐL tại 52 tỉnh', '280 ĐL tại 44 tỉnh', '140 ĐL tại 22 tỉnh'],
              ['Thời gian bảo hành SLA', '24 – 48 giờ', '5 – 7 ngày làm việc', '3 – 5 ngày làm việc'],
              ['Biên lợi nhuận đại lý', '14% – 17,5%', '12% – 15%', '10% – 14%']
            ]
          }
        },
        {
          id: 'sal-p11', tocLabel: '4.2. Phân tích vùng trắng thị trường và cơ hội mở rộng 2027',
          heading: '4.2. Phân tích vùng trắng thị trường và cơ hội mở rộng 2027',
          paragraphs: [
            'Bản đồ độ phủ thị trường chỉ ra 11 tỉnh khu vực Tây Nguyên, Duyên hải Nam Trung Bộ và Tây Bắc hiện mới đạt mật độ 1–2 đại lý/tỉnh, chưa tương xứng với tốc độ đô thị hóa và phát triển khu công nghiệp mới. Đây là dư địa tăng trưởng ít cạnh tranh về giá trong năm 2027.',
            'Ngoài ra, phân khúc khách hàng khối nhà máy FDI, bệnh viện tư nhân và chuỗi bán lẻ đang có nhu cầu cao về giải pháp trọn gói có hóa đơn chứng từ chuẩn và bảo trì dài hạn.'
          ],
          bullets: [
            'Mục tiêu mở mới tối thiểu 85 đại lý cấp 1 & cấp 2 tại các tỉnh vùng trắng trong năm 2027.',
            'Thiết lập thêm kho trung chuyển vệ tinh tại Cần Thơ và Nghệ An để cắt giảm thời gian giao hàng.',
            'Thành lập nhóm Key Account chuyên trách khối nhà máy FDI tại Bắc Ninh, Hải Phòng, Bình Dương, Đồng Nai.'
          ]
        },
        {
          id: 'sal-p12', tocLabel: '4.3. Quản trị rủi ro bán hàng và kiểm soát công nợ khó đòi',
          heading: '4.3. Quản trị rủi ro bán hàng và kiểm soát công nợ khó đòi',
          paragraphs: [
            'Trong bối cảnh mở rộng doanh số nhanh, công tác kiểm soát công nợ được đặt lên hàng đầu. Tỷ lệ nợ quá hạn trên 30 ngày toàn khối kinh doanh được giữ ở mức thấp 2,1% nhờ quy trình phê duyệt hạn mức tín dụng độc lập giữa Sales và Tài chính.',
            'Khi một đại lý chậm thanh toán quá 07 ngày, hệ thống tự động gửi thông báo nhắc hạn đến cả đại lý và ASM phụ trách, đồng thời tạm khóa tạo đơn công nợ mới cho tới khi thanh toán phần quá hạn.'
          ],
          quote: 'Tăng trưởng doanh số phải đi đôi với an toàn dòng tiền. Doanh số không thu được tiền đúng hạn sẽ làm xói mòn trực tiếp lợi nhuận của toàn doanh nghiệp.'
        },
        {
          id: 'sal-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH HÀNH ĐỘNG ĐẠT MỤC TIÊU 1.050 TỶ NĂM 2027', tocLabel: '5.1. Phân bổ chỉ tiêu doanh số 2027 theo khu vực và quý',
          heading: '5.1. Phân bổ chỉ tiêu doanh số 2027 theo khu vực và quý',
          paragraphs: [
            'Mục tiêu doanh thu năm 2027 được Đại hội cổ đông thông qua là 1.050 tỷ đồng (tăng trưởng +24,6% so với thực hiện 2026). Để đảm bảo tính khả thi, chỉ tiêu được phân bổ theo nhịp độ mùa vụ: Quý I (20%), Quý II (24%), Quý III (26%) và Quý IV (30%).',
            'Trong đó, 720 tỷ đồng dự kiến đến từ khai thác tăng trưởng trên tệp khách hàng hiện hữu (upsell/cross-sell), 210 tỷ đồng từ 85 đại lý mở mới và 120 tỷ đồng từ nhóm hợp đồng dự án B2B lớn.'
          ],
          table: {
            headers: ['Khu vực / Kênh (Tỷ VNĐ)', 'Thực hiện 2026', 'Chỉ tiêu 2027', 'Tăng trưởng (%)'],
            rows: [
              ['TP.HCM & Đông Nam Bộ', '348,4', '430,0', '+23,4%'],
              ['Hà Nội & Đồng bằng Sông Hồng', '276,2', '342,0', '+23,8%'],
              ['Miền Trung & Tây Nguyên', '114,0', '146,0', '+28,1%'],
              ['Đồng bằng Sông Cửu Long', '104,0', '132,0', '+26,9%']
            ]
          }
        },
        {
          id: 'sal-p14', tocLabel: '5.2. Chương trình hành động 100 ngày đầu năm & Số hóa bán hàng',
          heading: '5.2. Chương trình hành động 100 ngày đầu năm & Số hóa bán hàng',
          paragraphs: [
            'Ngay từ tuần đầu tháng 01/2027, Khối Kinh doanh phát động chiến dịch "Mở hàng Khai xuân — Vượt đỉnh Q1" với gói hỗ trợ trưng bày và chiết khấu nhập hàng đầu năm dành cho các đại lý ký gia hạn hợp đồng nguyên tắc trước ngày 20/01/2027.',
            'Song song, triển khai ứng dụng DMS Mobile phiên bản mới cho toàn bộ 96 nhân viên bán hàng giúp check-in vị trí GPS tại điểm bán, lên đơn hàng tức thì qua điện thoại, kiểm tra tồn kho thực tế và theo dõi tiến độ hoa hồng cá nhân theo ngày.'
          ],
          bullets: [
            'Tháng 01/2027: Tổ chức Hội nghị Khách hàng Toàn quốc 2027 tại TP.HCM và Hà Nội.',
            'Tháng 02/2027: Tuyển dụng và đào tạo hoàn tất 18 chuyên viên kinh doanh khu vực vùng trắng.',
            'Tháng 03/2027: Đạt tối thiểu 215 tỷ đồng doanh số Quý I (hoàn thành 102% kế hoạch quý).'
          ]
        },
        {
          id: 'sal-p15', chapter: 'PHỤ LỤC CHÍNH SÁCH & BẢNG GIÁ ĐẠI LÝ', tocLabel: 'Phụ lục 1: Bảng khung chiết khấu và thưởng doanh số NPP 2027',
          heading: 'Phụ lục 1: Bảng khung chiết khấu và thưởng doanh số NPP 2027',
          paragraphs: [
            'Khung chiết khấu dưới đây áp dụng đối với đơn hàng thanh toán đúng hạn theo Hợp đồng nguyên tắc năm 2027, không áp dụng đồng thời với các lô hàng thanh lý hoặc đấu thầu giá đặc biệt.'
          ],
          table: {
            headers: ['Mức doanh số Quý (Triệu ₫)', 'Chiết khấu trên đơn', 'Thưởng đạt quý (Cộng thêm)', 'Hạn mức nợ tối đa'],
            rows: [
              ['Từ 2.500 triệu trở lên', '14,0%', '+ 3,5% tổng doanh số', '1.800 triệu (30 ngày)'],
              ['Từ 1.000 đến < 2.500 triệu', '11,0%', '+ 2,5% tổng doanh số', '900 triệu (30 ngày)'],
              ['Từ 400 đến < 1.000 triệu', '8,0%', '+ 1,5% tổng doanh số', '400 triệu (15 ngày)'],
              ['Dưới 400 triệu', '6,0%', '+ 0,5% hỗ trợ vận chuyển', 'Thanh toán trước']
            ]
          }
        },
        {
          id: 'sal-p16', tocLabel: 'Phụ lục 2: Danh sách điều khoản cam kết và Xác nhận phê duyệt',
          heading: 'Phụ lục 2: Cam kết thực thi và Xác nhận phê duyệt Kế hoạch 2027',
          paragraphs: [
            'Ban Giám đốc Khối Kinh doanh cam kết bám sát mục tiêu doanh thu 1.050 tỷ đồng, thực hiện báo cáo giao ban Pipeline hàng tuần và phối hợp chặt chẽ cùng Phòng Tài chính, Kho vận, Marketing để đảm bảo tỷ suất lợi nhuận mục tiêu của Công ty.'
          ],
          bullets: [
            'Họp rà soát doanh số và công nợ hàng tuần vào 08:30 sáng thứ Hai.',
            'Đánh giá điều chỉnh chính sách khuyến mãi linh hoạt vào ngày 25 hàng tháng.',
            'Báo cáo tiến độ mở mới đại lý vùng trắng gửi Tổng Giám đốc định kỳ ngày 15 và 30.'
          ],
          table: {
            headers: ['Giám đốc KD Toàn quốc', 'Giám đốc Kênh B2B', 'Giám đốc Tài chính', 'Tổng Giám đốc'],
            rows: [
              ['(Trình kế hoạch)', '(Đã thống nhất KPI)', '(Đã duyệt chính sách CK)', '(Ký duyệt ban hành)'],
              ['Phạm Quốc Bảo', 'Nguyễn Hoàng Hải', 'Lê Thị Minh Tâm', 'Đặng Văn Thành']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Doanh số Thực tế vs Chỉ tiêu theo Tháng 2026 (Tỷ VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [68, 72, 76, 82, 88, 96],
        s2: [62, 65, 70, 75, 80, 88],
        s1Name: 'Thực đạt',
        s2Name: 'Chỉ tiêu'
      },
      tabs: [
        {
          name: 'Doanh_so_Sale_2026',
          title: 'BẢNG THEO DÕI DOANH SỐ BÁN HÀNG & HOA HỒNG ĐỘI SALE NĂM 2026 (ĐVT: VNĐ)',
          subtitle: 'Khối Kinh doanh Toàn quốc • 320 đơn hàng B2B & Đại lý phát sinh liên tục • Đã đối soát thu tiền',
          headers: ['Ngày ĐH', 'Mã ĐH', 'Đại lý / Khách hàng B2B', 'Sản phẩm / Gói hợp đồng', 'SL', 'Đơn giá', 'Doanh số', 'Chiết khấu & GV', 'Lợi nhuận gộp', 'Trạng thái'],
          codePrefix: 'SO26-',
          rowCount: 320,
          entities: [
            'NPP Điện máy Phương Nam — TP.HCM', 'Công ty CP Thương mại Hoàng Gia — HN', 'Đại lý Tân Tiến Phát — Bình Dương',
            'Siêu thị Thiết bị Minh Long — Đà Nẵng', 'NPP Vật tư KCN Bắc Thăng Long', 'Công ty TNHH Kim Thành — Hải Phòng',
            'Đại lý Cấp 1 Hưng Thịnh — Cần Thơ', 'Hệ thống Chuỗi MT EcoMart', 'Công ty CP Kỹ thuật Sao Mai — Đồng Nai',
            'NPP Đại Việt — Nghệ An', 'TNHH Thương mại An Bình — Khánh Hòa', 'Đại lý Thành Công — Đắk Lắk',
            'Công ty CP Đầu tư Nam Á — Long An', 'NPP Hồng Hà — Thái Nguyên', 'Chuỗi Cửa hàng Đông Phương — Huế',
            'Công ty TNHH Quốc tế Vạn Phát — Quảng Ninh'
          ],
          items: [
            { name: 'Bộ thiết bị chuyên dụng Series Pro X200', unit: 'Bộ', basePrice: 14500000, costRate: 0.68 },
            { name: 'Gói giải pháp tích hợp quản lý điểm bán POS', unit: 'Gói', basePrice: 28000000, costRate: 0.59 },
            { name: 'Thiết bị thế hệ mới Smart-X 2026 bản chuẩn', unit: 'Chiếc', basePrice: 19200000, costRate: 0.65 },
            { name: 'Lô hàng vật tư tiêu hao đại lý cấp 1', unit: 'Lô', basePrice: 8600000, costRate: 0.62 },
            { name: 'Hợp đồng bảo trì SLA mở rộng 24 tháng', unit: 'HĐ', basePrice: 22000000, costRate: 0.48 },
            { name: 'Hệ thống quầy kệ trưng bày chuẩn MT', unit: 'Bộ', basePrice: 11800000, costRate: 0.71 },
            { name: 'Combo thiết bị triển khai chi nhánh mới', unit: 'Combo', basePrice: 36500000, costRate: 0.64 },
            { name: 'Phụ kiện nâng cấp và linh kiện thay thế chính hãng', unit: 'Thùng', basePrice: 7400000, costRate: 0.58 }
          ],
          statuses: ['Đã thu tiền', 'Đã giao hàng', 'Chờ thanh toán', 'Đạt thưởng quý', 'Đang vận chuyển']
        },
        {
          name: 'Danh_sach_Dai_ly',
          title: 'DANH SÁCH NHÀ PHÂN PHỐI, ĐẠI LÝ KÝ HỢP ĐỒNG NGUYÊN TẮC 2026–2027',
          subtitle: 'Quản lý phân hạng Kim Cương / Vàng / Bạc, chỉ tiêu Sell-in và hạn mức công nợ',
          headers: ['Ngày ký', 'Mã ĐL', 'Tên Nhà phân phối / Đại lý', 'Khu vực & Hạng đối tác', 'Hạn mức (Tr)', 'Chỉ tiêu Q4', 'Doanh số lũy kế', 'Đã thanh toán', 'Công nợ còn', 'Xếp hạng'],
          codePrefix: 'DL-',
          rowCount: 280,
          entities: [
            'NPP Phương Nam', 'TM Hoàng Gia', 'ĐL Tân Tiến Phát', 'ST Minh Long', 'NPP Bắc Thăng Long',
            'TNHH Kim Thành', 'ĐL Hưng Thịnh', 'Chuỗi EcoMart', 'KT Sao Mai', 'NPP Đại Việt',
            'TM An Bình', 'ĐL Thành Công', 'ĐT Nam Á', 'NPP Hồng Hà', 'CH Đông Phương', 'QT Vạn Phát'
          ],
          items: [
            { name: 'Khu vực TP.HCM & ĐNB — Hợp đồng NPP Cấp 1', unit: 'HĐ', basePrice: 95000000, costRate: 0.85 },
            { name: 'Khu vực Hà Nội & ĐBSH — Hợp đồng ĐL Vàng', unit: 'HĐ', basePrice: 68000000, costRate: 0.82 },
            { name: 'Khu vực Miền Trung — Hợp đồng ĐL Bạc', unit: 'HĐ', basePrice: 42000000, costRate: 0.78 },
            { name: 'Khu vực Miền Tây — Hợp đồng ĐL Độc quyền tỉnh', unit: 'HĐ', basePrice: 54000000, costRate: 0.80 },
            { name: 'Kênh Chuỗi Siêu thị MT — Hợp đồng Toàn quốc', unit: 'HĐ', basePrice: 120000000, costRate: 0.88 }
          ],
          statuses: ['Kim Cương', 'Hạng Vàng', 'Hạng Bạc', 'Mới mở Q4', 'Đạt KPI 100%']
        },
        {
          name: 'CRM_Pipeline_B2B',
          title: 'THEO DÕI CƠ HỘI BÁN HÀNG B2B KEY ACCOUNT (OPEN PIPELINE Q1/2027)',
          subtitle: 'Quản lý phễu cơ hội từ tiếp cận đến chốt hợp đồng',
          headers: ['Ngày tạo', 'Mã Deal', 'Khách hàng doanh nghiệp', 'Gói giải pháp chào bán', 'SL', 'Giá trị đơn', 'Tổng giá trị', 'Chi phí dự kiến', 'Biên kỳ vọng', 'Giai đoạn'],
          codePrefix: 'CRM-',
          rowCount: 260,
          entities: [
            'Tập đoàn Dệt may Việt Thắng', 'Công ty CP Thực phẩm Bibica', 'KCN VSIP Bình Dương',
            'Bệnh viện Đa khoa Tâm Anh', 'Công ty CP Vận tải Gemadept', 'Tập đoàn Thaco Trường Hải',
            'Công ty CP Thủy sản Minh Phú', 'Nhà máy Điện tử Foxconn Bắc Giang', 'Hệ thống Nhà thuốc Pharmacity',
            'Công ty CP Nhựa Duy Tân', 'Tổng Công ty Bưu điện VNPost', 'Tập đoàn Hoa Sen'
          ],
          items: [
            { name: 'Gói trang bị hệ thống đồng bộ cho nhà máy sản xuất', unit: 'Gói', basePrice: 58000000, costRate: 0.64 },
            { name: 'Hợp đồng cung cấp thiết bị cho chuỗi 30 chi nhánh', unit: 'HĐ', basePrice: 74000000, costRate: 0.61 },
            { name: 'Giải pháp nâng cấp hạ tầng kho vận thông minh', unit: 'Dự án', basePrice: 86000000, costRate: 0.66 },
            { name: 'Gói bảo trì định kỳ toàn hệ thống 36 tháng', unit: 'HĐ', basePrice: 34000000, costRate: 0.49 }
          ],
          statuses: ['Chờ ký HĐ', 'Đàm phán giá', 'Đã gửi báo giá', 'Đang demo', 'Chốt thành công']
        },
        {
          name: 'KPI_Nhan_vien',
          title: 'BẢNG TỔNG HỢP CHỈ TIÊU KPI ĐỘI NGŨ SALE THEO VÙNG Q4/2026',
          subtitle: 'Xếp hạng thành tích cá nhân phục vụ xét thưởng cuối năm',
          headers: ['Ngày chốt', 'Mã NV', 'Nhân viên kinh doanh', 'Vùng / Kênh phụ trách', 'Số ĐH', 'KPI Tháng', 'Thực đạt', 'Chi phí BH', 'Hoa hồng', 'Xếp hạng'],
          codePrefix: 'SL-',
          rowCount: 60,
          entities: ['Vùng TP.HCM', 'Vùng Hà Nội', 'Vùng Miền Trung', 'Vùng Miền Tây', 'Kênh B2B Key Account'],
          items: [
            { name: 'Chỉ tiêu doanh số quý kênh Phân phối GT', unit: 'Quý', basePrice: 48000000, costRate: 0.08 },
            { name: 'Chỉ tiêu doanh số và mở mới đại lý B2B', unit: 'Quý', basePrice: 62000000, costRate: 0.09 },
            { name: 'Chỉ tiêu doanh số chuỗi bán lẻ hiện đại MT', unit: 'Quý', basePrice: 54000000, costRate: 0.07 }
          ],
          statuses: ['Top Performer', 'Vượt KPI', 'Đạt KPI', 'Cần tăng tốc', 'Xuất sắc']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN PHÂN PHỐI & THƯƠNG MẠI ĐẠI PHÁT',
      branch: 'TRUNG TÂM KINH DOANH & KÊNH ĐẠI LÝ TOÀN QUỐC',
      mst: '0309481275',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '112.840', cash: '2.150', bank: '110.690', receivable: '148.920', payable: '86.410',
        rev: '96.400', cost: '68.120', profit: '28.280', stock: '94.350',
        arTotal: '148.920', arOverdue: '14.200', arInTerm: '134.720', arPct: 10,
        apTotal: '86.410', apOverdue: '5.100', apInTerm: '81.310', apPct: 6,
        yearRev: '842.600', yearCost: '698.400', yearProfit: '144.200'
      },
      partners: [
        'NPP Điện máy Phương Nam', 'Công ty CP Thương mại Hoàng Gia', 'Đại lý Tân Tiến Phát', 'Siêu thị Minh Long Đà Nẵng',
        'NPP Bắc Thăng Long', 'TNHH Kim Thành Hải Phòng', 'Đại lý Hưng Thịnh Cần Thơ', 'Hệ thống Chuỗi EcoMart',
        'Công ty CP Kỹ thuật Sao Mai', 'NPP Đại Việt Nghệ An', 'TNHH An Bình Khánh Hòa', 'Đại lý Thành Công',
        'Công ty CP Đầu tư Nam Á', 'NPP Hồng Hà Thái Nguyên', 'Chuỗi Cửa hàng Đông Phương', 'TNHH Vạn Phát'
      ],
      descriptions: [
        { desc: 'Xuất bán lô hàng thiết bị theo HĐ nguyên tắc đại lý', debit: '131', credit: '5111', prefix: 'BH' },
        { desc: 'Thu tiền công nợ bán hàng đại lý chuyển khoản', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Hạch toán chiết khấu thương mại đạt doanh số quý', debit: '5211', credit: '131', prefix: 'CK' },
        { desc: 'Chi thưởng hoa hồng doanh số đội ngũ Sales tháng', debit: '6411', credit: '3341', prefix: 'HH' },
        { desc: 'Chi phí vận chuyển giao hàng đại lý liên tỉnh', debit: '6417', credit: '331', prefix: 'VC' },
        { desc: 'Chi hỗ trợ lắp đặt quầy kệ trưng bày POSM điểm bán', debit: '6418', credit: '1121', prefix: 'POSM' },
        { desc: 'Thu tiền ký quỹ đảm bảo hợp đồng NPP cấp 1', debit: '1121', credit: '344', prefix: 'KQ' },
        { desc: 'Xuất kho hàng hóa giao đơn hàng B2B Key Account', debit: '632', credit: '1561', prefix: 'XK' }
      ],
      inventoryItems: [
        { name: 'Bộ thiết bị chuyên dụng Series Pro X200', qty: '310,00', val: '30.560', color: '#0068b7' },
        { name: 'Thiết bị Smart-X 2026 bản chuẩn', qty: '245,00', val: '28.140', color: '#14b8a6' },
        { name: 'Hệ thống giải pháp POS tích hợp', qty: '118,00', val: '19.480', color: '#f97316' },
        { name: 'Bộ quầy kệ trưng bày chuẩn MT', qty: '86,00', val: '7.120', color: '#38bdf8' },
        { name: 'Vật tư phụ kiện thay thế chính hãng', qty: '920,00', val: '5.840', color: '#8b5cf6' },
        { name: 'Hàng khuyến mãi & quà tặng hội nghị', qty: '450,00', val: '3.210', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'TỔNG KẾT KINH DOANH 2026 & MỤC TIÊU 1.050 TỶ 2027', subtitle: 'Hội nghị Chiến lược Khối Kinh doanh Toàn quốc • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Thực hiện doanh số 2026: 842,6 tỷ đồng (+21,8% YoY)', 'Hoàn thành 107,4% kế hoạch năm trên cả 04 khu vực', 'Mạng lưới đại lý nguyên tắc mở rộng lên 318 đối tác', 'Mục tiêu 2027: 1.050 tỷ đồng (+24,6%)'], chartTitle: 'QUỸ ĐẠO DOANH SỐ 2023–2027 (TỶ ₫)', chartBars: [{ label: '2024', val: 58 }, { label: '2025', val: 72 }, { label: '2026', val: 86 }, { label: 'KH 2027', val: 100 }], notes: 'Bắt đầu phiên báo cáo tổng kết năm khối Sales.' },
      { title: '2. Chương trình Nghị sự Tổng kết', subtitle: 'Đánh giá đa chiều từ số liệu Sell-in, Sell-out đến sức khỏe kênh', tag: 'MỤC LỤC', bullets: ['1. Kết quả doanh số theo vùng miền và kênh phân phối', '2. Hiệu suất đội ngũ Sale, phễu CRM và chu kỳ chốt đơn', '3. Sức khỏe mạng lưới 318 đại lý & chính sách chiết khấu mới', '4. Chiến lược phủ vùng trắng và kế hoạch 100 ngày đầu 2027'], chartTitle: 'TỶ LỆ ĐẠT CHỈ TIÊU THEO KÊNH (%)', chartBars: [{ label: 'GT', val: 105 }, { label: 'B2B', val: 112 }, { label: 'MT', val: 118 }, { label: 'Online', val: 124 }], notes: 'Mọi kênh bán hàng đều vượt kế hoạch năm.' },
      { title: '3. Diễn biến Thị trường & Cơ hội Ngành 2026', subtitle: 'Nhu cầu hiện đại hóa thiết bị doanh nghiệp tăng mạnh cuối năm', tag: 'THỊ TRƯỜNG', bullets: ['Sức mua khối sản xuất & dịch vụ hồi phục rõ từ Quý II/2026', 'Khách hàng B2B ưu tiên nhà cung cấp có SLA bảo hành 24h', 'Kênh bán lẻ hiện đại MT mở rộng nhanh tại các đô thị loại 2', 'Xu hướng số hóa đặt hàng B2B giúp tăng tần suất nhập lại'], chartTitle: 'TỐC ĐỘ TĂNG TRƯỞNG CÁC KÊNH (%)', chartBars: [{ label: 'Online', val: 96 }, { label: 'MT', val: 82 }, { label: 'B2B', val: 68 }, { label: 'GT', val: 54 }], notes: 'Kênh MT và Online dẫn đầu đà tăng trưởng.' },
      { title: '4. Kết quả Doanh thu theo 04 Khu vực Thị trường', subtitle: 'TP.HCM và Hà Nội chiếm 74,1% — Miền Tây tăng trưởng ấn tượng', tag: 'KHU VỰC', bullets: ['TP.HCM & Đông Nam Bộ: 348,4 tỷ (108,9% KH)', 'Hà Nội & ĐBSH: 276,2 tỷ (106,2% KH)', 'Miền Trung & Tây Nguyên: 114,0 tỷ (105,6% KH)', 'Đồng bằng Sông Cửu Long: 104,0 tỷ (107,8% KH)'], chartTitle: 'ĐÓNG GÓP DOANH SỐ THEO VÙNG (TỶ ₫)', chartBars: [{ label: 'TP.HCM', val: 100 }, { label: 'Hà Nội', val: 79 }, { label: 'M.Trung', val: 33 }, { label: 'M.Tây', val: 30 }], notes: 'Miền Tây tăng 26% nhờ mở mới 19 đại lý.' },
      { title: '5. Hiệu quả Khai thác Kênh B2B Key Account', subtitle: '219,1 tỷ đồng — Tỷ lệ gia hạn hợp đồng đạt 91,5%', tag: 'KÊNH B2B', bullets: ['Chốt mới 44 hợp đồng khung doanh nghiệp quy mô >1 tỷ/năm', 'Giá trị đơn hàng trung bình (AOV) tăng 25,5% lên 182 triệu đồng', 'Bán chéo gói bảo trì SLA thành công cho 68% khách hàng thiết bị', 'Ký thỏa thuận đối tác chiến lược với 06 khu công nghiệp lớn'], chartTitle: 'GIÁ TRỊ ĐƠN HÀNG TRUNG BÌNH (TRIỆU ₫)', chartBars: [{ label: 'Q1', val: 68 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 100 }], notes: 'Chiến lược bán giải pháp trọn gói giúp tăng AOV.' },
      { title: '6. Cơ cấu Danh mục Sản phẩm & Biên Lợi nhuận', subtitle: 'Sản phẩm mới Smart-X 2026 nhanh chóng chiếm 17,3% doanh thu', tag: 'SẢN PHẨM', bullets: ['Series Pro: 312,5 tỷ (37,1%) — sản phẩm chủ lực dẫn lưu lượng', 'Giải pháp tích hợp: 228,4 tỷ (27,1%) — biên gộp 34,8%', 'Smart-X 2026: 146,2 tỷ (17,3%) — vượt 32% dự báo ra mắt', 'Phụ kiện & Gói SLA: 155,5 tỷ (18,5%) — doanh thu lặp lại cao'], chartTitle: 'DOANH THU THEO NHÓM SẢN PHẨM (TỶ)', chartBars: [{ label: 'Series Pro', val: 100 }, { label: 'Giải pháp', val: 73 }, { label: 'Smart-X', val: 47 }, { label: 'SLA/PK', val: 50 }], notes: 'Đẩy mạnh tỷ trọng nhóm giải pháp biên cao trong 2027.' },
      { title: '7. Năng suất Đội ngũ Kinh doanh (96 Chiến binh Sale)', subtitle: 'Doanh số bình quân đạt 8,78 tỷ/người/năm (+14,2% YoY)', tag: 'ĐỘI NGŨ', bullets: ['76% nhân viên kinh doanh đạt từ 100% KPI quý trở lên', '18 Top Performers đạt ngưỡng trên 125% chỉ tiêu năm', 'Chu kỳ chốt Deal B2B rút ngắn từ 38 ngày còn 29 ngày', 'Tỷ lệ nghỉ việc đội ngũ Sales nòng cốt chỉ ở mức 6,2%'], chartTitle: 'NĂNG SUẤT BÌNH QUÂN / SALE (TỶ/NĂM)', chartBars: [{ label: '2023', val: 64 }, { label: '2024', val: 74 }, { label: '2025', val: 86 }, { label: '2026', val: 100 }], notes: 'Đào tạo kèm cặp thực địa giúp nhân viên mới ra số nhanh.' },
      { title: '8. Phân tích Phễu CRM & Open Pipeline Q1/2027', subtitle: '340 tỷ đồng cơ hội đang mở — 112 tỷ ở bước đàm phán cuối', tag: 'PIPELINE', bullets: ['4.280 cơ hội mới được đưa vào phễu CRM trong năm 2026', 'Tỷ lệ chuyển đổi SQL -> Closed-Won đạt 24,8% (+3,4 điểm %)', 'Độ chính xác dự báo doanh thu tháng đạt 93,5%', '112 tỷ đồng dự kiến chốt ký ngay trong tháng 01–02/2027'], chartTitle: 'PHỄU CƠ HỘI CHUYỂN TIẾP Q1/2027 (TỶ)', chartBars: [{ label: 'Tiếp cận', val: 100 }, { label: 'Báo giá', val: 68 }, { label: 'Đàm phán', val: 45 }, { label: 'Chờ ký', val: 27 }], notes: 'Tập trung hỗ trợ chốt nhóm 64 tỷ đang đàm phán.' },
      { title: '9. Phân tầng & Sức khỏe Mạng lưới 318 Đại lý', subtitle: '24 NPP Kim Cương + 68 ĐL Vàng đóng góp 76% tổng doanh thu kênh', tag: 'ĐẠI LÝ', bullets: ['Mở mới ròng 73 đại lý ký hợp đồng nguyên tắc trong năm 2026', 'Tỷ lệ đại lý nhập hàng đều đặn hàng tháng (Active Rate) đạt 89%', '100% NPP cấp 1 tuân thủ chuẩn hóa vùng bảo hộ và giá RRP', 'Triển khai cổng đặt hàng B2B tự phục vụ giảm 50% sai sót đơn'], chartTitle: 'TỶ TRỌNG DOANH SỐ THEO HẠNG ĐẠI LÝ (%)', chartBars: [{ label: 'Kim Cương', val: 100 }, { label: 'Vàng', val: 85 }, { label: 'Bạc', val: 42 }, { label: 'Thành viên', val: 18 }], notes: 'Chăm sóc giữ vững 24 NPP Kim Cương là ưu tiên số 1.' },
      { title: '10. Hiệu quả Hỗ trợ Điểm bán & Đồng hành Sell-out', subtitle: '1.450 bộ quầy kệ POSM — Sell-out tại điểm lắp tăng +28%', tag: 'SELL-OUT', bullets: ['Đầu tư 1.450 bộ trưng bày nhận diện chuẩn tại GT & MT', 'Thực hiện 08 hội thảo khách hàng tỉnh thu hút 1.200 chủ shop', 'Ứng dụng quét mã QR bảo hành tích điểm đạt 42.000 lượt kích hoạt', 'Đội ASM bám sát thị trường 04 ngày/tuần hỗ trợ đẩy hàng tồn kho'], chartTitle: 'TĂNG TRƯỞNG SELL-OUT SAU LẮP POSM (%)', chartBars: [{ label: 'Trước', val: 68 }, { label: 'Tháng 1', val: 84 }, { label: 'Tháng 2', val: 92 }, { label: 'Tháng 3', val: 100 }], notes: 'Tiếp tục đầu tư 600 bộ POSM cho các điểm bán mới 2027.' },
      { title: '11. Kiểm soát Công nợ & Chất lượng Doanh thu', subtitle: 'Nợ quá hạn trên 30 ngày giữ ở mức thấp 2,1% tổng doanh thu', tag: 'CÔNG NỢ', bullets: ['90,5% công nợ đại lý thanh toán đúng hạn hoặc sớm hạn', 'Áp dụng khóa tạo đơn công nợ tự động khi quá hạn >7 ngày', '100% hạn mức nợ trên 1,5 tỷ có bảo lãnh ngân hàng hoặc ký quỹ', 'Hoa hồng Sales gắn trực tiếp với doanh số tiền thực thu'], chartTitle: 'TỶ LỆ THU TIỀN ĐÚNG HẠN THEO QUÝ (%)', chartBars: [{ label: 'Q1', val: 84 }, { label: 'Q2', val: 88 }, { label: 'Q3', val: 90 }, { label: 'Q4', val: 93 }], notes: 'Cân bằng hoàn hảo giữa tốc độ tăng trưởng và an toàn.' },
      { title: '12. So sánh Năng lực Cạnh tranh với Đối thủ', subtitle: 'Thị phần tăng lên 19,5% nhờ SLA 24h và tỷ lệ sẵn hàng 98,2%', tag: 'ĐỐI THỦ', bullets: ['Thị phần phân khúc trung-cao cấp tăng 2,3 điểm % trong năm', 'Tỷ lệ đáp ứng hàng sẵn kho (Fill Rate) đạt 98,2% vượt đối thủ', 'Biên lợi nhuận đại lý cạnh tranh hơn đối thủ từ 2% – 3,5%', 'Duy trì kỷ luật giá RRP không để xảy ra chiến tranh phá giá'], chartTitle: 'ĐIỂM ĐÁNH GIÁ TỪ ĐẠI LÝ (/100)', chartBars: [{ label: 'Đại Phát', val: 94 }, { label: 'Đối thủ A', val: 78 }, { label: 'Đối thủ B', val: 82 }, { label: 'TB Ngành', val: 75 }], notes: 'Tốc độ bảo hành 24h là điểm khác biệt lớn nhất.' },
      { title: '13. Chiến lược Phủ Vùng Trắng & Mở mới 85 Đại lý 2027', subtitle: 'Tập trung 11 tỉnh Tây Nguyên, Duyên hải Nam Trung Bộ & Tây Bắc', tag: 'MỞ RỘNG', bullets: ['Khảo sát xong 140 nhà phân phối tiềm năng tại 11 tỉnh vùng trắng', 'Mở 02 kho trung chuyển vệ tinh tại Cần Thơ và Nghệ An', 'Gói hỗ trợ "Đối tác Khởi đầu 2027": hỗ trợ công nợ đợt đầu & POSM', 'Kỳ vọng đóng góp 210 tỷ đồng doanh thu mới trong năm 2027'], chartTitle: 'CHỈ TIÊU MỞ MỚI ĐẠI LÝ THEO VÙNG', chartBars: [{ label: 'M.Trung-TN', val: 96 }, { label: 'M.Tây', val: 82 }, { label: 'ĐBSH/TB', val: 74 }, { label: 'ĐNB', val: 58 }], notes: 'Tuyển 18 chuyên viên Sales địa bàn phụ trách vùng mới.' },
      { title: '14. Nâng cấp Chính sách Chiết khấu & Hợp đồng 2027', subtitle: 'Khuyến khích nhập đều theo quý và tăng tỷ trọng sản phẩm mới', tag: 'CHÍNH SÁCH', bullets: ['Duy trì chiết khấu đơn hàng 6% – 14% tùy phân hạng đối tác', 'Tăng thưởng quý thêm 0,5% cho đại lý đạt KPI dòng Smart-X 2026', 'Áp dụng thưởng năm (Rebate) cho đối tác tăng trưởng >=25% YoY', 'Ký điện tử Hợp đồng nguyên tắc 2027 hoàn tất trước 25/01/2027'], chartTitle: 'CƠ CẤU THƯỞNG CHIẾT KHẤU NPP (%)', chartBars: [{ label: 'CK Đơn', val: 95 }, { label: 'Thưởng Quý', val: 48 }, { label: 'Rebate Năm', val: 32 }, { label: 'POSM', val: 24 }], notes: 'Cơ chế thưởng lũy tiến thúc đẩy đại lý nhập trọn danh mục.' },
      { title: '15. Phân bổ Chỉ tiêu 1.050 Tỷ đồng theo Quý & Khu vực 2027', subtitle: 'TP.HCM (430 tỷ) • Hà Nội (342 tỷ) • Miền Trung (146 tỷ) • Miền Tây (132 tỷ)', tag: 'CHỈ TIÊU 2027', bullets: ['Quý I/2027: 210 tỷ (20%) — Khai xuân & gia hạn hợp đồng', 'Quý II/2027: 252 tỷ (24%) — Phủ vùng trắng & cao điểm B2B', 'Quý III/2027: 273 tỷ (26%) — Đẩy mạnh chuỗi MT & Smart-X', 'Quý IV/2027: 315 tỷ (30%) — Bứt phá chốt năm & dự án lớn'], chartTitle: 'LỘ TRÌNH DOANH SỐ 4 QUÝ NĂM 2027 (TỶ)', chartBars: [{ label: 'Q1 (210)', val: 67 }, { label: 'Q2 (252)', val: 80 }, { label: 'Q3 (273)', val: 87 }, { label: 'Q4 (315)', val: 100 }], notes: 'Mỗi ASM nhận kế hoạch chi tiết theo từng tuần bán hàng.' },
      { title: '16. Số hóa Bán hàng với DMS Mobile & CRM AI Scoring', subtitle: 'Giảm 50% thời gian báo cáo giấy — Lên đơn trực tiếp tại điểm bán', tag: 'CÔNG NGHỆ', bullets: ['100% nhân viên thị trường sử dụng DMS Mobile check-in & đặt đơn', 'Cập nhật tồn kho thời gian thực theo từng kho vùng cho Sales', 'Gợi ý đơn hàng thông minh (Next-best-SKU) theo lịch sử nhập của ĐL', 'Dashboard doanh số theo giờ giúp điều hành linh hoạt từng ngày cuối tháng'], chartTitle: 'TỶ LỆ ĐƠN HÀNG ĐẶT QUA APP B2B/DMS (%)', chartBars: [{ label: 'Q1', val: 65 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 95 }], notes: 'Tích hợp trực tiếp DMS vào kho vận và kế toán MISA.' },
      { title: '17. Chiến dịch Hành động 100 Ngày Đầu Năm 2027', subtitle: 'Tạo đà tăng tốc ngay từ tháng 01 để hoàn thành 210 tỷ Quý I', tag: '100 NGÀY', bullets: ['05/01 – 20/01: Hội nghị khách hàng & ký tái tục 100% NPP Kim Cương/Vàng', '01/02 – 28/02: Khai trương kho vệ tinh Cần Thơ & Nghệ An', '01/03 – 31/03: Chiến dịch "Phủ xanh Smart-X" tại 250 đại lý trọng điểm', 'Ngân sách kích cầu Q1 đề xuất: 4,2 tỷ đồng hỗ trợ bán ra'], chartTitle: 'MỤC TIÊU DOANH SỐ 3 THÁNG ĐẦU NĂM (TỶ)', chartBars: [{ label: 'Tháng 1', val: 62 }, { label: 'Tháng 2', val: 68 }, { label: 'Tháng 3', val: 84 }, { label: 'Tổng Q1', val: 100 }], notes: 'Xin phê duyệt gói ngân sách kích cầu 4,2 tỷ cho Q1.' },
      { title: '18. Cam kết Mục tiêu & Tổng kết Khối Kinh doanh', subtitle: 'Tốc độ — Kỷ luật — Đồng hành cùng Đối tác Phát triển', tag: 'TỔNG KẾT', bullets: ['Quyết tâm chinh phục cột mốc 1.050 tỷ đồng trong năm 2027', 'Mở rộng lên 400+ đại lý hợp đồng nguyên tắc phủ 63 tỉnh thành', 'Giữ vững tỷ lệ thu hồi công nợ đúng hạn trên 92%', 'Liên hệ điều phối: sales.ops@daiphat.vn • Hotline kênh ĐL: 1900 8866'], chartTitle: 'CHỈ SỐ CAM KẾT KHỐI KINH DOANH 2027', chartBars: [{ label: 'Doanh số', val: 100 }, { label: 'Mở mới ĐL', val: 94 }, { label: 'Thu nợ', val: 95 }, { label: 'Giữ chân B2B', val: 93 }], notes: 'Cảm ơn Ban Lãnh đạo và toàn thể anh em đội Sale!' }
    ],
    forms: {
      title: 'Khảo sát Mức độ Hài lòng Nhà Phân phối & Nhu cầu Nhập hàng Quý I/2027',
      description: 'Kính gửi Quý Đối tác Nhà phân phối & Đại lý, Khối Kinh doanh Đại Phát thực hiện khảo sát này nhằm nâng cao tốc độ giao vận, chính sách chiết khấu và hỗ trợ bán hàng Sell-out cho năm 2027.',
      responseCount: 248,
      mediaCaption: 'Hình minh họa: Quy trình Đặt hàng B2B, Chiết khấu & Hỗ trợ Bảo hành SLA 24h',
      flowTitle: 'QUY TRÌNH XỬ LÝ ĐƠN HÀNG ĐẠI LÝ & HỖ TRỢ SELL-OUT',
      flowSteps: [
        { title: '1. Đặt đơn DMS', sub: 'Kiểm tra tồn kho thực' },
        { title: '2. Duyệt tín dụng', sub: 'Tự động trong 15 phút' },
        { title: '3. Giao hàng SLA', sub: '24h–48h tới kho ĐL' },
        { title: '4. Thưởng & POSM', sub: 'Đối soát thưởng quý' }
      ],
      pieLabels: ['Rất hài lòng (52,4%)', 'Hài lòng (32,7%)', 'Cần tăng tốc giao hàng tỉnh (11,3%)', 'Ý kiến khác (3,6%)'],
      barLabels: ['Tăng ngân sách POSM điểm bán', 'Hỗ trợ gói hàng dùng thử mới', 'Ưu đãi thanh toán sớm đơn lớn', 'Đào tạo kỹ thuật cho thợ tỉnh'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Đối tác & Phân khu Thị trường',
          desc: 'Giúp đội ngũ Giám sát bán hàng khu vực hỗ trợ sát với đặc thù từng địa bàn.',
          questions: [
            { type: 'radio', title: 'Câu 1. Quý Đối tác hiện đang hoạt động tại khu vực nào?', required: true, options: ['TP. Hồ Chí Minh & Đông Nam Bộ', 'Hà Nội & Đồng bằng Sông Hồng', 'Miền Trung & Tây Nguyên', 'Đồng bằng Sông Cửu Long'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Quý Đối tác về quy trình đặt hàng và giao vận chuẩn SLA 24h mới triển khai', required: true, options: ['Rất thuận tiện, giao hàng nhanh đúng hẹn', 'Khá tốt, cần bổ sung theo dõi hành trình xe giao hàng', 'Thời gian giao về tuyến huyện cần rút ngắn thêm'] },
            { type: 'radio', title: 'Câu 3. Phân hạng hợp tác hiện tại của Quý Đối tác với Đại Phát?', required: true, options: ['Nhà phân phối Kim Cương (>= 10 tỷ/năm)', 'Đại lý hạng Vàng (4 – 10 tỷ/năm)', 'Đại lý hạng Bạc (1,5 – 4 tỷ/năm)', 'Đại lý Thành viên / Mới ký hợp đồng'] },
            { type: 'checkbox', title: 'Câu 4. Nhóm sản phẩm nào bán chạy nhất tại cửa hàng/khu vực của Quý Đối tác?', options: ['Dòng thiết bị tiêu chuẩn Series Pro', 'Hệ thống giải pháp tích hợp trọn gói', 'Sản phẩm thế hệ mới Smart-X 2026', 'Phụ kiện, vật tư thay thế chính hãng', 'Gói dịch vụ bảo trì mở rộng'] }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá Chất lượng Sản phẩm & Dịch vụ Hậu mãi',
          desc: 'Đo lường thực tế độ ổn định sản phẩm và tốc độ hỗ trợ từ đội ngũ Sales & Kỹ thuật.',
          questions: [
            { type: 'scale', title: 'Câu 5. Mức độ hài lòng chung của Quý Đối tác về chất lượng và độ bền sản phẩm Đại Phát?', lowLabel: '1 — Chưa đạt', highLabel: '5 — Rất hài lòng', required: true },
            { type: 'scale', title: 'Câu 6. Mức độ hỗ trợ kịp thời của Giám sát bán hàng (ASM) và nhân viên phụ trách địa bàn?', lowLabel: '1 — Chưa nhiệt tình', highLabel: '5 — Rất sát sao', required: true },
            { type: 'grid', title: 'Câu 7. Đánh giá từng khâu dịch vụ hỗ trợ đối tác trong năm 2026', rows: ['Tốc độ xác nhận và xuất kho đơn hàng', 'Chất lượng đóng gói và giao nhận vận chuyển', 'Thái độ và tốc độ xử lý bảo hành 24h', 'Tính minh bạch trong đối soát thưởng quý'], cols: ['Chưa tốt', 'Trung bình', 'Tốt', 'Xuất sắc'], required: true },
            { type: 'radio', title: 'Câu 8. Kênh đặt hàng nào Quý Đối tác thấy tiện lợi nhất hiện nay?', options: ['Đặt trực tiếp trên cổng/App Đại lý B2B', 'Đặt qua nhân viên kinh doanh phụ trách', 'Gửi đơn hàng qua Zalo OA / Email tổng đài CSKH'] }
          ]
        },
        {
          title: 'Phần 3/4: Chính sách Chiết khấu & Kế hoạch Nhập hàng Q1/2027',
          desc: 'Cơ sở để Đại Phát chuẩn bị lượng tồn kho dự trữ và phân bổ gói hỗ trợ đầu năm.',
          questions: [
            { type: 'scale', title: 'Câu 9. Mức độ hấp dẫn của chính sách chiết khấu và thưởng bậc thang hiện hành so với thị trường?', lowLabel: '1 — Kém cạnh tranh', highLabel: '5 — Rất cạnh tranh' },
            { type: 'grid', title: 'Câu 10. Mức độ quan tâm của Quý Đối tác tới các hình thức hỗ trợ bán ra (Sell-out) Q1/2027', rows: ['Tài trợ bộ quầy kệ trưng bày POSM mới', 'Tổ chức ngày hội kỹ thuật & giới thiệu sản phẩm tại tỉnh', 'Chiết khấu cộng thêm cho đơn khai xuân tháng 01', 'Chương trình tích điểm QR cho đội ngũ thợ lắp đặt'], cols: ['Không cần', 'Quan tâm nhẹ', 'Rất cần', 'Ưu tiên hàng đầu'] },
            { type: 'radio', title: 'Câu 11. Dự kiến tăng trưởng doanh số nhập hàng của Quý Đối tác trong Quý I/2027?', options: ['Tăng mạnh trên 25% so với cùng kỳ', 'Tăng ổn định 10% – 25%', 'Duy trì tương đương mức Quý IV/2026', 'Đang cân nhắc tùy sức mua sau Tết'] },
            { type: 'checkbox', title: 'Câu 12. Quý Đối tác cần hỗ trợ ấn phẩm/vật tư POSM nào trong đợt giao hàng đầu tháng 01/2027?', options: ['Kệ trưng bày đứng có đèn LED nhận diện', 'Standee & Bảng hiệu ngoài trời đại lý chính hãng', 'Catalogue bảng giá mới 2027 bản in', 'Áo đồng phục kỹ thuật và quà tặng khách mua hàng'] }
          ]
        },
        {
          title: 'Phần 4/4: Đăng ký Hội nghị Khách hàng & Góp ý Trực tiếp',
          desc: 'Thư mời chính thức Hội nghị Khách hàng Toàn quốc 2027 sẽ được gửi theo thông tin xác nhận.',
          questions: [
            { type: 'radio', title: 'Câu 13. Quý Đối tác dự kiến tham dự Hội nghị Khách hàng 2027 tại khu vực nào?', options: ['Khu vực Miền Nam (TP. Hồ Chí Minh — 12/01/2027)', 'Khu vực Miền Bắc (Hà Nội — 16/01/2027)', 'Tham dự trực tuyến / Nhận tài liệu chính sách qua email'] },
            { type: 'scale', title: 'Câu 14. Mức độ sẵn sàng tiếp tục đồng hành lâu dài và mở rộng danh mục sản phẩm Đại Phát?', lowLabel: '1 — Cân nhắc', highLabel: '5 — Cam kết lâu dài' },
            { type: 'checkbox', title: 'Câu 15. Quý Đối tác quan tâm nhận nhóm sản phẩm mẫu nào trong kỳ trưng bày Q1/2027?', options: ['Series Pro X200 thế hệ mới', 'Thiết bị Smart-X tích hợp phần mềm quản lý', 'Bộ phụ kiện nâng cấp chính hãng', 'Hệ thống kệ trưng bày POSM tích hợp đèn LED'] },
            { type: 'grid', title: 'Câu 16. Đánh giá mức độ ưu tiên hỗ trợ về chính sách công nợ và vận chuyển trong năm 2027', rows: ['Nới rộng hạn mức công nợ theo doanh số quý', 'Tăng tần suất xe giao hàng tuyến tỉnh', 'Đào tạo kỹ thuật lắp đặt định kỳ cho thợ địa phương'], cols: ['Không cần', 'Cần cân nhắc', 'Rất cần thiết', 'Ưu tiên ngay'] },
            { type: 'text', title: 'Câu 17. Phản ánh về tình hình bán phá giá hoặc cạnh tranh không lành mạnh tại địa bàn (nếu có)', placeholder: 'Ghi rõ khu vực hoặc tên điểm bán để Phòng KD kiểm tra...' },
            { type: 'text', title: 'Câu 18. Tên Đại lý / Người đại diện và Đề xuất riêng dành cho Ban Giám đốc Đại Phát', placeholder: 'Ví dụ: ĐL Tân Tiến Phát — Đề xuất tăng hạn mức công nợ...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'SHOWROOM TRƯNG BÀY GIẢI PHÁP B2B & TRUNG TÂM ĐÀO TẠO ĐẠI LÝ',
      drawingName: 'MẶT BẰNG BỐ TRÍ SHOWROOM SẢN PHẨM, QUẦY KỆ & KHU DEMO',
      drawingCode: 'KT-SR01 / REV.02',
      designer: 'KTS. VÕ TRỌNG NGHĨA',
      checker: 'KS. PHẠM QUỐC BẢO',
      scale: '1:75',
      rooms: [
        'SẢNH ĐÓN TIẾP ĐỐI TÁC', 'KHU TRƯNG BÀY SERIES PRO', 'KHU DEMO SMART-X 2026', 'QUẦY TƯ VẤN KÝ HỢP ĐỒNG',
        'PHÒNG HỌP ĐẠI LÝ VIP', 'KHU TRẢI NGHIỆM GIẢI PHÁP POS', 'PHÒNG ĐÀO TẠO KỸ THUẬT', 'KHO HÀNG MẪU & POSM',
        'QUẦY TIẾP NHẬN BẢO HÀNH', 'PHÒNG GIÁM ĐỐC KINH DOANH', 'KHU VỰC LIVESTREAM B2B', 'LỐI THOÁT HIỂM & KHO'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ QUẦY KỆ TRƯNG BÀY & THIẾT BỊ DEMO',
      scheduleRows: [
        ['QK1', 'Hệ kệ trưng bày trung tâm có đèn LED', '3200×1200', '06', 'Thép sơn tĩnh điện'],
        ['DM1', 'Bàn trải nghiệm giải pháp Smart-X', '2400×900', '04', 'Tích hợp điện âm sàn'],
        ['LED', 'Màn hình LED trình chiếu P2.5', '4000×2200', '01', 'Độ sáng 1000 nits'],
        ['BT1', 'Bàn đàm phán ký hợp đồng VIP', '2200×1000', '03', 'Gỗ sồi tự nhiên'],
        ['BH1', 'Quầy tiếp nhận bảo hành nhanh', '1800×750', '02', 'Đá nhân tạo trắng'],
        ['AC2', 'Hệ thống đếm lưu lượng khách AI', 'Trần', '04', 'Báo cáo tuần']
      ]
    },
    ps: {
      brandBadge: 'ĐẠI PHÁT DISTRIBUTION',
      tagText: 'HỘI NGHỊ KHÁCH HÀNG',
      promoBadge: 'MỤC TIÊU 1.050 TỶ',
      headline: 'BỨT PHÁ DOANH SỐ 2027',
      subhead: 'Chính sách Chiết khấu Lên Tới 17,5% • Giao Hàng SLA 24h Toàn Quốc',
      footerLeft: 'Khối Kinh doanh Toàn quốc',
      footerRight: 'Hotline: 1900 8866',
      gradient: 'linear-gradient(145deg, #7c2d12 0%, #c2410c 52%, #9a3412 100%)',
      accentColor: '#fb923c',
      heroTitle: 'PARTNER SUMMIT & SALES KICKOFF 2027',
      layers: [
        { type: 'group', name: 'Partner_Header', expanded: true, children: [
          { id: 'logo', name: 'Logo_DaiPhat_Gold', color: '#facc15', kind: 'shape' },
          { id: 'badge', name: 'Tag_MucTieu_1050Ty', color: '#fb923c', kind: 'shape' },
          { id: 'tag', name: 'Text_HoiNghiKhachHang', color: '#fed7aa', kind: 'text' }
        ]},
        { type: 'group', name: 'Main_Headline_Group', expanded: true, children: [
          { id: 'text', name: 'Title_ButPhaDoanhSo', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subtitle_ChinhSachDaiLy', color: '#ffedd5', kind: 'text' },
          { id: 'foot', name: 'Footer_Hotline_1900', color: '#fdba74', kind: 'text' }
        ]},
        { type: 'group', name: 'Product_Showcase', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#ea580c,#f97316)', isVideoLayer: true },
          { id: 'mockup', name: 'Product_Hero_Podium', color: '#c2410c', kind: 'shape' },
          { id: 'rim', name: 'Rim_Light_Warm_Orange', color: '#fb923c', kind: 'shape' },
          { id: 'shadow', name: 'Drop_Shadow_Stage', color: '#431407', kind: 'shape' }
        ]},
        { type: 'group', name: 'Stage_Background', expanded: true, children: [
          { id: 'shapes', name: 'Dynamic_Speed_Lines', color: '#f97316', kind: 'shape' },
          { id: 'flare', name: 'Spotlight_Top_Center', color: '#fde047', kind: 'shape' },
          { id: 'grade', name: 'Color_Grade_Contrast', color: '#9a3412', kind: 'shape' },
          { id: 'bg', name: 'Background_Amber_Grad', color: 'linear-gradient(135deg,#7c2d12,#c2410c)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
