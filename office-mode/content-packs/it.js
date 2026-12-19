(function (global) {
  'use strict';
  if (!global.AZ5Office || typeof global.AZ5Office.registerContentPack !== 'function') return;

  global.AZ5Office.registerContentPack('it', {
    id: 'it',
    name: 'CNTT – Phần mềm – Dữ liệu (IT / Data)',
    orgName: 'CÔNG TY CỔ PHẦN GIẢI PHÁP CÔNG NGHỆ SỐ TECHVIET',
    deptName: 'Trung tâm Kỹ thuật Phần mềm & Kiến trúc Dữ liệu',
    docCode: 'Số: 512/SRS-TECH',
    docDate: 'Hà Nội, ngày 17 tháng 12 năm 2026',
    filenames: {
      excel: ['Ke_hoach_kiem_thu_UAT_Test_Plan_v3.xlsx', 'Phan_bo_Sprint_Backlog_Q4_2026.xlsx', 'Chi_phi_ha_tang_Cloud_AWS_GCP_T12.xlsx', 'Thong_ke_SLA_Uptime_va_Bug_Tracking.xlsx', 'Danh_sach_API_Endpoints_va_Microservices.xlsx'],
      misa: ['Hach_toan_chi_phi_ha_tang_Cloud_T12', 'Ban_quyen_phan_mem_va_SaaS_2026', 'Doanh_thu_hop_dong_gia_cong_phan_mem', 'Chi_phi_trien_khai_he_thong_ERP_Khach_hang', 'Tam_ung_mua_sam_thiet_bi_Server_Lab'],
      autocad: ['So_do_kien_truc_Phong_Server_DataCenter.dwg', 'Mat_bang_trung_tam_dieu_hanh_SOC_NOC.dwg', 'So_do_di_cap_quang_va_Rack_mang_T4.dwg', 'Mat_bang_khu_vuc_Lap_trinh_Agile_Pod.dwg', 'He_thong_lam_mat_chinh_xac_CRAC_Server.dwg'],
      photoshop: ['UI_Mockup_Dashboard_Analytics_v4.psd', 'Banner_Ra_mat_Phien_ban_Platform_v3.psd', 'Key_Visual_Hoi_thao_Tech_AI_Summit_2027.psd', 'Diagram_Kien_truc_He_thong_Cloud_HighRes.psd', 'App_Store_Screenshots_Mobile_Client.psd'],
      word: ['Tai_lieu_dac_ta_yeu_cau_he_thong_SRS_v3.docx', 'Ke_hoach_kiem_thu_chap_nhan_UAT_Plan.docx', 'Tai_lieu_kien_truc_ha_tang_Cloud_2027.docx', 'Bao_cao_phan_tich_du_lieu_van_hanh_Q4.docx', 'Quy_trinh_bao_mat_va_ung_cuu_su_co_SOC.docx'],
      powerpoint: ['Kien_truc_He_thong_Core_Platform_v3.pptx', 'Bao_cao_Hieu_nang_va_Du_lieu_Van_hanh.pptx', 'Lo_trinh_San_pham_Tech_Roadmap_2027.pptx', 'Tong_ket_Kiem_thu_UAT_va_GoLive.pptx', 'De_xuat_Toi_uu_Chi_phi_Cloud_FinOps.pptx'],
      canva: ['Slide_Gioi_thieu_Nen_tang_Du_lieu_BI', 'Infographic_Chi_so_Uptime_SLA_99_98', 'Ban_tin_Cap_nhat_Tinh_nang_Thang_12', 'Architecture_Overview_TechViet_2027', 'Poster_Tuyen_trinh_Hackathon_Noi_bo'],
      gdocs: ['Dac_ta_tinh_nang_Cong_Thanh_toan_API_v3', 'Kich_ban_UAT_va_Tieu_chi_nghiem_thu', 'Runbook_xu_ly_su_co_Production_24_7', 'Bao_cao_Review_An_toan_Bao_mat_Pentest', 'Ghi_chu_hop_Sprint_Retrospective_W50'],
      gsheets: ['UAT_Test_Cases_Matrix_320_Kich_ban', 'Cloud_Resource_Cost_Allocation_T12', 'Incident_Log_va_MTTR_Nam_2026', 'API_Latency_Throughput_Benchmark', 'Tech_Debt_va_Security_Patch_Tracker'],
      gforms: ['Khao_sat_trai_nghiem_nguoi_dung_UAT_v3', 'Bao_cao_loi_va_Yeu_cau_tinh_nang_moi', 'Dang_ky_cap_quyen_truy_cap_he_thong_VPN', 'Danh_gia_hieu_nang_cong_cu_noi_bo', 'Dang_ky_tham_gia_TechTalk_Kien_truc_Data']
    },
    doc: {
      headerText: 'TÀI LIỆU ĐẶC TẢ YÊU CẦU HỆ THỐNG (SRS v3.0) & KIẾN TRÚC HẠ TẦNG — TECHVIET',
      footerLeft: 'Phiên bản 3.2 (Kiểm soát thay đổi) — Trung tâm Kỹ thuật Phần mềm TechViet',
      coverTitle: 'TÀI LIỆU ĐẶC TẢ YÊU CẦU HỆ THỐNG (SRS v3.0)\nKIẾN TRÚC HẠ TẦNG & KẾ HOẠCH KIỂM THỬ UAT',
      coverSubtitle: 'Dự án: Nền tảng Quản trị Dữ liệu & Giao dịch Doanh nghiệp Hợp nhất (Core-Biz Platform)',
      coverMeta: [
        ['Đơn vị phát triển:', 'Công ty Cổ phần Giải pháp Công nghệ số TechViet'],
        ['Phân hệ phạm vi:', 'Core Auth SSO, Kho dữ liệu Lakehouse, Cổng API & Báo cáo Thời gian thực'],
        ['Kiến trúc sư trưởng:', 'Kỹ sư Hoàng Tuấn Kiệt — Principal Solutions Architect'],
        ['Trưởng nhóm BA & QA:', 'Nguyễn Minh Hằng (Lead BA) • Phạm Đức Long (QA Lead)'],
        ['Ngày phát hành:', '17/12/2026 (Phiên bản đóng băng phạm vi trước Go-Live Q1/2027)']
      ],
      execSummary: [
        'Tài liệu Đặc tả Yêu cầu Hệ thống (SRS v3.0) xác định đầy đủ yêu cầu chức năng, yêu cầu phi chức năng (hiệu năng, khả năng mở rộng, bảo mật ISO 27001), kiến trúc hạ tầng Cloud đa vùng và bộ kịch bản kiểm thử chấp nhận người dùng (UAT Test Plan) cho nền tảng Core-Biz Platform phục vụ 180.000 người dùng doanh nghiệp.',
        'Trong đợt kiểm thử hiệu năng Quý IV/2026, hệ thống đạt ngưỡng chịu tải 4.500 yêu cầu/giây (RPS) với độ trễ p95 dưới 140ms và tỷ lệ sẵn sàng (Uptime SLA) thực tế 99,98%. Việc triển khai đường ống dữ liệu mới giúp rút ngắn thời gian đồng bộ báo cáo tổng hợp cuối ngày từ 45 phút xuống còn 90 giây.'
      ],
      chartTitle: 'Biểu đồ Lưu lượng Giao dịch (Nghìn RPS) & Tỷ lệ Thành công qua Các Đợt Load Test',
      chartLabels: ['Baseline 1k', 'Peak 2.5k', 'Stress 4.5k', 'Soak 24h'],
      chartValues: [100, 99, 98, 99],
      chart2Title: 'Phân bổ Chi phí Hạ tầng Cloud hàng tháng theo Dịch vụ (%)',
      chart2Labels: ['Compute/K8s', 'Database', 'Data Lake', 'CDN/Network', 'Monitor/Sec'],
      chart2Values: [39, 26, 17, 11, 7],
      pages: [
        {
          id: 'it-p1', chapter: 'CHƯƠNG 1: GIỚI THIỆU HỆ THỐNG VÀ PHẠM VI ĐẶC TẢ', tocLabel: '1.1. Mục tiêu nghiệp vụ và phạm vi hệ thống Core-Biz v3.0',
          heading: '1.1. Mục tiêu nghiệp vụ và phạm vi hệ thống Core-Biz v3.0',
          paragraphs: [
            'Nền tảng Core-Biz Platform v3.0 được xây dựng nhằm hợp nhất dữ liệu giao dịch phân mảnh từ 06 hệ thống nghiệp vụ kế thừa (CRM, Kho vận, Hóa đơn, Kế toán, Chăm sóc khách hàng và Cổng đối tác) lên một kiến trúc hướng sự kiện thống nhất, cung cấp nguồn dữ liệu chuẩn xác duy nhất (Single Source of Truth).',
            'Phạm vi tài liệu bao gồm đặc tả 05 phân hệ cốt lõi: Quản lý định danh tập trung (IAM/SSO), Động cơ xử lý giao dịch thời gian thực, Cổng tích hợp đối tác mở (Open API Gateway), Kho phân tích dữ liệu (BI Data Warehouse) và Hệ thống giám sát an ninh vận hành (Observability & Audit).'
          ],
          table: {
            headers: ['Mã phân hệ', 'Tên phân hệ chức năng', 'Số Use-Case', 'Mức độ ưu tiên'],
            rows: [
              ['MOD-01', 'Quản lý Định danh, Phân quyền RBAC & SSO', '24 UC', 'P0 — Bắt buộc'],
              ['MOD-02', 'Xử lý Đơn hàng, Thanh toán & Đối soát tự động', '42 UC', 'P0 — Bắt buộc'],
              ['MOD-03', 'Cổng tích hợp Webhook & Open API v3', '18 UC', 'P0 — Bắt buộc'],
              ['MOD-04', 'Kho Dữ liệu Phân tích & Dashboard Thời gian thực', '26 UC', 'P1 — Cao']
            ]
          }
        },
        {
          id: 'it-p2', tocLabel: '1.2. Đối tượng sử dụng (User Personas) và Ma trận phân quyền',
          heading: '1.2. Đối tượng sử dụng (User Personas) và Ma trận phân quyền',
          paragraphs: [
            'Hệ thống áp dụng mô hình kiểm soát truy cập theo vai trò kết hợp thuộc tính (RBAC + ABAC), cho phép tách bạch dữ liệu giữa các đơn vị thuê (Multi-tenant Isolation) nhưng vẫn hỗ trợ tổng hợp báo cáo xuyên suốt ở cấp tập đoàn.',
            'Toàn bộ phiên đăng nhập của quản trị viên và tài khoản xử lý giao dịch tài chính đều bắt buộc xác thực đa yếu tố (MFA/OTP) và lưu dấu vết kiểm toán (Audit Log) không thể chỉnh sửa trong tối thiểu 05 năm.'
          ],
          bullets: [
            'Nhóm 1 — Quản trị Hệ thống (System Admin): cấu hình phân quyền, theo dõi sức khỏe cụm máy chủ và nhật ký bảo mật.',
            'Nhóm 2 — Chuyên viên Vận hành & Kế toán: duyệt lệnh đối soát, xuất báo cáo tổng hợp và xử lý ngoại lệ.',
            'Nhóm 3 — Đối tác Tích hợp API: xác thực bằng OAuth 2.0 Client Credentials + chữ ký HMAC-SHA256.',
            'Nhóm 4 — Người dùng Đầu cuối & Khách hàng B2B: tra cứu đơn hàng, tải hóa đơn và theo dõi KPI.'
          ]
        },
        {
          id: 'it-p3', tocLabel: '1.3. Ràng buộc kỹ thuật và Tiêu chuẩn tuân thủ pháp lý',
          heading: '1.3. Ràng buộc kỹ thuật và Tiêu chuẩn tuân thủ pháp lý',
          paragraphs: [
            'Toàn bộ dữ liệu định danh cá nhân (PII) của công dân Việt Nam được lưu trữ vật lý tại trung tâm dữ liệu đặt trong lãnh thổ Việt Nam (Region Hà Nội & TP.HCM), tuân thủ Luật An ninh mạng và Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.',
            'Dữ liệu nhạy cảm như số tài khoản ngân hàng, số CCCD và khóa bí mật được mã hóa ở trạng thái nghỉ bằng chuẩn AES-256-GCM và mã hóa đường truyền bằng TLS 1.3.'
          ],
          quote: 'Nguyên tắc thiết kế Zero-Trust 2026: Mọi kết nối giữa các dịch vụ nội bộ (Microservices) đều phải xác thực mTLS và kiểm tra hạn mức truy cập trên từng yêu cầu API.'
        },
        {
          id: 'it-p4', chapter: 'CHƯƠNG 2: ĐẶC TẢ YÊU CẦU CHỨC NĂNG & LUỒNG NGHIỆP VỤ', tocLabel: '2.1. Phân hệ Xác thực SSO, Phân quyền & Nhật ký Truy vết',
          heading: '2.1. Phân hệ Xác thực SSO, Phân quyền & Nhật ký Truy vết',
          paragraphs: [
            'Phân hệ IAM hỗ trợ đăng nhập một lần (SSO) theo chuẩn OIDC / SAML 2.0, cấp phát Access Token thời hạn ngắn (15 phút) kèm cơ chế xoay vòng Refresh Token tự động phát hiện tái sử dụng bất thường để thu hồi phiên tức thì.',
            'Mọi thao tác tạo, sửa, xóa dữ liệu nghiệp vụ hoặc xuất tập tin báo cáo vượt quá 1.000 dòng đều ghi nhận đầy đủ địa chỉ IP nguồn, định danh người dùng, giá trị trước/sau thay đổi và gắn mã truy vết TraceID.'
          ],
          bullets: [
            'Khóa tạm thời tài khoản 15 phút sau 05 lần nhập sai mật khẩu liên tiếp để chống tấn công dò mật khẩu.',
            'Cơ chế phân quyền động theo chi nhánh, phòng ban và ngưỡng giá trị phê duyệt giao dịch.',
            'Hỗ trợ đồng bộ danh sách nhân sự tự động từ hệ thống Nhân sự khi tiếp nhận hoặc nghỉ việc.'
          ]
        },
        {
          id: 'it-p5', tocLabel: '2.2. Phân hệ Xử lý Giao dịch, Đối soát & Hàng đợi Bất đồng bộ',
          heading: '2.2. Phân hệ Xử lý Giao dịch, Đối soát & Hàng đợi Bất đồng bộ',
          paragraphs: [
            'Luồng xử lý giao dịch sử dụng khóa chống trùng lặp (Idempotency Key) đảm bảo một yêu cầu gửi lại nhiều lần do lỗi mạng tuyệt đối không tạo ra hai bút toán hạch toán kép. Các tác vụ nặng như xuất hóa đơn hàng loạt hoặc gửi thông báo đa kênh được đẩy qua cụm Kafka.',
            'Động cơ đối soát tự động chạy theo lịch 15 phút/lần và chốt phiên cuối ngày lúc 23:30, tự động phát hiện lệch số tiền hoặc thiếu giao dịch giữa Cổng thanh toán và Sổ cái nội bộ để gắn cờ xử lý.'
          ],
          table: {
            headers: ['Mã yêu cầu', 'Tên chức năng chi tiết', 'Độ phức tạp', 'Thời gian phản hồi mục tiêu'],
            rows: [
              ['FR-201', 'Khởi tạo và xác thực giao dịch có Idempotency Key', 'Cao', '< 120 ms (p95)'],
              ['FR-202', 'Xử lý hàng đợi Kafka & cơ chế thử lại Dead-Letter Queue', 'Cao', '< 500 ms end-to-end'],
              ['FR-203', 'Đối soát tự động 3 chiều (App – Cổng TT – Ngân hàng)', 'Rất cao', '< 90 giây / 100k dòng'],
              ['FR-204', 'Phát hành Webhook chữ ký số cho đối tác khi đổi trạng thái', 'Trung bình', '< 2 giây sau commit']
            ]
          }
        },
        {
          id: 'it-p6', tocLabel: '2.3. Phân hệ Kho Dữ liệu (Data Lakehouse) & Báo cáo BI',
          heading: '2.3. Phân hệ Kho Dữ liệu (Data Lakehouse) & Báo cáo BI',
          paragraphs: [
            'Dữ liệu vận hành từ cơ sở dữ liệu giao dịch PostgreSQL được đồng bộ theo thời gian thực qua công cụ Debezium CDC vào kho lưu trữ phân tích ClickHouse/Iceberg, cho phép truy vấn thống kê trên hàng chục triệu bản ghi mà không gây tải ngược lên hệ thống phục vụ khách hàng.',
            'Người dùng nghiệp vụ có thể lọc đa chiều theo thời gian, chi nhánh, phân khúc sản phẩm và xuất báo cáo tức thì chỉ trong 3–5 giây.'
          ],
          bullets: [
            'Chuẩn hóa mô hình dữ liệu 03 tầng: Raw (Dữ liệu thô) -> Cleansed (Làm sạch) -> Curated (Chỉ số KPI).',
            'Tự động kiểm tra chất lượng dữ liệu (Data Quality Checks) cảnh báo nếu tỷ lệ bản ghi thiếu trường >0,1%.',
            'Cập nhật tự động các chỉ số điều hành (Doanh thu, Tỷ lệ lỗi API, Số người dùng hoạt động DAU/MAU).'
          ]
        },
        {
          id: 'it-p7', chapter: 'CHƯƠNG 3: KIẾN TRÚC HẠ TẦNG CLOUD & YÊU CẦU PHI CHỨC NĂNG', tocLabel: '3.1. Kiến trúc Microservices trên Kubernetes (Multi-AZ)',
          heading: '3.1. Kiến trúc Microservices trên Kubernetes (Multi-AZ)',
          hasSecondFigure: true,
          paragraphs: [
            'Hạ tầng triển khai trên cụm Kubernetes (EKS/GKE) phân bố trên 03 vùng sẵn sàng (Availability Zones) độc lập để chịu được lỗi mất cả một trung tâm dữ liệu mà không gián đoạn dịch vụ. Hệ thống tự động co giãn số lượng Pod (Horizontal Pod Autoscaler) dựa trên CPU và độ dài hàng đợi Kafka.',
            'Tầng cơ sở dữ liệu chính sử dụng PostgreSQL 16 cấu hình High Availability (1 Primary + 2 Synchronous/Async Replicas) kết hợp Redis Cluster cho bộ nhớ đệm truy cập nhanh và khóa phân tán.'
          ],
          table: {
            headers: ['Thành phần Hạ tầng', 'Cấu hình triển khai chuẩn', 'Mục tiêu Dự phòng (HA/DR)'],
            rows: [
              ['API Gateway & Ingress WAF', 'Kong Enterprise + Cloud WAF chống DDoS', 'Active-Active 3 Availability Zones'],
              ['Cụm ứng dụng Kubernetes', '12 Worker Nodes (Autoscaling 8–24 Nodes)', 'Zero-downtime Rolling Update'],
              ['Cơ sở dữ liệu PostgreSQL 16', 'Cluster 1 Primary + 2 Read Replicas', 'Failover tự động < 30 giây'],
              ['Hàng đợi Sự kiện & Cache', '3-Broker Kafka + 6-Node Redis Cluster', 'Replication Factor = 3']
            ]
          }
        },
        {
          id: 'it-p8', tocLabel: '3.2. Yêu cầu Hiệu năng, Khả năng chịu tải và Mức SLA Uptime',
          heading: '3.2. Yêu cầu Hiệu năng, Khả năng chịu tải và Mức SLA Uptime',
          paragraphs: [
            'Hệ thống được thiết kế đáp ứng mức cam kết dịch vụ SLA 99,95% hàng tháng (tương đương thời gian gián đoạn ngoài kế hoạch tối đa dưới 21 phút/tháng). Mục tiêu phục hồi sau thảm họa đạt RPO <= 5 phút và RTO <= 30 phút thông qua bản sao lưu liên tục tới vùng dự phòng độc lập.',
            'Các API truy vấn danh sách có phân trang phải trả về dưới 150ms ở phân vị thứ 95 (p95) và API ghi giao dịch thanh toán dưới 250ms ngay cả ở mức tải đỉnh 4.500 yêu cầu/giây.'
          ],
          bullets: [
            'Tỷ lệ lỗi phía máy chủ (HTTP 5xx) bắt buộc kiểm soát dưới ngưỡng 0,05% trên tổng số yêu cầu.',
            'Bật nén HTTP/2 & Brotli kèm CDN phân phối tài nguyên tĩnh giúp tốc độ tải lần đầu (FCP) < 1,2 giây.',
            'Giới hạn tốc độ truy cập (Rate Limiting) theo từng địa chỉ IP và API Key để chống quá tải dây chuyền.'
          ]
        },
        {
          id: 'it-p9', tocLabel: '3.3. Giám sát Vận hành (Observability), Bảo mật & Sao lưu',
          heading: '3.3. Giám sát Vận hành (Observability), Bảo mật & Sao lưu',
          paragraphs: [
            'Trạng thái toàn hệ thống được giám sát tập trung qua bộ ba công cụ Prometheus/Grafana (Chỉ số hạ tầng & KPI nghiệp vụ), Loki/ELK (Nhật ký tập trung) và OpenTelemetry/Tempo (Truy vết phân tán từng request). Khi độ trễ hoặc tỷ lệ lỗi vượt ngưỡng, hệ thống tự động cảnh báo tới kỹ sư trực qua Telegram/PagerDuty trong vòng 60 giây.',
            'Bản sao lưu cơ sở dữ liệu thực hiện chụp nhanh hàng ngày (Snapshot) kèm lưu trữ WAL liên tục và diễn tập khôi phục dữ liệu thực tế (Backup Restore Drill) định kỳ mỗi quý một lần.'
          ],
          bullets: [
            'Quét lỗ hổng mã nguồn tự động (SAST/DAST) và kiểm tra thư viện phụ thuộc trong mọi lần Build CI/CD.',
            'Thuê đơn vị độc lập thực hiện kiểm thử xâm nhập (Penetration Testing) trước mỗi kỳ phát hành lớn.',
            'Quản lý bí mật kết nối bằng HashiCorp Vault với chính sách xoay vòng khóa tự động mỗi 90 ngày.'
          ]
        },
        {
          id: 'it-p10', chapter: 'CHƯƠNG 4: BÁO CÁO PHÂN TÍCH DỮ LIỆU VẬN HÀNH QUÝ IV/2026', tocLabel: '4.1. Thống kê chỉ số Uptime, Độ trễ API và Xử lý Sự cố',
          heading: '4.1. Thống kê chỉ số Uptime, Độ trễ API và Xử lý Sự cố',
          paragraphs: [
            'Trong Quý IV/2026, tổng lượng giao dịch xử lý qua nền tảng đạt 148,2 triệu lượt (tăng 31% so với Quý III) trong các dịp cao điểm mua sắm 11/11 và 12/12. Tỷ lệ sẵn sàng toàn hệ thống đạt 99,98%, vượt cam kết SLA 99,95%.',
            'Tổng số sự cố mức độ vừa (Severity 2) phát sinh là 03 vụ việc, không có sự cố nghiêm trọng gây mất dữ liệu (Severity 1). Thời gian khôi phục trung bình (MTTR) rút ngắn từ 24 phút xuống còn 11 phút nhờ bộ kịch bản Runbook tự động.'
          ],
          table: {
            headers: ['Chỉ số Vận hành IT', 'Cam kết SLA', 'Thực đạt Q3/2026', 'Thực đạt Q4/2026'],
            rows: [
              ['Thời gian hoạt động (Uptime)', '>= 99,95%', '99,96%', '99,98%'],
              ['Độ trễ API lõi (p95 Latency)', '< 200 ms', '158 ms', '134 ms'],
              ['Thời gian khôi phục sự cố (MTTR)', '< 30 phút', '24 phút', '11 phút'],
              ['Tỷ lệ lỗi hệ thống (5xx Rate)', '< 0,05%', '0,021%', '0,014%']
            ]
          }
        },
        {
          id: 'it-p11', tocLabel: '4.2. Phân tích dữ liệu Người dùng & Tối ưu chi phí Cloud (FinOps)',
          heading: '4.2. Phân tích dữ liệu Người dùng & Tối ưu chi phí Cloud (FinOps)',
          paragraphs: [
            'Phân tích hành vi trên 180.000 người dùng doanh nghiệp cho thấy giờ cao điểm truy cập tập trung từ 09:00–11:30 và 14:00–16:30, chiếm 74% tải tính toán trong ngày. Áp dụng chính sách tự động thu hẹp số Node Kubernetes vào ban đêm (22:00–06:00) giúp tiết kiệm 22% chi phí máy chủ tính toán.',
            'Bên cạnh đó, việc chuyển các bảng dữ liệu nhật ký cũ trên 90 ngày sang tầng lưu trữ lạnh (Object Storage S3 Glacier) giúp giảm chi phí ổ cứng SSD hiệu năng cao tới 340 triệu đồng/năm.'
          ],
          bullets: [
            'Mua gói cam kết sử dụng 01 năm (Reserved Instances / Savings Plans) cho nhóm Database cốt lõi tiết kiệm 31%.',
            'Tối ưu chỉ mục 14 câu truy vấn SQL chậm giúp giảm tải CPU máy chủ PostgreSQL từ 68% xuống 34%.',
            'Chi phí hạ tầng Cloud trên mỗi 10.000 giao dịch giảm 18,5% so với đầu năm 2026.'
          ]
        },
        {
          id: 'it-p12', tocLabel: '4.3. Tổng kết lỗ hổng bảo mật đã vá & Cập nhật hệ thống',
          heading: '4.3. Tổng kết lỗ hổng bảo mật đã vá & Cập nhật hệ thống',
          paragraphs: [
            'Đợt kiểm thử xâm nhập (Pentest) tháng 11/2026 thực hiện trên 142 API Endpoints và 03 ứng dụng Web/Mobile ghi nhận 0 lỗ hổng nghiêm trọng (Critical), 02 lỗ hổng mức độ trung bình (liên quan giới hạn tốc độ tải tệp và thông báo lỗi chi tiết) đã được vá hoàn toàn và xác nhận đóng trong vòng 72 giờ.',
            'Toàn bộ hệ điều hành Container và các gói thư viện mã nguồn mở được cập nhật định kỳ hàng tháng theo bản tin an ninh CVE.'
          ],
          quote: 'Mọi bản vá bảo mật mức High/Critical từ thông báo CVE phải được kiểm thử và triển khai lên môi trường Production trong vòng tối đa 48 giờ kể từ khi công bố.'
        },
        {
          id: 'it-p13', chapter: 'CHƯƠNG 5: KẾ HOẠCH KIỂM THỬ UAT & LỘ TRÌNH GO-LIVE Q1/2027', tocLabel: '5.1. Chiến lược, phạm vi và tiêu chí nghiệm thu kiểm thử UAT',
          heading: '5.1. Chiến lược, phạm vi và tiêu chí nghiệm thu kiểm thử UAT',
          paragraphs: [
            'Kế hoạch Kiểm thử Chấp nhận Người dùng (UAT Test Plan) cho phiên bản v3.0 bao gồm 320 kịch bản kiểm thử nghiệp vụ đầu cuối (End-to-End Scenarios) được thực hiện bởi đại diện 04 khối phòng ban nghiệp vụ trên môi trường Staging có dữ liệu ẩn danh hóa tương đương 100% cấu trúc thật.',
            'Hệ thống chỉ được phép phát hành chính thức (Go-Live) khi thỏa mãn đồng thời 03 tiêu chí: 100% ca kiểm thử mức P0 đạt (Pass), 0 còn lỗi mức Nghiêm trọng/Cao (Blocker/Critical) và tỷ lệ hài lòng người dùng thử nghiệm đạt >= 90%.'
          ],
          table: {
            headers: ['Đợt kiểm thử UAT', 'Thời gian thực hiện', 'Số Test Cases', 'Tiêu chí đạt (Exit Criteria)'],
            rows: [
              ['Đợt 1: Smoke & Core Auth SSO', '18/12 – 24/12/2026', '64 kịch bản', '100% P0 Pass • 0 Blocker'],
              ['Đợt 2: Nghiệp vụ Giao dịch & Đối soát', '25/12 – 05/01/2027', '142 kịch bản', '100% P0 Pass • Khớp số 0₫'],
              ['Đợt 3: Báo cáo BI & API Đối tác', '06/01 – 14/01/2027', '78 kịch bản', '>= 98% tổng ca đạt chuẩn'],
              ['Đợt 4: Diễn tập Cut-over & Rollback', '15/01 – 18/01/2027', '36 kịch bản', 'Thời gian cắt chuyển < 15p']
            ]
          }
        },
        {
          id: 'it-p14', tocLabel: '5.2. Kế hoạch triển khai Canary Release & Giám sát hậu Go-Live',
          heading: '5.2. Kế hoạch triển khai Canary Release & Giám sát hậu Go-Live',
          paragraphs: [
            'Để giảm thiểu rủi ro khi chuyển đổi lên phiên bản v3.0, đội ngũ DevOps áp dụng chiến lược phát hành cuốn chiếu Canary Release: tuần 1 điều hướng 10% lưu lượng người dùng nội bộ, tuần 2 nâng lên 40% nhóm đối tác pilot và tuần 3 mở rộng 100% toàn hệ thống.',
            'Trong 14 ngày đầu sau Go-Live (Hypercare Period), phòng chiến tranh kỹ thuật (War Room) trực 24/7 sẵn sàng phản hồi tức thì và giữ cơ chế Rollback tự động về phiên bản cũ trong vòng dưới 03 phút nếu phát hiện suy giảm hiệu năng bất thường.'
          ],
          bullets: [
            'Chuẩn bị sẵn kịch bản chuyển dữ liệu (Data Migration) kèm kiểm tra checksum toàn vẹn 100%.',
            'Tổ chức 04 buổi đào tạo hướng dẫn sử dụng giao diện mới cho nhân sự vận hành trước Go-Live 10 ngày.',
            'Bàn giao bộ tài liệu vận hành và cập nhật Runbook xử lý sự cố lên cổng tri thức nội bộ.'
          ]
        },
        {
          id: 'it-p15', chapter: 'PHỤ LỤC DANH MỤC API & KÝ DUYỆT', tocLabel: 'Phụ lục 1: Danh mục API Trọng yếu và Ngưỡng hiệu năng cam kết',
          heading: 'Phụ lục 1: Danh mục API Trọng yếu và Ngưỡng hiệu năng cam kết',
          paragraphs: [
            'Bảng dưới đây liệt kê các nhóm API lõi của Cổng Open API v3.0 kèm phương thức xác thực và giới hạn băng thông (Rate Limit) cấp cho từng ứng dụng đối tác.'
          ],
          table: {
            headers: ['Endpoint Nhóm API', 'Phương thức', 'Giới hạn tải (RPS)', 'Độ trễ p95'],
            rows: [
              ['/api/v3/auth/token (OAuth2 SSO)', 'POST', '1.200 RPS', '< 65 ms'],
              ['/api/v3/orders/create (Idempotent)', 'POST', '1.800 RPS', '< 115 ms'],
              ['/api/v3/reconcile/summary', 'GET', '450 RPS', '< 140 ms'],
              ['/api/v3/analytics/kpi-stream', 'GET / WS', '600 RPS', '< 180 ms'],
              ['/api/v3/webhooks/dispatch', 'POST (Async)', '2.500 RPS', '< 90 ms']
            ]
          }
        },
        {
          id: 'it-p16', tocLabel: 'Tiêu chuẩn tham chiếu và Xác nhận phê duyệt SRS & UAT Plan',
          heading: 'Danh mục tiêu chuẩn tham chiếu và Xác nhận phê duyệt',
          paragraphs: [
            'Tài liệu SRS v3.0 và Kế hoạch kiểm thử UAT đã được rà soát chéo giữa bộ phận Nghiệp vụ (BA), Kiến trúc Hệ thống, Bảo mật và Đảm bảo Chất lượng (QA). Mọi thay đổi yêu cầu sau ngày 17/12/2026 phải thông qua quy trình quản lý thay đổi (Change Request).'
          ],
          bullets: [
            'Chuẩn đặc tả yêu cầu phần mềm IEEE 830 / ISO/IEC/IEEE 29148:2018.',
            'Tiêu chuẩn quản lý an toàn thông tin ISO/IEC 27001:2022 và OWASP ASVS Level 2.',
            'Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân tại Việt Nam.',
            'Quy trình kiểm thử phần mềm theo chuẩn ISTQB Foundation & Test Management.'
          ],
          table: {
            headers: ['Trưởng nhóm BA', 'Kiến trúc sư trưởng', 'Trưởng nhóm QA/UAT', 'Giám đốc Công nghệ (CTO)'],
            rows: [
              ['(Đã đặc tả đầy đủ)', '(Đã duyệt kiến trúc)', '(Đã lập Test Plan)', '(Ký duyệt Go-Live)'],
              ['Nguyễn Minh Hằng', 'Hoàng Tuấn Kiệt', 'Phạm Đức Long', 'Trần Quốc Hưng']
            ]
          }
        }
      ]
    },
    sheets: {
      chartTitle: 'Biểu đồ Lưu lượng Truy cập API (Triệu Lượt) & Chi phí Cloud Theo Tháng 2026',
      chartSeries: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        s1: [32, 36, 41, 46, 51, 56],
        s2: [14, 15, 16, 17, 18, 19],
        s1Name: 'Triệu Requests',
        s2Name: 'Chi phí (10 Tr)'
      },
      tabs: [
        {
          name: 'UAT_Test_Matrix',
          title: 'MA TRẬN KỊCH BẢN KIỂM THỬ CHẤP NHẬN NGƯỜI DÙNG (UAT TEST PLAN v3.0 — 320 CASES)',
          subtitle: 'Trung tâm Kỹ thuật TechViet • Theo dõi tiến độ thực thi, tỷ lệ Pass/Fail và chi phí giờ công kiểm thử',
          headers: ['Ngày Test', 'Mã TC', 'Phân hệ / Module', 'Tên kịch bản kiểm thử UAT', 'Số bước', 'Ước lượng', 'Chi phí QA', 'Đã xử lý', 'Còn lại', 'Kết quả'],
          codePrefix: 'TC30-',
          rowCount: 320,
          entities: [
            'MOD-01: IAM / SSO & RBAC', 'MOD-02: Thanh toán & Idempotency', 'MOD-03: Open API Gateway v3',
            'MOD-04: Kho Dữ liệu ClickHouse', 'MOD-05: Đối soát Ngân hàng Tự động', 'MOD-06: Webhook & Hàng đợi Kafka',
            'MOD-07: Xuất Báo cáo Excel/PDF lớn', 'MOD-08: Giám sát & Cảnh báo SOC'
          ],
          items: [
            { name: 'Kiểm thử đăng nhập SSO đa nhân tố MFA và thu hồi Token', unit: 'Case', basePrice: 450000, costRate: 0.94 },
            { name: 'Kiểm thử gửi trùng giao dịch có cùng Idempotency Key', unit: 'Case', basePrice: 680000, costRate: 0.96 },
            { name: 'Kiểm thử chịu tải Rate Limiting & chặn IP bất thường WAF', unit: 'Case', basePrice: 540000, costRate: 0.92 },
            { name: 'Kiểm thử đối soát tự động 100.000 dòng dữ liệu cuối ngày', unit: 'Case', basePrice: 820000, costRate: 0.95 },
            { name: 'Kiểm thử khôi phục Dead-Letter Queue khi đối tác timeout', unit: 'Case', basePrice: 620000, costRate: 0.90 },
            { name: 'Kiểm thử phân quyền đa chi nhánh & cô lập dữ liệu Tenant', unit: 'Case', basePrice: 740000, costRate: 0.98 },
            { name: 'Kiểm thử đồng bộ Debezium CDC từ PostgreSQL sang BI', unit: 'Case', basePrice: 590000, costRate: 0.91 },
            { name: 'Kiểm thử sao lưu Snapshot & diễn tập Failover Database', unit: 'Case', basePrice: 880000, costRate: 0.95 }
          ],
          statuses: ['Pass (Đạt)', 'Pass (UAT)', 'Đã đóng Bug', 'Đang Re-test', 'Sẵn sàng']
        },
        {
          name: 'Cloud_FinOps_T12',
          title: 'BẢNG PHÂN BỔ CHI PHÍ HẠ TẦNG CLOUD AWS / GCP THEO MICROSERVICE (ĐVT: VNĐ)',
          subtitle: 'Giám sát ngân sách FinOps hàng tháng theo cụm Kubernetes, Database & Storage',
          headers: ['Ngày BC', 'Mã DV', 'Nhóm Dịch vụ / Cụm', 'Tài nguyên sử dụng', 'Số Node', 'Đơn giá/tháng', 'Dự toán', 'Thực tế T12', 'Tiết kiệm', 'Tối ưu'],
          codePrefix: 'CLD-',
          rowCount: 280,
          entities: [
            'Cluster Production K8s HN', 'Cluster Production K8s HCM', 'PostgreSQL 16 HA Cluster',
            'ClickHouse Analytics Node', 'Kafka Event Streaming 3-Broker', 'Redis Cluster Cache Tier',
            'S3 Object Storage & Backup', 'CloudFront CDN & WAF Gateway'
          ],
          items: [
            { name: 'Cụm Compute c6i.2xlarge chạy dịch vụ giao dịch lõi', unit: 'Node', basePrice: 4850000, costRate: 0.84 },
            { name: 'Cơ sở dữ liệu PostgreSQL Multi-AZ SSD NVMe 2TB', unit: 'Cluster', basePrice: 12400000, costRate: 0.86 },
            { name: 'Lưu trữ bản sao lưu Snapshot & Nhật ký Audit 5 năm', unit: 'TB', basePrice: 1950000, costRate: 0.78 },
            { name: 'Băng thông CDN & Tường lửa ứng dụng Web (WAF)', unit: 'Gói', basePrice: 3600000, costRate: 0.82 },
            { name: 'Hệ thống giám sát Prometheus, Grafana & Log ELK', unit: 'Node', basePrice: 4200000, costRate: 0.85 }
          ],
          statuses: ['Đã tối ưu RI', 'Autoscale Tốt', 'Trong định mức', 'Đã dọn rác', 'Ổn định']
        },
        {
          name: 'API_Performance',
          title: 'NHẬT KÝ ĐO LƯỜNG HIỆU NĂNG 260 API ENDPOINTS & ĐỘ TRỄ P95',
          subtitle: 'Tổng hợp kết quả đo kiểm trên công cụ k6 Load Test & OpenTelemetry',
          headers: ['Ngày đo', 'Mã API', 'Nhóm dịch vụ', 'Endpoint & Phương thức', 'RPS Đỉnh', 'Ngưỡng SLA', 'Throughput', 'Chi phí CPU', 'Biên dự phòng', 'Đánh giá'],
          codePrefix: 'API-',
          rowCount: 260,
          entities: [
            'Auth & IAM Service', 'Order Core Service', 'Payment & Wallet Service', 'Reconciliation Engine',
            'Notification & Webhook', 'BI Reporting & Export', 'Partner Gateway v3', 'Audit Logging Service'
          ],
          items: [
            { name: 'POST /api/v3/auth/token — Cấp phát JWT & Rotate Token', unit: 'Endpoint', basePrice: 120000, costRate: 0.45 },
            { name: 'POST /api/v3/orders/create — Tạo đơn & khóa tồn kho', unit: 'Endpoint', basePrice: 180000, costRate: 0.52 },
            { name: 'GET /api/v3/reconcile/summary — Truy vấn đối soát ngày', unit: 'Endpoint', basePrice: 95000, costRate: 0.40 },
            { name: 'GET /api/v3/analytics/stream — Tổng hợp KPI thời gian thực', unit: 'Endpoint', basePrice: 140000, costRate: 0.48 }
          ],
          statuses: ['p95 < 100ms', 'Đạt SLA 99.98%', 'Đã Index SQL', 'Cache Hit 94%', 'Tốt']
        },
        {
          name: 'Incident_SLA_2026',
          title: 'BẢNG THEO DÕI SỰ CỐ VẬN HÀNH & THỜI GIAN KHÔI PHỤC MTTR NĂM 2026',
          subtitle: 'Theo dõi KPI đội ngũ SRE / DevOps trực 24/7',
          headers: ['Ngày', 'Mã SC', 'Môi trường', 'Mô tả sự cố & Nguyên nhân gốc', 'Phút XL', 'Mức SLA', 'Ngân sách XL', 'Đã dùng', 'Còn lại', 'Trạng thái'],
          codePrefix: 'INC-',
          rowCount: 60,
          entities: ['Production HN', 'Production HCM', 'API Gateway', 'Payment Connector', 'BI Warehouse'],
          items: [
            { name: 'Tăng độ trễ đột biến khi đồng bộ đối tác ngân hàng', unit: 'Ca', basePrice: 1100000, costRate: 0.35 },
            { name: 'Cảnh báo dung lượng ổ đĩa Log vượt ngưỡng 80%', unit: 'Ca', basePrice: 800000, costRate: 0.28 },
            { name: 'Tự động Failover nhánh đọc PostgreSQL bảo trì định kỳ', unit: 'Ca', basePrice: 1400000, costRate: 0.32 }
          ],
          statuses: ['Đã đóng RCA', 'MTTR < 15p', 'Không mất DL', 'Đã tự động hóa', 'An toàn']
        }
      ]
    },
    misa: {
      company: 'CÔNG TY CỔ PHẦN GIẢI PHÁP CÔNG NGHỆ SỐ TECHVIET',
      branch: 'HẠ TẦNG CLOUD, BẢN QUYỀN PHẦN MỀM & DỰ ÁN CNTT',
      mst: '0109264815',
      totalVouchers: 180,
      finMetrics: {
        totalCash: '58.920', cash: '540', bank: '58.380', receivable: '74.300', payable: '26.400',
        rev: '56.400', cost: '32.150', profit: '24.250', stock: '6.840',
        arTotal: '74.300', arOverdue: '3.200', arInTerm: '71.100', arPct: 4,
        apTotal: '26.400', apOverdue: '0', apInTerm: '26.400', apPct: 0,
        yearRev: '518.400', yearCost: '342.600', yearProfit: '175.800'
      },
      partners: [
        'Amazon Web Services Singapore', 'Google Cloud Asia Pacific', 'Viettel IDC Data Center',
        'FPT Telecom International', 'Atlassian Pty Ltd (Jira/Confluence)', 'GitHub Enterprise Cloud',
        'JetBrains s.r.o.', 'Ngân hàng TMCP Kỹ Thương (Techcombank)', 'Công ty CP Bán lẻ Số',
        'Tập đoàn Bảo hiểm Bảo Việt', 'Công ty Luật Sở hữu Trí tuệ VN', 'Dell Technologies Việt Nam'
      ],
      descriptions: [
        { desc: 'Thanh toán hóa đơn hạ tầng Cloud AWS / Kubernetes tháng', debit: '627', credit: '1121', prefix: 'AWS' },
        { desc: 'Ghi nhận doanh thu gói SaaS & bản quyền phần mềm quý', debit: '131', credit: '5113', prefix: 'SAAS' },
        { desc: 'Thanh toán bản quyền công cụ lập trình GitHub / Jira', debit: '242', credit: '1121', prefix: 'LIC' },
        { desc: 'Thu tiền nghiệm thu dự án triển khai kho dữ liệu BI', debit: '1121', credit: '131', prefix: 'PT' },
        { desc: 'Chi thuê tủ Rack và đường truyền cáp quang Data Center', debit: '627', credit: '331', prefix: 'IDC' },
        { desc: 'Chi phí thuê chuyên gia kiểm thử bảo mật Pentest hệ thống', debit: '6427', credit: '331', prefix: 'SEC' },
        { desc: 'Khấu hao phần mềm tài sản vô hình & hệ thống máy chủ', debit: '6424', credit: '2143', prefix: 'KH' },
        { desc: 'Nộp thuế nhà thầu nước ngoài đối với dịch vụ Cloud/SaaS', debit: '3338', credit: '1121', prefix: 'FCT' }
      ],
      inventoryItems: [
        { name: 'Máy chủ Dell PowerEdge R760xs Lab', qty: '06,00', val: '1.680', color: '#0068b7' },
        { name: 'Thiết bị tường lửa FortiGate 200F', qty: '04,00', val: '420', color: '#14b8a6' },
        { name: 'Khóa cứng bảo mật YubiKey 5C NFC', qty: '150,00', val: '240', color: '#f97316' },
        { name: 'Ổ cứng SSD Enterprise NVMe 7.68TB', qty: '24,00', val: '576', color: '#38bdf8' },
        { name: 'Switch quang Core 100GbE Data Center', qty: '04,00', val: '640', color: '#8b5cf6' },
        { name: 'Bộ lưu điện Rack 10kVA Online', qty: '06,00', val: '312', color: '#94a3b8' }
      ]
    },
    slides: [
      { title: 'ĐẶC TẢ HỆ THỐNG CORE-BIZ v3.0 & KIẾN TRÚC CLOUD', subtitle: 'Trung tâm Kỹ thuật Phần mềm TechViet • Sẵn sàng Go-Live Q1/2027', tag: 'TRANG BÌA', bullets: ['Phục vụ 180.000 người dùng doanh nghiệp & đối tác tích hợp API', 'Khả năng chịu tải đạt 4.500 RPS — Độ trễ p95 < 140ms', 'Cam kết SLA Uptime 99,95% (Thực đạt Q4/2026: 99,98%)', 'Lộ trình kiểm thử 320 ca UAT & Canary Release trong Q1/2027'], chartTitle: 'HIỆU NĂNG CHỊU TẢI QUA CÁC PHIÊN BẢN (RPS)', chartBars: [{ label: 'v1.0', val: 28 }, { label: 'v2.0', val: 56 }, { label: 'v2.5', val: 78 }, { label: 'v3.0', val: 100 }], notes: 'Báo cáo kiến trúc và kế hoạch Go-Live trình CTO & Ban Điều hành.' },
      { title: '2. Chương trình Trình bày Kỹ thuật', subtitle: 'Bao phủ Kiến trúc phần mềm, Dữ liệu, Bảo mật và UAT Test Plan', tag: 'MỤC LỤC', bullets: ['1. Mục tiêu hợp nhất dữ liệu & đặc tả 05 phân hệ lõi (SRS)', '2. Kiến trúc Microservices Kubernetes Multi-AZ & Data Lakehouse', '3. Kết quả vận hành Quý IV/2026 & tối ưu chi phí Cloud FinOps', '4. Kế hoạch kiểm thử 320 ca UAT và lộ trình Canary Go-Live'], chartTitle: 'TỶ LỆ HOÀN THÀNH PHÁT TRIỂN CÁC MODULE (%)', chartBars: [{ label: 'IAM/SSO', val: 100 }, { label: 'Order/Pay', val: 100 }, { label: 'OpenAPI', val: 98 }, { label: 'BI Data', val: 96 }], notes: 'Đã đóng băng tính năng (Code Freeze) bước vào giai đoạn UAT.' },
      { title: '3. Bài toán Hợp nhất 06 Hệ thống Rời rạc', subtitle: 'Xây dựng Nguồn dữ liệu Duy nhất (Single Source of Truth)', tag: 'BỐI CẢNH', bullets: ['Loại bỏ tình trạng lệch số liệu giữa CRM, Kho vận và Kế toán', 'Rút ngắn thời gian tổng hợp báo cáo cuối ngày từ 45 phút còn 90 giây', 'Chuẩn hóa cổng kết nối Open API v3 cho 42 đối tác doanh nghiệp', 'Tuân thủ hoàn toàn Nghị định 13/2023 về bảo vệ dữ liệu cá nhân'], chartTitle: 'GIẢM ĐỘ TRỄ ĐỒNG BỘ DỮ LIỆU (PHÚT)', chartBars: [{ label: 'Trước (45p)', val: 100 }, { label: 'v2.0 (12p)', val: 28 }, { label: 'v2.5 (4p)', val: 10 }, { label: 'v3.0 (1.5p)', val: 4 }], notes: 'Debezium CDC đồng bộ thời gian thực sang ClickHouse.' },
      { title: '4. Đặc tả 05 Phân hệ Chức năng Cốt lõi', subtitle: 'Tổng cộng 110 Use-Case nghiệp vụ chi tiết trong SRS v3.0', tag: 'PHÂN HỆ', bullets: ['MOD-01 (24 UC): Định danh tập trung IAM, SSO OIDC & Phân quyền RBAC', 'MOD-02 (42 UC): Giao dịch chống trùng lặp, đối soát 3 chiều tự động', 'MOD-03 (18 UC): Cổng Open API v3 & Webhook chữ ký HMAC-SHA256', 'MOD-04 (26 UC): Kho Data Lakehouse & Dashboard BI thời gian thực'], chartTitle: 'PHÂN BỔ 110 USE-CASE THEO MỨC ĐỘ', chartBars: [{ label: 'P0 Lõi', val: 100 }, { label: 'P1 Cao', val: 48 }, { label: 'P2 Tiện ích', val: 24 }, { label: 'Đã Test', val: 96 }], notes: 'Toàn bộ đặc tả API tuân theo chuẩn OpenAPI 3.1.' },
      { title: '5. Kiến trúc Bảo mật Định danh (IAM / Zero-Trust)', subtitle: 'Xác thực đa yếu tố MFA & Mã hóa AES-256-GCM / TLS 1.3', tag: 'BẢO MẬT', bullets: ['Access Token 15 phút + Refresh Token phát hiện tái sử dụng bất thường', 'Xác thực nội bộ giữa các Microservices bằng chứng chỉ mTLS tự động', 'Lưu trữ khóa bí mật tập trung trên HashiCorp Vault xoay vòng 90 ngày', 'Nhật ký Audit Log không thể chỉnh sửa lưu vết 05 năm'], chartTitle: 'ĐIỂM KIỂM TRA BẢO MẬT OWASP ASVS (%)', chartBars: [{ label: 'Xác thực', val: 100 }, { label: 'Phân quyền', val: 98 }, { label: 'Mã hóa', val: 100 }, { label: 'Audit Log', val: 96 }], notes: 'Vượt qua đợt Pentest tháng 11 với 0 lỗ hổng Critical.' },
      { title: '6. Động cơ Giao dịch & Hàng đợi Sự kiện Kafka', subtitle: 'Đảm bảo toàn vẹn dữ liệu giao dịch tài chính tuyệt đối', tag: 'GIAO DỊCH', bullets: ['Khóa chống trùng lặp Idempotency Key loại bỏ lỗi ghi kép 100%', 'Cụm Kafka 3-Broker xử lý bất đồng bộ với Dead-Letter Queue tự phục hồi', 'Đối soát tự động 100.000 dòng giao dịch dưới 90 giây mỗi đêm', 'Phát hành Webhook thông báo đối tác trong dưới 2 giây sau khi commit'], chartTitle: 'NĂNG LỰC XỬ LÝ HÀNG ĐỢI KAFKA (MSG/S)', chartBars: [{ label: 'Bình thường', val: 38 }, { label: 'Cao điểm', val: 72 }, { label: '12.12 Peak', val: 94 }, { label: 'Ngưỡng Max', val: 100 }], notes: 'Hệ thống vẫn còn dư 40% công suất dự phòng ở đỉnh 12/12.' },
      { title: '7. Kiến trúc Kho Dữ liệu (Data Lakehouse 3 Tầng)', subtitle: 'PostgreSQL CDC -> Raw Iceberg -> ClickHouse Analytics', tag: 'DỮ LIỆU BI', bullets: ['Tách biệt hoàn toàn tải truy vấn báo cáo nặng khỏi CSDL giao dịch chính', '3 tầng chuẩn hóa dữ liệu: Raw -> Cleansed -> Curated KPI', 'Kiểm tra chất lượng dữ liệu tự động cảnh báo sai lệch >0,1%', 'Truy vấn dashboard hàng chục triệu dòng phản hồi trong 1,5–3 giây'], chartTitle: 'TỐC ĐỘ TRUY VẤN BÁO CÁO 10M BẢN GHI (GIÂY)', chartBars: [{ label: 'SQL cũ', val: 100 }, { label: 'Tối ưu Index', val: 45 }, { label: 'Cache Redis', val: 16 }, { label: 'ClickHouse', val: 6 }], notes: 'Giúp bộ phận tài chính và kinh doanh xem số liệu tức thì.' },
      { title: '8. Kiến trúc Hạ tầng Cloud Kubernetes Multi-AZ', subtitle: 'Phân bố trên 03 Availability Zones — Tự động Co giãn 8–24 Nodes', tag: 'HẠ TẦNG', bullets: ['Cloud WAF & Kong API Gateway chặn DDoS & giới hạn Rate Limit', 'Cụm K8s triển khai Rolling Update không gián đoạn dịch vụ (Zero-downtime)', 'PostgreSQL 16 HA (1 Primary + 2 Replicas) failover tự động < 30 giây', 'Triển khai toàn bộ hạ tầng bằng mã nguồn (Terraform Infrastructure-as-Code)'], chartTitle: 'THỜI GIAN PHỤC HỒI DỊCH VỤ (GIÂY)', chartBars: [{ label: 'Pod Crash', val: 18 }, { label: 'Node Fail', val: 45 }, { label: 'DB Failover', val: 72 }, { label: 'Mục tiêu Max', val: 100 }], notes: 'Đảm bảo RPO <= 5 phút và RTO <= 30 phút.' },
      { title: '9. Kết quả Kiểm thử Hiệu năng (4.500 RPS Stress Test)', subtitle: 'Độ trễ p95 đạt 134ms — Tỷ lệ lỗi 5xx chỉ 0,014%', tag: 'HIỆU NĂNG', bullets: ['Baseline 1.000 RPS: Độ trễ p95 = 62ms — Thành công 100%', 'Peak 2.500 RPS: Độ trễ p95 = 98ms — Thành công 99,99%', 'Stress 4.500 RPS: Độ trễ p95 = 134ms — Thành công 99,98%', 'Soak Test liên tục 24 giờ: Không phát hiện rò rỉ bộ nhớ (Memory Leak)'], chartTitle: 'ĐỘ TRỄ API Ở CÁC MỨC TẢI (MS — P95)', chartBars: [{ label: '1k RPS', val: 31 }, { label: '2.5k RPS', val: 49 }, { label: '4.5k RPS', val: 67 }, { label: 'Trần SLA', val: 100 }], notes: 'Vượt xa mức tải đỉnh thực tế dự kiến năm 2027 (2.800 RPS).' },
      { title: '10. Hệ thống Giám sát Observability (3 Trụ cột)', subtitle: 'Metrics (Grafana) + Logs (Loki) + Distributed Tracing (Tempo)', tag: 'GIÁM SÁT', bullets: ['Theo dõi thời gian thực hơn 180 chỉ số hạ tầng và kinh doanh', 'Truy vết TraceID xuyên suốt từ trình duyệt đến câu lệnh SQL chậm', 'Cảnh báo tự động về PagerDuty/Telegram trong vòng 60 giây', 'Giảm thời gian xử lý sự cố trung bình (MTTR) từ 24p xuống còn 11p'], chartTitle: 'CẢI THIỆN THỜI GIAN XỬ LÝ SỰ CỐ MTTR (PHÚT)', chartBars: [{ label: 'Q1', val: 100 }, { label: 'Q2', val: 82 }, { label: 'Q3', val: 64 }, { label: 'Q4', val: 32 }], notes: 'Runbook tự động xử lý 70% cảnh báo thông thường.' },
      { title: '11. Thống kê Vận hành Quý IV/2026 (148,2 Triệu Giao dịch)', subtitle: 'Uptime đạt 99,98% — Vượt cam kết SLA toàn hệ thống', tag: 'VẬN HÀNH Q4', bullets: ['Lưu lượng tăng +31% trong 02 đợt Mega Sale 11/11 và 12/12', '0 sự cố mất dữ liệu hoặc gián đoạn hệ thống thanh toán chính', 'Xử lý triệt để 03 sự cố mức độ nhẹ trong thời gian trung bình 11 phút', 'Tỷ lệ Cache Hit trên Redis đạt 94,2% giúp bảo vệ Database chính'], chartTitle: 'CHỈ SỐ UPTIME THỰC TẾ Q1–Q4/2026 (%)', chartBars: [{ label: 'Q1 (99.94)', val: 86 }, { label: 'Q2 (99.95)', val: 90 }, { label: 'Q3 (99.96)', val: 94 }, { label: 'Q4 (99.98)', val: 100 }], notes: 'Ổn định cao nhất từ khi vận hành nền tảng đến nay.' },
      { title: '12. Tối ưu Chi phí Hạ tầng Cloud (FinOps 2026)', subtitle: 'Tiết kiệm 18,5% chi phí Cloud trên mỗi 10.000 giao dịch', tag: 'FINOPS', bullets: ['Tự động thu hẹp Node Compute ngoài giờ hành chính (tiết kiệm 22%)', 'Mua gói Reserved Instances 1 năm cho cụm Database (tiết kiệm 31%)', 'Chuyển dữ liệu log >90 ngày sang tầng lưu trữ lạnh S3 Glacier', 'Tối ưu 14 câu truy vấn SQL nặng giảm tải CPU PostgreSQL còn 34%'], chartTitle: 'CHI PHÍ CLOUD / 10.000 GIAO DỊCH (CHỈ SỐ)', chartBars: [{ label: 'Q1', val: 100 }, { label: 'Q2', val: 92 }, { label: 'Q3', val: 86 }, { label: 'Q4', val: 81 }], notes: 'Tiết kiệm hơn 680 triệu đồng ngân sách hạ tầng trong năm.' },
      { title: '13. Báo cáo Kiểm thử Bảo mật (Pentest & CVE Management)', subtitle: '0 Lỗ hổng Nghiêm trọng — Tuân thủ OWASP & ISO 27001', tag: 'PENTEST', bullets: ['Quét SAST/DAST tự động trên mọi Pull Request trong GitHub CI/CD', 'Kiểm thử xâm nhập độc lập 142 API Endpoints trong tháng 11/2026', '02 điểm cần gia cố mức trung bình đã hoàn tất vá lỗi trong 72h', 'Cam kết thời gian vá lỗ hổng bảo mật High/Critical tối đa 48 giờ'], chartTitle: 'THỜI GIAN XỬ LÝ BẢN VÁ BẢO MẬT (GIỜ)', chartBars: [{ label: 'Critical', val: 24 }, { label: 'High', val: 42 }, { label: 'Medium', val: 72 }, { label: 'Low', val: 96 }], notes: 'Sẵn sàng đánh giá tái cấp chứng chỉ ISO 27001 trong Q1/2027.' },
      { title: '14. Kế hoạch Kiểm thử Chấp nhận Người dùng (320 Ca UAT)', subtitle: 'Thực hiện từ 18/12/2026 đến 18/01/2027 trên Staging dữ liệu thật', tag: 'UAT PLAN', bullets: ['Đợt 1 (64 ca): Xác thực SSO, phân quyền đa chi nhánh & Audit Log', 'Đợt 2 (142 ca): Nghiệp vụ giao dịch, đối soát 3 chiều & hoàn tiền', 'Đợt 3 (78 ca): Báo cáo Data Warehouse, xuất file lớn & Open API', 'Đợt 4 (36 ca): Diễn tập cắt chuyển dữ liệu (Cut-over) & Rollback'], chartTitle: 'TIẾN ĐỘ CHUẨN BỊ KỊCH BẢN UAT (%)', chartBars: [{ label: 'Đợt 1', val: 100 }, { label: 'Đợt 2', val: 96 }, { label: 'Đợt 3', val: 92 }, { label: 'Đợt 4', val: 88 }], notes: 'Có đại diện 04 khối nghiệp vụ trực tiếp ký biên bản nghiệm thu.' },
      { title: '15. Chiến lược Phát hành Cuốn chiếu (Canary Release Q1/2027)', subtitle: '10% Nội bộ -> 40% Đối tác Pilot -> 100% Toàn hệ thống', tag: 'GO-LIVE', bullets: ['Tuần 1 (20/01): Mở 10% lưu lượng cho người dùng nội bộ & 5 đối tác', 'Tuần 2 (27/01): Mở rộng 40% lưu lượng, giám sát chỉ số p95 & 5xx', 'Tuần 3 (03/02): Chuyển đổi 100% lưu lượng chính thức lên v3.0', 'Sẵn sàng cơ chế tự động Rollback về v2.5 trong < 03 phút'], chartTitle: 'LỘ TRÌNH CHUYỂN LƯU LƯỢNG CANARY (%)', chartBars: [{ label: 'Trước GL', val: 0 }, { label: 'Tuần 1', val: 10 }, { label: 'Tuần 2', val: 40 }, { label: 'Tuần 3', val: 100 }], notes: 'Loại bỏ hoàn toàn rủi ro "Big Bang Deployment".' },
      { title: '16. Quản trị Nợ kỹ thuật (Tech Debt) & Đào tạo Vận hành', subtitle: 'Dành 15% năng lực Sprint cho tối ưu mã nguồn & tài liệu hóa', tag: 'CHẤT LƯỢNG MÃ', bullets: ['Độ phủ kiểm thử tự động Unit & Integration Test đạt 84,5%', '100% API mới có tài liệu OpenAPI 3.1 và bộ sưu tập Postman kèm theo', 'Tổ chức 04 buổi đào tạo giao diện v3.0 cho đội vận hành & CSKH', 'Hoàn thiện bộ Runbook xử lý sự cố cho 25 tình huống phổ biến'], chartTitle: 'ĐỘ PHỦ KIỂM THỬ TỰ ĐỘNG CODE (%)', chartBars: [{ label: 'Auth', val: 92 }, { label: 'Order', val: 88 }, { label: 'Payment', val: 94 }, { label: 'BI/API', val: 76 }], notes: 'Giữ tốc độ phát triển tính năng ổn định dài hạn.' },
      { title: '17. Định hướng Công nghệ & AI Automation Năm 2027', subtitle: 'Tích hợp Trợ lý truy vấn Dữ liệu & Phát hiện Giao dịch Bất thường', tag: 'ROADMAP 2027', bullets: ['Q1/2027: Go-Live Core-Biz v3.0 & Đạt tái chứng nhận ISO 27001', 'Q2/2027: Triển khai mô hình ML phát hiện bất thường giao dịch theo giờ', 'Q3/2027: Ra mắt tính năng hỏi đáp dữ liệu BI bằng tiếng Việt tự nhiên', 'Q4/2027: Mở rộng cổng Self-service API Portal cho 200+ đối tác'], chartTitle: 'ƯU TIÊN ĐẦU TƯ R&D NĂM 2027 (%)', chartBars: [{ label: 'Core v3', val: 100 }, { label: 'AI Anomaly', val: 78 }, { label: 'Data BI', val: 84 }, { label: 'Self-API', val: 65 }], notes: 'Bám sát nhu cầu tự động hóa của khối tài chính và kinh doanh.' },
      { title: '18. Tổng kết & Đề xuất Phê duyệt Go-Live', subtitle: 'Kiến trúc Vững chắc — Dữ liệu Chính xác — Bảo mật Tuyệt đối', tag: 'TỔNG KẾT', bullets: ['Xin phê duyệt đóng băng đặc tả SRS v3.0 và khởi động UAT từ 18/12', 'Phê duyệt lịch triển khai Canary Go-Live từ ngày 20/01/2027', 'Phê duyệt ngân sách FinOps Cloud năm 2027 (giảm 15% đơn giá/GD)', 'Liên hệ Engineering Desk: arch@techviet.vn • War Room: #core-v3'], chartTitle: 'MỨC ĐỘ SẴN SÀNG PHÁT HÀNH v3.0 (%)', chartBars: [{ label: 'Code/API', val: 99 }, { label: 'Hạ tầng', val: 100 }, { label: 'Bảo mật', val: 98 }, { label: 'Tài liệu', val: 97 }], notes: 'Cảm ơn Ban Lãnh đạo và các Khối nghiệp vụ đã phối hợp.' }
    ],
    forms: {
      title: 'Biểu mẫu Nghiệm thu Kiểm thử UAT (v3.0) & Tiếp nhận Yêu cầu Hệ thống IT',
      description: 'Dành cho Người dùng nghiệm thu UAT các phòng ban ghi nhận kết quả chạy thử từng kịch bản, báo cáo lỗi giao diện/dữ liệu hoặc đề xuất quyền truy cập hệ thống Core-Biz v3.0.',
      responseCount: 148,
      mediaCaption: 'Hình minh họa: Quy trình Kiểm thử UAT 4 Đợt & Xử lý Lỗi trước khi Go-Live v3.0',
      flowTitle: 'QUY TRÌNH BÁO CÁO LỖI UAT & TRIỂN KHAI VÁ LỖI PRODUCTION',
      flowSteps: [
        { title: '1. Chạy Test UAT', sub: 'Theo 320 kịch bản chuẩn' },
        { title: '2. Ghi nhận Bug', sub: 'Kèm ảnh & TraceID lỗi' },
        { title: '3. Dev Fix & CI', sub: 'Sửa lỗi & Test tự động' },
        { title: '4. Re-test & Ký', sub: 'Xác nhận Đạt để Go-Live' }
      ],
      pieLabels: ['Đạt 100% kịch bản (66,2%)', 'Đạt nhưng cần chỉnh UI nhẹ (21,6%)', 'Có lỗi nghiệp vụ cần sửa (8,8%)', 'Đang chờ cấp quyền test (3,4%)'],
      barLabels: ['Tốc độ tải báo cáo BI nhanh', 'Giao diện đối soát trực quan hơn', 'Cần thêm nút xuất Excel theo lọc', 'Tối ưu thông báo lỗi dễ hiểu'],
      sections: [
        {
          title: 'Phần 1/4: Thông tin Người kiểm thử & Phân hệ UAT',
          desc: 'Ghi nhận thông tin phân hệ nghiệp vụ đang được đánh giá trên môi trường Staging.',
          questions: [
            { type: 'radio', title: 'Câu 1. Anh/Chị đang đại diện phòng ban nào tham gia nghiệm thu UAT?', required: true, options: ['Phòng Tài chính – Kế toán (Đối soát & Sổ cái)', 'Khối Kinh doanh & CSKH (Đơn hàng & CRM)', 'Phòng Vận hành & Kho (Tồn kho & API đối tác)', 'Ban Quản trị & Kiểm soát Nội bộ (Báo cáo BI)'] },
            { type: 'media', title: 'Câu 2. Đánh giá của Anh/Chị về quy trình phối hợp ghi nhận và phản hồi lỗi UAT của đội Kỹ thuật', required: true, options: ['Rất nhanh chóng, lỗi được xử lý trong ngày', 'Tốt, tài liệu hướng dẫn kiểm thử khá đầy đủ', 'Cần hiển thị rõ hơn mã lỗi để dễ mô tả lại'] },
            { type: 'checkbox', title: 'Câu 3. Những phân hệ nào Anh/Chị đã thực hiện kiểm thử xong trong tuần này?', options: ['MOD-01: Đăng nhập SSO & Phân quyền chi nhánh', 'MOD-02: Tạo đơn hàng & Khấu trừ thanh toán', 'MOD-03: Đồng bộ trạng thái API / Webhook đối tác', 'MOD-04: Xem Dashboard & Xuất báo cáo Excel BI', 'MOD-05: Quy trình đối soát tự động cuối ngày'] }
          ]
        },
        {
          title: 'Phần 2/4: Đánh giá Hiệu năng, Giao diện & Độ chính xác Dữ liệu',
          desc: 'Đo lường trải nghiệm thực tế của người dùng cuối trước khi chốt Go-Live.',
          questions: [
            { type: 'scale', title: 'Câu 4. Mức độ hài lòng về tốc độ phản hồi (tải trang, lọc dữ liệu, xuất báo cáo) của bản v3.0?', lowLabel: '1 — Rất chậm', highLabel: '5 — Cực kỳ mượt mà', required: true },
            { type: 'scale', title: 'Câu 5. Độ chính xác của số liệu tính toán, cộng tổng và báo cáo BI so với nghiệp vụ thực tế?', lowLabel: '1 — Còn sai lệch', highLabel: '5 — Chính xác 100%', required: true },
            { type: 'grid', title: 'Câu 6. Đánh giá chi tiết từng khía cạnh trải nghiệm hệ thống mới', rows: ['Bố cục giao diện dễ tìm tính năng cần dùng', 'Thông báo lỗi dễ hiểu khi nhập thiếu dữ liệu', 'Tốc độ xuất file báo cáo Excel quy mô lớn', 'Sự ổn định khi nhiều người truy cập cùng lúc'], cols: ['Chưa đạt', 'Bình thường', 'Tốt', 'Rất tốt'], required: true },
            { type: 'radio', title: 'Câu 7. Trình duyệt và thiết bị Anh/Chị sử dụng khi chạy thử nghiệm UAT?', options: ['Google Chrome / Edge trên Windows PC', 'Safari / Chrome trên macOS', 'Trình duyệt trên Tablet / Điện thoại di động'] }
          ]
        },
        {
          title: 'Phần 3/4: Ghi nhận Lỗi phát sinh (Bug Report) & Bảo mật Truy cập',
          desc: 'Cung cấp thông tin chi tiết nếu phát hiện lỗi để kỹ sư tái hiện và xử lý nhanh.',
          questions: [
            { type: 'radio', title: 'Câu 8. Tổng kết kết quả chạy các ca kiểm thử (Test Cases) được giao đến thời điểm hiện tại?', options: ['100% kịch bản đều Đạt (Pass) — Đủ điều kiện Go-Live', 'Đạt trên 90%, chỉ còn một vài lỗi hiển thị nhỏ', 'Phát hiện lỗi nghiệp vụ quan trọng cần khắc phục trước Go-Live'] },
            { type: 'grid', title: 'Câu 9. Đánh giá mức độ thuận tiện của các cơ chế bảo mật mới', rows: ['Đăng nhập một lần (SSO) chuyển giữa các phân hệ', 'Xác thực 2 lớp MFA/OTP khi duyệt lệnh lớn', 'Tự động đăng xuất khi không thao tác quá 30 phút'], cols: ['Gây bất tiện', 'Chấp nhận được', 'Thuận tiện', 'Rất yên tâm'] },
            { type: 'checkbox', title: 'Câu 10. Bộ phận Anh/Chị cần tài liệu hỗ trợ nào trước ngày Go-Live chính thức 20/01/2027?', options: ['Video hướng dẫn ngắn 3 phút theo từng chức năng', 'Sổ tay PDF quy trình thao tác chuẩn (SOP)', 'Buổi đào tạo trực tuyến hỏi đáp cùng BA/QA', 'Kênh hỗ trợ trực tiếp ngay trong tuần đầu Go-Live'] }
          ]
        },
        {
          title: 'Phần 4/4: Xác nhận Ký duyệt Nghiệm thu & Kiến nghị',
          desc: 'Biên bản xác nhận phục vụ tổng hợp báo cáo CTO trước phiên phát hành Canary.',
          questions: [
            { type: 'scale', title: 'Câu 11. Mức độ sẵn sàng của phòng ban Anh/Chị để chuyển đổi hoàn toàn sang phiên bản v3.0?', lowLabel: '1 — Chưa sẵn sàng', highLabel: '5 — Hoàn toàn sẵn sàng' },
            { type: 'radio', title: 'Câu 12. Anh/Chị có đồng ý ký Biên bản Nghiệm thu UAT để tiến hành Go-Live chính thức?', options: ['Đồng ý ký nghiệm thu (Đạt yêu cầu)', 'Đồng ý có điều kiện (Xử lý xong các lỗi nhỏ trước Go-Live)', 'Chưa đồng ý — Cần kiểm thử lại sau khi sửa lỗi'] },
            { type: 'checkbox', title: 'Câu 13. Kênh báo cáo sự cố nhanh nào phòng ban Anh/Chị ưu tiên dùng trong giai đoạn vận hành?', options: ['Cổng Ticket hỗ trợ nội bộ Jira/ServiceDesk', 'Nhóm Zalo/Slack trực chiến vận hành (SOC)', 'Gọi trực tiếp Hotline Kỹ thuật 24/7', 'Email báo cáo tổng hợp cuối ngày'] },
            { type: 'grid', title: 'Câu 14. Đánh giá mức độ đầy đủ của dữ liệu chuyển đổi từ hệ thống cũ sang v3.0', rows: ['Danh mục khách hàng & tài khoản người dùng', 'Số dư công nợ & lịch sử giao dịch 12 tháng', 'Quyền truy cập theo từng vai trò phòng ban'], cols: ['Thiếu dữ liệu', 'Cần đối soát thêm', 'Khớp 99%', 'Khớp 100%'] },
            { type: 'scale', title: 'Câu 15. Mức độ hài lòng về sự hỗ trợ của đội ngũ BA/QA trong suốt đợt kiểm thử UAT?', lowLabel: '1 — Chưa kịp thời', highLabel: '5 — Rất chuyên nghiệp' },
            { type: 'text', title: 'Câu 16. Mô tả chi tiết lỗi phát hiện (Mã Test Case, bước thao tác, mã lỗi nếu có)', placeholder: 'Ví dụ: TC30-042 bước 3 bị lệch cột tổng khi lọc theo tháng...' },
            { type: 'text', title: 'Câu 17. Đề xuất tính năng cải tiến bổ sung cho phiên bản v3.1 (sau Go-Live)', placeholder: 'Nhập đề xuất cải tiến quy trình hoặc phím tắt tiện ích...' },
            { type: 'text', title: 'Câu 18. Họ tên người xác nhận & Chức danh tại phòng ban', placeholder: 'Ví dụ: Nguyễn Minh Hằng — Trưởng nhóm BA...' }
          ]
        }
      ]
    },
    cad: {
      projectTitle: 'TRUNG TÂM DỮ LIỆU & PHÒNG ĐIỀU HÀNH MẠNG (DATA CENTER & SOC)',
      drawingName: 'MẶT BẰNG BỐ TRÍ TỦ RACK SERVER, HỆ THỐNG CRAC & TRUNG TÂM SOC',
      drawingCode: 'IT-DC04 / REV.03',
      designer: 'KS. HOÀNG TUẤN KIỆT',
      checker: 'KS. TRẦN QUỐC HƯNG',
      scale: '1:50',
      rooms: [
        'PHÒNG SERVER CHÍNH (HOT AISLE)', 'PHÒNG SERVER DỰ PHÒNG (COLD)', 'HỆ THỐNG LÀM MÁT CRAC', 'PHÒNG LƯU ĐIỆN UPS & ẮC QUY',
        'TRUNG TÂM GIÁM SÁT AN NINH SOC', 'PHÒNG ĐIỀU HÀNH MẠNG NOC', 'KHO THIẾT BỊ LAB & SPARE PART', 'PHÒNG HỌP SỰ CỐ WAR ROOM',
        'PHÒNG KỸ THUẬT VIỄN THÔNG ISP', 'KHU VỰC KIỂM SOÁT AN NINH', 'HÀNH LANG KỸ THUẬT SÀN NÂNG', 'LỐI THOÁT HIỂM CHỮA CHÁY KHÍ'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ TỦ RACK, MÁY CHỦ & HẠ TẦNG DATA CENTER',
      scheduleRows: [
        ['RK1', 'Tủ Rack Server 42U chuẩn APC NetShelter', '600×1200', '16', '2 nguồn PDU 32A'],
        ['CR1', 'Máy lạnh chính xác CRAC InRow 45kW', '600×1200', '04', 'Dự phòng N+1'],
        ['UP1', 'Hệ thống UPS Modular 120kVA Online', '800×1000', '02', 'Lưu điện 45 phút'],
        ['SN1', 'Sàn nâng kỹ thuật chống tĩnh điện', 'H=450mm', '220m²', 'Chịu tải 1500kg/m²'],
        ['FM2', 'Hệ thống chữa cháy khí sạch FM-200', 'Toàn khu', '01', 'Tự động 2 vùng'],
        ['SOC', 'Tường màn hình ghép Video Wall 4K', '4800×1800', '01', 'Giám sát 24/7']
      ]
    },
    ps: {
      brandBadge: 'TECHVIET CLOUD',
      tagText: 'RA MẮT NỀN TẢNG MỚI',
      promoBadge: 'CORE v3.0',
      headline: 'HẠ TẦNG DỮ LIỆU SỐ',
      subhead: 'Tốc độ 4.500 RPS • Uptime 99,98% • Chuẩn An toàn Thông tin ISO 27001',
      footerLeft: 'TechViet Engineering & Data',
      footerRight: 'www.techviet.vn',
      gradient: 'linear-gradient(145deg, #090d16 0%, #1e1b4b 52%, #0f172a 100%)',
      accentColor: '#22d3ee',
      heroTitle: 'UNIFIED DATA LAKEHOUSE v3.0',
      layers: [
        { type: 'group', name: 'Tech_Branding', expanded: true, children: [
          { id: 'logo', name: 'Logo_TechViet_Cyan', color: '#22d3ee', kind: 'shape' },
          { id: 'badge', name: 'Tag_Core_Platform_v3', color: '#6366f1', kind: 'shape' },
          { id: 'tag', name: 'Text_Release_Header', color: '#a5f3fc', kind: 'text' }
        ]},
        { type: 'group', name: 'UI_Typography', expanded: true, children: [
          { id: 'text', name: 'Headline_HaTangDuLieu', color: '#f8fafc', kind: 'text' },
          { id: 'sub', name: 'Subhead_SLA_Metrics', color: '#67e8f9', kind: 'text' },
          { id: 'foot', name: 'Footer_Domain_Link', color: '#94a3b8', kind: 'text' }
        ]},
        { type: 'group', name: 'Dashboard_Mockup_UI', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#0891b2,#6366f1)', isVideoLayer: true },
          { id: 'mockup', name: 'Glass_UI_Frame_Mockup', color: '#312e81', kind: 'shape' },
          { id: 'nodes', name: 'Cloud_Node_Connectors', color: '#22d3ee', kind: 'shape' },
          { id: 'glow', name: 'Cyber_Cyan_Ambient', color: '#06b6d4', kind: 'shape' }
        ]},
        { type: 'group', name: 'Dark_Matrix_BG', expanded: true, children: [
          { id: 'shapes', name: 'Circuit_Grid_Vector', color: '#38bdf8', kind: 'shape' },
          { id: 'scan', name: 'Subtle_Glow_Mesh', color: '#4f46e5', kind: 'shape' },
          { id: 'vignette', name: 'Edge_Dark_Mask', color: '#020617', kind: 'shape' },
          { id: 'bg', name: 'Background_Deep_Indigo', color: 'linear-gradient(135deg,#090d16,#1e1b4b)', kind: 'bg' }
        ]}
      ]
    }
  });
})(window);
