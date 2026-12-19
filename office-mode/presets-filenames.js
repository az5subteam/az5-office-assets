(function (global) {
  'use strict';

  var APPS = [
    {
      id: 'excel',
      name: 'Microsoft Excel',
      shortName: 'Excel',
      windowSuffix: ' - Excel',
      accent: '#217346',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'X',
      defaultOverlay: 'normal',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="5" fill="#185c37"/><rect x="11" y="4" width="17" height="24" rx="2" fill="#21a366"/><rect x="11" y="10" width="17" height="6" fill="#107c41"/><rect x="11" y="16" width="17" height="6" fill="#185c37"/><rect x="2" y="8" width="16" height="16" rx="3" fill="#107c41"/><path d="M6.3 11.2h2.4l1.5 3.1 1.6-3.1h2.3l-2.6 4.8 2.7 4.8h-2.4l-1.7-3.3-1.7 3.3H6l2.8-4.8z" fill="#fff"/></svg>',
      filenames: [
        'Bao_cao_tai_chinh_Q4_2026.xlsx',
        'Bang_cham_cong_T12_2026.xlsx',
        'Du_toan_chi_phi_du_an_v3.xlsx',
        'Ke_hoach_doanh_thu_2027.xlsx',
        'Bang_luong_nhan_su_T12_2026.xlsx',
        'Tong_hop_cong_no_phai_thu_Q4.xlsx',
        'Theo_doi_KPI_phong_kinh_doanh.xlsx',
        'Bao_cao_ton_kho_cuoi_ky_2026.xlsx',
        'Phan_tich_hieu_qua_chien_dich_MKT.xlsx',
        'Danh_sach_nha_cung_cap_2026_final.xlsx'
      ]
    },
    {
      id: 'misa',
      name: 'MISA AMIS Kế toán',
      shortName: 'MISA',
      windowSuffix: ' - MISA AMIS Kế toán',
      accent: '#0068b7',
      bgColor: '#f4f5f8',
      isDark: false,
      badge: 'M',
      defaultOverlay: 'normal',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#0068b7"/><path d="M6 22V10h3.6l4.4 6.8L18.4 10H22v12h-3.4v-6.7l-3.6 5.4h-2l-3.6-5.4V22H6z" fill="#fff"/><circle cx="25" cy="9" r="3" fill="#2ca01c"/></svg>',
      filenames: [
        'So_chi_tiet_tai_khoan_111_2026',
        'Bang_can_doi_phat_sinh_Q4_2026',
        'To_khai_thue_GTGT_T12_2026',
        'Bao_cao_luu_chuyen_tien_te_2026',
        'So_cai_tai_khoan_511_Doanh_thu',
        'Bang_ke_hoa_don_dau_vao_T12',
        'Tong_hop_cong_no_khach_hang_131',
        'Phieu_chi_tam_ung_cong_tac_phi',
        'Bao_cao_ket_qua_hoat_dong_KD_Q4',
        'So_theo_doi_TSCD_khau_hao_2026'
      ]
    },
    {
      id: 'autocad',
      name: 'AutoCAD 2024',
      shortName: 'AutoCAD',
      windowSuffix: ' - Autodesk AutoCAD 2024',
      accent: '#d92626',
      bgColor: '#212830',
      isDark: true,
      badge: 'A',
      defaultOverlay: 'blueprint',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="4" fill="#991b1b"/><path d="M4 2h14l8 28h-6l-1.8-6H11l-1.8 6H3.8L10.5 6.5z" fill="#dc2626"/><path d="M14.2 6h3.6l6.7 22h-4.4l-1.4-5h-5.4l-1.4 5H7.5L14.2 6zm-.1 13h3.8L16 12.2 14.1 19z" fill="#fff"/></svg>',
      filenames: [
        'Mat_bang_kien_truc_tang_1_v2.dwg',
        'Ban_ve_ket_cau_mong_M1.dwg',
        'Mat_cat_doc_truc_A_D_rev04.dwg',
        'He_thong_cap_thoat_nuoc_T2.dwg',
        'Bo_tri_den_chieu_sang_van_phong.dwg',
        'Chi_tiet_cau_thang_bo_CT01.dwg',
        'Tong_mat_bang_quy_hoach_1_500.dwg',
        'Ban_ve_hoan_cong_ME_tang_ham.dwg',
        'Mat_dung_chinh_truc_1_8_final.dwg',
        'Chi_tiet_vach_kinh_mat_dung.dwg'
      ]
    },
    {
      id: 'photoshop',
      name: 'Adobe Photoshop',
      shortName: 'Photoshop',
      windowSuffix: ' @ 66.7% (RGB/8) - Adobe Photoshop',
      accent: '#31a8ff',
      bgColor: '#282828',
      isDark: true,
      badge: 'Ps',
      defaultOverlay: 'normal',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#001e36" stroke="#31a8ff" stroke-width="1.5"/><text x="16" y="21" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="14" fill="#31a8ff">Ps</text></svg>',
      filenames: [
        'Banner_tet_2027_final_v4.psd',
        'Key_visual_campaign_T12.psd',
        'Standee_su_kien_tong_ket_nam.psd',
        'Poster_tuyen_dung_Q1_2027.psd',
        'Social_post_flash_sale_1212.psd',
        'Backdrop_Year_End_Party_2026.psd',
        'Brochure_gioi_thieu_san_pham_v2.psd',
        'Avatar_Cover_Fanpage_Tet.psd',
        'Retouch_anh_san_pham_studio_08.psd',
        'Mockup_bao_bi_hop_qua_2027.psd'
      ]
    },
    {
      id: 'word',
      name: 'Microsoft Word',
      shortName: 'Word',
      windowSuffix: ' - Word',
      accent: '#2b579a',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'W',
      defaultOverlay: 'grayscale',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="9" y="4" width="20" height="24" rx="2" fill="#2b579a"/><rect x="9" y="10" width="20" height="6" fill="#41a5ee"/><rect x="9" y="16" width="20" height="6" fill="#2b7cd3"/><rect x="2" y="8" width="16" height="16" rx="3" fill="#185abd"/><path d="M5 11.5h2.1l1.2 5.9 1.4-5.9h1.8l1.4 5.9 1.2-5.9h2l-2.2 9h-1.9l-1.5-6.1L9.1 20.5H7.2z" fill="#fff"/></svg>',
      filenames: [
        'Hop_dong_cung_cap_dich_vu_2026.docx',
        'Bien_ban_hop_giao_ban_tuan_50.docx',
        'To_trinh_phe_duyet_ngan_sach_Q1.docx',
        'Bao_cao_tong_ket_hoat_dong_2026.docx',
        'Quy_trinh_van_hanh_noi_bo_v2.docx',
        'De_xuat_ke_hoach_truyen_thong.docx',
        'Cong_van_thong_bao_nghi_le_2027.docx',
        'Bien_ban_nghiem_thu_ban_giao.docx',
        'Mo_ta_cong_viec_chuyen_vien_KD.docx',
        'Phu_luc_hop_dong_lao_dong_02.docx'
      ]
    },
    {
      id: 'powerpoint',
      name: 'Microsoft PowerPoint',
      shortName: 'PowerPoint',
      windowSuffix: ' - PowerPoint',
      accent: '#b7472a',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'P',
      defaultOverlay: 'normal',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="19" cy="16" r="11" fill="#d24726"/><path d="M19 5a11 11 0 0 1 11 11H19z" fill="#ff8f6b"/><rect x="2" y="8" width="16" height="16" rx="3" fill="#c43e1c"/><path d="M6.5 11.5h3.7c2 0 3.3 1.1 3.3 2.9 0 1.9-1.3 3-3.4 3H8.6v3.1H6.5v-9zm2.1 4.2h1.3c.9 0 1.5-.4 1.5-1.3s-.6-1.2-1.5-1.2H8.6v2.5z" fill="#fff"/></svg>',
      filenames: [
        'Trinh_bay_ket_qua_kinh_doanh_Q4.pptx',
        'Ke_hoach_chien_luoc_2027_v2.pptx',
        'Dao_tao_hoi_nhap_nhan_su_moi.pptx',
        'Pitching_du_an_chuyen_doi_so.pptx',
        'Bao_cao_tien_do_du_an_T12.pptx',
        'Tong_ket_chi_so_Marketing_2026.pptx',
        'Gioi_thieu_nang_luc_cong_ty.pptx',
        'Review_OKR_quy_4_phong_SP.pptx',
        'De_xuat_cai_tien_quy_trinh_CSKH.pptx',
        'Hoi_nghi_khach_hang_cuoi_nam.pptx'
      ]
    },
    {
      id: 'canva',
      name: 'Canva',
      shortName: 'Canva',
      windowSuffix: ' - Canva',
      accent: '#00c4cc',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'C',
      defaultOverlay: 'checker',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00c4cc"/><stop offset="100%" stop-color="#7d2ae8"/></linearGradient></defs><circle cx="16" cy="16" r="14" fill="url(#cg)"/><text x="16" y="21" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-style="italic" font-size="16" fill="#fff">C</text></svg>',
      filenames: [
        'Slide_gioi_thieu_san_pham_moi',
        'Thiep_chuc_mung_nam_moi_2027',
        'Infographic_bao_cao_nam_2026',
        'Banner_Facebook_uu_dai_T12',
        'Menu_su_kien_Year_End_Party',
        'Poster_noi_bo_tuyen_truyen_5S',
        'Newsletter_ban_tin_cong_ty_T12',
        'Thumbnail_video_dao_tao_NV',
        'Catalogue_bo_suu_tap_xuan_2027',
        'Voucher_tri_an_khach_hang_VIP'
      ]
    },
    {
      id: 'gdocs',
      name: 'Google Docs',
      shortName: 'Google Docs',
      windowSuffix: ' - Google Tài liệu',
      accent: '#4285f4',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'D',
      defaultOverlay: 'grayscale',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M7 3h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#4285f4"/><path d="M19 3l7 7h-7z" fill="#a1c2fa"/><path d="M9 14h14v2H9zm0 4h14v2H9zm0 4h10v2H9z" fill="#fff"/></svg>',
      filenames: [
        'Ghi_chu_cuoc_hop_khach_hang_T12',
        'Tai_lieu_yeu_cau_tinh_nang_PRD_v3',
        'Ke_hoach_noi_dung_Content_Q1_2027',
        'Kich_ban_tu_van_khach_hang_B2B',
        'Checklist_trien_khai_du_an_moi',
        'Huong_dan_su_dung_he_thong_CRM',
        'Tong_hop_y_kien_phan_hoi_nguoi_dung',
        'Ban_thao_thong_cao_bao_chi_2026',
        'De_cuong_dao_tao_ky_nang_mem',
        'Bao_cao_tuan_nhom_san_pham_W50'
      ]
    },
    {
      id: 'gsheets',
      name: 'Google Sheets',
      shortName: 'Google Sheets',
      windowSuffix: ' - Google Trang tính',
      accent: '#0f9d58',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'S',
      defaultOverlay: 'grid',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M7 3h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#0f9d58"/><path d="M19 3l7 7h-7z" fill="#87ceac"/><path d="M9 13h14v11H9V13zm2 2v3h4v-3h-4zm6 0v3h4v-3h-4zm-6 5v2h4v-2h-4zm6 0v2h4v-2h-4z" fill="#fff"/></svg>',
      filenames: [
        'Theo_doi_tien_do_task_Team_T12',
        'Data_khach_hang_tiem_nang_Q4',
        'Lich_truc_CSKH_thang_12_2026',
        'Ngan_sach_quang_cao_FB_GG_T12',
        'Bang_tong_hop_don_hang_online',
        'Danh_muc_thiet_bi_van_phong_IT',
        'Ke_hoach_tuyen_dung_nhan_su_2027',
        'So_sanh_bao_gia_nha_thau_v2',
        'Thong_ke_luot_truy_cap_website',
        'Lich_dang_bai_Social_Media_T12'
      ]
    },
    {
      id: 'gforms',
      name: 'Google Forms',
      shortName: 'Google Forms',
      windowSuffix: ' - Google Biểu mẫu',
      accent: '#673ab7',
      bgColor: '#ffffff',
      isDark: false,
      badge: 'F',
      defaultOverlay: 'normal',
      phase: 1,
      iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M7 3h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#673ab7"/><path d="M19 3l7 7h-7z" fill="#b39ddb"/><circle cx="10.5" cy="15" r="1.3" fill="#fff"/><rect x="13.5" y="14" width="9.5" height="2" fill="#fff"/><circle cx="10.5" cy="19" r="1.3" fill="#fff"/><rect x="13.5" y="18" width="9.5" height="2" fill="#fff"/><circle cx="10.5" cy="23" r="1.3" fill="#fff"/><rect x="13.5" y="22" width="9.5" height="2" fill="#fff"/></svg>',
      filenames: [
        'Khao_sat_muc_do_hai_long_nhan_vien_2026',
        'Dang_ky_tham_gia_Year_End_Party_2026',
        'Phieu_danh_gia_chat_luong_dich_vu',
        'Dang_ky_suat_an_trua_tuan_51',
        'Thu_thap_thong_tin_khach_hang_su_kien',
        'Khao_sat_nhu_cau_dao_tao_Q1_2027',
        'Bieu_mau_de_xuat_mua_sam_VPP',
        'Dang_ky_lich_nghi_phep_Tet_2027',
        'Phieu_gop_y_cai_tien_moi_truong_lam_viec',
        'Bai_kiem_tra_kien_thuc_san_pham_T12'
      ]
    }
  ];

  /* Crisp 16x16 vector icon paths (NO emojis, NO Unicode icon replacements) */
  var ICONS = {
    // Core UI
    settings: '<circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.8v1.5M8 12.7v1.5M2.6 4.9l1.3.75M12.1 10.35l1.3.75M2.6 11.1l1.3-.75M12.1 5.65l1.3-.75" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="8" r="4.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.4 2.4"/>',
    switchApp: '<path d="M3 5.5h9.5l-2.2-2.2M13 10.5H3.5l2.2 2.2" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>',
    drawBox: '<rect x="2.2" y="2.2" width="11.6" height="11.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="2.5 1.8"/><path d="M8 5.2v5.6M5.2 8h5.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    snap: '<path d="M4.5 3.5v4.5a3.5 3.5 0 0 0 7 0V3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M3.5 5.2h2M10.5 5.2h2" stroke="currentColor" stroke-width="1.4"/>',
    trash: '<path d="M3 4.2h10M6.2 4.2V2.8h3.6v1.4M5 4.2l.6 9h4.8l.6-9M7 6.5v4.8M9 6.5v4.8" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    hide: '<path d="M3 8h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    eye: '<path d="M1.5 8s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4-6.5-4-6.5-4z" fill="none" stroke="currentColor" stroke-width="1.25"/><circle cx="8" cy="8" r="1.8" fill="currentColor"/>',
    eyeOff: '<path d="M2 2l12 12M4.2 5.2C2.6 6.4 1.5 8 1.5 8s2.5 4 6.5 4c1.3 0 2.4-.3 3.4-.8M11.6 10.6C13.3 9.4 14.5 8 14.5 8S12 4 8 4c-.7 0-1.4.1-2 .3" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
    dice: '<rect x="2.5" y="2.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.25"/><circle cx="5.5" cy="5.5" r="0.9" fill="currentColor"/><circle cx="10.5" cy="5.5" r="0.9" fill="currentColor"/><circle cx="8" cy="8" r="0.9" fill="currentColor"/><circle cx="5.5" cy="10.5" r="0.9" fill="currentColor"/><circle cx="10.5" cy="10.5" r="0.9" fill="currentColor"/>',
    restore: '<path d="M3.5 7.5A4.7 4.7 0 1 1 5 11.2M3.5 4v3.5H7" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>',
    plus: '<path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    minus: '<path d="M3.5 8h9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    chevronDown: '<path d="M4.2 6.2L8 10l3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronRight: '<path d="M6.2 4.2L10 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronLeft: '<path d="M9.8 4.2L6 8l3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    folder: '<path d="M2 4.2h4.4l1.3 1.5H14v7.1H2V4.2z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>',
    folderOpen: '<path d="M2 4.2h4.2l1.2 1.4H13.5v2H3.5L2 12.8V4.2zm1.5 3.4h10.5l-1.4 5.2H2.2l1.3-5.2z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    briefcase: '<rect x="2.2" y="5" width="11.6" height="8.2" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.25"/><path d="M5.6 5V3.4h4.8V5M2.2 8.4h11.6" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    search: '<circle cx="6.8" cy="6.8" r="4.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10 10l3.6 3.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    check: '<path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>',
    maximize: '<rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    dotsVert: '<circle cx="8" cy="3.5" r="1.1" fill="currentColor"/><circle cx="8" cy="8" r="1.1" fill="currentColor"/><circle cx="8" cy="12.5" r="1.1" fill="currentColor"/>',

    // Microsoft Office Fluent
    save: '<path d="M3 2.5h8.2L13.5 4.8V13.5H3V2.5z" fill="none" stroke="currentColor" stroke-width="1.25"/><rect x="5" y="2.5" width="5" height="3.2" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="5" y="8.5" width="6" height="5" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    undo: '<path d="M4.5 6.5H10a3.2 3.2 0 1 1 0 6.4H7M4.5 6.5L7 4M4.5 6.5L7 9" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
    redo: '<path d="M11.5 6.5H6a3.2 3.2 0 1 0 0 6.4h3M11.5 6.5L9 4M11.5 6.5L9 9" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
    paste: '<rect x="3.5" y="3.5" width="7.5" height="9.5" rx="1" fill="#e5b869" stroke="#926b26" stroke-width="1"/><rect x="5.5" y="2" width="3.5" height="2" rx="0.5" fill="#9ca3af"/><rect x="7" y="6.2" width="6" height="7.5" rx="0.6" fill="#ffffff" stroke="#475569" stroke-width="1"/><path d="M8.4 8.5h3.2M8.4 10.5h3.2" stroke="#64748b" stroke-width="0.9"/>',
    cut: '<circle cx="4.5" cy="11.8" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="11.5" cy="11.8" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.6 10.4L11 2.8M10.4 10.4L5 2.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    copy: '<rect x="3" y="2.5" width="6.5" height="8" rx="0.7" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="6.5" y="5.5" width="6.5" height="8" rx="0.7" fill="#ffffff" stroke="currentColor" stroke-width="1.2"/>',
    formatPainter: '<path d="M3.5 3h8v3h-8z" fill="#eab308" stroke="#713f12" stroke-width="0.9"/><path d="M11.5 4.5h1.5v3.2L8 8.8v4.2" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    fontGrow: '<path d="M3.5 12.5L6.2 4.5l2.7 8M4.3 10h3.8" fill="none" stroke="currentColor" stroke-width="1.25"/><path d="M11.5 6.5l1.5-2 1.5 2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    fontShrink: '<path d="M3.5 12.5L6.2 4.5l2.7 8M4.3 10h3.8" fill="none" stroke="currentColor" stroke-width="1.25"/><path d="M11.5 4.5l1.5 2 1.5-2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    borders: '<rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="0.9" stroke-dasharray="1.5 1"/>',
    fillColor: '<path d="M4 7.5L8.2 3.3l4.2 4.2-4.2 4.2z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M13 9.5c0 1.2.9 2 0 2s0-.8 0-2z" fill="#eab308"/><rect x="2.5" y="13" width="11" height="2" fill="#facc15"/>',
    fontColor: '<path d="M5 11L8 3.2 11 11M6 8.6h4" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="12.6" width="11" height="2" fill="#dc2626"/>',
    alignTop: '<path d="M2.5 3h11M4 6h8M4 9h5" stroke="currentColor" stroke-width="1.2"/>',
    alignMid: '<path d="M2.5 5h11M4 8h8M2.5 11h11" stroke="currentColor" stroke-width="1.2"/>',
    alignBot: '<path d="M4 7h5M4 10h8M2.5 13h11" stroke="currentColor" stroke-width="1.2"/>',
    alignLeft: '<path d="M2.5 3.5h11M2.5 6.5h7M2.5 9.5h11M2.5 12.5h7" stroke="currentColor" stroke-width="1.2"/>',
    alignCenter: '<path d="M2.5 3.5h11M4.5 6.5h7M2.5 9.5h11M4.5 12.5h7" stroke="currentColor" stroke-width="1.2"/>',
    alignRight: '<path d="M2.5 3.5h11M6.5 6.5h7M2.5 9.5h11M6.5 12.5h7" stroke="currentColor" stroke-width="1.2"/>',
    wrapText: '<path d="M2.5 4h11M2.5 8h9a2 2 0 1 1 0 4H9m1.2-1.4L8.6 12l1.6 1.4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    mergeCenter: '<rect x="2.5" y="3.5" width="11" height="9" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M3.5 8h3M12.5 8h-3M5.5 6.6L6.8 8 5.5 9.4M10.5 6.6L9.2 8l1.3 1.4" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    condFormat: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><rect x="3.5" y="4.2" width="4" height="2.2" fill="#ef4444"/><rect x="8.5" y="4.2" width="4" height="2.2" fill="#3b82f6"/><rect x="3.5" y="7.2" width="5.5" height="2.2" fill="#22c55e"/><rect x="3.5" y="10.2" width="7.5" height="1.8" fill="#f59e0b"/>',
    formatTable: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><rect x="2.5" y="3" width="11" height="2.8" fill="#2563eb"/><path d="M6 5.8V13M9.8 5.8V13M2.5 9.2h11" stroke="#cbd5e1" stroke-width="0.9"/>',
    cellStyles: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><rect x="3.5" y="4.2" width="4" height="3.2" fill="#dcfce7" stroke="#16a34a" stroke-width="0.7"/><rect x="8.5" y="4.2" width="4" height="3.2" fill="#fee2e2" stroke="#dc2626" stroke-width="0.7"/><rect x="3.5" y="8.6" width="9" height="3.2" fill="#dbeafe"/>',
    insertCells: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><path d="M2.5 7.5h11M7 3v10" stroke="#cbd5e1" stroke-width="0.9"/><rect x="4" y="4.5" width="4" height="2.4" fill="#22c55e"/>',
    deleteCells: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><path d="M9.5 4.5l4 4M13.5 4.5l-4 4" stroke="#dc2626" stroke-width="1.5" stroke-linecap="round"/>',
    formatCells: '<rect x="2.5" y="3" width="11" height="10" fill="#fff" stroke="#64748b" stroke-width="1"/><path d="M2.5 7h11M7 3v10" stroke="#cbd5e1" stroke-width="0.9"/><rect x="7" y="7" width="6.5" height="6" fill="#dbeafe" stroke="#2563eb" stroke-width="0.9"/>',
    autoSum: '<path d="M12 3.5H4.5l4.2 4.5-4.2 4.5H12" fill="none" stroke="#c2410c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    fillDown: '<rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M8 5v6M5.8 9L8 11.2 10.2 9" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linecap="round"/>',
    clearFmt: '<path d="M3 11.5L8.5 4h4.5l-5.5 7.5H3z" fill="#f9a8d4" stroke="#9d174d" stroke-width="1"/><path d="M2.5 13h11" stroke="currentColor" stroke-width="1.2"/>',
    sortFilter: '<path d="M2.5 4h11l-4.2 4.8v4.2l-2.6-1.2V8.8z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    findSelect: '<circle cx="6.5" cy="6.5" r="4" fill="none" stroke="#2563eb" stroke-width="1.4"/><path d="M9.5 9.5l4 4" stroke="#2563eb" stroke-width="1.6" stroke-linecap="round"/>',
    shareOffice: '<circle cx="11.5" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="4" cy="8" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="11.5" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.6 7.1l4.3-2.2M5.6 8.9l4.3 2.2" stroke="currentColor" stroke-width="1.1"/>',
    lightbulb: '<path d="M8 2.2a4 4 0 0 0-2.4 7.2c.5.4.8 1 .8 1.6h3.2c0-.6.3-1.2.8-1.6A4 4 0 0 0 8 2.2zM6.4 13h3.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    viewNormal: '<rect x="2.5" y="3" width="11" height="10" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M6.2 3v10M9.8 3v10M2.5 6.3h11M2.5 9.7h11" stroke="currentColor" stroke-width="0.9"/>',
    viewPageLayout: '<rect x="2.5" y="3" width="5" height="10" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="8.8" y="3" width="4.7" height="10" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    viewPageBreak: '<rect x="2.5" y="3" width="11" height="10" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M8 3v10M2.5 8h11" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="2 1"/>',
    chartInsert: '<rect x="2.5" y="2.5" width="11" height="11" fill="none" stroke="#1e293b" stroke-width="1.1"/><rect x="4.5" y="8.2" width="1.8" height="3.8" fill="#217346"/><rect x="7.1" y="5.5" width="1.8" height="6.5" fill="#2563eb"/><rect x="9.7" y="6.8" width="1.8" height="5.2" fill="#ea580c"/>',
    newSlide: '<rect x="2" y="3.5" width="12" height="9" rx="0.8" fill="#fff" stroke="#b7472a" stroke-width="1.2"/><circle cx="11.5" cy="5.5" r="2.5" fill="#16a34a"/><path d="M11.5 4.2v2.6M10.2 5.5h2.6" stroke="#fff" stroke-width="1.1"/>',
    shapes: '<circle cx="6.2" cy="6.5" r="3.4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/><rect x="7.2" y="7" width="6.2" height="5.8" fill="#fde047" stroke="#a16207" stroke-width="1"/>',
    arrange: '<rect x="2.5" y="4.5" width="6.5" height="7" fill="#fed7aa" stroke="#c2410c" stroke-width="1"/><rect x="6.5" y="2.8" width="6.5" height="7" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>',
    dictate: '<rect x="6" y="2.5" width="4" height="6.5" rx="2" fill="#2563eb"/><path d="M4 7.5a4 4 0 0 0 8 0M8 11.5v2.5M6 14h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    addins: '<rect x="2.5" y="2.5" width="5" height="5" fill="none" stroke="#d97706" stroke-width="1.2"/><rect x="8.5" y="2.5" width="5" height="5" fill="none" stroke="#d97706" stroke-width="1.2"/><rect x="2.5" y="8.5" width="5" height="5" fill="none" stroke="#d97706" stroke-width="1.2"/><rect x="8.5" y="8.5" width="5" height="5" fill="none" stroke="#d97706" stroke-width="1.2"/>',
    record: '<circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="2.4" fill="#dc2626"/>',
    teams: '<rect x="2.5" y="4" width="11" height="8" rx="1.2" fill="#4f46e5"/><path d="M6.2 6.8h3.6M8 6.8v3.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>',
    playStart: '<rect x="2.5" y="3.5" width="11" height="9" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><polygon points="6.5,5.8 10.8,8 6.5,10.2" fill="currentColor"/>',
    imageInsert: '<rect x="2.5" y="3" width="11" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.25"/><circle cx="5.8" cy="6.2" r="1.1" fill="currentColor"/><path d="M3.2 11.8l3.2-3.2 2.2 2.1 1.6-1.6 2.6 2.7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',

    // Google Workspace Material Outline
    star: '<polygon points="8,2 9.8,5.8 14,6.3 10.9,9.2 11.7,13.4 8,11.3 4.3,13.4 5.1,9.2 2,6.3 6.2,5.8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    cloudCheck: '<path d="M4.5 12h7.2a2.5 2.5 0 0 0 .3-5 3.6 3.6 0 0 0-7-.8A2.8 2.8 0 0 0 4.5 12z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.2 8.8l1.3 1.3 2.5-2.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    palette: '<path d="M8 2.2a5.8 5.8 0 1 0 0 11.6c1 0 1.4-.6 1.4-1.3 0-.5-.3-.9-.3-1.3 0-.6.5-1 1.2-1h1.4A2.2 2.2 0 0 0 14 8a5.8 5.8 0 0 0-6-5.8z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="5.3" cy="6.5" r="0.8" fill="currentColor"/><circle cx="8" cy="5.2" r="0.8" fill="currentColor"/><circle cx="10.7" cy="6.5" r="0.8" fill="currentColor"/><circle cx="5.8" cy="9.5" r="0.8" fill="currentColor"/>',
    link: '<path d="M6.5 9.5l3-3M5.5 6.8L4 8.3a2.5 2.5 0 0 0 3.5 3.5l1.5-1.5M10.5 9.2L12 7.7a2.5 2.5 0 0 0-3.5-3.5L7 5.7" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
    personAdd: '<circle cx="6.2" cy="5.2" r="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 12.8c0-2 1.7-3.3 3.7-3.3s3.7 1.3 3.7 3.3M12.2 5.5v4M10.2 7.5h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    addCircle: '<circle cx="8" cy="8" r="5.8" fill="none" stroke="currentColor" stroke-width="1.25"/><path d="M8 5.2v5.6M5.2 8h5.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    importQ: '<rect x="3" y="2.2" width="10" height="11.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 8h4.5M8.2 6l1.8 2-1.8 2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    section: '<rect x="2.5" y="2.5" width="11" height="4.5" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="2.5" y="9" width="11" height="4.5" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    video: '<rect x="2" y="4" width="9" height="8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.25"/><polygon points="11,6.5 14.5,4.5 14.5,11.5 11,9.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    print: '<path d="M4.5 5.5V2.8h7v2.7M4.5 10.5H2.8V6.2h10.4v4.3h-1.7M4.5 9h7v4.5h-7V9z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    comment: '<path d="M2.5 3h11v8H6.5l-3 2.5V11h-1V3z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    lock: '<rect x="3.5" y="7" width="9" height="6.2" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    globe: '<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.2"/><ellipse cx="8" cy="8" rx="2.6" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M2.8 6.5h10.4M2.8 9.5h10.4" stroke="currentColor" stroke-width="1"/>',
    tableIcon: '<rect x="2.5" y="3" width="11" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 6.3h11M6.5 6.3V13" stroke="currentColor" stroke-width="1.1"/>',
    gCalendar: '<rect x="2.5" y="3" width="11" height="10.5" rx="1.5" fill="#fff" stroke="#1a73e8" stroke-width="1.3"/><path d="M2.5 6h11" stroke="#1a73e8" stroke-width="1.3"/><text x="8" y="11.5" text-anchor="middle" font-size="5.5" font-weight="700" fill="#1a73e8">31</text>',
    gKeep: '<circle cx="8" cy="7" r="4.8" fill="#fef08a" stroke="#eab308" stroke-width="1.2"/><path d="M6.4 13h3.2" stroke="#eab308" stroke-width="1.4" stroke-linecap="round"/>',
    gTasks: '<circle cx="8" cy="8" r="5.5" fill="#dbeafe" stroke="#1a73e8" stroke-width="1.2"/><path d="M5.4 8.2l1.8 1.8 3.6-3.6" fill="none" stroke="#1a73e8" stroke-width="1.4" stroke-linecap="round"/>',
    gContacts: '<circle cx="8" cy="5.5" r="2.3" fill="#1a73e8"/><path d="M3.5 13c0-2.3 2-3.8 4.5-3.8s4.5 1.5 4.5 3.8" fill="#1a73e8"/>',
    gMaps: '<path d="M8 2.2a4.2 4.2 0 0 0-4.2 4.2c0 3 4.2 7.6 4.2 7.6s4.2-4.6 4.2-7.6A4.2 4.2 0 0 0 8 2.2z" fill="#34a853" stroke="#1e8e3e" stroke-width="1"/><circle cx="8" cy="6.2" r="1.5" fill="#fff"/>',

    // MISA Monochrome Line Icons
    misaOverview: '<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.25"/><path d="M8 2.5V8h5.5" fill="none" stroke="currentColor" stroke-width="1.25"/>',
    misaCash: '<rect x="2" y="4" width="12" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="1.7" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    misaBank: '<path d="M2.5 6L8 2.6 13.5 6H2.5zM4 6v5.5M6.7 6v5.5M9.3 6v5.5M12 6v5.5M2.5 12.8h11" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    misaPurchase: '<path d="M3.5 5.5h9l-.7 7.5H4.2zM5.8 5.5V4a2.2 2.2 0 0 1 4.4 0v1.5" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    misaSales: '<path d="M2.5 3.5h2l1.4 6.5h6l1.3-4.5H5.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/><circle cx="11.2" cy="12.5" r="1" fill="currentColor"/>',
    misaInvoice: '<rect x="3.5" y="2.2" width="9" height="11.6" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" stroke-width="1.1"/>',
    misaWarehouse: '<path d="M2.5 6L8 3l5.5 3v7h-11V6zM5.5 13V8.5h5V13" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    misaTools: '<path d="M10.2 3.2a2.8 2.8 0 0 0-3.3 3.3L3 10.4 5.6 13l3.9-3.9a2.8 2.8 0 0 0 3.3-3.3l-1.5 1.5-1.6-1.6z" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    misaAssets: '<rect x="3" y="3" width="10" height="7" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 13h5M8 10v3" stroke="currentColor" stroke-width="1.2"/>',
    misaPayroll: '<rect x="2.5" y="3.8" width="11" height="8.4" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 6.8h11M5 9.8h2.5" stroke="currentColor" stroke-width="1.2"/>',
    misaTax: '<rect x="3" y="2.5" width="10" height="11" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h2.5" stroke="currentColor" stroke-width="1.1"/>',
    misaCosting: '<circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 6l4 4M10 6l-4 4" stroke="currentColor" stroke-width="1.1"/>',
    misaLoan: '<path d="M3 8.5l2.5-2.5h4.5L13 8.5M4.5 11.5h7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    misaGeneral: '<path d="M4 3h8v10H4zM6 6h4M6 8.5h4M6 11h2.5" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    misaBudget: '<path d="M8 2.5v11M3.5 5.5h9M4.5 12h7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    misaReports: '<path d="M3 13V9M6.5 13V5.5M10 13V7.5M13.5 13V3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    misaAnalysis: '<path d="M2.5 11.5l3.2-3.5 2.8 2 4.5-5" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>',
    download: '<circle cx="8" cy="8" r="5.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 5v4.5M6 7.8L8 9.8l2-2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    megaphone: '<path d="M3 7v2.5h2.2l4.8 2.5V4.5L5.2 7H3zM12 6.5a2 2 0 0 1 0 3.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    gift: '<rect x="3" y="6.5" width="10" height="7" fill="none" stroke="#d97706" stroke-width="1.2"/><path d="M2.5 4.5h11v2h-11zM8 4.5v9" stroke="#d97706" stroke-width="1.2"/>',
    bell: '<path d="M4.2 10.5V7a3.8 3.8 0 0 1 7.6 0v3.5l1 1.2H3.2l1-1.2zM6.8 13a1.2 1.2 0 0 0 2.4 0" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    helpCircle: '<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.6 6.2a1.6 1.6 0 0 1 2.9.9c0 1.1-1.5 1.3-1.5 2.3M8 11.4v.4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    refresh: '<path d="M12.5 6.5A4.8 4.8 0 0 0 3.8 5.2M3.5 9.5a4.8 4.8 0 0 0 8.7 1.3M10.5 6.5h2.4V4.1M5.5 9.5H3.1v2.4" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>',

    // AutoCAD Technical Vector Icons
    cadNew: '<path d="M4 2.5h5.5L12.5 5.5v8H4V2.5zM9.5 2.5v3h3" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    cadOpen: '<path d="M2.5 4.5h4l1.2 1.5h5.8v6.5h-11z" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    cadPlot: '<path d="M4.5 5V2.8h7V5M3 5h10v5.5H3V5zM4.8 9.2h6.4v4H4.8v-4z" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    cadLine: '<line x1="3" y1="13" x2="13" y2="3" stroke="currentColor" stroke-width="1.3"/><rect x="2" y="12" width="2.2" height="2.2" fill="#38bdf8"/><rect x="11.8" y="2" width="2.2" height="2.2" fill="#38bdf8"/>',
    cadPline: '<polyline points="2.5,12 6,5 10,11 13.5,4" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="5" y="4" width="2" height="2" fill="#38bdf8"/><rect x="9" y="10" width="2" height="2" fill="#38bdf8"/>',
    cadCircle: '<circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.25"/><circle cx="8" cy="8" r="1.2" fill="#38bdf8"/>',
    cadArc: '<path d="M3 12.5A8.5 8.5 0 0 1 13 3.5" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.2" y="11.5" width="2" height="2" fill="#38bdf8"/><rect x="12" y="2.5" width="2" height="2" fill="#38bdf8"/>',
    cadRect: '<rect x="2.5" y="4" width="11" height="8" fill="none" stroke="currentColor" stroke-width="1.25"/>',
    cadHatch: '<rect x="2.5" y="3.5" width="11" height="9" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M3.5 12l5-8.5M7 12l5-8.5M10.5 12l3-5" stroke="#38bdf8" stroke-width="1"/>',
    cadMove: '<path d="M8 2v12M2 8h12M6 4l2-2 2 2M6 12l2 2 2-2M4 6L2 8l2 2M12 6l2 2-2 2" fill="none" stroke="currentColor" stroke-width="1.15"/>',
    cadCopy: '<circle cx="5.5" cy="5.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.15"/><circle cx="10.5" cy="10.5" r="2.8" fill="none" stroke="#38bdf8" stroke-width="1.15"/>',
    cadStretch: '<rect x="2.5" y="4" width="7" height="8" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M9.5 8h4M11.8 6l1.8 2-1.8 2" fill="none" stroke="#38bdf8" stroke-width="1.2"/>',
    cadRotate: '<path d="M12.2 6.5A4.6 4.6 0 1 0 11 11.5M12.5 3.5v3.2H9.3" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
    cadMirror: '<polygon points="2.5,12 6.2,4 6.2,12" fill="none" stroke="currentColor" stroke-width="1.15"/><polygon points="13.5,12 9.8,4 9.8,12" fill="none" stroke="#38bdf8" stroke-width="1.15"/><line x1="8" y1="2.5" x2="8" y2="13.5" stroke="#ef4444" stroke-width="1" stroke-dasharray="1.8 1.2"/>',
    cadScale: '<rect x="3" y="7" width="5.5" height="5.5" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="3" y="3.5" width="9.5" height="9" fill="none" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="2 1.2"/>',
    cadTrim: '<line x1="3" y1="12" x2="13" y2="4" stroke="currentColor" stroke-width="1.2"/><line x1="8" y1="2.5" x2="8" y2="13.5" stroke="#ef4444" stroke-width="1.2"/>',
    cadFillet: '<path d="M3 12V7.5A4.5 4.5 0 0 1 7.5 3H13" fill="none" stroke="#38bdf8" stroke-width="1.35"/>',
    cadArray: '<rect x="2.5" y="2.5" width="4.5" height="4.5" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="9" y="2.5" width="4.5" height="4.5" fill="none" stroke="#38bdf8" stroke-width="1.1"/><rect x="2.5" y="9" width="4.5" height="4.5" fill="none" stroke="#38bdf8" stroke-width="1.1"/><rect x="9" y="9" width="4.5" height="4.5" fill="none" stroke="#38bdf8" stroke-width="1.1"/>',
    cadDim: '<path d="M3 3v8M13 3v8M3 6.5h10M5 5l-2 1.5L5 8M11 5l2 1.5L11 8" fill="none" stroke="#38bdf8" stroke-width="1.15"/>',
    cadLeader: '<polyline points="3,12 7.5,5 13,5" fill="none" stroke="currentColor" stroke-width="1.2"/><polygon points="3,12 5.4,10.5 4.2,9.3" fill="#38bdf8"/>',
    cadLayers: '<polygon points="8,2.5 14,5.5 8,8.5 2,5.5" fill="#facc15" stroke="#cbd5e1" stroke-width="0.9"/><polyline points="2,8.5 8,11.5 14,8.5" fill="none" stroke="#38bdf8" stroke-width="1.1"/><polyline points="2,11.2 8,14 14,11.2" fill="none" stroke="#94a3b8" stroke-width="1.1"/>',
    cadBlock: '<rect x="3" y="3" width="10" height="10" fill="none" stroke="#38bdf8" stroke-width="1.15"/><path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="1"/>',
    cadMatch: '<rect x="2.5" y="3" width="4.5" height="4.5" fill="#38bdf8"/><path d="M7.5 6.5l5 5.5" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>',
    cadGroup: '<rect x="2.5" y="2.5" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="7" y="7" width="6.5" height="6.5" fill="none" stroke="#38bdf8" stroke-width="1.1"/>',
    cadMeasure: '<rect x="2.5" y="5" width="11" height="5.5" fill="none" stroke="#facc15" stroke-width="1.15"/><path d="M5 5v2.2M7.5 5v1.6M10 5v2.2" stroke="#facc15" stroke-width="1"/>',
    cadPan: '<path d="M5.5 8V4.2a.9.9 0 0 1 1.8 0V7M7.3 7V3.5a.9.9 0 0 1 1.8 0V7M9.1 7V4.2a.9.9 0 0 1 1.8 0V9.5c0 2-1.4 3.5-3.4 3.5-1.8 0-3-1-3.8-2.8L2.8 8.4a.9.9 0 0 1 1.4-1l1.3 1.3" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>',
    cadZoomExt: '<rect x="2.5" y="2.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="7.5" cy="7.5" r="3" fill="none" stroke="#38bdf8" stroke-width="1.15"/><path d="M9.8 9.8l2.5 2.5" stroke="#38bdf8" stroke-width="1.3"/>',
    cadGrid: '<path d="M3 5.5h10M3 10.5h10M5.5 3v10M10.5 3v10" stroke="currentColor" stroke-width="1"/>',
    cadOrtho: '<path d="M3.5 3.5v9h9" fill="none" stroke="currentColor" stroke-width="1.35"/>',
    cadPolar: '<path d="M3.5 12.5h9M3.5 12.5l7.5-7.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M7.5 12.5a4 4 0 0 0-1.2-2.8" fill="none" stroke="#38bdf8" stroke-width="1.1"/>',
    cadOsnap: '<rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.15"/><rect x="10.5" y="2" width="3.5" height="3.5" fill="#4ade80"/>',

    // Adobe Photoshop Monochrome Vector Tool SVGs
    psHome: '<path d="M2.5 7.8L8 3l5.5 4.8V13.5H9.8V9.8H6.2v3.7H2.5V7.8z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>',
    psMove: '<path d="M4 2.5v10l2.6-2.5 1.7 3.5 1.3-.6-1.7-3.4H11L4 2.5z" fill="currentColor"/>',
    psMarquee: '<rect x="2.5" y="3.5" width="11" height="9" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.2 1.5"/>',
    psLasso: '<path d="M8.5 3.2c-3 0-5.2 1.8-5.2 4 0 2 2 3.5 4.8 3.5s4.8-1.4 4.8-3.4c0-2.2-1.8-4.1-4.4-4.1zM5.8 10.6c-.2 1.5-.8 2.4-1.8 2.9" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    psWand: '<path d="M3 13L11.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M11 2v2M11 6v2M8 4h2M12 4h2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>',
    psCrop: '<path d="M4.5 2v9.5H14M2 4.5h9.5V14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    psFrame: '<rect x="2.5" y="3" width="11" height="10" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 3l11 10M13.5 3l-11 10" stroke="currentColor" stroke-width="0.9"/>',
    psEyedropper: '<path d="M11.8 2.4a1.4 1.4 0 0 1 2 2l-1.5 1.5-2-2 1.5-1.5zM9.2 4.6l2.2 2.2-5.8 5.8-2.8.6.6-2.8 5.8-5.8z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psHealing: '<rect x="3" y="6" width="10" height="4" rx="2" transform="rotate(-45 8 8)" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psBrush: '<path d="M12.5 3.5l-5.5 5.5c-.6.6-.8 1.5-1.5 2.2-.8.8-2 .8-2.5.3.5-.7.5-1.7 1.2-2.4.7-.7 1.6-.9 2.2-1.5l5.5-5.5 1.6 1.4z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psStamp: '<path d="M6.2 7.5V5a1.8 1.8 0 0 1 3.6 0v2.5M4 9.5h8v2H4zM3.2 13h9.6" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psHistory: '<path d="M4.2 5.5A4.6 4.6 0 1 1 4 10.5M3.5 3v3h3" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
    psEraser: '<path d="M3 10.2l5.8-5.8 4.2 4.2-4.8 4.8H4.5L3 10.2zM5.5 7.7l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psBucket: '<path d="M4 8.5L8.2 4.3l4.2 4.2-4.2 4.2zM12.8 10.5c.6 1 .6 2.2 0 2.7-.5.5-1.4-.1-1.2-.9.2-.7.6-1.2 1.2-1.8z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    psBlur: '<path d="M8 2.5C5.2 6 4 8.2 4 10a4 4 0 0 0 8 0c0-1.8-1.2-4-4-7.5z" fill="none" stroke="currentColor" stroke-width="1.25"/>',
    psDodge: '<circle cx="6.2" cy="6.2" r="3" fill="currentColor"/><path d="M8.5 8.5l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    psPen: '<path d="M8 2.5l4 6-2 4.5H6L4 8.5l4-6zM8 2.5v5" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8.2" r="0.9" fill="currentColor"/>',
    psType: '<path d="M3.5 4.2V3h9v1.2M8 3v10M6 13h4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    psPath: '<polygon points="4.5,2.5 11.5,9.5 7.8,9.8 5.2,12.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    psShape: '<rect x="3" y="4" width="10" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    psZoom: '<circle cx="6.8" cy="6.8" r="4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M9.8 9.8l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',

    // Canva Outline Icons
    cvHome: '<path d="M2.5 7.5L8 2.8l5.5 4.7V13H9.8V9.2H6.2V13H2.5V7.5z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>',
    cvTemplates: '<rect x="2.5" y="2.5" width="11" height="11" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 6.5h11M7 6.5v7" stroke="currentColor" stroke-width="1.2"/>',
    cvElements: '<circle cx="5.2" cy="5.2" r="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/><polygon points="11,3 13.5,7.4 8.5,7.4" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="3" y="9.2" width="4.4" height="4.4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M9 11.4h4.5M11.2 9.2v4.4" stroke="currentColor" stroke-width="1.2"/>',
    cvBrand: '<path d="M2.5 11.5l1-6 3 2.5L8 4l1.5 4 3-2.5 1 6h-11z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
    cvUploads: '<path d="M4.5 12h7a2.5 2.5 0 0 0 .4-4.9A3.5 3.5 0 0 0 5 6.2 2.7 2.7 0 0 0 4.5 12z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 10.5V7.2M6.4 8.6L8 7l1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    cvProjects: '<path d="M2.5 4.2h4l1.3 1.4h5.7v7H2.5z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    cvApps: '<rect x="3" y="3" width="4" height="4" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="9" y="3" width="4" height="4" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="3" y="9" width="4" height="4" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="9" y="9" width="4" height="4" rx="0.8" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    cvDesktop: '<rect x="2" y="3" width="12" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 13.5h5M8 11v2.5" stroke="currentColor" stroke-width="1.2"/>',
    cvMobile: '<rect x="4.8" y="2" width="6.4" height="12" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="12" r="0.6" fill="currentColor"/>',
    cvNotes: '<path d="M3 4h10M3 7.5h10M3 11h6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    cvTimer: '<circle cx="8" cy="8.8" r="4.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.5 2.5h3M8 8.8l2-2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>'
  };

  function iconSvg(name, size, color) {
    var sz = size || 14;
    var body = ICONS[name] || ICONS.settings;
    var colAttr = color ? (' color:' + color + ';') : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + sz + '" height="' + sz + '" viewBox="0 0 16 16" style="display:inline-block;vertical-align:middle;flex-shrink:0;' + colAttr + '" aria-hidden="true">' + body + '</svg>';
  }

  var INDUSTRIES = [
    { id: 'accounting', name: 'Kế toán – Tài chính – Kiểm toán' },
    { id: 'hr', name: 'Nhân sự – Hành chính (HR / Admin)' },
    { id: 'sales', name: 'Kinh doanh – Bán hàng (Sales)' },
    { id: 'marketing', name: 'Marketing – Truyền thông – Thiết kế' },
    { id: 'construction', name: 'Xây dựng – Kiến trúc – Kỹ thuật' },
    { id: 'it', name: 'CNTT – Phần mềm – Dữ liệu (IT / Data)' },
    { id: 'logistics', name: 'Logistics – Xuất nhập khẩu – Chuỗi cung ứng' },
    { id: 'legal', name: 'Pháp chế – Luật – Hợp đồng' },
    { id: 'education', name: 'Giáo dục – Nghiên cứu – Đào tạo' },
    { id: 'realestate', name: 'Bất động sản – Đầu tư – Quản lý dự án' }
  ];

  var APPS_MAP = {};
  for (var i = 0; i < APPS.length; i++) {
    APPS_MAP[APPS[i].id] = APPS[i];
  }

  var INDUSTRIES_MAP = {};
  for (var j = 0; j < INDUSTRIES.length; j++) {
    INDUSTRIES_MAP[INDUSTRIES[j].id] = INDUSTRIES[j];
  }

  global.AZ5Icons = {
    svg: iconSvg,
    ICONS: ICONS
  };

  global.AZ5OfficePresets = {
    APPS: APPS,
    APPS_MAP: APPS_MAP,
    INDUSTRIES: INDUSTRIES,
    INDUSTRIES_MAP: INDUSTRIES_MAP,
    getIndustry: function (id) {
      return INDUSTRIES_MAP[id] || INDUSTRIES[0];
    },
    getRandomIndustryId: function () {
      return INDUSTRIES[Math.floor(Math.random() * INDUSTRIES.length)].id;
    },
    getApp: function (id) {
      return APPS_MAP[id] || APPS[0];
    },
    getRandomFilename: function (id) {
      var app = APPS_MAP[id] || APPS[0];
      var list = app.filenames || ['Tai_lieu_lam_viec'];
      return list[Math.floor(Math.random() * list.length)];
    },
    getAppIconSvg: function (id) {
      var app = APPS_MAP[id] || APPS[0];
      return app.iconSvg || '';
    },
    getAppFaviconUrl: function (id) {
      var svg = (APPS_MAP[id] && APPS_MAP[id].iconSvg) || APPS[0].iconSvg;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
  };
})(window);
