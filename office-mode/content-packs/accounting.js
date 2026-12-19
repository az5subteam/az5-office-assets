(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('accounting', {
    id: 'accounting',
    name: 'Kế toán – Tài chính – Kiểm toán',
    orgName: 'CÔNG TY CỔ PHẦN ĐẦU TƯ & THƯƠNG MẠI MINH ANH',
    deptName: 'Phòng Tài chính – Kế toán',
    docCode: 'Số: 204/BC-TCKT',
    docDate: 'Hà Nội, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Bao_cao_tai_chinh_hop_nhat_2026.xlsx', 'Bang_can_doi_phat_sinh_Q4_2026.xlsx', 'So_cai_tai_khoan_111_112_2026.xlsx', 'Ke_hoach_ngan_sach_dong_tien_2027.xlsx', 'Tong_hop_cong_no_phai_thu_131.xlsx'],
      misa: ['So_chi_tiet_tai_khoan_111_2026', 'Bang_can_doi_phat_sinh_Q4_2026', 'To_khai_thue_GTGT_T12_2026', 'Bao_cao_luu_chuyen_tien_te_2026', 'So_cai_tai_khoan_511_Doanh_thu'],
      autocad: ['So_do_kho_luu_tru_chung_tu_ke_toan.dwg', 'Mat_bang_phong_tai_chinh_ke_toan_T3.dwg', 'Bo_tri_khu_vuc_quy_tien_mat_va_ket_sat.dwg', 'So_do_luu_chuyen_ho_so_kiem_toan.dwg', 'Mat_bang_trung_tam_giao_dich_T1.dwg'],
      photoshop: ['Bia_Bao_cao_Thuong_nien_Tai_chinh_2026.psd', 'Infographic_Chi_so_Tai_chinh_Q4_2026.psd', 'Backdrop_Dai_hoi_Co_dong_2027.psd', 'Banner_Chuyen_doi_Hoa_don_Dien_tu.psd', 'Layout_Bao_cao_Kiem_toan_Doc_lap.psd'],
      word: ['Thuyet_minh_BCTC_nam_2026.docx', 'Bao_cao_kiem_toan_noi_bo_Q4_2026.docx', 'Quy_che_quan_ly_tai_chinh_v4.docx', 'To_trinh_phan_phoi_loi_nhuan_2026.docx', 'Bien_ban_doi_chieu_cong_no_cuoi_nam.docx'],
      powerpoint: ['Bao_cao_Tai_chinh_HDQT_Q4_2026.pptx', 'Ke_hoach_Ngan_sach_Dong_tien_2027.pptx', 'Tong_ket_Kiem_toan_Noi_bo_2026.pptx', 'Phan_tich_Bien_Loi_nhuan_va_Chi_phi.pptx', 'Trinh_bay_Phuong_an_Huy_dong_Von.pptx'],
      canva: ['Infographic_Ket_qua_Tai_chinh_2026', 'Slide_Hop_HDQT_Ngan_sach_2027', 'Ban_tin_Tai_chinh_Noi_bo_Q4', 'Poster_Quy_trinh_Thanh_toan_Chung_tu', 'Tom_tat_Chi_so_ROE_ROA_2026'],
      gdocs: ['Thuyet_minh_BCTC_hop_nhat_2026', 'Bien_ban_hop_Ban_Kiem_soat_Q4', 'Huong_dan_quyet_toan_thue_TNDN_2026', 'Quy_trinh_kiem_ke_tai_san_cuoi_nam', 'Ghi_chu_lam_viec_Kiem_toan_doc_lap'],
      gsheets: ['So_cai_tong_hop_phat_sinh_2026', 'Theo_doi_cong_no_tuoi_no_Q4', 'Du_bao_dong_tien_tuan_T12', 'Bang_khau_hao_TSCD_2026', 'Doi_soat_hoa_don_dau_vao_T12'],
      gforms: ['Khao_sat_quy_trinh_duyet_chung_tu_2026', 'De_nghi_tam_ung_thanh_toan_chi_phi', 'Dang_ky_lich_kiem_ke_tai_san_Q4', 'Danh_gia_chat_luong_dich_vu_ke_toan', 'Thu_thap_hoa_don_quyet_toan_cuoi_nam']
    },
    doc: {
      headerText: 'BÁO CÁO TÀI CHÍNH & THUYẾT MINH NĂM TÀI CHÍNH 2026 — CTCP MINH ANH',
      footerLeft: 'Lưu hành nội bộ — Phòng Tài chính – Kế toán (Chuẩn mực VAS / TT200)',
      coverTitle: 'BÁO CÁO TỔNG HỢP TÌNH HÌNH TÀI CHÍNH\nVÀ THUYẾT MINH BÁO CÁO TÀI CHÍNH NĂM 2026',
      coverSubtitle: 'Kỳ kế toán kết thúc ngày 31/12/2026 • Áp dụng Chế độ Kế toán Doanh nghiệp theo Thông tư 200/2014/TT-BTC',
      coverMeta: [
        ['Đơn vị báo cáo:', 'Công ty Cổ phần Đầu tư & Thương mại Minh Anh'],
        ['Mã số thuế:', '0108942168 — Chi cục Thuế Quận Cầu Giấy, Hà Nội'],
        ['Người lập biểu:', 'Nguyễn Thị Thu Hà — Kế toán tổng hợp'],
        ['Kiểm soát chuyên môn:', 'Trần Văn Minh — Kế toán trưởng'],
        ['Ngày phát hành bản thảo:', '17/12/2026 (Phiên bản rà soát trước kiểm toán)']
      ],
      execSummary: [
        'Báo cáo tài chính hợp nhất năm 2026 phản ánh đầy đủ thực trạng tài sản, nguồn vốn, kết quả hoạt động kinh doanh và lưu chuyển tiền tệ của Công ty Cổ phần Đầu tư & Thương mại Minh Anh cùng 03 chi nhánh trực thuộc. Trong bối cảnh chi phí vốn toàn ngành tăng nhẹ, doanh nghiệp vẫn duy trì doanh thu thuần đạt 639,53 tỷ đồng (tăng 18,4% so với năm 2025) và lợi nhuận sau thuế đạt 82,81 tỷ đồng.',
        'Cơ cấu tài chính tiếp tục duy trì trạng thái an toàn với hệ số thanh toán hiện hành đạt 1,86 lần, tỷ lệ nợ vay trên vốn chủ sở hữu kiểm soát dưới mức 0,42 lần và dòng tiền thuần từ hoạt động kinh doanh dương 114,6 tỷ đồng. Tài liệu này cung cấp chi tiết thuyết minh từng khoản mục trọng yếu phục vụ kỳ kiểm toán độc lập và cuộc họp Hội đồng quản trị đầu năm 2027.'
      ],
      chartTitle: 'Biểu đồ Doanh thu thuần & Lợi nhuận sau thuế theo Quý năm 2026 (Tỷ VNĐ)',
      chartLabels: ['Quý I/2026', 'Quý II/2026', 'Quý III/2026', 'Quý IV/2026'],
      chartValues: [74, 86, 98, 118],
      chart2Title: 'Cơ cấu chi phí hoạt động theo khoản mục trọng yếu (%)',
      chart2Labels: ['Giá vốn', 'Bán hàng', 'Quản lý DN', 'Tài chính', 'Khác'],
      chart2Values: [68, 14, 11, 5, 2],
      pages: [
        {
          id: 'acc-p1', chapter: 'CHƯƠNG 1: ĐẶC ĐIỂM HOẠT ĐỘNG VÀ CƠ SỞ LẬP BÁO CÁO', tocLabel: '1.1. Thông tin pháp lý và cơ cấu tổ chức đơn vị',
          heading: '1.1. Thông tin pháp lý và cơ cấu tổ chức đơn vị',
          paragraphs: [
            'Công ty Cổ phần Đầu tư & Thương mại Minh Anh được thành lập theo Giấy chứng nhận đăng ký doanh nghiệp số 0108942168 do Sở Kế hoạch và Đầu tư Thành phố Hà Nội cấp lần đầu ngày 14/03/2018, thay đổi lần thứ 6 ngày 22/08/2025 với vốn điều lệ đăng ký đạt 180.000.000.000 đồng (Một trăm tám mươi tỷ đồng chẵn).',
            'Hoạt động sản xuất kinh doanh chính bao gồm phân phối thiết bị công nghiệp, cung cấp giải pháp phần mềm quản trị doanh nghiệp và dịch vụ bảo trì hạ tầng kỹ thuật. Hệ thống kế toán tổ chức theo mô hình tập trung tại Trụ sở chính Hà Nội, kết nối dữ liệu hạch toán thời gian thực với Chi nhánh TP. Hồ Chí Minh, Chi nhánh Đà Nẵng và Kho trung chuyển Bắc Ninh.'
          ],
          bullets: [
            'Hình thức sở hữu vốn: Công ty cổ phần đại chúng chưa niêm yết với 04 cổ đông sáng lập và 18 cổ đông tổ chức.',
            'Tổng số cán bộ nhân viên tại thời điểm 31/12/2026: 248 nhân sự chính thức, trong đó khối Tài chính – Kế toán gồm 14 chuyên viên.',
            'Chu kỳ sản xuất kinh doanh thông thường của doanh nghiệp kéo dài trong phạm vi 12 tháng dương lịch.'
          ],
          table: {
            headers: ['Đơn vị trực thuộc', 'Mã đơn vị', 'Địa bàn hoạt động', 'Tỷ trọng doanh thu'],
            rows: [
              ['Trụ sở chính Hà Nội', 'CN-HN01', 'Quận Cầu Giấy, Hà Nội', '46,2%'],
              ['Chi nhánh TP. Hồ Chí Minh', 'CN-HCM02', 'Quận 3, TP. Hồ Chí Minh', '38,5%'],
              ['Chi nhánh Miền Trung', 'CN-DN03', 'Quận Hải Châu, Đà Nẵng', '10,8%'],
              ['Trung tâm Kho vận Bắc Ninh', 'KV-BN04', 'KCN VSIP Bắc Ninh', '4,5%']
            ]
          }
        },
        {
          id: 'acc-p2', tocLabel: '1.2. Chuẩn mực, chế độ kế toán và kỳ báo cáo áp dụng',
          heading: '1.2. Chuẩn mực, chế độ kế toán và kỳ báo cáo áp dụng',
          paragraphs: [
            'Báo cáo tài chính được trình bày bằng Đồng Việt Nam (VNĐ), tuân thủ đầy đủ Hệ thống Chuẩn mực Kế toán Việt Nam (VAS), Chế độ Kế toán Doanh nghiệp ban hành kèm theo Thông tư số 200/2014/TT-BTC ngày 22/12/2014 và Thông tư số 53/2016/TT-BTC sửa đổi, bổ sung một số điều của Bộ Tài chính.',
            'Các giao dịch phát sinh bằng ngoại tệ (chủ yếu USD và EUR trong nghiệp vụ nhập khẩu thiết bị) được quy đổi theo tỷ giá giao dịch thực tế tại ngân hàng thương mại nơi doanh nghiệp thường xuyên mở tài khoản giao dịch. Cuối kỳ kế toán, toàn bộ số dư các khoản mục tiền tệ có gốc ngoại tệ được đánh giá lại theo tỷ giá mua/bán chuyển khoản của Ngân hàng Vietcombank.'
          ],
          quote: 'Căn cứ Điều 102 Thông tư 200/2014/TT-BTC: Báo cáo tài chính phải phản ánh trung thực, hợp lý tình hình tài chính, tình hình và kết quả kinh doanh của doanh nghiệp trên cơ sở hoạt động liên tục và nguyên tắc dồn tích.',
          bullets: [
            'Niên độ kế toán: Bắt đầu từ ngày 01 tháng 01 và kết thúc vào ngày 31 tháng 12 hàng năm.',
            'Hình thức sổ kế toán áp dụng: Nhật ký chung trên phần mềm kế toán MISA AMIS kết nối tự động hóa đơn điện tử.',
            'Phương pháp tính thuế GTGT: Phương pháp khấu trừ; kỳ kê khai thuế GTGT theo quý.'
          ]
        },
        {
          id: 'acc-p3', tocLabel: '1.3. Các chính sách kế toán trọng yếu và ước tính kế toán',
          heading: '1.3. Các chính sách kế toán trọng yếu và ước tính kế toán',
          paragraphs: [
            'Hàng tồn kho được ghi nhận theo giá gốc và xác định giá trị xuất kho theo phương pháp bình quân gia quyền cuối kỳ. Dự phòng giảm giá hàng tồn kho được trích lập khi giá trị thuần có thể thực hiện được thấp hơn giá gốc trên cơ sở kiểm kê thực tế và đánh giá khả năng tiêu thụ của từng nhóm mã vật tư chậm luân chuyển trên 180 ngày.',
            'Tài sản cố định hữu hình và vô hình được khấu hao theo phương pháp đường thẳng dựa trên thời gian sử dụng hữu ích ước tính phù hợp với khung quy định tại Thông tư 45/2013/TT-BTC. Chi phí sửa chữa lớn mang tính định kỳ được phân bổ tối đa không quá 36 tháng vào chi phí sản xuất kinh doanh.'
          ],
          table: {
            headers: ['Nhóm tài sản cố định', 'Thời gian khấu hao', 'Nguyên giá 31/12/2026', 'Hao mòn lũy kế'],
            rows: [
              ['Nhà cửa, vật kiến trúc', '15 – 25 năm', '42.500.000.000', '11.240.000.000'],
              ['Máy móc, thiết bị chuyên dùng', '05 – 08 năm', '28.940.000.000', '13.680.000.000'],
              ['Phương tiện vận tải, truyền dẫn', '06 – 10 năm', '14.200.000.000', '6.150.000.000'],
              ['Phần mềm bản quyền & ERP', '03 – 05 năm', '6.850.000.000', '3.425.000.000']
            ]
          }
        },
        {
          id: 'acc-p4', chapter: 'CHƯƠNG 2: PHÂN TÍCH BẢNG CÂN ĐỐI KẾ TOÁN', tocLabel: '2.1. Biến động cơ cấu Tài sản ngắn hạn và Dài hạn',
          heading: '2.1. Biến động cơ cấu Tài sản ngắn hạn và Dài hạn',
          paragraphs: [
            'Tại thời điểm 31/12/2026, tổng tài sản hợp nhất của doanh nghiệp đạt 418,62 tỷ đồng, tăng 14,7% (tương ứng tăng 53,65 tỷ đồng) so với số đầu năm. Sự gia tăng chủ yếu tập trung vào nhóm tài sản ngắn hạn nhằm đáp ứng quy mô hợp đồng cung ứng tăng mạnh trong Quý IV và dự trữ hàng hóa phục vụ đơn hàng đầu năm 2027.',
            'Tỷ trọng tài sản ngắn hạn chiếm 68,4% tổng tài sản, tăng 2,1 điểm phần trăm so với cuối năm 2025. Trong đó, khoản mục tiền và các khoản tương đương tiền duy trì mức đệm thanh khoản cao (86,4 tỷ đồng), giúp doanh nghiệp chủ động thanh toán đúng hạn cho nhà cung cấp để hưởng chiết khấu thương mại 1,5% – 2,0%.'
          ],
          table: {
            headers: ['Chỉ tiêu Tài sản (Tỷ VNĐ)', 'Số đầu năm', 'Số cuối năm', 'Biến động (%)'],
            rows: [
              ['A. Tài sản ngắn hạn', '242,10', '286,34', '+18,27%'],
              ['1. Tiền và tương đương tiền', '64,85', '86,42', '+33,26%'],
              ['2. Các khoản phải thu ngắn hạn', '104,20', '118,65', '+13,87%'],
              ['3. Hàng tồn kho thuần', '68,45', '76,12', '+11,21%'],
              ['B. Tài sản dài hạn', '122,87', '132,28', '+7,66%'],
              ['TỔNG CỘNG TÀI SẢN', '364,97', '418,62', '+14,70%']
            ]
          }
        },
        {
          id: 'acc-p5', tocLabel: '2.2. Thuyết minh tiền, đầu tư tài chính và công nợ phải thu',
          heading: '2.2. Thuyết minh tiền, đầu tư tài chính và công nợ phải thu',
          paragraphs: [
            'Số dư tiền gửi ngân hàng không kỳ hạn và tiền gửi có kỳ hạn dưới 03 tháng tại các ngân hàng thương mại cổ phần uy tín (Vietcombank, BIDV, Techcombank, MBBank) đều đã có thư xác nhận số dư ngân hàng đầy đủ tới thời điểm khóa sổ. Tồn quỹ tiền mặt thực tế khớp tuyệt đối với biên bản kiểm kê quỹ ngày 17/12/2026.',
            'Tổng nợ phải thu khách hàng ngắn hạn đạt 118,65 tỷ đồng, trong đó 84,6% là nợ trong hạn thanh toán (dưới 45 ngày). Các khoản nợ quá hạn từ 06 tháng đến dưới 01 năm chiếm 4,2% đã được trích lập dự phòng nợ phải thu khó đòi theo đúng tỷ lệ quy định tại Thông tư 48/2019/TT-BTC.'
          ],
          bullets: [
            'Kỳ thu tiền bình quân (DSO) năm 2026 cải thiện từ 68 ngày xuống còn 61 ngày nhờ chính sách chiết khấu thanh toán sớm.',
            'Top 05 khách hàng doanh nghiệp lớn nhất chiếm 31,8% tổng dư nợ phải thu, không phát sinh nợ xấu nhóm 4–5.',
            'Đã hoàn tất gửi 142/148 biên bản đối chiếu công nợ định kỳ cuối năm (tỷ lệ xác nhận đạt 95,9%).'
          ]
        },
        {
          id: 'acc-p6', tocLabel: '2.3. Cơ cấu Nguồn vốn, Nợ phải trả và An toàn tài chính',
          heading: '2.3. Cơ cấu Nguồn vốn, Nợ phải trả và An toàn tài chính',
          paragraphs: [
            'Tổng nợ phải trả cuối kỳ ở mức 172,48 tỷ đồng (chiếm 41,2% tổng nguồn vốn), giảm 1,8 điểm phần trăm về tỷ trọng so với đầu năm nhờ lợi nhuận giữ lại bổ sung nguồn vốn chủ sở hữu lên 246,14 tỷ đồng. Doanh nghiệp không có nợ vay quá hạn hay nghĩa vụ bảo lãnh tài chính ngoài bảng cân đối phát sinh rủi ro.',
            'Dư nợ vay ngắn hạn ngân hàng phục vụ bổ sung vốn lưu động ở mức 74,20 tỷ đồng với lãi suất ưu đãi bình quân 6,45%/năm, giảm 115 điểm cơ bản so với mặt bằng lãi suất năm 2025. Toàn bộ tài sản bảo đảm đã được định giá lại và đăng ký giao dịch bảo đảm hợp lệ.'
          ],
          table: {
            headers: ['Chỉ tiêu Nguồn vốn (Tỷ VNĐ)', 'Số đầu năm', 'Số cuối năm', 'Tỷ trọng cuối kỳ'],
            rows: [
              ['Nợ ngắn hạn (Phải trả NCC, thuế, vay NH)', '144,60', '153,88', '36,76%'],
              ['Nợ dài hạn (Vay đầu tư tài sản)', '21,35', '18,60', '4,44%'],
              ['Vốn góp của chủ sở hữu', '180,00', '180,00', '43,00%'],
              ['Lợi nhuận sau thuế chưa phân phối & Quỹ', '19,02', '66,14', '15,80%'],
              ['TỔNG CỘNG NGUỒN VỐN', '364,97', '418,62', '100,00%']
            ]
          }
        },
        {
          id: 'acc-p7', chapter: 'CHƯƠNG 3: KẾT QUẢ KINH DOANH VÀ HIỆU QUẢ SINH LỜI', tocLabel: '3.1. Phân tích tăng trưởng Doanh thu và Giá vốn hàng bán',
          heading: '3.1. Phân tích tăng trưởng Doanh thu và Giá vốn hàng bán',
          hasSecondFigure: true,
          paragraphs: [
            'Doanh thu thuần bán hàng và cung cấp dịch vụ năm 2026 đạt 639,53 tỷ đồng, vượt 6,6% kế hoạch Đại hội đồng cổ đông giao đầu năm. Động lực tăng trưởng chính đến từ mảng hợp đồng dịch vụ bảo trì dài hạn (tăng 29,4%) và phân khúc khách hàng khối sản xuất khu công nghiệp phía Bắc.',
            'Biên lợi nhuận gộp hợp nhất cải thiện từ 26,8% lên 28,4% nhờ tái đàm phán điều khoản mua hàng theo sản lượng cam kết với 04 nhà cung cấp gốc và cắt giảm 14% chi phí hao hụt lưu kho thông qua hệ thống quản lý mã vạch.'
          ],
          bullets: [
            'Doanh thu mảng phân phối thiết bị: 412,4 tỷ đồng (chiếm 64,5%, biên gộp 22,1%).',
            'Doanh thu giải pháp phần mềm & tích hợp: 148,9 tỷ đồng (chiếm 23,3%, biên gộp 41,8%).',
            'Doanh thu dịch vụ bảo trì SLA định kỳ: 78,23 tỷ đồng (chiếm 12,2%, biên gộp 36,4%).'
          ]
        },
        {
          id: 'acc-p8', tocLabel: '3.2. Kiểm soát Chi phí bán hàng và Chi phí quản lý doanh nghiệp',
          heading: '3.2. Kiểm soát Chi phí bán hàng và Chi phí quản lý doanh nghiệp',
          paragraphs: [
            'Tổng chi phí bán hàng và chi phí quản lý doanh nghiệp trong năm 2026 ở mức 76,84 tỷ đồng, tương đương 12,01% trên doanh thu thuần (giảm 0,92 điểm phần trăm so với năm trước). Kết quả này phản ánh đòn bẩy hoạt động tích cực khi quy mô doanh thu mở rộng nhanh hơn tốc độ tăng chi phí cố định.',
            'Phòng Tài chính đã triển khai cơ chế kiểm soát ngân sách theo trung tâm chi phí (Cost Center) ngay từ bước phê duyệt đề nghị thanh toán trên hệ thống số, giúp hạn chế hoàn toàn các khoản chi vượt định mức không có tờ trình bổ sung được Tổng Giám đốc phê duyệt.'
          ],
          table: {
            headers: ['Khoản mục chi phí (Tỷ VNĐ)', 'Kế hoạch 2026', 'Thực hiện 2026', 'Tỷ lệ thực hiện'],
            rows: [
              ['Chi phí nhân sự bán hàng & hoa hồng', '28,50', '27,92', '97,96%'],
              ['Chi phí vận chuyển, giao nhận & bảo hành', '16,20', '15,48', '95,56%'],
              ['Chi phí quản lý văn phòng & thuê mặt bằng', '18,40', '18,12', '98,48%'],
              ['Chi phí khấu hao, CNTT & dịch vụ tư vấn', '15,80', '15,32', '96,96%']
            ]
          }
        },
        {
          id: 'acc-p9', tocLabel: '3.3. Phân tích chỉ số khả năng sinh lời ROE, ROA và EBITDA',
          heading: '3.3. Phân tích chỉ số khả năng sinh lời ROE, ROA và EBITDA',
          paragraphs: [
            'Lợi nhuận trước thuế năm 2026 đạt 103,52 tỷ đồng, lợi nhuận sau thuế thu nhập doanh nghiệp đạt 82,81 tỷ đồng (tăng trưởng 24,6% so với năm 2025). Tỷ suất lợi nhuận ròng trên doanh thu (ROS) đạt 12,95%, thuộc nhóm dẫn đầu trong phân khúc doanh nghiệp thương mại – dịch vụ kỹ thuật tầm trung.',
            'Chỉ số ROE bình quân đạt 37,2% và ROA đạt 21,1%, cho thấy hiệu quả sử dụng vốn chủ sở hữu và hiệu suất khai thác tài sản được nâng cao rõ rệt. Biên EBITDA đạt 18,9%, tạo dư địa tài chính vững chắc cho kế hoạch chi trả cổ tức bằng tiền mặt tỷ lệ 15% trong Quý II/2027.'
          ],
          bullets: [
            'Vòng quay hàng tồn kho đạt 6,34 vòng/năm (rút ngắn thời gian lưu kho bình quân còn 57,5 ngày).',
            'Hệ số khả năng thanh toán lãi vay (ICR) đạt 21,8 lần, loại trừ rủi ro áp lực chi phí tài chính.',
            'Thu nhập trên mỗi cổ phần (EPS) năm 2026 ước đạt 4.601 đồng/cổ phiếu.'
          ]
        },
        {
          id: 'acc-p10', chapter: 'CHƯƠNG 4: LƯU CHUYỂN TIỀN TỆ VÀ NGHĨA VỤ THUẾ', tocLabel: '4.1. Đánh giá chất lượng dòng tiền từ 03 hoạt động',
          heading: '4.1. Đánh giá chất lượng dòng tiền từ 03 hoạt động',
          paragraphs: [
            'Lưu chuyển tiền thuần từ hoạt động kinh doanh (CFO) đạt dương 114,60 tỷ đồng, cao hơn 1,38 lần so với lợi nhuận sau thuế, khẳng định chất lượng lợi nhuận thực chất bằng tiền thay vì ghi nhận trên công nợ phải thu. Dòng tiền thu từ bán hàng đạt 625,18 tỷ đồng, tương đương 97,8% tổng doanh thu phát sinh trong kỳ.',
            'Lưu chuyển tiền từ hoạt động đầu tư âm 48,25 tỷ đồng do doanh nghiệp giải ngân đầu tư nâng cấp hệ thống kho lạnh kiểm soát độ ẩm tại Bắc Ninh và mua mới phần mềm quản trị dữ liệu tập trung. Dòng tiền tài chính âm 44,78 tỷ đồng chủ yếu dùng chi trả cổ tức năm 2025 và tất toán trước hạn khoản vay trung hạn lãi suất cao.'
          ],
          table: {
            headers: ['Dòng tiền hợp nhất (Tỷ VNĐ)', 'Năm 2025', 'Năm 2026', 'Chênh lệch'],
            rows: [
              ['Lưu chuyển tiền thuần từ HĐKD (CFO)', '+82,40', '+114,60', '+32,20'],
              ['Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)', '-36,15', '-48,25', '-12,10'],
              ['Lưu chuyển tiền thuần từ HĐ tài chính (CFF)', '-28,90', '-44,78', '-15,88'],
              ['Tiền và tương đương tiền cuối kỳ', '64,85', '86,42', '+21,57']
            ]
          }
        },
        {
          id: 'acc-p11', tocLabel: '4.2. Tình hình thực hiện nghĩa vụ Thuế và Ngân sách Nhà nước',
          heading: '4.2. Tình hình thực hiện nghĩa vụ Thuế và Ngân sách Nhà nước',
          paragraphs: [
            'Trong năm tài chính 2026, Công ty thực hiện kê khai, nộp đúng và đủ 100% các sắc thuế phát sinh gồm thuế GTGT, thuế TNDN (thuế suất phổ thông 20%), thuế TNCN khấu trừ tại nguồn và thuế nhà thầu nước ngoài (FCT) đối với các gói bản quyền phần mềm nhập khẩu.',
            'Bộ phận kế toán thuế đã hoàn tất đối chiếu sổ thuế điện tử eTax với Cơ quan Thuế quản lý trực tiếp đến hết ngày 15/12/2026, không phát sinh tiền chậm nộp hay vi phạm hành chính về hóa đơn điện tử theo Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC.'
          ],
          quote: 'Mọi hóa đơn đầu vào có giá trị từ 20 triệu đồng trở lên đều đã được rà soát điều kiện thanh toán không dùng tiền mặt, kiểm tra trạng thái hoạt động của mã số thuế người bán trước khi hạch toán khấu trừ.',
          bullets: [
            'Tổng số thuế TNDN dự kiến cả năm 2026: 20,71 tỷ đồng (đã tạm nộp 03 quý đầu năm đạt 82,4%).',
            'Thuế GTGT đầu vào đủ điều kiện khấu trừ đã khớp 100% với dữ liệu hóa đơn điện tử của Tổng cục Thuế.',
            'Đã lưu trữ đầy đủ bộ hồ sơ giao dịch liên kết theo Nghị định 132/2020/NĐ-CP đối với công ty liên kết.'
          ]
        },
        {
          id: 'acc-p12', tocLabel: '4.3. Kết quả kiểm toán nội bộ và đánh giá kiểm soát rủi ro',
          heading: '4.3. Kết quả kiểm toán nội bộ và đánh giá kiểm soát rủi ro',
          paragraphs: [
            'Đợt kiểm toán nội bộ Quý IV/2026 tiến hành kiểm tra chọn mẫu 420 bộ chứng từ chi phí, 85 hợp đồng mua sắm có giá trị trên 200 triệu đồng và quy trình xuất nhập tồn tại 04 kho hàng. Kết quả đánh giá hệ thống kiểm soát nội bộ đạt mức Hiệu quả cao (92/100 điểm), không phát hiện gian lận trọng yếu.',
            'Báo cáo kiểm toán nội bộ lưu ý 03 điểm cần khắc phục ngay trong tháng 01/2027 gồm: rút ngắn thời gian hoàn ứng công tác phí từ 15 ngày xuống 07 ngày làm việc, chuẩn hóa mẫu biên bản bàn giao nghiệm thu dịch vụ và tự động hóa cảnh báo hợp đồng sắp hết hạn bảo lãnh thực hiện.'
          ],
          bullets: [
            'Tỷ lệ chứng từ hợp lệ ngay từ lần nộp đầu tiên tăng từ 84% lên 96,4% sau khi áp dụng quy trình duyệt số.',
            'Chênh lệch kiểm kê hàng tồn kho thực tế so với sổ sách chỉ ở mức 0,04% (trong ngưỡng dung sai cho phép 0,2%).',
            'Tách bạch hoàn toàn quyền lập lệnh chuyển tiền (Kế toán thanh toán) và quyền phê duyệt chữ ký số (KTT & TGĐ).'
          ]
        },
        {
          id: 'acc-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH NGÂN SÁCH 2027 VÀ KIẾN NGHỊ', tocLabel: '5.1. Kế hoạch tài chính và dự toán dòng tiền năm 2027',
          heading: '5.1. Kế hoạch tài chính và dự toán dòng tiền năm 2027',
          paragraphs: [
            'Trên cơ sở đơn hàng đã ký kết chuyển tiếp sang năm 2027 đạt 185 tỷ đồng và kế hoạch mở rộng chi nhánh Cần Thơ, Phòng Tài chính – Kế toán xây dựng kế hoạch doanh thu năm 2027 ở mức 745 tỷ đồng (tăng trưởng 16,5%) và mục tiêu lợi nhuận trước thuế đạt 122 tỷ đồng.',
            'Kế hoạch dòng tiền năm 2027 ưu tiên phân bổ 55 tỷ đồng cho đầu tư chuyển đổi số hệ thống ERP – Kho thông minh, duy trì hạn mức tín dụng dự phòng 150 tỷ đồng tại hai ngân hàng lớn nhằm bảo đảm thanh khoản cho các gói thầu cung ứng quy mô lớn trong Quý II và Quý III.'
          ],
          table: {
            headers: ['Chỉ tiêu Kế hoạch (Tỷ VNĐ)', 'Ước TH 2026', 'Kế hoạch 2027', 'Mục tiêu tăng trưởng'],
            rows: [
              ['Doanh thu thuần hợp nhất', '639,53', '745,00', '+16,49%'],
              ['Lợi nhuận gộp', '181,62', '216,05', '+18,96%'],
              ['Lợi nhuận trước thuế (EBT)', '103,52', '122,00', '+17,85%'],
              ['Ngân sách đầu tư CAPEX', '48,25', '55,00', '+13,99%']
            ]
          }
        },
        {
          id: 'acc-p14', tocLabel: '5.2. Giải pháp tối ưu vốn lưu động và chuyển đổi số kế toán',
          heading: '5.2. Giải pháp tối ưu vốn lưu động và chuyển đổi số kế toán',
          paragraphs: [
            'Để rút ngắn chu kỳ chuyển đổi tiền mặt (Cash Conversion Cycle) từ 49 ngày xuống dưới 40 ngày trong năm 2027, Phòng Tài chính đề xuất áp dụng xếp hạng tín dụng nội bộ cho toàn bộ khách hàng B2B, tự động khóa xuất hàng khi khách hàng vượt hạn mức công nợ quá 15 ngày mà chưa có phê duyệt ngoại lệ.',
            'Về công nghệ, triển khai kết nối API hai chiều giữa hệ thống CRM, kho vận WMS và phần mềm kế toán MISA AMIS nhằm tự động hóa 85% bút toán ghi nhận doanh thu, xuất kho và đối soát sao kê ngân hàng tự động hàng ngày thay vì đối soát thủ công cuối tháng.'
          ],
          bullets: [
            'Chuẩn hóa hệ thống báo cáo quản trị (Management Report) phát hành cố định vào ngày mùng 05 hàng tháng.',
            'Tổ chức 02 khóa đào tạo chuyên sâu chuẩn mực IFRS cho đội ngũ kế toán trưởng và kế toán tổng hợp.',
            'Tối ưu hóa danh mục tiền gửi kỳ hạn linh hoạt (1–3 tháng) nhằm tăng thêm 2,2 tỷ đồng doanh thu tài chính.'
          ]
        },
        {
          id: 'acc-p15', chapter: 'PHỤ LỤC SỐ LIỆU & TÀI LIỆU THAM KHẢO', tocLabel: 'Phụ lục 1: Bảng cân đối tài khoản tổng hợp trích yếu',
          heading: 'Phụ lục 1: Bảng cân đối tài khoản tổng hợp trích yếu (31/12/2026)',
          paragraphs: [
            'Bảng dưới đây tổng hợp số dư cuối kỳ các tài khoản cấp 1 trọng yếu đã được đối chiếu khớp đúng giữa Sổ cái tổng hợp và Sổ chi tiết tại thời điểm ngày 17/12/2026 trước khi thực hiện bút toán kết chuyển cuối niên độ.'
          ],
          table: {
            headers: ['Số hiệu TK', 'Tên tài khoản', 'Dư Nợ cuối kỳ (Triệu ₫)', 'Dư Có cuối kỳ (Triệu ₫)'],
            rows: [
              ['111 / 112', 'Tiền mặt và Tiền gửi ngân hàng', '86.420', '—'],
              ['131', 'Phải thu của khách hàng', '118.650', '6.420'],
              ['156', 'Hàng hóa tồn kho', '76.120', '—'],
              ['211 / 214', 'Tài sản cố định & Hao mòn lũy kế', '92.490', '34.495'],
              ['331', 'Phải trả cho người bán', '4.180', '72.450'],
              ['341', 'Vay và nợ thuê tài chính', '—', '92.800'],
              ['411 / 421', 'Vốn chủ sở hữu & LN chưa phân phối', '—', '246.140']
            ]
          }
        },
        {
          id: 'acc-p16', tocLabel: 'Danh mục căn cứ pháp lý và Xác nhận phê duyệt',
          heading: 'Danh mục căn cứ pháp lý, tài liệu tham khảo và Ký duyệt',
          paragraphs: [
            'Báo cáo được lập trên cơ sở trung thực, đầy đủ số liệu kế toán phát sinh tại Công ty Cổ phần Đầu tư & Thương mại Minh Anh. Mọi kiến nghị điều chỉnh sau soát xét kiểm toán độc lập sẽ được cập nhật trong phụ lục phát hành chính thức trước ngày 15/03/2027.'
          ],
          bullets: [
            'Luật Kế toán số 88/2015/QH13 và Nghị định 174/2016/NĐ-CP quy định chi tiết thi hành Luật Kế toán.',
            'Thông tư 200/2014/TT-BTC và Thông tư 53/2016/TT-BTC của Bộ Tài chính hướng dẫn Chế độ kế toán doanh nghiệp.',
            'Thông tư 48/2019/TT-BTC hướng dẫn trích lập và xử lý các khoản dự phòng giảm giá hàng tồn kho, nợ phải thu khó đòi.',
            'Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC quy định về hóa đơn, chứng từ điện tử.'
          ],
          table: {
            headers: ['Người lập biểu', 'Kế toán trưởng', 'Giám đốc Tài chính (CFO)', 'Tổng Giám đốc'],
            rows: [
              ['(Đã kiểm tra số liệu)', '(Đã soát xét chuẩn mực)', '(Trình phê duyệt)', '(Ký duyệt ban hành)'],
              ['Nguyễn Thị Thu Hà', 'Trần Văn Minh', 'Lê Hoàng Phương', 'Phạm Đức Anh']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Doanh thu – Chi phí – Lợi nhuận năm 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [920, 1040, 1120, 1280, 1410, 1640],
        s2: [610, 675, 720, 790, 845, 930],
        s1Name: 'Doanh thu',
        s2Name: 'Chi phí'
      },
      tabs: [
        {
          name: 'So_chi_tiet_2026',
          title: 'SỔ CHI TIẾT DOANH THU, GIÁ VỐN & LỢI NHUẬN NĂM 2026 (ĐVT: VNĐ)',
          subtitle: 'Phòng Tài chính – Kế toán • 320 bút toán phát sinh liên tục có cộng nhóm theo kỳ • TT200/2014/TT-BTC',
          headers: ['Ngày CT', 'Số CT', 'Khách hàng / Đối tác', 'Diễn giải nghiệp vụ kế toán', 'Số lượng', 'Đơn giá', 'Thành tiền', 'Giá vốn / CP', 'Lợi nhuận', 'Trạng thái'],
          codePrefix: 'KT26-',
          rowCount: 320,
          entities: [
            'Công ty CP Tập đoàn An Phát', 'TNHH Thương mại Minh Quang', 'Công ty CP Xây dựng Hòa Bình',
            'TNHH Logistics Sao Việt', 'Công ty CP Công nghệ Thành Đạt', 'TNHH Cơ điện Đông Á',
            'Công ty CP Phân phối Tân Tiến', 'TNHH Dược phẩm Việt Mỹ', 'Công ty CP Nội thất Gia Hưng',
            'TNHH Đầu tư Hoàng Hà', 'Công ty CP Thép Nam Kim', 'TNHH Nhựa Bình Minh',
            'Công ty CP Thực phẩm Á Châu', 'TNHH Thiết bị Y tế Phương Đông', 'Công ty CP Bến Thành Holdings',
            'TNHH Giải pháp Số Đại Nam'
          ],
          items: [
            { name: 'Gói bản quyền phần mềm kế toán & ERP', unit: 'Gói', basePrice: 18500000, costRate: 0.56 },
            { name: 'Dịch vụ bảo trì hệ thống máy chủ Q4', unit: 'Kỳ', basePrice: 12400000, costRate: 0.61 },
            { name: 'Cung cấp thiết bị chuyển mạch công nghiệp', unit: 'Bộ', basePrice: 9800000, costRate: 0.72 },
            { name: 'Tư vấn soát xét báo cáo tài chính VAS', unit: 'HĐ', basePrice: 24000000, costRate: 0.52 },
            { name: 'Lắp đặt tủ điều khiển tự động nhà xưởng', unit: 'Tủ', basePrice: 15600000, costRate: 0.68 },
            { name: 'Gói hóa đơn điện tử & chữ ký số HSM', unit: 'Gói', basePrice: 6200000, costRate: 0.48 },
            { name: 'Thiết bị lưu trữ NAS chuyên dụng 48TB', unit: 'Bộ', basePrice: 21500000, costRate: 0.74 },
            { name: 'Đào tạo nghiệp vụ chuẩn mực kế toán mới', unit: 'Khóa', basePrice: 11000000, costRate: 0.45 },
            { name: 'Dịch vụ lưu trữ sao lưu đám mây hàng năm', unit: 'Năm', basePrice: 14800000, costRate: 0.54 },
            { name: 'Cung cấp bộ lưu điện UPS công suất 20kVA', unit: 'Máy', basePrice: 28500000, costRate: 0.71 },
            { name: 'Tích hợp cổng thanh toán ngân hàng API', unit: 'Module', basePrice: 19200000, costRate: 0.58 },
            { name: 'Kiểm kê và dán mã vạch tài sản cố định', unit: 'Đợt', basePrice: 8400000, costRate: 0.51 },
            { name: 'Vật tư tiêu hao và phụ kiện thay thế định kỳ', unit: 'Lô', basePrice: 5400000, costRate: 0.69 },
            { name: 'Hợp đồng tư vấn thuế và giao dịch liên kết', unit: 'HĐ', basePrice: 32000000, costRate: 0.49 },
            { name: 'Thiết bị quét mã vạch kho hàng không dây', unit: 'Chiếc', basePrice: 7600000, costRate: 0.66 },
            { name: 'Dịch vụ hỗ trợ quyết toán tài chính cuối năm', unit: 'Gói', basePrice: 16500000, costRate: 0.53 }
          ],
          statuses: ['Đã ghi sổ', 'Đã đối soát', 'Đã duyệt', 'Chờ hóa đơn', 'Đang kiểm tra']
        },
        {
          name: 'Cong_no_131_Q4',
          title: 'BẢNG KÊ CHI TIẾT CÔNG NỢ PHẢI THU KHÁCH HÀNG (TK 131)',
          subtitle: 'Theo dõi tuổi nợ, hạn thanh toán và dự phòng phải thu khó đòi Q4/2026',
          headers: ['Ngày HĐ', 'Số HĐ', 'Tên khách hàng', 'Nội dung công nợ', 'Số lượng', 'Giá trị HĐ', 'Phải thu', 'Đã thanh toán', 'Còn lại', 'Phân loại nợ'],
          codePrefix: 'CN131-',
          rowCount: 280,
          entities: [
            'Công ty CP Tập đoàn An Phát', 'TNHH Thương mại Minh Quang', 'Công ty CP Xây dựng Hòa Bình',
            'TNHH Logistics Sao Việt', 'Công ty CP Công nghệ Thành Đạt', 'TNHH Cơ điện Đông Á',
            'Công ty CP Phân phối Tân Tiến', 'TNHH Dược phẩm Việt Mỹ', 'Công ty CP Nội thất Gia Hưng',
            'TNHH Đầu tư Hoàng Hà', 'Công ty CP Thép Nam Kim', 'TNHH Nhựa Bình Minh'
          ],
          items: [
            { name: 'Thanh toán đợt 1 hợp đồng cung ứng thiết bị', unit: 'Đợt', basePrice: 45000000, costRate: 0.80 },
            { name: 'Nghiệm thu hoàn thành dịch vụ bảo trì Q4', unit: 'HĐ', basePrice: 28500000, costRate: 0.75 },
            { name: 'Công nợ giao hàng lô vật tư tháng 11', unit: 'Lô', basePrice: 36200000, costRate: 0.68 },
            { name: 'Phí gia hạn bản quyền hệ thống năm 2026', unit: 'Năm', basePrice: 19800000, costRate: 0.90 },
            { name: 'Thanh toán đợt cuối sau nghiệm thu bàn giao', unit: 'Đợt', basePrice: 52000000, costRate: 0.62 },
            { name: 'Dịch vụ tư vấn chuẩn hóa quy trình tài chính', unit: 'Gói', basePrice: 31000000, costRate: 0.78 }
          ],
          statuses: ['Trong hạn', 'Đã đối chiếu', 'Sắp đến hạn', 'Quá hạn <30N', 'Tất toán']
        },
        {
          name: 'Chi_phi_642_2026',
          title: 'SỔ CHI TIẾT CHI PHÍ QUẢN LÝ & BÁN HÀNG (TK 641 / 642)',
          subtitle: 'Kiểm soát ngân sách theo trung tâm chi phí — Năm tài chính 2026',
          headers: ['Ngày chi', 'Số PC', 'Nhà cung cấp / Bộ phận', 'Khoản mục chi phí', 'SL', 'Định mức', 'Dự toán', 'Thực chi', 'Chênh lệch', 'Trạng thái'],
          codePrefix: 'CP642-',
          rowCount: 260,
          entities: [
            'Tòa nhà Văn phòng Keangnam', 'VNPT Telecom Hà Nội', 'Viettel Solutions', 'EVN Điện lực Cầu Giấy',
            'Công ty CP Chuyển phát Nhất Tín', 'TNHH VPP Hồng Hà', 'Công ty CP Bảo hiểm Bảo Việt',
            'TNHH Dịch vụ Kiểm toán VACO', 'Công ty CP MISA', 'TNHH Vận tải Phương Trang',
            'Phòng Kinh doanh Miền Bắc', 'Phòng Tài chính Kế toán'
          ],
          items: [
            { name: 'Chi phí thuê mặt bằng văn phòng định kỳ', unit: 'Tháng', basePrice: 85000000, costRate: 0.98 },
            { name: 'Cước internet cáp quang leased-line & điện thoại', unit: 'Tháng', basePrice: 12500000, costRate: 0.94 },
            { name: 'Chi phí điện nước, điều hòa và phí dịch vụ tòa nhà', unit: 'Tháng', basePrice: 18400000, costRate: 0.92 },
            { name: 'Chi phí công tác phí và vé máy bay khách hàng', unit: 'Đợt', basePrice: 9600000, costRate: 0.88 },
            { name: 'Phí kiểm toán báo cáo tài chính và tư vấn thuế', unit: 'Đợt', basePrice: 42000000, costRate: 0.95 },
            { name: 'Chi phí mua sắm văn phòng phẩm và mực in', unit: 'Lô', basePrice: 6800000, costRate: 0.91 }
          ],
          statuses: ['Trong ngân sách', 'Đã thanh toán', 'Chờ KTT duyệt', 'Đã hạch toán', 'Tối ưu']
        },
        {
          name: 'Phan_tich_KPI',
          title: 'BẢNG TỔNG HỢP CHỈ SỐ TÀI CHÍNH & DÒNG TIỀN 2026',
          subtitle: 'Tổng hợp theo tuần/tháng phục vụ họp giao ban Ban Giám đốc',
          headers: ['Ngày BC', 'Mã kỳ', 'Phân khúc / Chi nhánh', 'Chỉ tiêu tài chính', 'Hệ số', 'Kế hoạch', 'Thực hiện', 'Cùng kỳ 2025', 'Tăng trưởng', 'Đánh giá'],
          codePrefix: 'KPI-',
          rowCount: 60,
          entities: ['Trụ sở chính Hà Nội', 'Chi nhánh TP.HCM', 'Chi nhánh Đà Nẵng', 'Kho vận Bắc Ninh', 'Hợp nhất toàn Công ty'],
          items: [
            { name: 'Doanh thu thuần bán hàng & dịch vụ', unit: 'Kỳ', basePrice: 52000000, costRate: 0.86 },
            { name: 'Lợi nhuận gộp từ hoạt động chính', unit: 'Kỳ', basePrice: 15800000, costRate: 0.84 },
            { name: 'Dòng tiền thuần từ hoạt động kinh doanh', unit: 'Kỳ', basePrice: 19200000, costRate: 0.81 },
            { name: 'Thu hồi công nợ quá hạn trên 30 ngày', unit: 'Kỳ', basePrice: 11500000, costRate: 0.79 }
          ],
          statuses: ['Vượt kế hoạch', 'Đạt chuẩn', 'Cần lưu ý', 'Ổn định', 'Tốt']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN ĐẦU TƯ & THƯƠNG MẠI MINH ANH',
      branch: 'TRỤ SỞ CHÍNH HÀ NỘI — CHẾ ĐỘ KẾ TOÁN TT200',
      mst: '0108942168',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '86.420', cash: '1.240', bank: '85.180', receivable: '118.650', payable: '72.450',
        rev: '63.950', cost: '48.210', profit: '15.740', stock: '76.120',
        arTotal: '118.650', arOverdue: '18.240', arInTerm: '100.410', arPct: 15,
        apTotal: '72.450', apOverdue: '6.800', apInTerm: '65.650', apPct: 9,
        yearRev: '639.530', yearCost: '536.010', yearProfit: '103.520'
      },
      partners: [
        'Công ty CP Tập đoàn An Phát', 'TNHH Thương mại Minh Quang', 'Công ty CP Xây dựng Hòa Bình',
        'TNHH Logistics Sao Việt', 'Công ty CP Công nghệ Thành Đạt', 'TNHH Cơ điện Đông Á',
        'Công ty CP Phân phối Tân Tiến', 'TNHH Dược phẩm Việt Mỹ', 'Công ty CP Nội thất Gia Hưng',
        'TNHH Đầu tư Hoàng Hà', 'Công ty CP Thép Nam Kim', 'TNHH Nhựa Bình Minh',
        'Công ty CP Thực phẩm Á Châu', 'TNHH Kiểm toán VACO', 'Công ty CP MISA', 'Vietcombank Cầu Giấy'
      ],
      descriptions: [
        { desc: 'Thu tiền bán hàng hóa và dịch vụ chuyển khoản', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Chi thanh toán tiền mua hàng hóa nhập kho', debit: '331', credit: '1121', prefix: 'UNC' },
        { desc: 'Chi tạm ứng công tác phí và tiếp khách', debit: '141', credit: '1111', prefix: 'PC' },
        { desc: 'Ghi nhận doanh thu cung cấp giải pháp ERP', debit: '131', credit: '5111', prefix: 'BH' },
        { desc: 'Hạch toán hóa đơn dịch vụ thuê văn phòng', debit: '6427', credit: '331', prefix: 'MH' },
        { desc: 'Trích khấu hao tài sản cố định định kỳ tháng', debit: '6424', credit: '2141', prefix: 'KH' },
        { desc: 'Phân bổ chi phí công cụ dụng cụ trả trước', debit: '6423', credit: '242', prefix: 'PB' },
        { desc: 'Hạch toán chi phí tiền lương và BHXH bộ phận', debit: '6421', credit: '3341', prefix: 'BL' },
        { desc: 'Nộp thuế GTGT và thuế TNDN tạm tính vào NSNN', debit: '33311', credit: '1121', prefix: 'NT' },
        { desc: 'Xuất kho hàng hóa giao cho khách hàng B2B', debit: '632', credit: '1561', prefix: 'XK' },
        { desc: 'Thanh toán lãi vay ngân hàng kỳ tháng 12', debit: '635', credit: '1121', prefix: 'LV' },
        { desc: 'Kết chuyển doanh thu và chi phí xác định KQKD', debit: '911', credit: '4212', prefix: 'NVK' }
      ],
      inventoryItems: [
        { name: 'Bộ chuyển mạch mạng công nghiệp L3', qty: '142,00', val: '18.460', color: '#0068b7' },
        { name: 'Thiết bị lưu trữ NAS 48TB Enterprise', qty: '64,00', val: '22.850', color: '#14b8a6' },
        { name: 'Bộ lưu điện UPS Online 20kVA', qty: '38,00', val: '15.920', color: '#f97316' },
        { name: 'Tủ điều khiển tự động PLC-S7', qty: '51,00', val: '11.440', color: '#38bdf8' },
        { name: 'Máy quét mã vạch kho hàng không dây', qty: '210,00', val: '4.620', color: '#8b5cf6' },
        { name: 'Vật tư phụ kiện bảo trì định kỳ', qty: '840,00', val: '2.830', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'BÁO CÁO TÀI CHÍNH & NGÂN SÁCH 2026–2027', subtitle: 'Hội nghị Hội đồng Quản trị & Ban Kiểm soát • Tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Đơn vị: Công ty Cổ phần Đầu tư & Thương mại Minh Anh', 'Kỳ báo cáo: Năm tài chính 2026 (01/01 – 31/12/2026)', 'Trình bày: Phòng Tài chính – Kế toán (CFO & Kế toán trưởng)', 'Phạm vi: Báo cáo hợp nhất trụ sở chính và 03 chi nhánh'], chartTitle: 'TĂNG TRƯỞNG DOANH THU 2023–2026', chartBars: [{ label: '2023', val: 54 }, { label: '2024', val: 68 }, { label: '2025', val: 84 }, { label: '2026', val: 100 }], notes: 'Mở đầu trình bày kết quả tài chính hợp nhất năm 2026.' },
      { title: '2. Mục lục & Nội dung trình bày chính', subtitle: '05 trụ cột đánh giá sức khỏe tài chính doanh nghiệp', tag: 'MỤC LỤC', bullets: ['Phần I: Tổng quan kết quả kinh doanh và chỉ số KPI 2026', 'Phần II: Phân tích cơ cấu tài sản, công nợ và dòng tiền CFO', 'Phần III: Hiệu quả kiểm soát chi phí và nghĩa vụ thuế NSNN', 'Phần IV: Kế hoạch ngân sách 2027 và phương án tối ưu vốn'], chartTitle: 'TỶ TRỌNG HOÀN THÀNH KPI 2026 (%)', chartBars: [{ label: 'Doanh thu', val: 106 }, { label: 'LNTT', val: 108 }, { label: 'CFO', val: 114 }, { label: 'Chi phí', val: 96 }], notes: 'Điểm qua bố cục 4 phần chính trong 30 phút họp.' },
      { title: '3. Bối cảnh kinh tế vĩ mô & Lãi suất 2026', subtitle: 'Tác động chi phí vốn và nhu cầu đầu tư khối doanh nghiệp', tag: 'BỐI CẢNH', bullets: ['GDP Việt Nam tăng trưởng tích cực, đầu tư công giải ngân mạnh', 'Mặt bằng lãi suất cho vay ngắn hạn duy trì mức 6,2% – 6,8%', 'Tỷ giá USD/VNĐ biến động 2,4% tạo áp lực nhẹ lên giá nhập khẩu', 'Doanh nghiệp B2B đẩy mạnh chuyển đổi số quản trị tài chính'], chartTitle: 'MẶT BẰNG LÃI SUẤT VAY BÌNH QUÂN (%)', chartBars: [{ label: 'Q1', val: 72 }, { label: 'Q2', val: 68 }, { label: 'Q3', val: 65 }, { label: 'Q4', val: 64 }], notes: 'Lãi suất ưu đãi giúp tiết kiệm 1,8 tỷ đồng chi phí tài chính.' },
      { title: '4. Điểm nhấn Kết quả Kinh doanh 2026', subtitle: 'Vượt kế hoạch doanh thu 6,6% và lợi nhuận sau thuế 8,2%', tag: 'KẾT QUẢ', bullets: ['Doanh thu thuần hợp nhất đạt 639,53 tỷ VNĐ (+18,4% YoY)', 'Lợi nhuận gộp đạt 181,62 tỷ VNĐ — Biên gộp tăng lên 28,4%', 'Lợi nhuận trước thuế đạt 103,52 tỷ VNĐ — Biên EBT 16,2%', 'Lợi nhuận sau thuế đạt 82,81 tỷ VNĐ — EPS đạt 4.601 đ/cp'], chartTitle: 'DOANH THU THEO QUÝ 2026 (TỶ VNĐ)', chartBars: [{ label: 'Q1', val: 64 }, { label: 'Q2', val: 76 }, { label: 'Q3', val: 85 }, { label: 'Q4', val: 100 }], notes: 'Quý IV đóng góp 29,4% tổng doanh thu cả năm.' },
      { title: '5. Cơ cấu Doanh thu theo Mảng kinh doanh', subtitle: 'Chuyển dịch tích cực sang mảng giải pháp & dịch vụ biên cao', tag: 'CƠ CẤU', bullets: ['Phân phối thiết bị công nghiệp: 412,4 tỷ (64,5% doanh thu)', 'Giải pháp phần mềm & tích hợp ERP: 148,9 tỷ (23,3% doanh thu)', 'Dịch vụ bảo trì SLA định kỳ: 78,2 tỷ (12,2% doanh thu)', 'Tỷ trọng dịch vụ định kỳ tăng 3,8 điểm % giúp ổn định dòng tiền'], chartTitle: 'BIÊN LỢI NHUẬN GỘP THEO MẢNG (%)', chartBars: [{ label: 'Thiết bị', val: 52 }, { label: 'Phần mềm', val: 95 }, { label: 'Bảo trì', val: 84 }, { label: 'TB Chung', val: 68 }], notes: 'Mảng phần mềm và bảo trì mang lại 48% tổng lợi nhuận gộp.' },
      { title: '6. Hiệu quả đóng góp theo Chi nhánh Khu vực', subtitle: 'Hà Nội và TP.HCM giữ vai trò đầu tàu 84,7% quy mô', tag: 'KHU VỰC', bullets: ['Trụ sở Hà Nội: 295,5 tỷ đồng (+16,2% so với 2025)', 'Chi nhánh TP.HCM: 246,2 tỷ đồng (+22,8% nhờ tệp KCN phía Nam)', 'Chi nhánh Đà Nẵng: 69,1 tỷ đồng (+14,5% ổn định)', 'Trung tâm Kho vận Bắc Ninh tối ưu giao nhận giảm 11% chi phí'], chartTitle: 'DOANH THU THEO KHU VỰC (TỶ VNĐ)', chartBars: [{ label: 'Hà Nội', val: 100 }, { label: 'TP.HCM', val: 84 }, { label: 'Đà Nẵng', val: 28 }, { label: 'Bắc Ninh', val: 16 }], notes: 'Chi nhánh TP.HCM đạt tốc độ tăng trưởng cao nhất hệ thống.' },
      { title: '7. Phân tích Bảng Cân đối Kế toán 31/12/2026', subtitle: 'Tổng tài sản đạt 418,62 tỷ đồng — Cấu trúc vốn an toàn', tag: 'TÀI SẢN', bullets: ['Tài sản ngắn hạn: 286,34 tỷ (68,4%) — thanh khoản dồi dào', 'Tiền và tương đương tiền: 86,42 tỷ (+33,2% so đầu năm)', 'Vốn chủ sở hữu tăng lên 246,14 tỷ đồng (58,8% nguồn vốn)', 'Tỷ lệ Nợ vay / Vốn chủ sở hữu ở mức an toàn 0,38 lần'], chartTitle: 'CƠ CẤU NGUỒN VỐN CUỐI KỲ (%)', chartBars: [{ label: 'VCSH', val: 92 }, { label: 'Nợ NH', val: 58 }, { label: 'Nợ DH', val: 14 }, { label: 'Quỹ DT', val: 26 }], notes: 'Sức khỏe bảng cân đối đủ điều kiện mở rộng hạn mức tín dụng.' },
      { title: '8. Quản trị Công nợ Phải thu & Tuổi nợ (TK 131)', subtitle: 'Rút ngắn kỳ thu tiền bình quân DSO xuống còn 61 ngày', tag: 'CÔNG NỢ', bullets: ['Tổng dư nợ phải thu 118,65 tỷ — 84,6% trong hạn thanh toán', 'Nợ quá hạn trên 90 ngày chỉ chiếm 3,1% và đã trích dự phòng đủ', 'Hoàn tất đối chiếu xác nhận 95,9% công nợ cuối năm', 'Chính sách chiết khấu thanh toán sớm giúp thu về 42 tỷ sớm hạn'], chartTitle: 'PHÂN BỔ TUỔI NỢ PHẢI THU (%)', chartBars: [{ label: 'Trong hạn', val: 96 }, { label: '1-30N', val: 24 }, { label: '31-90N', val: 14 }, { label: '>90N', val: 8 }], notes: 'Tiếp tục siết hạn mức công nợ tự động trên ERP.' },
      { title: '9. Kiểm soát Hàng tồn kho & Vòng quay kho', subtitle: 'Vòng quay tồn kho đạt 6,34 lần/năm — Giảm hàng chậm luân chuyển', tag: 'TỒN KHO', bullets: ['Giá trị tồn kho thuần cuối kỳ: 76,12 tỷ đồng (+11,2%)', 'Số ngày lưu kho bình quân giảm từ 64 ngày xuống 57,5 ngày', 'Tỷ trọng hàng tồn trên 180 ngày giảm mạnh xuống dưới 2,6%', 'Chênh lệch kiểm kê cuối năm chỉ 0,04% nhờ quản lý mã vạch'], chartTitle: 'SỐ NGÀY LƯU KHO BÌNH QUÂN (NGÀY)', chartBars: [{ label: 'Q1', val: 86 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 72 }, { label: 'Q4', val: 65 }], notes: 'Giải phóng 14 tỷ vốn lưu động từ tối ưu tồn kho.' },
      { title: '10. Phân tích Lưu chuyển Tiền tệ (CFO / CFI / CFF)', subtitle: 'Dòng tiền kinh doanh dương 114,6 tỷ — Chất lượng lợi nhuận cao', tag: 'DÒNG TIỀN', bullets: ['CFO đạt +114,60 tỷ đồng (bằng 138% lợi nhuận sau thuế)', 'CFI âm 48,25 tỷ cho nâng cấp kho Bắc Ninh và hệ thống ERP', 'CFF âm 44,78 tỷ chi trả cổ tức 2025 và giảm nợ vay lãi cao', 'Số dư tiền cuối kỳ đạt 86,42 tỷ đáp ứng 4,5 tháng chi phí vận hành'], chartTitle: 'DÒNG TIỀN HOẠT ĐỘNG KINH DOANH THEO QUÝ', chartBars: [{ label: 'Q1', val: 58 }, { label: 'Q2', val: 72 }, { label: 'Q3', val: 84 }, { label: 'Q4', val: 100 }], notes: 'Dòng tiền thực thu bám sát tốc độ ghi nhận doanh thu.' },
      { title: '11. Kiểm soát Chi phí Hoạt động (OPEX)', subtitle: 'Tỷ lệ chi phí bán hàng & QLDN giảm về 12,01% doanh thu', tag: 'CHI PHÍ', bullets: ['Tổng OPEX năm 2026: 76,84 tỷ (tiết kiệm 3,1% so dự toán)', 'Áp dụng ngân sách theo từng trung tâm chi phí (Cost Center)', 'Số hóa quy trình duyệt chi giúp rút thời gian xử lý còn 4,2 giờ', 'Tối ưu hợp đồng logistics liên tỉnh giảm 1,9 tỷ chi phí vận chuyển'], chartTitle: 'TỶ LỆ OPEX / DOANH THU (%)', chartBars: [{ label: '2023', val: 92 }, { label: '2024', val: 86 }, { label: '2025', val: 80 }, { label: '2026', val: 74 }], notes: 'Tiếp tục giữ trần OPEX dưới 11,8% trong năm 2027.' },
      { title: '12. Tuân thủ Thuế & Kiểm toán Nội bộ', subtitle: '100% hóa đơn điện tử hợp lệ — Điểm kiểm soát nội bộ 92/100', tag: 'TUÂN THỦ', bullets: ['Hoàn thành đối chiếu sổ thuế eTax không phát sinh phạt chậm nộp', 'Thuế TNDN dự kiến cả năm: 20,71 tỷ đồng (tạm nộp 82,4%)', 'Kiểm toán nội bộ soát xét 420 bộ chứng từ — không sai phạm trọng yếu', 'Chuẩn bị sẵn sàng hồ sơ làm việc với kiểm toán độc lập tháng 01/2027'], chartTitle: 'TỶ LỆ CHỨNG TỪ HỢP LỆ NGAY LẦN ĐẦU (%)', chartBars: [{ label: 'Q1', val: 82 }, { label: 'Q2', val: 88 }, { label: 'Q3', val: 93 }, { label: 'Q4', val: 97 }], notes: 'Đảm bảo phát hành BCTC kiểm toán trước 20/03/2027.' },
      { title: '13. Định hướng Chiến lược Tài chính 2027', subtitle: 'Tăng trưởng doanh thu +16,5% đi đôi bảo toàn biên lợi nhuận', tag: 'CHIẾN LƯỢC', bullets: ['Mục tiêu doanh thu thuần 2027: 745 tỷ đồng (+16,5%)', 'Mục tiêu lợi nhuận trước thuế: 122 tỷ đồng (biên EBT 16,4%)', 'Rút ngắn chu kỳ chuyển đổi tiền mặt xuống dưới 40 ngày', 'Duy trì chính sách cổ tức tiền mặt ổn định 15% vốn điều lệ'], chartTitle: 'MỤC TIÊU TĂNG TRƯỞNG 2025–2027 (TỶ ₫)', chartBars: [{ label: '2025', val: 72 }, { label: '2026', val: 86 }, { label: 'KH 2027', val: 100 }, { label: 'Mục tiêu', val: 106 }], notes: 'Tăng trưởng dựa trên mở rộng thị phần và nâng cấp dịch vụ.' },
      { title: '14. Kế hoạch Phân bổ Ngân sách Đầu tư (CAPEX 2027)', subtitle: 'Tổng ngân sách đầu tư 55 tỷ đồng tập trung vào hạ tầng số', tag: 'NGÂN SÁCH', bullets: ['Nâng cấp hệ thống ERP & tự động hóa kho WMS: 18,5 tỷ (33,6%)', 'Mở rộng chi nhánh Cần Thơ & văn phòng mới: 14,0 tỷ (25,5%)', 'Đầu tư thiết bị demo và phương tiện kỹ thuật: 13,5 tỷ (24,5%)', 'Quỹ dự phòng đầu tư công nghệ & bảo mật: 9,0 tỷ (16,4%)'], chartTitle: 'CƠ CẤU PHÂN BỔ CAPEX 2027 (%)', chartBars: [{ label: 'ERP/WMS', val: 92 }, { label: 'Chi nhánh', val: 70 }, { label: 'Thiết bị', val: 67 }, { label: 'Dự phòng', val: 45 }], notes: 'Nguồn tài trợ 75% từ dòng tiền tự có và 25% vay ưu đãi.' },
      { title: '15. Lộ trình Triển khai Trọng tâm Q1–Q4/2027', subtitle: '4 cột mốc chuẩn hóa quản trị tài chính và dữ liệu', tag: 'LỘ TRÌNH', bullets: ['Q1/2027: Phát hành BCTC kiểm toán 2026 & chốt quyết toán thuế', 'Q2/2027: Kết nối API tự động hóa đối soát ngân hàng – MISA', 'Q3/2027: Áp dụng khung báo cáo quản trị chuẩn IFRS song song', 'Q4/2027: Đánh giá hiệu quả đầu tư CAPEX và lập ngân sách 2028'], chartTitle: 'TIẾN ĐỘ SỐ HÓA QUY TRÌNH KẾ TOÁN (%)', chartBars: [{ label: 'Q1', val: 68 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 96 }], notes: 'Mỗi quý có nghiệm thu KPI cụ thể báo cáo Ban Điều hành.' },
      { title: '16. Nhận diện Rủi ro Tài chính & Biện pháp Phòng ngừa', subtitle: 'Chủ động quản trị tỷ giá, lãi suất và tín dụng khách hàng', tag: 'RỦI RO', bullets: ['Rủi ro tỷ giá USD: sử dụng hợp đồng kỳ hạn (Forward) cho lô hàng >200k USD', 'Rủi ro nợ xấu: áp dụng hạn mức tín dụng tự động và bảo lãnh thanh toán', 'Rủi ro biến động lãi suất: chốt lãi suất cố định 12 tháng với ngân hàng', 'Rủi ro gián đoạn hệ thống: sao lưu dữ liệu kế toán 3 lớp hàng ngày'], chartTitle: 'MỨC ĐỘ KIỂM SOÁT 04 NHÓM RỦI RO (%)', chartBars: [{ label: 'Tỷ giá', val: 84 }, { label: 'Tín dụng', val: 91 }, { label: 'Lãi suất', val: 88 }, { label: 'Dữ liệu', val: 95 }], notes: 'Rà soát ma trận rủi ro định kỳ cùng Ban Kiểm soát.' },
      { title: '17. Đề xuất Trình Hội đồng Quản trị Phê duyệt', subtitle: '04 tờ trình trọng yếu triển khai ngay đầu năm 2027', tag: 'ĐỀ XUẤT', bullets: ['Thông qua kế hoạch doanh thu 745 tỷ và LNTT 122 tỷ năm 2027', 'Phê duyệt ngân sách CAPEX 55 tỷ và hạn mức tín dụng 150 tỷ', 'Phê duyệt phương án phân phối lợi nhuận & trích lập các quỹ 2026', 'Thông qua đơn vị kiểm toán độc lập (Big4 / Top 5) cho niên độ 2027'], chartTitle: 'MỨC ĐỘ SẴN SÀNG TRIỂN KHAI (%)', chartBars: [{ label: 'Kế hoạch', val: 100 }, { label: 'Ngân sách', val: 96 }, { label: 'Hạn mức', val: 92 }, { label: 'Kiểm toán', val: 95 }], notes: 'Xin ý kiến biểu quyết của HĐQT đối với 4 nội dung trên.' },
      { title: '18. Tổng kết & Trao đổi Thảo luận', subtitle: 'Cảm ơn Hội đồng Quản trị và Ban Kiểm soát đã lắng nghe', tag: 'TỔNG KẾT', bullets: ['Nền tảng tài chính 2026 vững mạnh, thanh khoản và ROE vượt mục tiêu', 'Kế hoạch 2027 cân bằng giữa tăng trưởng doanh thu và kỷ luật dòng tiền', 'Phòng Tài chính – Kế toán sẵn sàng giải đáp chi tiết từng phụ lục số liệu', 'Liên hệ bộ phận: tckt@minhanhcorp.vn • Nội bộ: ext. 108'], chartTitle: 'CHỈ SỐ SỨC KHỎE TÀI CHÍNH TỔNG HỢP', chartBars: [{ label: 'Thanh khoản', val: 94 }, { label: 'Sinh lời', val: 92 }, { label: 'An toàn', val: 96 }, { label: 'Tăng trưởng', val: 89 }], notes: 'Chuyển sang phiên hỏi đáp (Q&A) 15 phút.' }
    ],
    forms: {
      title: 'Khảo sát Đánh giá Quy trình Chứng từ, Thanh toán & Kiểm soát Tài chính 2026',
      description: 'Phiếu khảo sát nội bộ do Phòng Tài chính – Kế toán thực hiện nhằm hoàn thiện quy trình phê duyệt thanh toán, hoàn ứng và lập ngân sách năm 2027. Thời gian thực hiện khoảng 5 phút.',
      responseCount: 164,
      mediaCaption: 'Hình minh họa: Sơ đồ 4 bước luân chuyển & đối soát chứng từ điện tử trên MISA AMIS',
      flowTitle: 'QUY TRÌNH DUYỆT CHỨNG TỪ & THANH TOÁN ĐIỆN TỬ 2026',
      flowSteps: [
        { title: '1. Lập đề nghị', sub: 'Kèm hóa đơn XML/PDF' },
        { title: '2. Kế toán soát xét', sub: 'Kiểm tra MST & định mức' },
        { title: '3. Phê duyệt số', sub: 'KTT & Ban Giám đốc' },
        { title: '4. Giải ngân & Lưu sổ', sub: 'Chuyển khoản trong 24h' }
      ],
      pieLabels: ['Rất hài lòng (48,6%)', 'Hài lòng (31,2%)', 'Cần cải thiện tốc độ (14,6%)', 'Ý kiến khác (5,6%)'],
      barLabels: ['Tự động hóa đối soát hóa đơn', 'Ký duyệt chứng từ trên mobile', 'Cảnh báo định mức ngân sách', 'Rút ngắn thời gian hoàn ứng'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin bộ phận & Mức độ sử dụng hệ thống',
          desc: 'Giúp Phòng Tài chính phân nhóm phản hồi theo từng khối nghiệp vụ.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị hiện đang công tác tại khối/bộ phận nào?', required: true, options: ['Khối Kinh doanh & Phát triển thị trường', 'Khối Kỹ thuật – Triển khai dự án', 'Khối Tài chính – Kế toán – Mua hàng', 'Khối Hành chính – Nhân sự – Pháp chế'] },
            { type: 'media', title: 'Câu 2. Đánh giá mức độ rõ ràng của sơ đồ quy trình duyệt chứng từ điện tử mới áp dụng từ Q4/2026', required: true, options: ['Rất rõ ràng, thực hiện thuận lợi ngay lần đầu', 'Tương đối rõ, cần thêm ví dụ mẫu chứng từ', 'Còn một số bước rườm rà cần rút gọn'] },
            { type: 'radio', title: 'Câu 3. Tần suất Anh/Chị lập đề nghị tạm ứng hoặc thanh toán chi phí hàng tháng?', required: true, options: ['Từ 1 đến 3 lần/tháng', 'Từ 4 đến 8 lần/tháng', 'Trên 8 lần/tháng', 'Hiếm khi phát sinh (chỉ theo quý)'] },
            { type: 'checkbox', title: 'Câu 4. Những loại chứng từ nào bộ phận Anh/Chị thường xuyên xử lý nhất?', options: ['Hóa đơn GTGT dịch vụ & công tác phí', 'Hợp đồng mua sắm thiết bị/vật tư', 'Đề nghị tạm ứng triển khai dự án', 'Biên bản đối chiếu công nợ khách hàng', 'Tờ trình điều chỉnh ngân sách quý'] },
            { type: 'text', title: 'Câu 5. Ghi chú mã trung tâm chi phí (Cost Center) bộ phận đang áp dụng (nếu nhớ)', placeholder: 'Ví dụ: CC-KD01, CC-KT03...' }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá tốc độ xử lý & Chất lượng hỗ trợ Kế toán',
          desc: 'Đánh giá thực tế chất lượng dịch vụ nội bộ trong năm tài chính 2026.',
          questions: [
            { type: 'scale', title: 'Câu 6. Mức độ hài lòng chung về thời gian giải ngân thanh toán sau khi hồ sơ đủ điều kiện?', lowLabel: '1 — Rất chậm', highLabel: '5 — Rất nhanh chóng', required: true },
            { type: 'scale', title: 'Câu 7. Mức độ minh bạch trong việc phản hồi lý do khi chứng từ bị trả lại bổ sung?', lowLabel: '1 — Chưa rõ ràng', highLabel: '5 — Rất chi tiết', required: true },
            { type: 'grid', title: 'Câu 8. Đánh giá chi tiết từng khâu phối hợp với Phòng Tài chính – Kế toán', rows: ['Kiểm tra hợp lệ hóa đơn đầu vào', 'Xử lý thanh toán nhà cung cấp', 'Hỗ trợ xuất hóa đơn đầu ra', 'Cung cấp báo cáo công nợ định kỳ'], cols: ['Chưa đạt', 'Bình thường', 'Tốt', 'Rất tốt'], required: true },
            { type: 'radio', title: 'Câu 9. Thời gian nhận hóa đơn điện tử đầu ra kể từ khi gửi yêu cầu thường mất bao lâu?', options: ['Dưới 2 giờ làm việc', 'Trong cùng ngày làm việc', 'Từ 1 đến 2 ngày làm việc', 'Trên 2 ngày làm việc'] },
            { type: 'checkbox', title: 'Câu 10. Nguyên nhân phổ biến khiến hồ sơ thanh toán của bộ phận bị chậm tiến độ?', options: ['Thiếu biên bản nghiệm thu hoặc báo giá kèm theo', 'Hóa đơn nhà cung cấp sai thông tin mã số thuế', 'Chờ cấp quản lý trực tiếp ký duyệt khi đi công tác', 'Chưa rõ hạn mức chi phí được duyệt của hạng mục'] }
          ]
        },
        {
          title: 'Phần 3/4: Quản trị Ngân sách & Công cụ Số hóa 2027',
          desc: 'Khảo sát nhu cầu cải tiến phần mềm và cơ chế lập kế hoạch ngân sách.',
          questions: [
            { type: 'scale', title: 'Câu 11. Mức độ thuận tiện của biểu mẫu lập dự toán ngân sách quý hiện hành?', lowLabel: '1 — Khó sử dụng', highLabel: '5 — Rất thuận tiện' },
            { type: 'grid', title: 'Câu 12. Mức độ ưu tiên các tính năng số hóa tài chính cần triển khai năm 2027', rows: ['Duyệt chứng từ qua ứng dụng điện thoại', 'Tra cứu tiến độ giải ngân theo thời gian thực', 'Cảnh báo tự động khi sắp chạm trần ngân sách', 'Tích hợp đối soát công nợ trực tiếp trên CRM'], cols: ['Không cần', 'Ưu tiên thấp', 'Ưu tiên cao', 'Rất cấp thiết'] },
            { type: 'radio', title: 'Câu 13. Anh/Chị mong muốn nhận báo cáo thực hiện ngân sách bộ phận theo chu kỳ nào?', options: ['Cập nhật tự động theo tuần', 'Gửi định kỳ ngày mùng 05 hàng tháng', 'Theo quý khi họp sơ kết', 'Chỉ tra cứu trực tiếp trên dashboard khi cần'] },
            { type: 'checkbox', title: 'Câu 14. Chuyên đề đào tạo tài chính nội bộ nào hữu ích nhất cho bộ phận Anh/Chị?', options: ['Hướng dẫn kiểm tra hóa đơn điện tử hợp lệ theo NĐ 123', 'Kỹ năng lập và kiểm soát ngân sách phòng ban', 'Quy định thuế TNCN và giảm trừ gia cảnh cho nhân sự', 'Đọc hiểu báo cáo hiệu quả dự án (P&L)'] }
          ]
        },
        {
          title: 'Phần 4/4: Kiến nghị Cải tiến & Đóng góp ý kiến',
          desc: 'Mọi đóng góp sẽ được tổng hợp báo cáo Ban Giám đốc trong kỳ họp đầu năm 2027.',
          questions: [
            { type: 'radio', title: 'Câu 15. Bộ phận Anh/Chị có sẵn sàng tham gia nhóm thử nghiệm (UAT) cổng thanh toán điện tử v2 vào tháng 02/2027?', options: ['Sẵn sàng tham gia', 'Có thể cử 1 đại diện phối hợp', 'Áp dụng sau khi triển khai chính thức'] },
            { type: 'scale', title: 'Câu 16. Mức độ tin cậy của số liệu báo cáo quản trị hiện nay phục vụ ra quyết định tại bộ phận?', lowLabel: '1 — Chưa tin cậy', highLabel: '5 — Rất tin cậy' },
            { type: 'text', title: 'Câu 17. Đề xuất cụ thể giúp rút gọn thủ tục chứng từ mà vẫn đảm bảo kiểm soát nội bộ?', placeholder: 'Nhập đề xuất cải tiến của Anh/Chị...' },
            { type: 'text', title: 'Câu 18. Ý kiến góp ý khác gửi tới Phòng Tài chính – Kế toán (nếu có)', placeholder: 'Ví dụ: Cần bổ sung lịch cố định chuyển khoản 3 đợt/tuần...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'TRỤ SỞ ĐIỀU HÀNH & TRUNG TÂM LƯU TRỮ CHỨNG TỪ TÀI CHÍNH',
      drawingName: 'MẶT BẰNG BỐ TRÍ PHÒNG TÀI CHÍNH KẾ TOÁN & KHO LƯU TRỮ',
      drawingCode: 'KT-TC01 / REV.04',
      designer: 'KS. NGUYỄN QUỐC HUY',
      checker: 'THS. TRẦN MINH TUẤN',
      scale: '1:100',
      rooms: [
        'PHÒNG KẾ TOÁN TỔNG HỢP', 'PHÒNG KẾ TOÁN TRƯỞNG', 'QUỸ TIỀN MẶT & KÉT SẮT', 'KHO LƯU TRỮ CHỨNG TỪ 10 NĂM',
        'PHÒNG KIỂM TOÁN NỘI BỘ', 'KHU ĐỐI SOÁT HÓA ĐƠN', 'PHÒNG HỌP BAN KIỂM SOÁT', 'SẢNH GIAO DỊCH KHÁCH HÀNG',
        'PHÒNG MÁY CHỦ ERP', 'PHÒNG GIÁM ĐỐC TÀI CHÍNH', 'KHU VỰC IN ẤN & ĐÓNG SỔ', 'CẦU THANG & THANG MÁY'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ HẠNG MỤC AN NINH & LƯU TRỮ',
      scheduleRows: [
        ['C1', 'Cửa thép chống cháy kho chứng từ', '1200×2200', '02', 'EI-90 khóa từ'],
        ['C2', 'Cửa kính cường lực phòng họp', '1800×2400', '04', 'Kính 12mm'],
        ['KT01', 'Hệ thống kệ lưu trữ di động', '3600×2400', '12', 'Chống ẩm 45%'],
        ['KS01', 'Két sắt ngân hàng cấp độ II', '900×1400', '02', 'Báo động 24/7'],
        ['PCCC', 'Hệ thống chữa cháy khí FM200', 'Khu kho', '01', 'TCVN 7336'],
        ['CAM', 'Camera giám sát khu quỹ & kho', 'IP 4K', '08', 'Lưu 90 ngày']
      ]
    },
    ps: {
      brandBadge: 'MINH ANH FINANCE',
      tagText: 'BÁO CÁO THƯỜNG NIÊN',
      promoBadge: 'FY 2026',
      headline: 'TỔNG KẾT TÀI CHÍNH 2026',
      subhead: 'Doanh thu 639,5 Tỷ • Tăng trưởng +18,4% • Chuẩn mực VAS/TT200',
      footerLeft: 'Phòng Tài chính – Kế toán',
      footerRight: 'www.minhanhcorp.vn',
      gradient: 'linear-gradient(145deg, #0f172a 0%, #1e3a8a 52%, #0c4a6e 100%)',
      accentColor: '#38bdf8',
      heroTitle: 'BIỂU ĐỒ TĂNG TRƯỞNG FY2026',
      layers: [
        { type: 'group', name: 'Header_Branding', expanded: true, children: [
          { id: 'logo', name: 'Logo_MinhAnh_Corp', color: '#38bdf8', kind: 'shape' },
          { id: 'badge', name: 'Badge_FY2026_Gold', color: '#facc15', kind: 'shape' },
          { id: 'tag', name: 'Text_Annual_Report_Tag', color: '#e2e8f0', kind: 'text' }
        ]},
        { type: 'group', name: 'Typography_Main', expanded: true, children: [
          { id: 'text', name: 'Title_TongKetTaiChinh', color: '#fef08a', kind: 'text' },
          { id: 'sub', name: 'Subtitle_KPI_Metrics', color: '#bae6fd', kind: 'text' },
          { id: 'foot', name: 'Footer_Contact_Info', color: '#94a3b8', kind: 'text' }
        ]},
        { type: 'group', name: 'Visual_Chart_Group', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#0284c7,#31a8ff)', isVideoLayer: true },
          { id: 'mockup', name: 'Chart_Overlay_Vector', color: '#1d4ed8', kind: 'shape' },
          { id: 'grid', name: 'Grid_Data_Lines', color: '#38bdf8', kind: 'shape' },
          { id: 'glow', name: 'Highlight_Flare_Soft', color: '#60a5fa', kind: 'shape' }
        ]},
        { type: 'group', name: 'Background_Effects', expanded: true, children: [
          { id: 'shapes', name: 'Geometric_Frame_Border', color: '#38bdf8', kind: 'shape' },
          { id: 'vignette', name: 'Vignette_Dark_Edges', color: '#0f172a', kind: 'shape' },
          { id: 'noise', name: 'Paper_Grain_Subtle', color: '#334155', kind: 'shape' },
          { id: 'bg', name: 'Background_Navy_Gradient', color: 'linear-gradient(135deg,#0f172a,#1e3a8a)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
