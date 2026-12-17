(function (global) {
  'use strict';

  var APPS = [
    {
      id: 'excel',
      name: 'Microsoft Excel',
      shortName: 'Excel',
      windowSuffix: ' - Excel',
      accent: '#217346',
      badge: 'X',
      defaultOverlay: 'grid',
      phase: 1,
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
      badge: 'M',
      defaultOverlay: 'none',
      phase: 1,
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
      name: 'AutoCAD 2026',
      shortName: 'AutoCAD',
      windowSuffix: ' - Autodesk AutoCAD 2026',
      accent: '#d92626',
      badge: 'A',
      defaultOverlay: 'blueprint',
      phase: 1,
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
      windowSuffix: ' @ 100% (RGB/8) - Adobe Photoshop 2026',
      accent: '#31a8ff',
      badge: 'Ps',
      defaultOverlay: 'checker',
      phase: 1,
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
      badge: 'W',
      defaultOverlay: 'grayscale',
      phase: 1,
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
      badge: 'P',
      defaultOverlay: 'none',
      phase: 1,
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
      badge: 'C',
      defaultOverlay: 'checker',
      phase: 1,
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
      badge: 'D',
      defaultOverlay: 'grayscale',
      phase: 1,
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
      badge: 'S',
      defaultOverlay: 'grid',
      phase: 1,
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
      badge: 'F',
      defaultOverlay: 'none',
      phase: 1,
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

  var APPS_MAP = {};
  for (var i = 0; i < APPS.length; i++) {
    APPS_MAP[APPS[i].id] = APPS[i];
  }

  global.AZ5OfficePresets = {
    APPS: APPS,
    APPS_MAP: APPS_MAP,
    getApp: function (id) {
      return APPS_MAP[id] || APPS[0];
    },
    getRandomFilename: function (id) {
      var app = APPS_MAP[id] || APPS[0];
      var list = app.filenames || ['Tai_lieu_lam_viec'];
      return list[Math.floor(Math.random() * list.length)];
    }
  };
})(window);
