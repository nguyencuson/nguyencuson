export type GalleryPhoto = {
  src: string
  alt: string
  wide?: boolean
  tall?: boolean
  pos?: string | null
}

export type GalleryVideo = {
  src: string
  poster: string
  label: string
  tall?: boolean
}

export type GalleryAlbum = {
  id: string
  shortLabel: string
  period: string
  title: string
  subtitle: string
  photos: GalleryPhoto[]
  videos: GalleryVideo[]
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    "id": "thpt",
    "period": "2015 – 2018",
    "title": "THPT Văn Lâm · A7K49",
    "subtitle": "Lớp A7 · Khóa 49 · Trường THPT Văn Lâm, Hưng Yên",
    "photos": [
      {
        "wide": true,
        "tall": false,
        "pos": "50% 30%",
        "src": "images/thpt-a7k49-01-ca-lop.jpg",
        "alt": "Cả lớp A7K49 trong lớp học · Kỷ yếu 2018"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 100%",
        "src": "images/thpt-a7k49-02-dang-tay-cong-truong.jpg",
        "alt": "Dang tay trước cổng trường THPT Văn Lâm · 2018"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "50% 30%",
        "src": "images/thpt-a7k49-03-bang-tot-nghiep.jpg",
        "alt": "Bằng tốt nghiệp THPT · 2018"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 85%",
        "src": "images/thpt-a7k49-04-cong-truong.jpg",
        "alt": "Trước cổng trường · 50 năm THPT Văn Lâm"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "35% 50%",
        "src": "images/thpt-a7k49-05-chan-dung.jpg",
        "alt": "Chân dung ngày kỷ yếu · A7K49"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/thpt-a7k49-06-san-truong.jpg",
        "alt": "Sân trường THPT Văn Lâm · Kỷ yếu 2018"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 100%",
        "src": "images/thpt-a7k49-07-ha-noi.jpg",
        "alt": "Cả lớp dạo phố Hà Nội · Kỷ yếu 2018"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/thpt-a7k49-08-pho-co-ban-gai-ban-trai.jpg",
        "alt": "Bên bức tường cũ phố cổ · Kỷ yếu 2018"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 55%",
        "src": "images/thpt-a7k49-09-ta-hien.jpg",
        "alt": "Các chàng trai A7K49 · Phố Tạ Hiện"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 10%",
        "src": "images/thpt-a7k49-10-pho-co-4-ban.jpg",
        "alt": "Phố cổ cùng bạn bè · Kỷ yếu A7K49"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 65%",
        "src": "images/thpt-a7k49-11-pho-co-cac-chang-trai.jpg",
        "alt": "Các chàng trai A7K49 bên phố cổ"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 25%",
        "src": "images/thpt-a7k49-12-hop-lop.jpg",
        "alt": "Họp lớp A7K49 sau những năm xa trường"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 15%",
        "src": "images/thpt-a7k49-13-co-giao.jpg",
        "alt": "Kỷ niệm cùng cô giáo và các bạn A7K49"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 75%",
        "src": "images/thpt-a7k49-14-tung-bot-mau.jpg",
        "alt": "Kỷ yếu tung bột màu · A7K49"
      }
    ],
    "videos": [
      {
        "src": "videos/ky-yeu-2018.mp4",
        "poster": "images/thpt-a7k49-video-poster.jpg",
        "label": "▶ Video kỷ yếu A7K49 · 2018",
        "tall": false
      }
    ],
    "shortLabel": "THPT A7K49"
  },
  {
    "id": "utehy",
    "period": "2018 – 2022",
    "title": "UTEHY",
    "subtitle": "Hung Yen University of Technology and Education",
    "photos": [
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-01.jpg",
        "alt": "Vui cùng IT 2021 · Team SBTC"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-02.jpg",
        "alt": "Thi đấu cùng team SBTC"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-03.jpg",
        "alt": "Lễ trao giải Vui cùng IT 2021"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-04.jpg",
        "alt": "Đại hội Chi đoàn TK16.8 · 2019–2020"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-05.jpg",
        "alt": "Đại hội Chi đoàn TK16.8 · 2019–2020"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-06.jpg",
        "alt": "Đại hội Chi đoàn TK16.8 · 2020–2021"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-07.jpg",
        "alt": "Cùng các bạn tại UTEHY · 2020"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-08.jpg",
        "alt": "SBTC · TK16.8"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-09.jpg",
        "alt": "Những người bạn cùng lớp"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-10.jpg",
        "alt": "Ký túc xá · 2019"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "50% 40%",
        "src": "images/utehy-01-hoc-quan-su.jpg",
        "alt": "Những ngày học quân sự · UTEHY"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "50% 30%",
        "src": "images/utehy-02-hoc-quan-su-nho.jpg",
        "alt": "Một chút nhớ nhè nhẹ · Học quân sự"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 20%",
        "src": "images/utehy-03-ao-cam-nhom.jpg",
        "alt": "Cùng các bạn trong áo cam · UTEHY"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 25%",
        "src": "images/utehy-04-ao-cam-selfie.jpg",
        "alt": "Selfie cùng các bạn tại UTEHY"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 35%",
        "src": "images/utehy-05-bua-toi.jpg",
        "alt": "Bữa tối cùng các bạn"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "50% 40%",
        "src": "images/utehy-06-sunmoon.jpg",
        "alt": "Có một thanh xuân để nhớ · TT tiếng Hàn Sunmoon"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 35%",
        "src": "images/utehy-07-tam-dao.jpg",
        "alt": "Cùng gia đình và bạn bè · Tam Đảo"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/tot-nghiep-nhan-bang.jpg",
        "alt": "Lễ tốt nghiệp 2022 · Nhận bằng cử nhân"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/tot-nghiep-san-khau.jpg",
        "alt": "Lễ bế giảng và trao bằng tốt nghiệp 2018 – 2022"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/tot-nghiep-dong-mon.jpg",
        "alt": "Kỷ niệm ngày tốt nghiệp cùng thầy cô và bạn bè"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/tot-nghiep-niem-vui.jpg",
        "alt": "Niềm vui ngày tốt nghiệp cử nhân · UTEHY"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/tot-nghiep-tung-mu.jpg",
        "alt": "Tung mũ cử nhân trước giảng đường UTEHY"
      }
    ],
    "videos": [],
    "shortLabel": "UTEHY"
  },
  {
    "id": "military",
    "period": "2023 – 2025",
    "title": "Military service",
    "subtitle": "Quân ngũ",
    "photos": [
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-11.jpg",
        "alt": "Kỷ niệm Tiểu đoàn 4 – Lữ đoàn 144 · 02/2023"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/archive/photo-12.jpg",
        "alt": "Ngày lên đường nhập ngũ"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/archive/photo-13.jpg",
        "alt": "Ngày lên đường nhập ngũ"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/archive/photo-14.jpg",
        "alt": "Ảnh kỷ niệm trong quân ngũ"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-15.jpg",
        "alt": "Cùng đồng đội"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-16.jpg",
        "alt": "Cùng đồng đội tại Hà Nội"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/archive/photo-17.jpg",
        "alt": "Cùng đồng đội tại Hà Nội"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/archive/photo-18.jpg",
        "alt": "Nụ cười người lính"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 85%",
        "src": "images/archive/photo-19.jpg",
        "alt": "Bạn bè đến thăm đơn vị"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-20.jpg",
        "alt": "Cùng đồng đội trên thao trường"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-21.jpg",
        "alt": "Khoảnh khắc nghỉ ngơi nơi đơn vị"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-22.jpg",
        "alt": "Ngắm Hà Nội trong quân phục"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 80%",
        "src": "images/archive/photo-23.jpg",
        "alt": "Cùng đồng đội tham quan Hà Nội"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-24.jpg",
        "alt": "Quảng trường Ba Đình về đêm"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-25.jpg",
        "alt": "Bữa cơm nơi đơn vị"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-26.jpg",
        "alt": "Bánh chưng ngày Tết"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-27.jpg",
        "alt": "Tết nơi đơn vị"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/archive/photo-28.jpg",
        "alt": "Lữ đoàn 84 · Xuân 2025"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-29.jpg",
        "alt": "Thi đua làm chủ trang bị khí tài · QPVN"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/archive/photo-30.jpg",
        "alt": "Lễ kết nạp Đảng viên · 12/2024"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/archive/photo-31.jpg",
        "alt": "Chiến sĩ Tiên tiến 2024 · Lữ đoàn 84"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 55%",
        "src": "images/archive/photo-32.jpg",
        "alt": "Cùng đồng đội trong doanh trại"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 70%",
        "src": "images/archive/photo-33.jpg",
        "alt": "Lễ tiễn quân nhân hoàn thành nghĩa vụ · 2025"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 40%",
        "src": "images/quan-ngu-lu-doan-xuan-2025.jpg",
        "alt": "Toàn đơn vị trước Sở chỉ huy Lữ đoàn · Xuân 2025"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "25% 50%",
        "src": "images/quan-ngu-gap-ban-be.jpg",
        "alt": "Gặp lại bạn bè tại đơn vị"
      }
    ],
    "videos": [
      {
        "src": "videos/quan-ngu-01.mp4",
        "poster": "images/quan-ngu-video-01-poster.jpg",
        "label": "▶ Buổi lễ tại đơn vị",
        "tall": false
      },
      {
        "src": "videos/quan-ngu-02.mp4",
        "poster": "images/quan-ngu-video-02-poster.jpg",
        "label": "▶ Quảng trường Ba Đình về đêm · 1",
        "tall": false
      },
      {
        "src": "videos/quan-ngu-03.mp4",
        "poster": "images/quan-ngu-video-03-poster.jpg",
        "label": "▶ Quảng trường Ba Đình về đêm · 2",
        "tall": false
      }
    ],
    "shortLabel": "Quân ngũ"
  },
  {
    "id": "youth",
    "period": "2026",
    "title": "Đoàn Thanh niên thôn Đại Từ",
    "subtitle": "Hoạt động Đoàn · Xã Đại Đồng, Hưng Yên",
    "photos": [
      {
        "wide": true,
        "tall": true,
        "pos": "50% 40%",
        "src": "images/doan-tn-dai-tu-01-bau-cu.jpg",
        "alt": "Hỗ trợ bầu cử đại biểu Quốc hội & HĐND · 15/03/2026"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/doan-tn-dai-tu-02-le-hoi-dinh-lang.jpg",
        "alt": "Lễ hội truyền thống đình làng Đại Từ · 21/02/2026"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/doan-tn-dai-tu-03-le-don-nhan.jpg",
        "alt": "Chuẩn bị Lễ đón nhận · Thôn Đại Từ"
      }
    ],
    "videos": [],
    "shortLabel": "Đoàn TN"
  },
  {
    "id": "midautumn",
    "period": "2026",
    "title": "Trung thu 2026",
    "subtitle": "Đêm hội trăng rằm · Thôn Đại Từ",
    "photos": [
      {
        "wide": false,
        "tall": true,
        "pos": "50% 15%",
        "src": "images/trung-thu-2026-poster.jpg",
        "alt": "Poster chương trình Đêm hội Trăng rằm · Tết Trung thu 2026"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/trung-thu-2026-doi-ngu.jpg",
        "alt": "Đội tổ chức & Đội múa lân · Đêm hội trăng rằm Thôn Đại Từ"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/trung-thu-2026-phat-bieu.jpg",
        "alt": "Khai mạc & phát biểu đêm hội trăng rằm 2026"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/trung-thu-2026-van-nghe.jpg",
        "alt": "Tiết mục văn nghệ trên sân khấu đêm hội"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/trung-thu-2026-dem-hoi.jpg",
        "alt": "Toàn cảnh đêm hội trăng rằm Thôn Đại Từ"
      },
      {
        "wide": false,
        "tall": false,
        "pos": null,
        "src": "images/trung-thu-2026-mua-lan.jpg",
        "alt": "Tiết mục múa lân phục vụ các em thiếu nhi"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 50%",
        "src": "images/trung-thu-2026-mua-lan-san-khau.jpg",
        "alt": "Múa lân trên sân khấu đêm hội"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 70%",
        "src": "images/trung-thu-2026-qua-tang.jpg",
        "alt": "Quà tặng và mâm cỗ Trung thu cho các em thiếu nhi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": null,
        "src": "images/trung-thu-2026-to-tuong.jpg",
        "alt": "Gian hàng tô tượng & vui chơi thiếu nhi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/trung-thu-2026-lua-trai-mua-lan.jpg",
        "alt": "Múa lân bên đống lửa trại"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 55%",
        "src": "images/trung-thu-2026-mua-lan-khan-gia.jpg",
        "alt": "Múa lân giữa vòng vây khán giả"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/trung-thu-2026-lua-trai-mua-lan-2.jpg",
        "alt": "Múa lân và lửa trại đêm hội"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 55%",
        "src": "images/trung-thu-2026-lua-trai.jpg",
        "alt": "Đống lửa trại đêm hội trăng rằm"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/trung-thu-2026-lua-trai-toan-canh.jpg",
        "alt": "Toàn cảnh lửa trại và múa lân"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 50%",
        "src": "images/trung-thu-2026-b1-to-tuong.jpg",
        "alt": "Tô tượng cùng các em nhỏ · Đêm hội trăng rằm"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/trung-thu-2026-b2-to-tuong.jpg",
        "alt": "Các em nhỏ tô màu tại gian hàng"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/trung-thu-2026-b3-to-tuong.jpg",
        "alt": "Cùng các em hoàn thiện món quà Trung thu"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 55%",
        "src": "images/trung-thu-2026-b4-mua-lan-thieu-nhi.jpg",
        "alt": "Múa lân giữa vòng vây các em thiếu nhi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 50%",
        "src": "images/trung-thu-2026-b5-phong-san-khau.jpg",
        "alt": "Phông sân khấu Thôn Đại Từ · Đêm hội trăng rằm"
      }
    ],
    "videos": [],
    "shortLabel": "Trung thu"
  },
  {
    "id": "hagiang",
    "period": "2026",
    "title": "Hà Giang 2026",
    "subtitle": "Chuyến đi Hà Giang · Sông Nho Quế & những cung đường đèo",
    "photos": [
      {
        "wide": true,
        "tall": false,
        "pos": "50% 80%",
        "src": "images/ha-giang-2026-01-vach-nui.jpg",
        "alt": "Ngồi bên vách núi nhìn xuống sông Nho Quế"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "10% 50%",
        "src": "images/ha-giang-2026-02-thuyen-nho-que.jpg",
        "alt": "Trên thuyền giữa hẻm vực sông Nho Quế"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-06-cot-moc-nho-que-1.jpg",
        "alt": "Cột mốc Nho Quế 0km"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-04-deo-uon-luon.jpg",
        "alt": "Cung đường đèo uốn lượn Hà Giang"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-05-xe-lop.jpg",
        "alt": "Check-in chiếc xe lốp trên đồi"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-03-hem-tu-san.jpg",
        "alt": "Những chiếc thuyền trong hẻm vực xanh ngọc"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "60% 50%",
        "src": "images/ha-giang-2026-10-mom-da-ngoi.jpg",
        "alt": "Ngồi chênh vênh trên mỏm đá"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/ha-giang-2026-13-ngam-nui-2.jpg",
        "alt": "Ngắm núi non Hà Giang · 2"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "60% 50%",
        "src": "images/ha-giang-2026-09-mom-da-dang-tay.jpg",
        "alt": "Dang tay trên mỏm đá giữa mây núi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/ha-giang-2026-12-ngam-nui-1.jpg",
        "alt": "Ngắm núi non Hà Giang · 1"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-11-cot-moc-nho-que-2.jpg",
        "alt": "Cột mốc Nho Quế 0km · 2"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 90%",
        "src": "images/ha-giang-2026-14-nghi-chan.jpg",
        "alt": "Nghỉ chân bên vách núi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 100%",
        "src": "images/ha-giang-2026-07-dem-cot-co.jpg",
        "alt": "Cả nhóm trong đêm dưới chân cột cờ"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/ha-giang-2026-08-guong-cau.jpg",
        "alt": "Selfie qua gương cầu lồi trên đèo"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 95%",
        "src": "images/ha-giang-2026-15-ngoi-vach-da.jpg",
        "alt": "Ngồi nghỉ bên vách đá nhìn xuống thung lũng"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-16-song-nho-que-tren-cao.jpg",
        "alt": "Dòng sông Nho Quế nhìn từ trên cao"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/ha-giang-2026-34-may-phu-thung-lung.jpg",
        "alt": "Mây phủ thung lũng sông Nho Quế"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 50%",
        "src": "images/ha-giang-2026-32-xuong-nui.jpg",
        "alt": "Cả nhóm men đường mòn xuống núi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 60%",
        "src": "images/ha-giang-2026-17-pho-co-ngoi-nghi.jpg",
        "alt": "Cả nhóm ngồi nghỉ ở Phố cổ Đồng Văn"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 40%",
        "src": "images/ha-giang-2026-18-pho-co-dong-van.jpg",
        "alt": "Cả nhóm trước biển Phố cổ Đồng Văn"
      },
      {
        "wide": true,
        "tall": true,
        "pos": "50% 30%",
        "src": "images/ha-giang-2026-19-cot-moc-dong-van.jpg",
        "alt": "Cột mốc Đồng Văn · Địa đầu cực Bắc"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-20-lan-can-thung-lung.jpg",
        "alt": "Ngồi bên lan can nhìn xuống thung lũng"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-21-hoa-deo-1.jpg",
        "alt": "Bên chậu hoa trên con đèo uốn lượn"
      },
      {
        "wide": false,
        "tall": false,
        "pos": "65% 40%",
        "src": "images/ha-giang-2026-22-hoa-deo-2.jpg",
        "alt": "Ngắm đèo từ chỗ bán hoa bên đường"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/ha-giang-2026-23-cong-troi-bac-sum.jpg",
        "alt": "Cả nhóm tại Cổng trời Bắc Sum"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-24-vong-go-dung.jpg",
        "alt": "Check-in vòng gỗ giữa núi rừng"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-25-vong-go-ngoi.jpg",
        "alt": "Ngồi trong vòng gỗ ngắm núi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 40%",
        "src": "images/ha-giang-2026-26-ban-cong-go.jpg",
        "alt": "Cả nhóm trên ban công gỗ ngắm núi"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/ha-giang-2026-27-dung-chan-deo-1.jpg",
        "alt": "Dừng chân bên đường đèo cùng cả nhóm"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 45%",
        "src": "images/ha-giang-2026-28-dung-chan-deo-2.jpg",
        "alt": "Dừng chân bên đường đèo · 2"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-33-cot-co-lung-cu.jpg",
        "alt": "Cột cờ quốc gia Lũng Cú · Đồng Văn"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 85%",
        "src": "images/ha-giang-2026-29-cot-moc-km0-dem.jpg",
        "alt": "Cột mốc Km0 Hà Giang về đêm"
      },
      {
        "wide": true,
        "tall": false,
        "pos": "50% 50%",
        "src": "images/ha-giang-2026-30-nhom-km0.jpg",
        "alt": "Cả nhóm bên cột mốc Km0 Hà Giang"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-31-nha-chuyen-cua-pao.jpg",
        "alt": "Trước ngôi nhà quay phim “Chuyện của Pao”"
      },
      {
        "wide": true,
        "tall": true,
        "pos": "50% 40%",
        "src": "images/ha-giang-2026-35-pho-co-dong-van-toan-canh.jpg",
        "alt": "Phố cổ Đồng Văn dưới chân núi đá"
      },
      {
        "wide": false,
        "tall": true,
        "pos": "55% 50%",
        "src": "images/ha-giang-2026-36-san-nha-co.jpg",
        "alt": "Sân ngôi nhà cổ giữa phố cổ Đồng Văn"
      },
      {
        "wide": false,
        "tall": true,
        "pos": null,
        "src": "images/ha-giang-2026-37-cot-co-lung-cu-dem.jpg",
        "alt": "Cột cờ Lũng Cú về đêm"
      }
    ],
    "videos": [
      {
        "src": "videos/ha-giang-2026.mp4",
        "poster": "images/ha-giang-2026-video-poster.jpg",
        "label": "▶ Trên cung đường Hà Giang",
        "tall": true
      },
      {
        "src": "videos/ha-giang-2026-2.mp4",
        "poster": "images/ha-giang-2026-video-2-poster.jpg",
        "label": "▶ Vách đá và lá cờ trên đỉnh núi",
        "tall": true
      },
      {
        "src": "videos/ha-giang-2026-3.mp4",
        "poster": "images/ha-giang-2026-video-3-poster.jpg",
        "label": "▶ Các em nhỏ thổi sáo trên mỏm đá bên đường",
        "tall": true
      }
    ],
    "shortLabel": "Hà Giang"
  }
]
