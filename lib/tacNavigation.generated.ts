/* eslint-disable max-len */
/** TAC referansı — For Jeyla.md / tac-header-full.json avtomatik yaradıldı. Linklər "/" ilə başlayır. */
export const TAC_SEARCH = {
  "placeholder": "Evinizi güzelleştirecek ürünleri keşfedin",
  "inputHeight": "40px",
  "inputWidth": "528px",
  "borderRadius": "16px",
  "inputBgColor": "#F5F5F5",
  "iconSvg": "\n<svg width=\"17\" height=\"17\" viewBox=\"0 0 17 17\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M15.6768 16.3845L9.41525 10.123C8.91525 10.5487 8.34025 10.8782 7.69025 11.1115C7.04025 11.3448 6.38708 11.4615 5.73075 11.4615C4.12908 11.4615 2.7735 10.9071 1.664 9.79825C0.554667 8.68942 0 7.33467 0 5.734C0 4.13317 0.554417 2.77725 1.66325 1.66625C2.77208 0.555416 4.12683 0 5.7275 0C7.32833 0 8.68425 0.554667 9.79525 1.664C10.9061 2.7735 11.4615 4.12908 11.4615 5.73075C11.4615 6.42558 11.3384 7.098 11.0922 7.748C10.8461 8.398 10.523 8.95375 10.123 9.41525L16.3845 15.677L15.6768 16.3845ZM5.73075 10.4615C7.05758 10.4615 8.17775 10.0048 9.09125 9.09125C10.0048 8.17792 10.4615 7.05775 10.4615 5.73075C10.4615 4.40375 10.0048 3.28358 9.09125 2.37025C8.17775 1.45675 7.05758 1 5.73075 1C4.40375 1 3.28358 1.45675 2.37025 2.37025C1.45675 3.28358 1 4.40375 1 5.73075C1 7.05775 1.45675 8.17792 2.37025 9.09125C3.28358 10.0048 4.40375 10.4615 5.73075 10.4615Z\" fill=\"#908A83\"/>\n</svg>\n"
} as const;

export const TAC_SCROLL_TEXTS = ["İlk Alışverişe Özel %10 İndirim Kodu: HOSGELDIN10","1000 TL ve Üzeri Alışverişe Kargo Bedava","Seçili Lisanslı Ürünlerde İndirim Kodu: 23NISAN"] as const;

export const TAC_SCROLL_MS = 4500 as const;

export type TacNavLink = { text: string; href: string; color: string; variant: string };

export type TacMenuColumn = { items: TacNavLink[] };

export type TacMenu = {
  menuName: string;
  mainLink: string;
  color: string;
  paddingX?: number;
  paddingY?: number;
  typographyVariant?: string;
  columns: TacMenuColumn[];
};

export const TAC_NAV_MENUS: TacMenu[] = [
  {
    "menuName": "2. ÜRÜNE %50 AZ ÖDE",
    "mainLink": "/2-urune-50-az-ode",
    "color": "#bf0d3e",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": []
  },
  {
    "menuName": "YATAK ODASI",
    "mainLink": "/yatak-odasi",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Nevresim Takımı",
            "href": "/yatak-odasi-nevresim-takimi",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Nevresim Takımı",
            "href": "/yatak-odasi-nevresim-takimi-tek-kisilik-nevresim-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Nevresim Takımı",
            "href": "/yatak-odasi-nevresim-takimi-cift-kisilik-nevresim-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "King Size Nevresim Takımı",
            "href": "/yatak-odasi-nevresim-takimi-king-size-nevresim-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Nevresim Seti",
            "href": "/yatak-odasi-nevresim-takimi-nevresim-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çarşaf",
            "href": "/yatak-odasi-carsaf",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Çarşaf",
            "href": "/yatak-odasi-carsaf-tek-kisilik-carsaf",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Çarşaf",
            "href": "/yatak-odasi-carsaf-cift-kisilik-carsaf",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "King & Queen Size Çarşaf",
            "href": "/yatak-odasi-carsaf-kingqueen-size-carsaf",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Yorgan",
            "href": "/yatak-odasi-yorgan",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Bambu Yorgan",
            "href": "/yatak-odasi-yorgan-bambu-yorgan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Kaz Tüyü Yorgan",
            "href": "/yatak-odasi-yorgan-kaz-tuyu-yorgan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Tek Kişilik Yorgan",
            "href": "/yatak-odasi-yorgan-tek-kisilik-yorgan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Yorgan",
            "href": "/yatak-odasi-yorgan-cift-kisilik-yorgan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "King Size Yorgan",
            "href": "/yatak-odasi-yorgan-king-size-yorgan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Yatak Örtüsü",
            "href": "/yatak-odasi-yatak-ortusu",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Yatak Örtüsü",
            "href": "/yatak-odasi-yatak-ortusu-tek-kisilik-yatak-ortusu",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Yatak Örtüsü",
            "href": "/yatak-odasi-yatak-ortusu-cift-kisilik-yatak-ortusu",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Yastık",
            "href": "/yatak-odasi-yastik",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Silikon Yastık",
            "href": "/yatak-odasi-yastik-silikon-yastik",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Bambu Yastık",
            "href": "/yatak-odasi-yastik-bambu-yastik",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Yastık Kılıfı",
            "href": "/yatak-odasi-yastik-yastik-kilifi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Yastık Alezi",
            "href": "/yatak-odasi-yastik-yastik-alezi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Uyku Seti",
            "href": "/yatak-odasi-uyku-seti",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Uyku Seti",
            "href": "/yatak-odasi-uyku-seti-tek-kisilik-uyku-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Uyku Seti",
            "href": "/yatak-odasi-uyku-seti-cift-kisilik-uyku-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Alez",
            "href": "/yatak-odasi-alez",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Alez",
            "href": "/yatak-odasi-alez-tek-kisilik-alez",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Alez",
            "href": "/yatak-odasi-alez-cift-kisilik-alez",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Fitted Alez",
            "href": "/yatak-odasi-alez-fitted-alez",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "King Size Alez",
            "href": "/yatak-odasi-alez-king-size",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Battaniye",
            "href": "/yatak-odasi-battaniye",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Battaniye",
            "href": "/yatak-odasi-battaniye-tek-kisilik-battaniye",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Battaniye",
            "href": "/yatak-odasi-battaniye-cift-kisilik-battaniye",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Pike",
            "href": "/yatak-odasi-pike",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Tek Kişilik Pike",
            "href": "/yatak-odasi-pike-tek-kisilik-pike",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çift Kişilik Pike",
            "href": "/yatak-odasi-pike-cift-kisilik-pike",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Pike Takımı",
            "href": "/yatak-odasi-pike-pike-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çeyiz Setleri",
            "href": "/yatak-odasi-ceyiz-setleri",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          }
        ]
      }
    ]
  },
  {
    "menuName": "PERDE",
    "mainLink": "/perde",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Hazır Perde",
            "href": "/perde-hazir-perde",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Fon Perde",
            "href": "/perde-hazir-perde-fon-perde",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Tül Perde",
            "href": "/perde-hazir-perde-tul-perde",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Çocuk Odası Perdeleri",
            "href": "/perde-cocuk-odasi-perdeleri",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Hazır Perde",
            "href": "/perde-cocuk-odasi-perdeleri-hazir-perde",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Kendi Perdeni Tasarla",
            "href": "/aninda-perde",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          }
        ]
      },
      {
        "items": []
      }
    ]
  },
  {
    "menuName": "ANINDA PERDE",
    "mainLink": "/aninda-perde",
    "color": "#bf0d3e",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodySemibold14",
    "columns": []
  },
  {
    "menuName": "BEBEK & ÇOCUK",
    "mainLink": "/bebek-cocuk",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Bebek Yatak Odası",
            "href": "/bebek-cocuk-bebek-yatak-odasi",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Bebek Nevresim Takımı",
            "href": "/bebek-cocuk-bebek-yatak-odasi-bebek-nevresim-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Bebek Battaniye ve Pike",
            "href": "/bebek-cocuk-bebek-yatak-odasi-bebek-battaniye-pike",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Bebek Yastık & Yorgan & Alez",
            "href": "/bebek-cocuk-bebek-yatak-odasi-bebek-yastik-yorgan-alez",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Bebek Banyo",
            "href": "/bebek-cocuk-bebek-banyo",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Bebek Panço",
            "href": "/bebek-cocuk-bebek-banyo-bebek-panco",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Çocuk Yatak Odası",
            "href": "/bebek-cocuk-cocuk-yatak-odasi",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Çocuk Nevresim Takımı",
            "href": "/bebek-cocuk-cocuk-yatak-odasi-cocuk-nevresim-takimi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çocuk Battaniye ve Pike",
            "href": "/bebek-cocuk-cocuk-yatak-odasi-cocuk-battaniye-ve-pike",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Çocuk Banyo",
            "href": "/bebek-cocuk-cocuk-banyo",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Çocuk/Genç Bornoz",
            "href": "/bebek-cocuk-cocuk-banyo-cocukgenc-bornoz",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      }
    ]
  },
  {
    "menuName": "BANYO ",
    "mainLink": "/banyo",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Havlu",
            "href": "/banyo-havlu",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "El Yüz Havlusu",
            "href": "/banyo-havlu-el-yuz-havlusu",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Banyo Havlusu",
            "href": "/banyo-havlu-banyo-havlusu",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Hamam Havlu Seti",
            "href": "/banyo-havlu-hamam-havlu-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Bornoz",
            "href": "/banyo-bornoz",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Kadın Bornoz",
            "href": "/banyo-bornoz-kadin-bornoz",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Erkek Bornoz",
            "href": "/banyo-bornoz-erkek-bornoz",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Aile/Bornoz Seti",
            "href": "/banyo-bornoz-ailebornoz-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Banyo Aksesuarları",
            "href": "/banyo-banyo-aksesuarlari",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Oda Kokusu & Sprey",
            "href": "/banyo-banyo-aksesuarlari-oda-kokusu-sprey",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Çamaşır Sepeti / Çok Amaçlı Sepet",
            "href": "/banyo-banyo-aksesuarlari-camasir-sepeti-cok-amacli-sepet",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Banyo Seti",
            "href": "/banyo-banyo-aksesuarlari-banyo-seti",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Banyo Paspası",
            "href": "/banyo-banyo-aksesuarlari-banyo-paspasi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      }
    ]
  },
  {
    "menuName": "DEKORASYON",
    "mainLink": "/dekorasyon",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Dekoratif Aksesuar",
            "href": "/dekorasyon-dekoratif-aksesuar",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Mumluk & Şamdan",
            "href": "/dekorasyon-dekoratif-aksesuar-mumluk-samdan",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Obje & Biblo",
            "href": "/dekorasyon-dekoratif-aksesuar-obje-biblo",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Abajur",
            "href": "/dekorasyon-dekoratif-aksesuar-abajur",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Vazo",
            "href": "/dekorasyon-dekoratif-aksesuar-vazo",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Dekoratif Sepet",
            "href": "/dekorasyon-dekoratif-aksesuar-dekoratif-sepet",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Dekoratif Tepsi",
            "href": "/dekorasyon-dekoratif-aksesuar-dekoratif-tepsi",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Kırlent",
            "href": "/dekorasyon-dekoratif-aksesuar-kirlent",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Çerçeve",
            "href": "/dekorasyon-cerceve-saat",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Çerçeve",
            "href": "/dekorasyon-cerceve-saat-cerceve",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Halı & Kilim",
            "href": "/dekorasyon-hali-kilim",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          }
        ]
      }
    ]
  },
  {
    "menuName": "LİSANSLI MARKALAR",
    "mainLink": "/lisansli-markalar",
    "color": "",
    "paddingX": 10,
    "paddingY": 12,
    "typographyVariant": "bodyMedium14",
    "columns": [
      {
        "items": [
          {
            "text": "Futbol Kulüpleri",
            "href": "/lisansli-markalar-futbol-kulupleri",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Beşiktaş",
            "href": "/lisansli-markalar-futbol-kulupleri-besiktas",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Fenerbahçe",
            "href": "/lisansli-markalar-futbol-kulupleri-fenerbahce",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Galatasaray",
            "href": "/lisansli-markalar-futbol-kulupleri-galatasaray",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Trabzonspor",
            "href": "/lisansli-markalar-futbol-kulupleri-trabzonspor",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Marvel",
            "href": "/lisansli-markalar-marvel",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Avengers",
            "href": "/lisansli-markalar-marvel-avengers",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Spiderman",
            "href": "/lisansli-markalar-marvel-spiderman",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          },
          {
            "text": "Spidey and Amazing Friends",
            "href": "/lisansli-markalar-marvel-spidey-and-amazing-friends",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Star Wars Karakterleri",
            "href": "/lisansli-markalar-star-wars-karakterleri",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Star Wars",
            "href": "/lisansli-markalar-star-wars-karakterleri-star-wars",
            "color": "#151D2A",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Disney",
            "href": "/lisansli-markalar-disney",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Disney 101 Dalmaçyalı",
            "href": "/lisansli-markalar-disney-disney-101-dalmacyali",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Cars",
            "href": "/lisansli-markalar-disney-disney-cars",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Frozen",
            "href": "/lisansli-markalar-disney-disney-frozen",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Lilo&Stitch",
            "href": "/lisansli-markalar-disney-disney-lilostitch",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Lion King",
            "href": "/lisansli-markalar-disney-disney-lion-king",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Mickey & Minnie Mouse",
            "href": "/lisansli-markalar-disney-disney-mickey-minnie-mouse",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Moana",
            "href": "/lisansli-markalar-disney-disney-moana",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Toy Story",
            "href": "/lisansli-markalar-disney-disney-toy-story",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Winnie The Pooh",
            "href": "/lisansli-markalar-disney-disney-winnie-the-pooh",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Disney Wish",
            "href": "/lisansli-markalar-disney-disney-wish",
            "color": "#0a0000",
            "variant": "bodyRegular14"
          }
        ]
      },
      {
        "items": [
          {
            "text": "Diğer Lisanslar",
            "href": "/lisansli-markalar-diger-lisanslar",
            "color": "#bf0d3e",
            "variant": "bodyMedium16"
          },
          {
            "text": "Barbie",
            "href": "/lisansli-markalar-diger-lisanslar-barbie",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Cry Babies",
            "href": "/lisansli-markalar-diger-lisanslar-cry-babies",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Harika Kanatlar",
            "href": "/lisansli-markalar-diger-lisanslar-harika-kanatlar",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Hello Kitty",
            "href": "/lisansli-markalar-diger-lisanslar-hello-kitty",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Hot Wheels",
            "href": "/lisansli-markalar-diger-lisanslar-hot-wheels",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Kuromi",
            "href": "/lisansli-markalar-diger-lisanslar-kuromi",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Paw Patrol",
            "href": "/lisansli-markalar-diger-lisanslar-paw-patrol",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "PJ Masks",
            "href": "/lisansli-markalar-diger-lisanslar-pj-masks",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Playstation",
            "href": "/lisansli-markalar-diger-lisanslar-playstation",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Sonic",
            "href": "/lisansli-markalar-diger-lisanslar-sonic",
            "color": "#000000",
            "variant": "bodyRegular14"
          },
          {
            "text": "Winx",
            "href": "/lisansli-markalar-diger-lisanslar-winx",
            "color": "#000000",
            "variant": "bodyRegular14"
          }
        ]
      }
    ]
  }
];
