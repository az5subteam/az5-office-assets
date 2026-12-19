(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('legal', {
    id: 'legal',
    name: 'Pháp chế – Luật – Hợp đồng',
    orgName: 'CÔNG TY LUẬT TNHH & TƯ VẤN PHÁP CHẾ DOANH NGHIỆP AN TÍN',
    deptName: 'Ban Pháp chế Doanh nghiệp & Thẩm định Hợp đồng',
    docCode: 'Số: 119/BC-PC',
    docDate: 'Hà Nội, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Theo_doi_tien_do_ra_soat_hop_dong_Q4.xlsx', 'Danh_muc_giay_phep_con_va_tuân_thu_2026.xlsx', 'Ma_tran_rui_ro_phap_ly_doanh_nghiep.xlsx', 'Tong_hop_tranh_chap_va_thu_hoi_no_qua_luat.xlsx', 'Lich_gia_han_nhan_hieu_va_SHTT_2027.xlsx'],
      misa: ['Chi_phi_tu_van_luat_su_va_cong_chung_T12', 'Le_phi_dang_ky_nhan_hieu_va_ban_quyen', 'Tam_ung_an_phi_trong_tai_VIAC_2026', 'Doanh_thu_dich_vu_tu_van_phap_che_thuong_xuyen', 'Thanh_toan_phi_tham_dinh_du_an_M_A'],
      autocad: ['Mat_bang_van_phong_luat_va_phong_tiep_dan.dwg', 'Bo_tri_phong_hop_hoa_giai_va_luu_ho_so_mat.dwg', 'So_do_kho_luu_tru_ban_goc_hop_dong_chong_chay.dwg', 'Mat_bang_trung_tam_trong_tai_thuong_mai.dwg', 'Khu_vuc_phong_tiep_khach_tu_van_phap_ly.dwg'],
      photoshop: ['Bia_Bo_Quy_che_Tuan_thu_Phap_luat_2027.psd', 'Profile_Cong_ty_Luat_An_Tin_Partners.psd', 'Infographic_Nghi_dinh_13_Bao_ve_Du_lieu.psd', 'Banner_Hoi_thao_Phap_ly_Hop_dong_Thuong_mai.psd', 'Layout_Ho_so_Phap_ly_Du_an_M_A.psd'],
      word: ['Hop_dong_dich_vu_thuong_mai_chi_tiet_2026.docx', 'Bao_cao_ra_soat_rui_ro_phap_ly_doanh_nghiep.docx', 'To_trinh_tham_dinh_dieu_khoan_hop_dong_v4.docx', 'Quy_che_quan_tri_tuan_thu_va_du_lieu_ND13.docx', 'Bien_ban_tham_dinh_phap_ly_Due_Diligence.docx'],
      powerpoint: ['Bao_cao_Rui_ro_Phap_ly_va_Tuan_thu_2026.pptx', 'Dao_tao_Ky_nang_Soan_thao_Hop_dong_B2B.pptx', 'Cap_nhat_Luat_Dat_dai_Kinh_doanh_BDS_Moi.pptx', 'Huong_dan_Tuan_thu_Bao_ve_Du_lieu_ND13.pptx', 'De_an_Kiem_soat_Rui_ro_Tranh_chap_2027.pptx'],
      canva: ['Infographic_7_Loi_Thuong_Gap_Khi_Ky_Hop_Dong', 'Slide_Dao_tao_Phap_che_cho_Phong_Kinh_doanh', 'Ban_tin_Phap_luat_Doanh_nghiep_Thang_12', 'Poster_Quy_trinh_Trinh_Ky_va_Dong_Dau', 'Checklist_Bao_mat_Thong_tin_NDA_2027'],
      gdocs: ['Mau_Hop_dong_Cung_cap_Dich_vu_Song_ngu_v4', 'To_trinh_tham_dinh_Hop_dong_nha_thau_lon', 'Bao_cao_cap_nhat_chinh_sach_thue_va_lao_dong', 'Quy_trinh_tiep_nhan_va_xu_ly_khieu_nai_KH', 'Ho_so_dang_ky_bao_ho_so_huu_tri_tue'],
      gsheets: ['Tracking_280_Hop_dong_Dang_hieu_luc_2026', 'Danh_muc_Giay_phep_Kinh_doanh_co_dieu_kien', 'Theo_doi_van_ban_phap_luat_moi_ban_hanh', 'Lich_hieu_luc_va_gia_han_Bao_lanh_Ngan_hang', 'Tong_hop_cac_vu_viec_phap_ly_va_thu_hoi_no'],
      gforms: ['Yeu_cau_tham_dinh_soan_thao_hop_dong_moi', 'Khao_sat_nhan_thuc_tuan_thu_phap_luat_CBNV', 'Bao_cao_vi_pham_tuan_thu_va_xung_dot_loi_ich', 'De_nghi_cap_ban_sao_ho_so_phap_ly_cong_chung', 'Dang_ky_tham_gia_dao_tao_phap_ly_hop_dong']
    },
    doc: {
      headerText: 'BÁO CÁO RÀ SOÁT RỦI RO PHÁP LÝ & THẨM ĐỊNH HỢP ĐỒNG THƯƠNG MẠI NĂM 2026',
      footerLeft: 'Bảo mật Luật sư – Khách hàng — Ban Pháp chế Doanh nghiệp An Tín',
      coverTitle: 'BÁO CÁO RÀ SOÁT RỦI RO PHÁP LÝ DOANH NGHIỆP\nVÀ TỜ TRÌNH THẨM ĐỊNH ĐIỀU KHOẢN HỢP ĐỒNG THƯƠNG MẠI',
      coverSubtitle: 'Đánh giá Tuân thủ Pháp luật Doanh nghiệp 2026 • Kiểm soát Rủi ro Giao kết Hợp đồng & Sở hữu Trí tuệ',
      coverMeta: [
        ['Đơn vị lập báo cáo:', 'Công ty Luật TNHH & Tư vấn Pháp chế Doanh nghiệp An Tín'],
        ['Đối tượng soát xét:', 'Hệ thống Quản trị Doanh nghiệp, Hợp đồng B2B, Lao động & Dữ liệu cá nhân'],
        ['Luật sư chủ trì:', 'LS. Trần Đức Minh — Trưởng ban Pháp chế Doanh nghiệp'],
        ['Cộng sự rà soát:', 'LS. Phạm Quỳnh Anh (Chuyên trách Hợp đồng & Trọng tài VIAC)'],
        ['Ngày phát hành:', '17/12/2026 (Báo cáo định kỳ Quý IV trình Hội đồng Thành viên)']
      ],
      execSummary: [
        'Báo cáo Rà soát Pháp lý định kỳ năm 2026 tổng hợp kết quả thẩm định 342 hợp đồng thương mại, dịch vụ, xây lắp và lao động có tổng giá trị giao dịch 1.180 tỷ đồng; đồng thời rà soát toàn diện mức độ tuân thủ pháp luật doanh nghiệp theo Luật Doanh nghiệp 2020, Bộ luật Dân sự 2015, Luật Thương mại 2005 và Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.',
        'Trong năm 2026, 100% hợp đồng trọng yếu có giá trị từ 500 triệu đồng trở lên đều được thẩm định sửa đổi điều khoản bất lợi trước khi ký kết, giúp ngăn ngừa sớm 18 rủi ro phạt vi phạm không giới hạn và giải quyết thu hồi thành công 94,2% giá trị công nợ quá hạn thông qua thương lượng và thủ tục trọng tài thương mại.'
      ],
      chartTitle: 'Biểu đồ Số lượng Hợp đồng Thẩm định & Tỷ lệ Điều khoản Cần Hiệu đính Theo Quý 2026',
      chartLabels: ['Quý I/2026', 'Quý II/2026', 'Quý III/2026', 'Quý IV/2026'],
      chartValues: [74, 86, 88, 94],
      chart2Title: 'Phân loại Nhóm Rủi ro Pháp lý Thường gặp khi Rà soát Hợp đồng (%)',
      chart2Labels: ['Phạt & Bồi thường', 'Thanh toán/Bảo lãnh', 'Bất khả kháng/Chấm dứt', 'Bảo mật & SHTT', 'Thẩm quyền ký'],
      chart2Values: [32, 26, 18, 14, 10],
      pages: [
        {
          id: 'leg-p1', chapter: 'CHƯƠNG 1: TỔNG QUAN CÔNG TÁC PHÁP CHẾ & TUÂN THỦ 2026', tocLabel: '1.1. Phạm vi rà soát pháp lý và thống kê hồ sơ thẩm định',
          heading: '1.1. Phạm vi rà soát pháp lý và thống kê hồ sơ thẩm định',
          paragraphs: [
            'Hoạt động pháp chế năm 2026 tập trung vào 04 trụ cột: kiểm soát pháp lý hợp đồng giao dịch đầu ra – đầu vào, đảm bảo hiệu lực giấy phép kinh doanh có điều kiện, bảo hộ tài sản sở hữu trí tuệ và phòng ngừa tranh chấp lao động, thương mại.',
            'Tổng số 342 dự thảo hợp đồng và phụ lục được tiếp nhận thẩm định trên hệ thống phê duyệt nội bộ với thời gian phản hồi trung bình 14,5 giờ làm việc (vượt cam kết SLA 24 giờ). Trong đó 64% là hợp đồng cung cấp dịch vụ và mua bán hàng hóa, 22% là hợp đồng thuê mặt bằng – thi công và 14% là thỏa thuận hợp tác chiến lược.'
          ],
          table: {
            headers: ['Nhóm Hợp đồng Thẩm định', 'Số lượng 2026', 'Tỷ lệ sửa điều khoản', 'Thời gian xử lý TB'],
            rows: [
              ['Hợp đồng Mua bán & Cung cấp dịch vụ B2B', '219 bộ', '74,2%', '12,0 giờ'],
              ['Hợp đồng Thi công, Thuê mặt bằng & M&E', '75 bộ', '88,0%', '18,5 giờ'],
              ['Thỏa thuận Bảo mật (NDA) & Hợp tác (MOU)', '36 bộ', '52,8%', '8,0 giờ'],
              ['Hợp đồng Tài trợ, Quảng cáo & M&A nhỏ', '12 bộ', '91,7%', '28,0 giờ']
            ]
          }
        },
        {
          id: 'leg-p2', tocLabel: '1.2. Đánh giá tuân thủ Điều lệ doanh nghiệp và Quản trị nội bộ',
          heading: '1.2. Đánh giá tuân thủ Điều lệ doanh nghiệp và Quản trị nội bộ',
          paragraphs: [
            'Ban Pháp chế đã rà soát toàn bộ nghị quyết Đại hội đồng cổ đông, biên bản họp Hội đồng quản trị và các giao dịch với người có liên quan theo Điều 167 Luật Doanh nghiệp 2020. Toàn bộ giao dịch nội bộ tập đoàn đều có phê duyệt đúng thẩm quyền và công bố thông tin đầy đủ.',
            'Hồ sơ đăng ký doanh nghiệp, chi nhánh, địa điểm kinh doanh và mẫu dấu điện tử được cập nhật kịp thời khi thay đổi địa chỉ hoặc người đứng đầu đơn vị trực thuộc.'
          ],
          bullets: [
            '100% quyết định bổ nhiệm và phân cấp ủy quyền ký hợp đồng có giấy ủy quyền hợp lệ còn thời hạn.',
            'Hoàn tất lưu trữ bản gốc có dấu đỏ và đối chiếu mã số hóa cho 342/342 hồ sơ trong năm.',
            'Cập nhật hệ thống quy chế quản trị nội bộ phù hợp với các văn bản luật mới có hiệu lực từ 2026–2027.'
          ]
        },
        {
          id: 'leg-p3', tocLabel: '1.3. Rà soát Danh mục Giấy phép con và Điều kiện Kinh doanh',
          heading: '1.3. Rà soát Danh mục Giấy phép con và Điều kiện Kinh doanh',
          paragraphs: [
            'Doanh nghiệp hiện nắm giữ 14 loại giấy phép, chứng nhận đủ điều kiện kinh doanh chuyên ngành (an toàn vệ sinh thực phẩm kho bãi, chứng nhận đủ điều kiện kinh doanh dịch vụ CNTT/mật mã dân sự, chứng nhận PCCC cơ sở, giấy phép môi trường).',
            'Hệ thống cảnh báo pháp lý tự động nhắc nhở trước 60 ngày đối với các giấy phép sắp hết hiệu lực, đảm bảo 0 giấy phép bị gián đoạn hoặc quá hạn gia hạn trong năm 2026.'
          ],
          quote: 'Căn cứ Điều 7 Luật Đầu tư 2020: Hoạt động trong ngành nghề đầu tư kinh doanh có điều kiện chỉ được triển khai khi đáp ứng đầy đủ điều kiện pháp định và duy trì suốt quá trình hoạt động.'
        },
        {
          id: 'leg-p4', chapter: 'CHƯƠNG 2: TỜ TRÌNH THẨM ĐỊNH ĐIỀU KHOẢN HỢP ĐỒNG TRỌNG YẾU', tocLabel: '2.1. Kiểm tra Thẩm quyền Ký kết và Tư cách Pháp lý Đối tác',
          heading: '2.1. Kiểm tra Thẩm quyền Ký kết và Tư cách Pháp lý Đối tác',
          paragraphs: [
            'Trước khi giao kết bất kỳ hợp đồng có giá trị trên 200 triệu đồng nào, chuyên viên pháp chế thực hiện tra cứu tình trạng pháp lý của đối tác trên Cổng thông tin quốc gia về đăng ký doanh nghiệp và hệ thống thuế để loại trừ đối tác đang bị cưỡng chế hóa đơn hoặc đang trong thủ tục giải thể.',
            'Trường hợp người ký không phải Người đại diện theo pháp luật ghi trên Giấy chứng nhận ĐKDN, hợp đồng bắt buộc phải đính kèm Văn bản ủy quyền hợp lệ có chữ ký của người đại diện pháp luật và phạm vi ủy quyền rõ ràng về giá trị giao dịch.'
          ],
          bullets: [
            'Phát hiện và ngăn chặn kịp thời 03 trường hợp đối tác sử dụng giấy ủy quyền đã hết hiệu lực.',
            'Loại bỏ 02 đối tác có dấu hiệu rủi ro ngừng hoạt động tại địa chỉ đăng ký hoặc nợ thuế cưỡng chế.',
            'Yêu cầu bổ sung chữ ký nháy tại từng trang đối với các hợp đồng bản cứng nhiều hơn 05 trang.'
          ]
        },
        {
          id: 'leg-p5', tocLabel: '2.2. Thẩm định Điều khoản Thanh toán, Phạt Vi phạm và Giới hạn Trách nhiệm',
          heading: '2.2. Thẩm định Điều khoản Thanh toán, Phạt Vi phạm và Giới hạn Trách nhiệm',
          paragraphs: [
            'Một trong những rủi ro lớn nhất trong các dự thảo hợp đồng do đối tác soạn thảo là quy định mức phạt vi phạm vượt quá trần 8% giá trị phần nghĩa vụ hợp đồng bị vi phạm (vi phạm Điều 301 Luật Thương mại 2005) hoặc không giới hạn mức bồi thường thiệt hại gián tiếp.',
            'Ban Pháp chế quy chuẩn hóa lại điều khoản giới hạn trách nhiệm bồi thường tối đa không vượt quá 100% giá trị hợp đồng đã thanh toán và tách bạch rõ thời hạn nghiệm thu với điều kiện kích hoạt thanh toán để bảo vệ dòng tiền cho doanh nghiệp.'
          ],
          table: {
            headers: ['Điều khoản Trọng yếu', 'Rủi ro trong dự thảo gốc', 'Phương án hiệu đính chuẩn Pháp chế'],
            rows: [
              ['Mức phạt vi phạm hợp đồng', 'Phạt 15% tổng giá trị HĐ cho mọi lỗi', 'Điều chỉnh theo Điều 301 LTM: tối đa 8% phần vi phạm'],
              ['Giới hạn trách nhiệm bồi thường', 'Không giới hạn, bao gồm thiệt hại gián tiếp', 'Trần tối đa 100% giá trị HĐ, loại trừ thiệt hại gián tiếp'],
              ['Điều kiện tạm ứng & thanh toán', 'Chỉ trả sau khi chủ đầu tư cấp trên trả tiền', 'Cố định thanh toán trong 15 ngày sau biên bản NT'],
              ['Giải quyết tranh chấp', 'Không rõ cơ quan hay chọn tòa nước ngoài', 'Thương lượng 30 ngày -> Trọng tài VIAC (Luật VN)']
            ]
          }
        },
        {
          id: 'leg-p6', tocLabel: '2.3. Chuẩn hóa Điều khoản Bảo mật (NDA), Sở hữu Trí tuệ & Bất khả kháng',
          heading: '2.3. Chuẩn hóa Điều khoản Bảo mật (NDA), Sở hữu Trí tuệ & Bất khả kháng',
          paragraphs: [
            'Đối với các hợp đồng phát triển phần mềm, thiết kế sáng tạo và tư vấn giải pháp, điều khoản Sở hữu trí tuệ phải phân định rạch ròi quyền sở hữu mã nguồn lõi nền tảng (Background IP thuộc về bên phát triển) và quyền sử dụng hoặc chuyển giao sản phẩm tùy biến riêng (Foreground IP).',
            'Điều khoản Sự kiện bất khả kháng được bổ sung cụ thể các tình huống gián đoạn chuỗi cung ứng toàn cầu, tấn công mạng quy mô lớn hoặc thay đổi chính sách pháp luật bắt buộc, kèm nghĩa vụ thông báo bằng văn bản trong vòng 05 ngày làm việc.'
          ],
          bullets: [
            'Nghĩa vụ bảo mật thông tin NDA duy trì hiệu lực thêm 03 năm sau khi thanh lý hợp đồng.',
            'Quy định rõ quyền chấm dứt hợp đồng trước hạn khi một bên vi phạm nghiêm trọng quá 30 ngày không khắc phục.',
            'Xác định rõ thứ tự ưu tiên áp dụng giữa Hợp đồng chính, Phụ lục và Báo giá đính kèm.'
          ]
        },
        {
          id: 'leg-p7', chapter: 'CHƯƠNG 3: BẢO VỆ DỮ LIỆU CÁ NHÂN (NĐ 13) & SỞ HỮU TRÍ TUỆ', tocLabel: '3.1. Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ Dữ liệu Cá nhân',
          heading: '3.1. Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ Dữ liệu Cá nhân',
          hasSecondFigure: true,
          paragraphs: [
            'Ban Pháp chế đã hoàn tất lập và nộp Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Hồ sơ đánh giá tác động chuyển dữ liệu cá nhân ra nước ngoài tới Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05 — Bộ Công an) đúng quy định.',
            'Toàn bộ biểu mẫu thu thập thông tin khách hàng, ứng viên và nhân sự trên website/app đã bổ sung cơ chế đồng ý chủ động (Opt-in Consent) với chính sách quyền riêng tư minh bạch theo đúng 05 nội dung bắt buộc của Điều 11 Nghị định 13/2023/NĐ-CP.'
          ],
          table: {
            headers: ['Nghĩa vụ theo NĐ 13/2023/NĐ-CP', 'Trạng thái thực hiện', 'Bộ phận phối hợp'],
            rows: [
              ['Bổ nhiệm Nhân sự & Bộ phận Bảo vệ dữ liệu (DPO)', 'Đã ban hành Quyết định', 'Pháp chế & CNTT'],
              ['Nộp Hồ sơ Đánh giá tác động xử lý (DPIA)', 'Đã nộp & lưu xác nhận A05', 'Ban Pháp chế'],
              ['Cập nhật Chính sách Bảo mật & Đồng ý Opt-in', 'Hoàn thành 100% Web/App', 'CNTT & Marketing'],
              ['Ký Phụ lục Xử lý dữ liệu (DPA) với đối tác Cloud', 'Hoàn thành 12/12 đối tác', 'Pháp chế & Mua hàng']
            ]
          }
        },
        {
          id: 'leg-p8', tocLabel: '3.2. Quản lý Nhãn hiệu, Bản quyền Phần mềm & Tên miền',
          heading: '3.2. Quản lý Nhãn hiệu, Bản quyền Phần mềm & Tên miền',
          paragraphs: [
            'Tính đến tháng 12/2026, Doanh nghiệp sở hữu 08 Văn bằng bảo hộ Nhãn hiệu hàng hóa/dịch vụ đã được Cục Sở hữu trí tuệ cấp phép tại Việt Nam, 04 Giấy chứng nhận đăng ký quyền tác giả phần mềm máy tính và 12 tên miền thương hiệu (.vn / .com.vn) đã đăng ký gia hạn 05 năm.',
            'Trong năm, Ban Pháp chế đã gửi thư cảnh báo pháp lý (Cease & Desist Letter) và xử lý thành công 03 trường hợp trang giả mạo sử dụng trái phép logo thương hiệu trên mạng xã hội.'
          ],
          bullets: [
            'Theo dõi công báo sở hữu công nghiệp hàng tháng để kịp thời phản đối đơn đăng ký nhãn hiệu trùng/tương tự.',
            '100% phần mềm thương mại và thư viện đồ họa sử dụng trong công ty có hóa đơn bản quyền hợp lệ.',
            'Đang tiến hành nộp đơn gia hạn sớm 02 nhãn hiệu đến kỳ 10 năm trong Quý I/2027.'
          ]
        },
        {
          id: 'leg-p9', tocLabel: '3.3. Pháp lý Lao động, Nội quy & Bảo mật Nhân sự',
          heading: '3.3. Pháp lý Lao động, Nội quy & Bảo mật Nhân sự',
          paragraphs: [
            'Phối hợp cùng Phòng Nhân sự rà soát 100% mẫu hợp đồng thử việc, hợp đồng lao động, thỏa thuận bảo mật thông tin và cam kết không cạnh tranh có trả phụ cấp bảo mật hợp lý theo án lệ lao động hiện hành.',
            'Nội quy lao động sửa đổi đã thực hiện đúng trình tự lấy ý kiến tổ chức đại diện người lao động và nộp hồ sơ đăng ký tại Sở Lao động – Thương binh và Xã hội.'
          ],
          bullets: [
            'Năm 2026: 0 phát sinh vụ kiện tranh chấp lao động ra Tòa án hoặc Thanh tra Lao động.',
            'Xây dựng bộ quy trình xử lý kỷ luật 04 bước có biên bản họp đầy đủ đảm bảo tính hợp pháp.',
            'Cập nhật điều khoản làm việc từ xa (Hybrid) và tài sản thiết bị công ty giao cho người lao động.'
          ]
        },
        {
          id: 'leg-p10', chapter: 'CHƯƠNG 4: QUẢN TRỊ TRANH CHẤP, THU HỒI CÔNG NỢ & ÁN LỆ', tocLabel: '4.1. Tổng kết xử lý công nợ quá hạn và giải quyết tranh chấp 2026',
          heading: '4.1. Tổng kết xử lý công nợ quá hạn và giải quyết tranh chấp 2026',
          paragraphs: [
            'Trong năm 2026, Ban Pháp chế tiếp nhận xử lý 14 hồ sơ công nợ khó đòi và tranh chấp chất lượng hợp đồng từ khối Kinh doanh (tổng giá trị 14,8 tỷ đồng). Bằng biện pháp kết hợp gửi Thông báo yêu cầu thực hiện nghĩa vụ (Demand Letter), thương lượng cơ cấu lịch trả nợ có tài sản bảo đảm và khởi kiện tại Trọng tài Thương mại VIAC, đã thu hồi thành công 13,94 tỷ đồng (tỷ lệ thu hồi đạt 94,2%).',
            'Hiện còn 01 vụ việc giá trị 860 triệu đồng đang trong giai đoạn thi hành án dân sự sau khi có phán quyết trọng tài có hiệu lực thi hành.'
          ],
          table: {
            headers: ['Hình thức xử lý tranh chấp', 'Số hồ sơ', 'Giá trị (Tỷ ₫)', 'Kết quả thu hồi'],
            rows: [
              ['Thư cảnh báo pháp lý & Thương lượng trực tiếp', '10 vụ', '9,40', 'Thu hồi 100% (9,40 tỷ)'],
              ['Hòa giải có lộ trình ký công chứng bảo đảm', '03 vụ', '4,54', 'Thu hồi 100% (4,54 tỷ)'],
              ['Khởi kiện tại Trung tâm Trọng tài VIAC', '01 vụ', '0,86', 'Đã có phán quyết thắng kiện']
            ]
          }
        },
        {
          id: 'leg-p11', tocLabel: '4.2. Cập nhật Các thay đổi Pháp luật Ảnh hưởng Trực tiếp Năm 2027',
          heading: '4.2. Cập nhật Các thay đổi Pháp luật Ảnh hưởng Trực tiếp Năm 2027',
          paragraphs: [
            'Ban Pháp chế tổng hợp 04 nhóm văn bản quy phạm pháp luật mới tác động trực tiếp đến hoạt động doanh nghiệp giai đoạn 2026–2027: Luật Thuế GTGT sửa đổi (quy định chặt điều kiện thanh toán không dùng tiền mặt dưới 20 triệu), Luật Bảo hiểm xã hội 2024 (hiệu lực từ 01/07/2025 tiếp tục siết mở rộng đối tượng), Luật Dữ liệu và quy định hóa đơn điện tử từ máy tính tiền.',
            'Các phòng ban liên quan đã được cung cấp bảng tóm tắt điểm mới và kế hoạch điều chỉnh quy trình nội bộ trước thời điểm hiệu lực.'
          ],
          bullets: [
            'Chuẩn hóa chứng từ thanh toán không dùng tiền mặt cho mọi hóa đơn mua vào để đảm bảo khấu trừ thuế GTGT.',
            'Rà soát lại hợp đồng dịch vụ cộng tác viên cá nhân nhằm tránh rủi ro bị truy thu BHXH do dấu hiệu quan hệ lao động.',
            'Cập nhật phụ lục giá và thuế suất VAT theo chính sách giảm thuế từng giai đoạn của Chính phủ.'
          ]
        },
        {
          id: 'leg-p12', tocLabel: '4.3. Chương trình Đào tạo Pháp lý Hợp đồng cho Đội ngũ Kinh doanh',
          heading: '4.3. Chương trình Đào tạo Pháp lý Hợp đồng cho Đội ngũ Kinh doanh',
          paragraphs: [
            'Nhận thấy 65% lỗi tranh chấp phát sinh từ giai đoạn chào giá và trao đổi qua email/Zalo trước khi ký hợp đồng, Ban Pháp chế đã tổ chức 03 buổi đào tạo thực hành "Pháp lý Hợp đồng & Kỹ năng Lưu vết Chứng cứ cho Sales & Mua hàng" với 140 lượt nhân sự tham dự.',
            'Bộ phận Kinh doanh được trang bị bộ 08 mẫu Hợp đồng chuẩn đã khóa các điều khoản pháp lý cốt lõi (Playbook Hợp đồng), giúp rút ngắn thời gian đàm phán thương mại với khách hàng xuống còn một nửa.'
          ],
          quote: 'Mọi thỏa thuận sửa đổi tiến độ, chất lượng hay giá trị qua email/tin nhắn trong quá trình thực hiện hợp đồng đều phải được hợp thức hóa bằng Phụ lục hoặc Biên bản xác nhận có chữ ký đại diện có thẩm quyền.'
        },
        {
          id: 'leg-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH HÀNH ĐỘNG PHÁP CHẾ NĂM 2027', tocLabel: '5.1. Số hóa Thư viện Hợp đồng Chuẩn & Quản lý Hợp đồng Thông minh (CLM)',
          heading: '5.1. Số hóa Thư viện Hợp đồng Chuẩn & Quản lý Hợp đồng Thông minh (CLM)',
          paragraphs: [
            'Trong Quý I–II/2027, Ban Pháp chế phối hợp cùng Phòng CNTT triển khai phân hệ Quản lý Vòng đời Hợp đồng (CLM) tích hợp chữ ký số CA/Remote Signing, cho phép trình duyệt dự thảo trực tuyến, theo dõi lịch sử chỉnh sửa (Redlining) và tự động cảnh báo gia hạn trước 45 ngày.',
            'Mục tiêu cắt giảm 30% thời gian từ lúc chốt thương mại đến lúc hoàn tất ký kết hợp đồng và đạt tỷ lệ 100% hợp đồng lưu trữ có chỉ mục tìm kiếm toàn văn.'
          ],
          table: {
            headers: ['Mục tiêu Pháp chế 2027', 'Thời gian triển khai', 'Chỉ số đo lường KPI'],
            rows: [
              ['Triển khai Hệ thống CLM & Chữ ký số tập trung', 'Quý I – Quý II/2027', '100% HĐ trình duyệt trực tuyến'],
              ['Cập nhật Bộ Playbook 12 Mẫu Hợp đồng Song ngữ', 'Quý I/2027', 'Giảm 40% thời gian đàm phán'],
              ['Diễn tập Quy trình Ứng phó Rò rỉ Dữ liệu NĐ 13', 'Quý II & Quý IV/2027', 'Phản hồi < 72h theo luật định'],
              ['Đào tạo Tuân thủ & Chống hối lộ/Xung đột lợi ích', 'Định kỳ 2 đợt/năm', '100% CBNV hoàn thành bài test']
            ]
          }
        },
        {
          id: 'leg-p14', tocLabel: '5.2. Kiến nghị hoàn thiện cơ chế kiểm soát tuân thủ toàn Công ty',
          heading: '5.2. Kiến nghị hoàn thiện cơ chế kiểm soát tuân thủ toàn Công ty',
          paragraphs: [
            'Ban Pháp chế kiến nghị Ban Lãnh đạo duy trì quy định bắt buộc 100% hợp đồng phi chuẩn hoặc có giá trị trên 100 triệu đồng phải qua luồng thẩm định pháp chế trước khi trình ký, không xử lý hợp thức hóa ký lùi ngày sau khi đã thực hiện giao dịch.',
            'Đồng thời, ban hành chính sách Khen thưởng phát hiện sớm rủi ro tuân thủ và thiết lập đường dây nóng tiếp nhận phản ánh xung đột lợi ích bảo mật danh tính người báo cáo.'
          ],
          bullets: [
            'Thống nhất sử dụng Trọng tài Thương mại Quốc tế Việt Nam (VIAC) cho các hợp đồng B2B trên 1 tỷ đồng.',
            'Rà soát định kỳ 06 tháng/lần toàn bộ điều khoản mẫu trên Website, App và Hóa đơn điện tử.',
            'Dự phòng ngân sách tư vấn chuyên sâu 450 triệu đồng phục vụ các thương vụ đầu tư mới 2027.'
          ]
        },
        {
          id: 'leg-p15', chapter: 'PHỤ LỤC CHECKLIST THẨM ĐỊNH & CĂN CỨ LUẬT', tocLabel: 'Phụ lục 1: Checklist 10 Điểm Kiểm tra Bắt buộc trước khi Ký Hợp đồng',
          heading: 'Phụ lục 1: Checklist 10 Điểm Kiểm tra Bắt buộc trước khi Ký Hợp đồng',
          paragraphs: [
            'Bộ tiêu chí kiểm tra nhanh dưới đây áp dụng đối với mọi chuyên viên phụ trách hợp đồng tại các phòng ban trước khi gửi hồ sơ trình Ban Pháp chế thẩm định.'
          ],
          table: {
            headers: ['STT', 'Hạng mục kiểm tra pháp lý', 'Tiêu chuẩn đạt yêu cầu'],
            rows: [
              ['01–02', 'Mã số thuế đối tác & Thẩm quyền người ký', 'Đang hoạt động + Đúng ĐDPL hoặc có Giấy ủy quyền'],
              ['03–04', 'Phạm vi công việc, Chất lượng & Thời hạn', 'Mô tả định lượng rõ ràng trong Phụ lục kỹ thuật'],
              ['05–06', 'Giá trị, Thuế VAT & Tiến độ thanh toán', 'Ghi rõ có/chưa VAT, điều kiện hồ sơ thanh toán'],
              ['07–08', 'Phạt vi phạm (<=8%) & Giới hạn bồi thường', 'Cân xứng hai bên, không phạt vô thời hạn'],
              ['09–10', 'Bảo mật NDA, SHTT & Cơ quan tài phán', 'Luật Việt Nam + Tòa án / Trọng tài VIAC']
            ]
          }
        },
        {
          id: 'leg-p16', tocLabel: 'Danh mục văn bản pháp luật áp dụng và Xác nhận phê duyệt',
          heading: 'Danh mục văn bản pháp luật áp dụng và Xác nhận phê duyệt',
          paragraphs: [
            'Báo cáo Rà soát Rủi ro Pháp lý năm 2026 được lập dựa trên hồ sơ thực tế tại thời điểm khóa sổ ngày 17/12/2026 và các văn bản quy phạm pháp luật hiện hành của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.'
          ],
          bullets: [
            'Bộ luật Dân sự số 91/2015/QH13 và Luật Thương mại số 36/2005/QH11.',
            'Luật Doanh nghiệp số 59/2020/QH14 và Luật Đầu tư số 61/2020/QH14.',
            'Luật Sở hữu trí tuệ sửa đổi bổ sung năm 2022 và Bộ luật Lao động 2019.',
            'Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân & Luật Trọng tài thương mại 2010.'
          ],
          table: {
            headers: ['Luật sư rà soát Hợp đồng', 'Trưởng ban Pháp chế', 'Giám đốc Kiểm soát NB', 'Tổng Giám đốc'],
            rows: [
              ['(Đã thẩm định hồ sơ)', '(Đã tổng hợp báo cáo)', '(Đã đối chiếu tuân thủ)', '(Ký duyệt ban hành)'],
              ['LS. Phạm Quỳnh Anh', 'LS. Trần Đức Minh', 'Bà Lê Thanh Hương', 'Ông Nguyễn Hoàng Long']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Số lượng Hợp đồng Thẩm định & Rủi ro Xử lý theo Tháng 2026 (Triệu VNĐ)',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [640, 710, 780, 840, 920, 1040],
        s2: [180, 195, 210, 225, 240, 260],
        s1Name: 'Giá trị bảo vệ',
        s2Name: 'Chi phí thẩm định'
      },
      tabs: [
        {
          name: 'So_Hop_dong_2026',
          title: 'SỔ THEO DÕI THẨM ĐỊNH HỢP ĐỒNG THƯƠNG MẠI & KIỂM SOÁT RỦI RO NĂM 2026',
          subtitle: 'Ban Pháp chế Doanh nghiệp An Tín • 320 hồ sơ hợp đồng đầu ra / đầu vào đang theo dõi hiệu lực',
          headers: ['Ngày ký', 'Số HĐ', 'Đối tác ký kết', 'Loại hợp đồng & Điều khoản chính', 'Phụ lục', 'Giá trị đơn', 'Giá trị HĐ', 'Ký quỹ / BL', 'Rủi ro còn', 'Tình trạng'],
          codePrefix: 'HDPC-',
          rowCount: 320,
          entities: [
            'Công ty CP Công nghệ VietCore', 'Tập đoàn Xây dựng Đông Á', 'TNHH Thương mại Quốc tế Sao Mai',
            'Ngân hàng TMCP Á Châu (ACB)', 'Công ty CP Logistics Cảng Biển', 'TNHH Phần mềm CloudTech',
            'Công ty CP Bất động sản Hưng Thịnh', 'Tập đoàn Bảo hiểm PVI', 'TNHH Truyền thông Sáng tạo Nova',
            'Công ty CP Đầu tư Hạ tầng Bắc Nam', 'TNHH Dược phẩm MediCare', 'Công ty CP Giáo dục EduViet'
          ],
          items: [
            { name: 'Hợp đồng Cung cấp Dịch vụ & Bảo trì SLA 24 tháng', unit: 'HĐ', basePrice: 48000000, costRate: 0.10 },
            { name: 'Hợp đồng Mua bán Thiết bị Công nghiệp + Bảo lãnh 10%', unit: 'HĐ', basePrice: 82000000, costRate: 0.10 },
            { name: 'Hợp đồng Nguyên tắc Đại lý Phân phối Độc quyền vùng', unit: 'HĐ', basePrice: 65000000, costRate: 0.08 },
            { name: 'Hợp đồng Thuê Văn phòng & Mặt bằng Kho bãi 36 tháng', unit: 'HĐ', basePrice: 54000000, costRate: 0.15 },
            { name: 'Thỏa thuận Bảo mật Thông tin NDA & Chuyển giao SHTT', unit: 'HĐ', basePrice: 24000000, costRate: 0.05 },
            { name: 'Hợp đồng Tư vấn Pháp chế Thường xuyên & Thẩm định M&A', unit: 'HĐ', basePrice: 36000000, costRate: 0.05 },
            { name: 'Hợp đồng Thi công Cải tạo Văn phòng & Hệ thống M&E', unit: 'HĐ', basePrice: 76000000, costRate: 0.12 },
            { name: 'Hợp đồng Dịch vụ Quảng cáo Media & Tổ chức Sự kiện', unit: 'HĐ', basePrice: 32000000, costRate: 0.08 }
          ],
          statuses: ['Đang hiệu lực', 'Đã thẩm định', 'Sắp hết hạn', 'Đã lưu bản gốc', 'Thanh lý xong']
        },
        {
          name: 'Giay_phep_Tuan_thu',
          title: 'DANH MỤC GIẤY PHÉP KINH DOANH CÓ ĐIỀU KIỆN & HỒ SƠ TUÂN THỦ PHÁP LUẬT',
          subtitle: 'Theo dõi thời hạn hiệu lực, cơ quan cấp và lịch gia hạn định kỳ',
          headers: ['Ngày cấp', 'Mã HS', 'Cơ quan cấp phép', 'Tên Giấy phép / Chứng nhận', 'Lần', 'Phí NN', 'Dự toán', 'Đã chi', 'Còn lại', 'Hiệu lực'],
          codePrefix: 'GP-',
          rowCount: 280,
          entities: [
            'Sở Kế hoạch & Đầu tư HN', 'Cục An ninh mạng A05 — BCA', 'Cục Sở hữu Trí tuệ Việt Nam',
            'Cục Cảnh sát PCCC & CNCH', 'Sở Lao động TB&XH', 'Bộ Thông tin & Truyền thông',
            'Tổng cục Hải quan Việt Nam', 'Sở Công Thương TP.HCM'
          ],
          items: [
            { name: 'Giấy chứng nhận Đăng ký Nhãn hiệu hàng hóa & Logo', unit: 'Văn bằng', basePrice: 6800000, costRate: 0.85 },
            { name: 'Hồ sơ Đánh giá Tác động Xử lý Dữ liệu Cá nhân (DPIA)', unit: 'Hồ sơ', basePrice: 12500000, costRate: 0.80 },
            { name: 'Giấy chứng nhận Đủ điều kiện PCCC & An toàn cơ sở', unit: 'Chứng nhận', basePrice: 9400000, costRate: 0.88 },
            { name: 'Đăng ký Quyền tác giả Phần mềm & Cơ sở dữ liệu', unit: 'Văn bằng', basePrice: 4500000, costRate: 0.90 }
          ],
          statuses: ['Còn hiệu lực', 'Đã nộp A05', 'Bảo hộ 10 năm', 'Tuân thủ 100%', 'Gia hạn sớm']
        },
        {
          name: 'Xu_ly_Tranh_chap',
          title: 'THEO DÕI 260 HỒ SƠ ĐÒI NỢ PHÁP LÝ, KHIẾU NẠI & TRỌNG TÀI THƯƠNG MẠI',
          subtitle: 'Kiểm soát thời hạn gửi thông báo pháp lý, công chứng và thu hồi công nợ',
          headers: ['Ngày mở', 'Mã Vụ', 'Bên đối tác liên quan', 'Nội dung yêu cầu / Tranh chấp', 'Đợt', 'Phí LS/Án phí', 'Giá trị đòi', 'Đã thu hồi', 'Còn phải thu', 'Trạng thái'],
          codePrefix: 'TC-',
          rowCount: 260,
          entities: [
            'Công ty TNHH Vật tư Minh Đức', 'Công ty CP Xây lắp Thành Nam', 'Đại lý Phân phối An Gia',
            'TNHH Dịch vụ Kỹ thuật Phương Bắc', 'Công ty CP Thương mại Long Hải', 'TNHH Nội thất Hoàng Kim'
          ],
          items: [
            { name: 'Gửi Thông báo đòi nợ quá hạn & thương lượng lịch trả nợ', unit: 'Hồ sơ', basePrice: 35000000, costRate: 0.94 },
            { name: 'Lập Biên bản đối chiếu và thỏa thuận thế chấp tài sản', unit: 'Hồ sơ', basePrice: 48000000, costRate: 0.96 },
            { name: 'Khởi kiện yêu cầu thanh toán tại Trọng tài VIAC', unit: 'Vụ việc', basePrice: 62000000, costRate: 0.88 }
          ],
          statuses: ['Đã thu hồi', 'Đang hòa giải', 'Đã có phán quyết', 'Đúng lộ trình', 'Đóng hồ sơ']
        },
        {
          name: 'Rui_ro_ND13',
          title: 'MA TRẬN KIỂM SOÁT TUÂN THỦ DỮ LIỆU CÁ NHÂN & RỦI RO HỢP ĐỒNG',
          subtitle: 'Đánh giá định kỳ theo từng bộ phận nghiệp vụ',
          headers: ['Ngày rà soát', 'Mã RR', 'Bộ phận chịu trách nhiệm', 'Hạng mục kiểm soát rủi ro', 'Điểm', 'Mức phí', 'Ngân sách XL', 'Đã dùng', 'Dự phòng', 'Mức độ'],
          codePrefix: 'RR-',
          rowCount: 60,
          entities: ['Khối Kinh doanh', 'Phòng Nhân sự', 'Trung tâm CNTT', 'Phòng Marketing', 'Phòng Mua hàng'],
          items: [
            { name: 'Kiểm soát điều khoản đồng ý thu thập dữ liệu Opt-in', unit: 'Đợt', basePrice: 8000000, costRate: 0.70 },
            { name: 'Rà soát ủy quyền ký kết & đóng dấu hợp đồng đầu vào', unit: 'Đợt', basePrice: 6500000, costRate: 0.65 },
            { name: 'Đào tạo nhận thức bảo mật thông tin và chống xung đột lợi ích', unit: 'Đợt', basePrice: 9200000, costRate: 0.75 }
          ],
          statuses: ['An toàn', 'Kiểm soát tốt', 'Đã khắc phục', 'Tuân thủ 100%', 'Định kỳ']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY LUẬT TNHH & TƯ VẤN PHÁP CHẾ AN TÍN',
      branch: 'HẠCH TOÁN DỊCH VỤ PHÁP LÝ, ÁN PHÍ, SỞ HỮU TRÍ TUỆ & CÔNG CHỨNG',
      mst: '0108149302',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '29.400', cash: '480', bank: '28.920', receivable: '36.800', payable: '12.400',
        rev: '28.600', cost: '16.200', profit: '12.400', stock: '620',
        arTotal: '36.800', arOverdue: '2.100', arInTerm: '34.700', arPct: 6,
        apTotal: '12.400', apOverdue: '0', apInTerm: '12.400', apPct: 0,
        yearRev: '214.500', yearCost: '128.400', yearProfit: '86.100'
      },
      partners: [
        'Trung tâm Trọng tài Quốc tế Việt Nam (VIAC)', 'Cục Sở hữu Trí tuệ Việt Nam', 'Văn phòng Công chứng Số 1 Hà Nội',
        'Đoàn Luật sư TP. Hà Nội', 'Công ty CP Công nghệ VietCore', 'Tập đoàn Xây dựng Đông Á',
        'TNHH Phần mềm CloudTech', 'Sở Kế hoạch & Đầu tư Hà Nội', 'Tạp chí Pháp lý Doanh nghiệp',
        'Công ty Dịch thuật Công chứng Á Châu', 'Ngân hàng ACB', 'Bảo hiểm Trách nhiệm Nghề nghiệp PVI'
      ],
      descriptions: [
        { desc: 'Ghi nhận doanh thu hợp đồng tư vấn pháp chế thường xuyên', debit: '131', credit: '5113', prefix: 'TV' },
        { desc: 'Thu phí dịch vụ thẩm định pháp lý dự án M&A', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Nộp lệ phí đăng ký nhãn hiệu và quyền tác giả phần mềm', debit: '627', credit: '1121', prefix: 'SHTT' },
        { desc: 'Tạm ứng phí trọng tài VIAC và chi phí tống đạt hồ sơ', debit: '1388', credit: '1121', prefix: 'VIAC' },
        { desc: 'Thanh toán phí công chứng, sao y và dịch thuật song ngữ', debit: '6427', credit: '1111', prefix: 'CC' },
        { desc: 'Chi thù lao luật sư cộng tác và chuyên gia thẩm định', debit: '622', credit: '3341', prefix: 'LS' },
        { desc: 'Mua bảo hiểm trách nhiệm nghề nghiệp tư vấn luật năm', debit: '242', credit: '1121', prefix: 'BH' },
        { desc: 'Thanh toán phí sử dụng cơ sở dữ liệu tra cứu án lệ & luật', debit: '6428', credit: '331', prefix: 'DATA' }
      ],
      inventoryItems: [
        { name: 'Bộ tủ lưu trữ hồ sơ pháp lý chống cháy', qty: '12,00', val: '216,00', color: '#0068b7' },
        { name: 'Thiết bị chứng thư số USB Token ký HĐ', qty: '45,00', val: '67,50', color: '#14b8a6' },
        { name: 'Máy scan tài liệu hai mặt tốc độ cao', qty: '08,00', val: '124,00', color: '#f97316' },
        { name: 'Bộ ấn phẩm Quy chế & Sổ tay Pháp lý', qty: '350,00', val: '42,00', color: '#38bdf8' },
        { name: 'Két sắt lưu giữ bản gốc Văn bằng SHTT', qty: '04,00', val: '96,00', color: '#8b5cf6' },
        { name: 'Vật tư đóng quyển và lưu trữ hồ sơ mật', qty: '280,00', val: '34,50', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'BÁO CÁO RÀ SOÁT RỦI RO PHÁP LÝ & TUÂN THỦ NĂM 2026', subtitle: 'Ban Pháp chế Doanh nghiệp An Tín • Trình Hội đồng Quản trị tháng 12/2026', tag: 'TRANG BÌA', bullets: ['Thẩm định 342 hợp đồng thương mại (tổng giá trị 1.180 tỷ đồng)', 'Ngăn chặn sớm 18 rủi ro phạt vi phạm & điều khoản thanh toán bất lợi', 'Thu hồi 94,2% giá trị công nợ khó đòi qua thương lượng & trọng tài', 'Hoàn tất 100% hồ sơ tuân thủ Nghị định 13/2023 Bảo vệ dữ liệu'], chartTitle: 'SỐ LƯỢNG HỢP ĐỒNG THẨM ĐỊNH Q1–Q4/2026', chartBars: [{ label: 'Q1', val: 74 }, { label: 'Q2', val: 86 }, { label: 'Q3', val: 88 }, { label: 'Q4', val: 94 }], notes: 'Báo cáo tổng kết hoạt động quản trị rủi ro pháp lý năm 2026.' },
      { title: '2. Cấu trúc Báo cáo Pháp chế Doanh nghiệp', subtitle: 'Kiểm soát Toàn diện từ Giao kết Hợp đồng đến Quản trị Dữ liệu', tag: 'MỤC LỤC', bullets: ['1. Thống kê thẩm định 342 hợp đồng & Hiệu quả SLA 14,5 giờ', '2. Tờ trình chuẩn hóa 04 điều khoản rủi ro cao trong hợp đồng B2B', '3. Tuân thủ Nghị định 13/2023/NĐ-CP & Bảo hộ Sở hữu trí tuệ', '4. Kết quả giải quyết tranh chấp & Kế hoạch số hóa CLM 2027'], chartTitle: 'TỶ LỆ SỬA ĐỔI ĐIỀU KHOẢN BẤT LỢI (%)', chartBars: [{ label: 'Thi công/Thuê', val: 88 }, { label: 'Mua bán B2B', val: 74 }, { label: 'NDA/MOU', val: 53 }, { label: 'M&A/Khác', val: 92 }], notes: 'Thẩm định sớm giúp tránh tranh chấp tốn kém về sau.' },
      { title: '3. Quản trị Doanh nghiệp & Danh mục Giấy phép con', subtitle: '100% giao dịch liên kết đúng thẩm quyền — 0 giấy phép quá hạn', tag: 'QUẢN TRỊ', bullets: ['Rà soát tuân thủ Điều 167 Luật Doanh nghiệp cho các giao dịch nội bộ', 'Quản lý hiệu lực 14 giấy phép kinh doanh có điều kiện & PCCC', 'Hệ thống cảnh báo tự động trước 60 ngày khi sắp hết hạn giấy phép', 'Lưu trữ 100% bản gốc và bản scan đối chiếu cho toàn bộ 342 hồ sơ'], chartTitle: 'MỨC ĐỘ TUÂN THỦ PHÁP ĐỊNH (%)', chartBars: [{ label: 'Điều lệ', val: 100 }, { label: 'Giấy phép', val: 100 }, { label: 'Ủy quyền', val: 100 }, { label: 'Lưu trữ', val: 100 }], notes: 'Không phát sinh bất kỳ vi phạm hành chính nào trong năm.' },
      { title: '4. Kiểm tra Tư cách Pháp lý & Thẩm quyền Đối tác', subtitle: 'Ngăn chặn sớm 03 giấy ủy quyền hết hạn & 02 đối tác rủi ro thuế', tag: 'ĐỐI TÁC', bullets: ['Tra cứu Cổng thông tin ĐKDN & trạng thái mã số thuế cho HĐ >200Tr', 'Bắt buộc đính kèm Giấy ủy quyền hợp lệ khi không phải ĐDPL ký', 'Áp dụng ký nháy từng trang đối với bản cứng hợp đồng dài trên 5 trang', 'Kiểm tra chéo thông tin tài khoản thụ hưởng khớp đúng pháp nhân ký kết'], chartTitle: 'THỜI GIAN PHẢN HỒI THẨM ĐỊNH TRUNG BÌNH (GIỜ)', chartBars: [{ label: 'NDA (8h)', val: 28 }, { label: 'B2B (12h)', val: 43 }, { label: 'M&E (18.5h)', val: 66 }, { label: 'Cam kết SLA', val: 86 }], notes: 'Vượt cam kết SLA 24 giờ cho toàn bộ nhóm hợp đồng thông thường.' },
      { title: '5. Thẩm định Điều khoản Phạt Vi phạm & Giới hạn Trách nhiệm', subtitle: 'Áp dụng Điều 301 Luật Thương mại: Trần phạt tối đa 8% phần vi phạm', tag: 'ĐIỀU KHOẢN', bullets: ['Loại bỏ điều khoản phạt 15% tổng giá trị hợp đồng ở dự thảo đối tác', 'Giới hạn trần bồi thường thiệt hại tối đa 100% giá trị hợp đồng', 'Loại trừ nghĩa vụ bồi thường thiệt hại gián tiếp / mất cơ hội kinh doanh', 'Ghi nhận rõ ràng căn cứ tính phạt để tránh tranh chấp khi đối soát'], chartTitle: 'PHÂN BỔ CÁC NHÓM LỖI PHÁT HIỆN KHI SOÁT HỢP ĐỒNG (%)', chartBars: [{ label: 'Phạt/BT', val: 100 }, { label: 'Thanh toán', val: 81 }, { label: 'Bất khả kháng', val: 56 }, { label: 'SHTT/NDA', val: 44 }], notes: 'Nhóm phạt và giới hạn bồi thường chiếm 32% số điểm cần sửa.' },
      { title: '6. Bảo vệ Dòng tiền trong Điều khoản Thanh toán & Bảo lãnh', subtitle: 'Không chấp nhận điều khoản "Chỉ trả khi bên thứ ba thanh toán"', tag: 'THANH TOÁN', bullets: ['Tách bạch thời hạn thanh toán cố định 15 ngày sau biên bản nghiệm thu', 'Yêu cầu bảo lãnh thực hiện hợp đồng 5%–10% cho gói thầu giá trị lớn', 'Bổ sung điều khoản tính lãi chậm trả theo lãi suất nợ quá hạn ngân hàng', 'Quy định quyền tạm dừng cung cấp dịch vụ nếu quá hạn thanh toán >30 ngày'], chartTitle: 'TỶ LỆ HỢP ĐỒNG ĐẠT CHUẨN BẢO VỆ DÒNG TIỀN (%)', chartBars: [{ label: '2024', val: 76 }, { label: '2025', val: 88 }, { label: 'H1-2026', val: 95 }, { label: 'Q4-2026', val: 100 }], notes: 'Hỗ trợ trực tiếp bộ phận Tài chính giảm tuổi nợ phải thu.' },
      { title: '7. Chuẩn hóa Bảo mật NDA, Sở hữu Trí tuệ & Bất khả kháng', subtitle: 'Phân định rạch ròi Background IP & Foreground IP trong hợp đồng CNTT', tag: 'SHTT & NDA', bullets: ['Bảo hộ tuyệt đối mã nguồn lõi và bí quyết công nghệ nội bộ', 'Duy trì nghĩa vụ bảo mật NDA tối thiểu 03 năm sau khi kết thúc hợp đồng', 'Cụ thể hóa trường hợp bất khả kháng & nghĩa vụ thông báo trong 05 ngày', 'Xác định thứ tự ưu tiên văn bản giữa Hợp đồng chính và Phụ lục'], chartTitle: 'HỒ SƠ BẢO HỘ SỞ HỮU TRÍ TUỆ HIỆN CÓ', chartBars: [{ label: 'Nhãn hiệu', val: 80 }, { label: 'Bản quyền PM', val: 65 }, { label: 'Tên miền', val: 100 }, { label: 'Đang đăng ký', val: 45 }], notes: 'Đã xử lý thành công 03 trang mạo danh nhãn hiệu trên MXH.' },
      { title: '8. Báo cáo Tuân thủ Nghị định 13/2023 Bảo vệ Dữ liệu Cá nhân', subtitle: 'Hoàn tất nộp Hồ sơ DPIA tới Cục A05 (Bộ Công an) & 12 Phụ lục DPA', tag: 'DỮ LIỆU NĐ13', bullets: ['Ban hành Quyết định chỉ định Nhân sự Bảo vệ dữ liệu cá nhân (DPO)', 'Nộp đầy đủ Hồ sơ đánh giá tác động xử lý (DPIA) và chuyển DL ra NN', 'Cập nhật đồng ý Opt-in minh bạch trên toàn bộ Web, App và Biểu mẫu', 'Ký Phụ lục xử lý dữ liệu DPA với 100% đối tác hạ tầng Cloud/SaaS'], chartTitle: 'TIẾN ĐỘ TUÂN THỦ NGHỊ ĐỊNH 13/2023 (%)', chartBars: [{ label: 'Hồ sơ A05', val: 100 }, { label: 'Opt-in UI', val: 100 }, { label: 'DPA Đối tác', val: 100 }, { label: 'Đào tạo', val: 95 }], notes: 'Sẵn sàng đáp ứng các cuộc kiểm tra tuân thủ dữ liệu.' },
      { title: '9. Kiểm soát Pháp lý Lao động & Nội quy Doanh nghiệp', subtitle: '0 Vụ tranh chấp lao động ra Tòa hoặc Thanh tra trong năm 2026', tag: 'LAO ĐỘNG', bullets: ['Rà soát 100% mẫu hợp đồng lao động, thử việc và bảo mật nhân sự', 'Đăng ký hợp lệ Nội quy lao động cập nhật tại Sở LĐTBXH', 'Áp dụng quy trình xử lý kỷ luật 04 bước đúng Điều 122 BLLĐ 2019', 'Cập nhật quy định quản lý tài sản và làm việc kết hợp Hybrid'], chartTitle: 'TỶ LỆ HOÀN THÀNH RÀ SOÁT HỒ SƠ LAO ĐỘNG (%)', chartBars: [{ label: 'HĐLĐ', val: 100 }, { label: 'Nội quy', val: 100 }, { label: 'NDA NV', val: 98 }, { label: 'Quy trình', val: 100 }], notes: 'Đảm bảo cân bằng quyền lợi người lao động và kỷ luật công ty.' },
      { title: '10. Tổng kết Giải quyết Tranh chấp & Thu hồi Nợ Pháp lý 2026', subtitle: 'Thu hồi thành công 13,94 / 14,8 tỷ đồng (Đạt 94,2%)', tag: 'TRANH CHẤP', bullets: ['10 vụ việc thương lượng & Demand Letter -> Thu hồi đủ 9,40 tỷ (100%)', '03 vụ hòa giải ký thỏa thuận có công chứng -> Thu hồi đủ 4,54 tỷ (100%)', '01 vụ khởi kiện Trọng tài VIAC -> Đã thắng kiện, đang thi hành án 860Tr', 'Ưu tiên giải pháp thương lượng hòa giải nhằm giữ quan hệ khách hàng tốt'], chartTitle: 'HIỆU QUẢ THU HỒI CÔNG NỢ QUÁ HẠN (%)', chartBars: [{ label: 'Thương lượng', val: 100 }, { label: 'Công chứng', val: 100 }, { label: 'Trọng tài', val: 85 }, { label: 'Tổng hợp', val: 94 }], notes: 'Chi phí tố tụng được kiểm soát thấp hơn 40% dự toán ban đầu.' },
      { title: '11. Cập nhật Văn bản Luật Mới Ảnh hưởng 2027', subtitle: 'Luật Thuế GTGT sửa đổi, Luật BHXH 2024 & Luật Dữ liệu', tag: 'LUẬT MỚI', bullets: ['Quy định mới về điều kiện thanh toán không dùng tiền mặt khấu trừ VAT', 'Mở rộng đối tượng tham gia BHXH bắt buộc đối với hợp đồng dịch vụ trá hình', 'Chuẩn hóa lưu trữ chứng từ điện tử theo Luật Giao dịch điện tử mới', 'Ban hành Bản tin Pháp chế nội bộ hàng tháng tới toàn thể trưởng bộ phận'], chartTitle: 'MỨC ĐỘ SẴN SÀNG THÍCH ỨNG LUẬT MỚI (%)', chartBars: [{ label: 'Thuế GTGT', val: 96 }, { label: 'BHXH 2024', val: 92 }, { label: 'Dữ liệu', val: 95 }, { label: 'GD Điện tử', val: 98 }], notes: 'Chủ động điều chỉnh quy trình trước ngày luật có hiệu lực.' },
      { title: '12. Đào tạo Pháp lý Thực hành & Bộ Playbook Hợp đồng Chuẩn', subtitle: '140 lượt nhân sự Sales & Mua hàng tham dự — Rút ngắn 50% thời gian đàm phán', tag: 'ĐÀO TẠO', bullets: ['03 khóa học "Pháp lý Hợp đồng & Lưu vết Chứng cứ Email/Zalo"', 'Phát hành 08 mẫu Hợp đồng chuẩn đã khóa sẵn điều khoản pháp lý cốt lõi', 'Hướng dẫn phân biệt hợp đồng nguyên tắc, phụ lục và đơn đặt hàng PO', 'Giảm 45% số lỗi giao kết thiếu hồ sơ nghiệm thu khi phát sinh khiếu nại'], chartTitle: 'GIẢM TỶ LỆ LỖI HỢP ĐỒNG PHÒNG BAN (%)', chartBars: [{ label: 'Q1', val: 100 }, { label: 'Q2', val: 78 }, { label: 'Q3', val: 62 }, { label: 'Q4', val: 52 }], notes: 'Tiếp tục đào tạo bắt buộc cho 100% nhân sự kinh doanh mới.' },
      { title: '13. Triển khai Hệ thống Quản lý Vòng đời Hợp đồng (CLM) 2027', subtitle: 'Trình duyệt trực tuyến, Redlining tự động & Chữ ký số tập trung', tag: 'SỐ HÓA CLM', bullets: ['Quản lý tập trung toàn bộ vòng đời từ Khởi tạo -> Thẩm định -> Ký -> Thanh lý', 'Theo dõi tự động từng phiên bản chỉnh sửa giữa Pháp chế và Đối tác', 'Tích hợp ký số Remote Signing giúp rút thời gian ký từ 5 ngày còn 2 giờ', 'Cảnh báo tự động trước 45 ngày khi hợp đồng hoặc bảo lãnh sắp hết hạn'], chartTitle: 'RÚT NGẮN THỜI GIAN HOÀN TẤT KÝ HỢP ĐỒNG (NGÀY)', chartBars: [{ label: 'Ký giấy cũ', val: 100 }, { label: 'Scan Email', val: 65 }, { label: 'Ký số lẻ', val: 38 }, { label: 'CLM 2027', val: 15 }], notes: 'Kế hoạch Go-Live phân hệ CLM vào đầu Quý II/2027.' },
      { title: '14. Bộ Playbook 12 Mẫu Hợp đồng Song ngữ Việt – Anh Mới', subtitle: 'Hỗ trợ khối Kinh doanh & CNTT ký kết nhanh với đối tác FDI / Quốc tế', tag: 'PLAYBOOK', bullets: ['Hoàn thiện 12 bộ hợp đồng song ngữ chuẩn hóa thuật ngữ thương mại quốc tế', 'Đính kèm bảng phương án nhượng bộ dự phòng (Fallback Clauses) cho Sales', 'Quy định sẵn trọng tài VIAC hoặc SIAC cho các giao dịch xuyên biên giới', 'Giảm phụ thuộc thuê dịch vụ luật sư ngoài cho các giao dịch lặp lại'], chartTitle: 'MỨC ĐỘ HOÀN THIỆN BỘ MẪU SONG NGỮ (%)', chartBars: [{ label: 'SaaS/IT', val: 100 }, { label: 'Phân phối', val: 95 }, { label: 'Xây lắp', val: 90 }, { label: 'NDA/DPA', val: 100 }], notes: 'Phát hành đồng bộ cùng hệ thống CLM trong Quý I/2027.' },
      { title: '15. Cơ chế Phòng chống Xung đột Lợi ích & Đạo đức Kinh doanh', subtitle: 'Minh bạch mua sắm đấu thầu — Đường dây nóng bảo mật người báo cáo', tag: 'ĐẠO ĐỨC', bullets: ['100% CBNV khối Mua hàng, Kinh doanh, Dự án ký cam kết chống xung đột lợi ích', 'Bắt buộc kiểm tra quan hệ nhân thân với nhà cung cấp mới trên 200 triệu', 'Thiết lập kênh tiếp nhận tố giác ẩn danh báo cáo thẳng Ban Kiểm soát', 'Định kỳ 02 đợt đào tạo tuân thủ chống hối lộ (Anti-Bribery) hàng năm'], chartTitle: 'TỶ LỆ HOÀN THÀNH CAM KẾT TUÂN THỦ (%)', chartBars: [{ label: 'Mua hàng', val: 100 }, { label: 'Kinh doanh', val: 98 }, { label: 'Dự án', val: 97 }, { label: 'Khối khác', val: 96 }], notes: 'Xây dựng văn hóa kinh doanh liêm chính là nền tảng bền vững.' },
      { title: '16. Diễn tập Ứng phó Sự cố Dữ liệu & Tuân thủ A05 (2027)', subtitle: 'Đảm bảo nghĩa vụ thông báo trong 72 giờ theo Điều 23 Nghị định 13', tag: 'DIỄN TẬP', bullets: ['Xây dựng kịch bản phối hợp Pháp chế – CNTT – Truyền thông khi có sự cố DL', 'Thực hiện diễn tập 02 lần/năm vào Quý II và Quý IV', 'Chuẩn bị sẵn biểu mẫu thông báo chính thức gửi Cục A05 & chủ thể dữ liệu', 'Kiểm tra định kỳ 06 tháng quyền truy cập dữ liệu nhạy cảm của các phòng'], chartTitle: 'THỜI GIAN PHẢN ỨNG MỤC TIÊU KHI CÓ SỰ CỐ (GIỜ)', chartBars: [{ label: 'Phát hiện', val: 15 }, { label: 'Khoanh vùng', val: 35 }, { label: 'Báo cáo A05', val: 72 }, { label: 'Trần Luật', val: 100 }], notes: 'Kết hợp chặt chẽ cùng trung tâm an ninh mạng SOC.' },
      { title: '17. Checklist 10 Điểm Bắt buộc & Quy trình Trình ký Chặt chẽ', subtitle: 'Tuyệt đối không hợp thức hóa ký lùi ngày sau khi đã phát sinh giao dịch', tag: 'QUY TRÌNH', bullets: ['Mọi hợp đồng >100 triệu hoặc phi chuẩn bắt buộc thẩm định trước khi ký', 'Kiểm tra đủ 10 điểm Checklist: MST, thẩm quyền, SLA, phạt <=8%, VIAC', 'Hồ sơ trình ký đính kèm Tờ trình tóm tắt các điểm ngoại lệ đã được duyệt', 'Giao nhận bản gốc và lưu kho chống cháy trong vòng 03 ngày sau ký'], chartTitle: 'TỶ LỆ HỒ SƠ ĐẠT CHUẨN NGAY KHI TRÌNH KÝ (%)', chartBars: [{ label: 'Q1', val: 76 }, { label: 'Q2', val: 84 }, { label: 'Q3', val: 91 }, { label: 'Q4', val: 95 }], notes: 'Ý thức tuân thủ quy trình của các bộ phận đã nâng lên rõ rệt.' },
      { title: '18. Tổng kết & Kiến nghị Ban Lãnh đạo Phê duyệt 2027', subtitle: 'Thượng tôn Pháp luật — Bảo vệ Lợi ích Doanh nghiệp — Đồng hành Tăng trưởng', tag: 'TỔNG KẾT', bullets: ['Xin phê duyệt triển khai hệ thống Quản lý Hợp đồng CLM trong Q1–Q2/2027', 'Ban hành chính thức Quy chế Chống xung đột lợi ích & Đường dây nóng', 'Phê duyệt ngân sách đào tạo và tư vấn pháp lý chuyên sâu 450 triệu/năm', 'Liên hệ Ban Pháp chế: legal@antinlaw.vn • Đường dây khẩn: ext. 119'], chartTitle: 'CHỈ SỐ MỤC TIÊU PHÁP CHẾ NĂM 2027 (%)', chartBars: [{ label: 'SLA <12h', val: 96 }, { label: 'CLM 100%', val: 100 }, { label: 'Thu nợ', val: 95 }, { label: 'Tuân thủ', val: 100 }], notes: 'Cảm ơn Hội đồng Quản trị và Ban Giám đốc đã hỗ trợ công tác pháp chế.' }
    ],
    forms: {
      title: 'Phiếu Yêu cầu Thẩm định Hợp đồng, Tư vấn Pháp lý & Khảo sát Tuân thủ 2027',
      description: 'Cổng tiếp nhận trực tuyến của Ban Pháp chế Doanh nghiệp giúp các phòng ban gửi dự thảo hợp đồng cần thẩm định nhanh (SLA <24h), đăng ký cấp giấy phép hoặc báo cáo rủi ro tuân thủ.',
      responseCount: 156,
      mediaCaption: 'Hình minh họa: Quy trình 4 bước Thẩm định Hợp đồng & Ký số Điện tử an toàn',
      flowTitle: 'QUY TRÌNH THẨM ĐỊNH HỢP ĐỒNG & KIỂM SOÁT RỦI RO PHÁP LÝ',
      flowSteps: [
        { title: '1. Kiểm Checklist', sub: 'MST & Thẩm quyền ký' },
        { title: '2. Pháp chế rà soát', sub: 'Sửa điều khoản bất lợi' },
        { title: '3. Phê duyệt ngoại lệ', sub: 'Tờ trình Ban Giám đốc' },
        { title: '4. Ký số & Lưu trữ', sub: 'Đóng dấu & Scan bản gốc' }
      ],
      pieLabels: ['Phản hồi nhanh dưới 12h (54,5%)', 'Đúng hạn SLA 24h (34,0%)', 'Cần thêm mẫu song ngữ (8,3%)', 'Ý kiến khác (3,2%)'],
      barLabels: ['Cung cấp bộ mẫu Hợp đồng chuẩn', 'Hỗ trợ đàm phán trực tiếp đối tác', 'Cập nhật nhanh quy định Thuế/LĐ', 'Triển khai trình ký hợp đồng online'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Yêu cầu Thẩm định / Phòng ban Gửi hồ sơ',
          desc: 'Giúp Ban Pháp chế phân công đúng luật sư chuyên trách xử lý kịp thời.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị gửi yêu cầu từ phòng ban nào?', required: true, options: ['Khối Kinh doanh & Phát triển Đối tác B2B', 'Phòng Mua hàng, Vật tư & Hành chính', 'Phòng Nhân sự – Đào tạo (Hợp đồng Lao động)', 'Khối Kỹ thuật, Dự án & Công nghệ Thông tin'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Anh/Chị về quy trình 4 bước thẩm định và trình ký hợp đồng hiện hành', required: true, options: ['Rất chặt chẽ, bảo vệ tốt quyền lợi công ty', 'Tốc độ phản hồi tốt, mong có thêm hệ thống ký số tập trung', 'Cần rút gọn bước kiểm tra chứng từ đối với hợp đồng lặp lại giá trị nhỏ'] },
            { type: 'radio', title: 'Câu 3. Loại văn bản pháp lý Anh/Chị đang cần Ban Pháp chế hỗ trợ?', required: true, options: ['Thẩm định dự thảo Hợp đồng thương mại / dịch vụ mới', 'Soạn thảo Phụ lục gia hạn, sửa đổi hoặc Biên bản thanh lý', 'Tư vấn xử lý công nợ quá hạn / tranh chấp đối tác', 'Rà soát tuân thủ quy định Bảo vệ dữ liệu / Sở hữu trí tuệ'] },
            { type: 'checkbox', title: 'Câu 4. Các tài liệu đính kèm đã chuẩn bị đầy đủ trước khi gửi thẩm định?', options: ['Thông tin Mã số thuế và Giấy ĐKDN mới nhất của đối tác', 'Giấy ủy quyền hợp lệ (nếu người ký không phải ĐDPL)', 'Báo giá / Đề xuất kỹ thuật đã được cấp có thẩm quyền duyệt', 'Dự thảo hợp đồng định dạng Word để sửa trực tiếp'] }
          ]
        },
        {
          title: 'Phần 2/4: Thông số Giao dịch & Các Điểm Cần Lưu ý Đặc biệt',
          desc: 'Xác định mức độ trọng yếu để ưu tiên luồng xử lý khẩn nếu cần thiết.',
          questions: [
            { type: 'radio', title: 'Câu 5. Tổng giá trị ước tính của Hợp đồng / Giao dịch này?', required: true, options: ['Dưới 200 triệu đồng (Áp dụng mẫu chuẩn)', 'Từ 200 triệu đến dưới 1 tỷ đồng', 'Từ 1 tỷ đến dưới 5 tỷ đồng', 'Từ 5 tỷ đồng trở lên (Yêu cầu thẩm định 2 cấp)'] },
            { type: 'scale', title: 'Câu 6. Mức độ hài lòng của Anh/Chị về tốc độ và tính thực tiễn trong góp ý sửa đổi từ Ban Pháp chế?', lowLabel: '1 — Còn cứng nhắc', highLabel: '5 — Rất linh hoạt, bảo vệ tốt', required: true },
            { type: 'grid', title: 'Câu 7. Trong dự thảo hợp đồng đối tác gửi sang, những điều khoản nào đang khác với chuẩn công ty?', rows: ['Thời hạn thanh toán và tỷ lệ tạm ứng', 'Mức phạt vi phạm (>8%) và bồi thường thiệt hại', 'Thỏa thuận bảo mật NDA và quyền Sở hữu trí tuệ', 'Cơ quan giải quyết tranh chấp (Tòa án / VIAC)'], cols: ['Theo chuẩn công ty', 'Có điều chỉnh nhẹ', 'Đối tác ép bất lợi', 'Chưa quy định'], required: true },
            { type: 'radio', title: 'Câu 8. Mức độ gấp của hồ sơ hợp đồng hiện tại?', options: ['Bình thường — Xử lý trong SLA 24 giờ làm việc', 'Ưu tiên — Cần chốt trong ngày hôm nay để kịp kế hoạch', 'Khẩn cấp — Giao dịch đặc biệt đã có chấp thuận Ban Giám đốc'] }
          ]
        },
        {
          title: 'Phần 3/4: Khảo sát Nhận thức Tuân thủ & Đào tạo Pháp chế 2027',
          desc: 'Phục vụ thiết kế chương trình đào tạo và hệ thống CLM năm 2027.',
          questions: [
            { type: 'scale', title: 'Câu 9. Mức độ hiểu rõ của Anh/Chị về Checklist 10 điểm bắt buộc trước khi ký kết hợp đồng?', lowLabel: '1 — Chưa nắm rõ', highLabel: '5 — Nắm vững hoàn toàn' },
            { type: 'grid', title: 'Câu 10. Đánh giá mức độ hữu ích của các công cụ hỗ trợ pháp lý hiện có', rows: ['Bộ 08 mẫu hợp đồng chuẩn tại phòng ban', 'Hướng dẫn tra cứu mã số thuế & giấy ủy quyền đối tác', 'Các buổi đào tạo pháp lý thực hành cho Sales', 'Hỗ trợ soạn thư nhắc nợ quá hạn (Demand Letter)'], cols: ['Chưa dùng', 'Bình thường', 'Hữu ích', 'Rất hữu ích'] },
            { type: 'checkbox', title: 'Câu 11. Chủ đề đào tạo pháp lý nào Anh/Chị muốn Ban Pháp chế tổ chức trong Quý I/2027?', options: ['Kỹ năng đàm phán điều khoản thanh toán & phạt hợp đồng', 'Quy định hóa đơn điện tử và chứng từ thuế hợp lệ', 'Bảo vệ dữ liệu cá nhân (NĐ 13) trong hoạt động kinh doanh', 'Thu thập chứng cứ email/Zalo hợp lệ trước tòa án & trọng tài'] },
            { type: 'radio', title: 'Câu 12. Anh/Chị có gặp khó khăn khi xin cấp chữ ký số hoặc đóng dấu bản gốc hợp đồng?', options: ['Hoàn toàn thuận lợi, nhanh chóng', 'Mong muốn chuyển sang trình ký online hoàn toàn trên CLM', 'Khâu chuyển phát bản gốc đối tác ở tỉnh còn mất thời gian'] }
          ]
        },
        {
          title: 'Phần 4/4: Thông tin Chi tiết Hồ sơ & Kiến nghị',
          desc: 'Vui lòng điền thông tin liên hệ để Luật sư phụ trách phản hồi trực tiếp.',
          questions: [
            { type: 'radio', title: 'Câu 13. Anh/Chị có cam kết đã rà soát sơ bộ đối chiếu số liệu thương mại trong dự thảo?', options: ['Đã kiểm tra đầy đủ và khớp với báo giá được duyệt', 'Đang chờ phòng Tài chính xác nhận thêm hạn mức công nợ'] },
            { type: 'scale', title: 'Câu 14. Mức độ yên tâm của Anh/Chị khi có Ban Pháp chế đồng hành trong các thương vụ lớn?', lowLabel: '1 — Chưa yên tâm', highLabel: '5 — Hoàn toàn yên tâm' },
            { type: 'text', title: 'Câu 15. Ghi rõ Tên đối tác, Mã số thuế & Tóm tắt mục đích hợp đồng cần thẩm định', placeholder: 'Ví dụ: Công ty CP ABC (MST 010...) — HĐ dịch vụ bảo trì 1,2 tỷ...' },
            { type: 'text', title: 'Câu 16. Những điều khoản thương mại đặc biệt đã thỏa thuận miệng/email cần lưu ý ghi nhận', placeholder: 'Ví dụ: Đối tác đồng ý đặt cọc 30% trước khi giao hàng...' },
            { type: 'text', title: 'Câu 17. Thời hạn mong muốn nhận lại bản thẩm định & Email/SĐT liên hệ của Anh/Chị', placeholder: 'Ví dụ: Trước 16:00 ngày 18/12 — Ext 215...' },
            { type: 'text', title: 'Câu 18. Kiến nghị khác hoặc phản ánh ẩn danh về rủi ro tuân thủ (nếu có)', placeholder: 'Mọi phản ánh tuân thủ đều được bảo mật tuyệt đối...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'VĂN PHÒNG CÔNG TY LUẬT & TRUNG TÂM LƯU TRỮ HỒ SƠ PHÁP LÝ AN TÍN',
      drawingName: 'MẶT BẰNG BỐ TRÍ PHÒNG HÒA GIẢI, TƯ VẤN & KHO LƯU HỢP ĐỒNG CHỐNG CHÁY',
      drawingCode: 'PC-VP02 / REV.03',
      designer: 'KTS. NGUYỄN HOÀNG NAM',
      checker: 'LS. TRẦN ĐỨC MINH',
      scale: '1:100',
      rooms: [
        'SẢNH LỄ TÂN & TIẾP KHÁCH', 'PHÒNG TƯ VẤN PHÁP LÝ 01', 'PHÒNG TƯ VẤN PHÁP LÝ 02', 'PHÒNG HÒA GIẢI & THƯƠNG LƯỢNG',
        'PHÒNG HỌP TRỌNG TÀI KÍN', 'BAN THẨM ĐỊNH HỢP ĐỒNG', 'PHÒNG SỞ HỮU TRÍ TUỆ', 'KHO LƯU BẢN GỐC CHỐNG CHÁY',
        'PHÒNG LUẬT SƯ ĐIỀU HÀNH', 'THƯ VIỆN ÁN LỆ & TRA CỨU', 'KHU VỰC CÔNG CHỨNG & SCAN', 'LỐI THANG BỘ & AN NINH'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ HẠNG MỤC CÁCH ÂM & LƯU TRỮ BẢO MẬT',
      scheduleRows: [
        ['CA1', 'Vách kính cách âm 2 lớp phòng hòa giải', 'STC 48dB', '42m²', 'Kính 10+12+10mm'],
        ['KT2', 'Tủ hồ sơ thép chống cháy 4 ngăn mật', '900×1800', '14 chiếc', 'Khóa điện tử kép'],
        ['C01', 'Cửa gỗ cách âm khóa vân tay phòng Luật sư', '950×2200', '06 bộ', 'Ron cao su kín khít'],
        ['SC1', 'Quầy Scan & Số hóa hợp đồng tập trung', '2400×800', '02 bộ', 'Kiểm soát thẻ từ'],
        ['PCCC', 'Hệ thống chữa cháy khí sạch kho bản gốc', 'Kho hồ sơ', '01 hệ', 'Không hư hại giấy'],
        ['AV1', 'Hệ thống ghi âm & họp trực tuyến bảo mật', 'Phòng họp', '02 bộ', 'Mã hóa đầu cuối']
      ]
    },
    ps: {
      brandBadge: 'AN TÍN LEGAL',
      tagText: 'BẢO CHỨNG PHÁP LÝ VỮNG CHẮC',
      promoBadge: 'TUÂN THỦ 2027',
      headline: 'PHÁP CHẾ DOANH NGHIỆP',
      subhead: 'Thẩm định Hợp đồng • Bảo vệ Dữ liệu NĐ 13 • Giải quyết Tranh chấp VIAC',
      footerLeft: 'Công ty Luật TNHH An Tín',
      footerRight: 'www.antinlaw.vn',
      gradient: 'linear-gradient(145deg, #1c1917 0%, #44403c 48%, #78350f 100%)',
      accentColor: '#eab308',
      heroTitle: 'CORPORATE LEGAL & COMPLIANCE 2027',
      layers: [
        { type: 'group', name: 'Law_Firm_Header', expanded: true, children: [
          { id: 'logo', name: 'Crest_AnTin_Gold', color: '#eab308', kind: 'shape' },
          { id: 'badge', name: 'Seal_Compliance_2027', color: '#ca8a04', kind: 'shape' },
          { id: 'tag', name: 'Text_Legal_Tagline', color: '#fef08a', kind: 'text' }
        ]},
        { type: 'group', name: 'Legal_Typography', expanded: true, children: [
          { id: 'text', name: 'Headline_PhapCheDN', color: '#fef9c3', kind: 'text' },
          { id: 'sub', name: 'Subhead_Contracts_ND13', color: '#e7e5e4', kind: 'text' },
          { id: 'foot', name: 'Footer_LawFirm_Site', color: '#d6d3d1', kind: 'text' }
        ]},
        { type: 'group', name: 'Editorial_Preview', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#a16207,#eab308)', isVideoLayer: true },
          { id: 'mockup', name: 'Contract_Dossier_Mockup', color: '#57534e', kind: 'shape' },
          { id: 'goldline', name: 'Gold_Foil_Border_1px', color: '#facc15', kind: 'shape' },
          { id: 'glow', name: 'Warm_Brass_Lighting', color: '#d97706', kind: 'shape' }
        ]},
        { type: 'group', name: 'Executive_Backdrop', expanded: true, children: [
          { id: 'shapes', name: 'Classical_Pillar_Lines', color: '#eab308', kind: 'shape' },
          { id: 'texture', name: 'Marble_Grain_Overlay', color: '#44403c', kind: 'shape' },
          { id: 'vignette', name: 'Deep_Charcoal_Vignette', color: '#1c1917', kind: 'shape' },
          { id: 'bg', name: 'Background_Executive_Stone', color: 'linear-gradient(135deg,#1c1917,#78350f)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
