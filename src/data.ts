// Gerado automaticamente a partir do protótipo. 112 receitas.
export type Ingredient = [number | null, string, string, string];

export interface Recipe {
  id: string;
  meal: "cafe" | "almoco" | "lanche" | "janta";
  name: string;
  tag?: string;
  emoji: string;
  hue: number;
  kcal: number;
  p: number;
  c: number;
  f: number;
  ing: Ingredient[];
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    "id": "c1",
    "meal": "cafe",
    "name": "Flatbread de cottage cheese",
    "tag": "🔥 Viral",
    "emoji": "🫓",
    "hue": 45,
    "kcal": 315,
    "p": 31,
    "c": 16,
    "f": 14,
    "ing": [
      [
        100,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        25,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "No liquidificador, bata 100 g de cottage, 1 ovo e a aveia até formar uma massa homogênea.",
      "Despeje numa frigideira antiaderente em fogo médio e deixe firmar ~4 min de cada lado.",
      "À parte, mexa os 2 ovos restantes com sal, pimenta e cebolinha.",
      "Recheie o flatbread com os ovos mexidos e dobre como um wrap."
    ]
  },
  {
    "id": "c2",
    "meal": "cafe",
    "name": "Rabanada proteica (french toast)",
    "tag": "🔥 Gostosa",
    "emoji": "🍞",
    "hue": 32,
    "kcal": 340,
    "p": 30,
    "c": 34,
    "f": 9,
    "ing": [
      [
        2,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        0.5,
        "scoop",
        "whey de baunilha",
        "Suplementos"
      ],
      [
        80,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata o ovo, o whey e o leite numa tigela larga.",
      "Mergulhe cada fatia de pão nessa mistura, dos dois lados.",
      "Doure na frigideira antiaderente untada, ~2 min por lado.",
      "Polvilhe canela por cima e sirva quente."
    ]
  },
  {
    "id": "c3",
    "meal": "cafe",
    "name": "Panqueca de banana e whey",
    "emoji": "🥞",
    "hue": 40,
    "kcal": 320,
    "p": 32,
    "c": 33,
    "f": 8,
    "ing": [
      [
        1,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        20,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "fermento em pó",
        "Mercearia"
      ]
    ],
    "steps": [
      "Amasse a banana e misture os ovos, o whey, a aveia, a canela e uma pitada de fermento.",
      "Aqueça uma frigideira antiaderente em fogo médio-baixo.",
      "Faça panquecas pequenas, ~2 min de cada lado, até dourar."
    ]
  },
  {
    "id": "c4",
    "meal": "cafe",
    "name": "Omelete de espinafre com cottage",
    "emoji": "🍳",
    "hue": 95,
    "kcal": 265,
    "p": 30,
    "c": 6,
    "f": 12,
    "ing": [
      [
        3,
        "un",
        "clara de ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "punhado",
        "espinafre",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue rapidamente o espinafre numa frigideira antiaderente.",
      "Bata as claras com o ovo inteiro, sal e pimenta e despeje sobre o espinafre.",
      "Quando quase firme, adicione o cottage por cima e dobre a omelete."
    ]
  },
  {
    "id": "c5",
    "meal": "cafe",
    "name": "Overnight oats proteico",
    "emoji": "🥣",
    "hue": 25,
    "kcal": 350,
    "p": 34,
    "c": 42,
    "f": 7,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        80,
        "g",
        "frutas vermelhas",
        "Hortifruti"
      ],
      [
        100,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Num pote, misture a aveia, o iogurte, o whey e o leite.",
      "Feche e leve à geladeira por pelo menos 6 h (deixe pronto na noite anterior).",
      "Pela manhã, cubra com as frutas vermelhas e coma gelado."
    ]
  },
  {
    "id": "c6",
    "meal": "cafe",
    "name": "Tapioca com frango desfiado",
    "emoji": "🫓",
    "hue": 55,
    "kcal": 335,
    "p": 33,
    "c": 32,
    "f": 8,
    "ing": [
      [
        40,
        "g",
        "goma de tapioca",
        "Mercearia"
      ],
      [
        100,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "fatia",
        "queijo minas",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe e desfie o frango, temperando com sal.",
      "Peneire a goma de tapioca numa frigideira quente até formar o disco.",
      "Recheie com o frango desfiado e o queijo minas, dobre e sirva."
    ]
  },
  {
    "id": "c7",
    "meal": "cafe",
    "name": "Waffle proteico",
    "emoji": "🧇",
    "hue": 38,
    "kcal": 300,
    "p": 30,
    "c": 28,
    "f": 8,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        null,
        "",
        "fermento em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos, o whey, a aveia, o fermento e a canela até virar uma massa.",
      "Despeje na máquina de waffle (ou frigideira) untada.",
      "Deixe ~4 min até dourar e firmar."
    ]
  },
  {
    "id": "c8",
    "meal": "cafe",
    "name": "Crepioca de queijo",
    "emoji": "🫓",
    "hue": 50,
    "kcal": 260,
    "p": 24,
    "c": 22,
    "f": 8,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "goma de tapioca",
        "Mercearia"
      ],
      [
        1,
        "fatia",
        "queijo minas",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture os ovos, a goma e o sal até ficar homogêneo.",
      "Despeje numa frigideira quente e espalhe.",
      "Recheie com o queijo, dobre e deixe derreter."
    ]
  },
  {
    "id": "c9",
    "meal": "cafe",
    "name": "Mingau de aveia proteico",
    "emoji": "🥣",
    "hue": 22,
    "kcal": 340,
    "p": 30,
    "c": 45,
    "f": 6,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        250,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a aveia com o leite em fogo baixo, mexendo ~5 min.",
      "Fora do fogo, misture o whey (pra não talhar).",
      "Finalize com canela por cima."
    ]
  },
  {
    "id": "c10",
    "meal": "cafe",
    "name": "Ovos mexidos com pão integral",
    "emoji": "🍳",
    "hue": 88,
    "kcal": 300,
    "p": 24,
    "c": 26,
    "f": 12,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        2,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        0.5,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e cebolinha",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Mexa os ovos em fogo baixo com sal e cebolinha, sem deixar secar.",
      "Torre o pão integral.",
      "Sirva com o tomate picado ao lado."
    ]
  },
  {
    "id": "c11",
    "meal": "cafe",
    "name": "Bagel proteico de iogurte grego",
    "tag": "📱 TikTok",
    "emoji": "🥯",
    "hue": 36,
    "kcal": 300,
    "p": 24,
    "c": 40,
    "f": 5,
    "ing": [
      [
        120,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "farinha de trigo",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        null,
        "",
        "fermento em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o iogurte, a farinha e o fermento até formar uma massa que solte da mão.",
      "Modele em formato de bagel (rosca) sobre papel-manteiga.",
      "Pincele o ovo batido e polvilhe gergelim.",
      "Asse a 200°C por ~22 min até dourar."
    ]
  },
  {
    "id": "c12",
    "meal": "cafe",
    "name": "Muffins de ovo com frango e espinafre",
    "emoji": "🧁",
    "hue": 92,
    "kcal": 190,
    "p": 22,
    "c": 4,
    "f": 9,
    "ing": [
      [
        4,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "punhado",
        "espinafre",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos com sal e pimenta e junte o frango cozido desfiado.",
      "Pique o espinafre e o queijo e misture aos ovos.",
      "Distribua em forma de muffin untada, enchendo 3/4 de cada cavidade.",
      "Asse a 180°C por ~20 min até firmar. Guarda até 4 dias na geladeira."
    ]
  },
  {
    "id": "c13",
    "meal": "cafe",
    "name": "Burrito matinal de ovos e feijão",
    "tag": "🔥 Gostosa",
    "emoji": "🌯",
    "hue": 30,
    "kcal": 340,
    "p": 26,
    "c": 34,
    "f": 11,
    "ing": [
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "feijão preto cozido",
        "Mercearia"
      ],
      [
        30,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue o pimentão picado e junte os ovos mexidos com sal.",
      "Aqueça o feijão amassado e a tortilha.",
      "Recheie a tortilha com os ovos, o feijão e o queijo.",
      "Enrole firme dobrando as laterais e doure na frigideira."
    ]
  },
  {
    "id": "c14",
    "meal": "cafe",
    "name": "Pudim de chia proteico de chocolate",
    "emoji": "🍮",
    "hue": 25,
    "kcal": 260,
    "p": 24,
    "c": 22,
    "f": 9,
    "ing": [
      [
        30,
        "g",
        "chia",
        "Mercearia"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        1,
        "punhado",
        "morango",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Dissolva o whey e o cacau no leite mexendo bem.",
      "Adicione a chia e mexa de novo pra não empelotar.",
      "Leve à geladeira por no mínimo 4 h (ou de um dia pro outro).",
      "Mexa antes de servir e finalize com morango picado."
    ]
  },
  {
    "id": "c15",
    "meal": "cafe",
    "name": "Smoothie bowl de frutas vermelhas",
    "emoji": "🥣",
    "hue": 330,
    "kcal": 300,
    "p": 28,
    "c": 34,
    "f": 6,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        80,
        "g",
        "frutas vermelhas",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "granola",
        "Mercearia"
      ]
    ],
    "steps": [
      "Bata o iogurte, o whey, as frutas congeladas e a banana com pouco líquido.",
      "A mistura deve ficar bem espessa, tipo sorvete.",
      "Despeje numa tigela e alise a superfície.",
      "Finalize com granola e mais frutas por cima."
    ]
  },
  {
    "id": "c16",
    "meal": "cafe",
    "name": "French toast bake de forno",
    "tag": "🔥 Gostosa",
    "emoji": "🍞",
    "hue": 34,
    "kcal": 320,
    "p": 24,
    "c": 38,
    "f": 8,
    "ing": [
      [
        4,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o pão em cubos e distribua num refratário.",
      "Bata os ovos com o leite, o whey e a canela.",
      "Despeje sobre o pão e pressione pra absorver.",
      "Asse a 180°C por ~25 min. Porcione pra semana."
    ]
  },
  {
    "id": "c17",
    "meal": "cafe",
    "name": "Cottage com pêssego e nozes",
    "emoji": "🧀",
    "hue": 40,
    "kcal": 240,
    "p": 26,
    "c": 16,
    "f": 9,
    "ing": [
      [
        200,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "pêssego",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "nozes",
        "Mercearia"
      ],
      [
        10,
        "g",
        "mel",
        "Mercearia"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Coloque o cottage no fundo de um pote.",
      "Pique o pêssego e distribua por cima.",
      "Adicione as nozes quebradas e um fio de mel.",
      "Polvilhe canela e sirva gelado."
    ]
  },
  {
    "id": "c18",
    "meal": "cafe",
    "name": "Aveia salgada com ovo e queijo",
    "emoji": "🥚",
    "hue": 88,
    "kcal": 310,
    "p": 21,
    "c": 32,
    "f": 11,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a aveia em água com sal até virar um mingau cremoso.",
      "Frite ou escalfe o ovo à parte.",
      "Misture o queijo na aveia quente pra derreter.",
      "Sirva com o ovo por cima e cebolinha."
    ]
  },
  {
    "id": "c19",
    "meal": "cafe",
    "name": "Shakshuka proteica de forno",
    "tag": "🔥 Gostosa",
    "emoji": "🍳",
    "hue": 12,
    "kcal": 280,
    "p": 22,
    "c": 18,
    "f": 14,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        1,
        "punhado",
        "espinafre",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Aqueça o molho de tomate com a páprica e o grão-de-bico.",
      "Junte o espinafre e deixe murchar.",
      "Abra espaços e quebre os ovos sobre o molho.",
      "Esfarele o feta por cima e tampe até os ovos firmarem."
    ]
  },
  {
    "id": "c20",
    "meal": "cafe",
    "name": "Aveia assada proteica (baked oatmeal)",
    "tag": "🍱 Meal prep",
    "emoji": "🥣",
    "hue": 28,
    "kcal": 340,
    "p": 28,
    "c": 42,
    "f": 8,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        150,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        45,
        "g",
        "banana",
        "Hortifruti"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        3,
        "g",
        "fermento em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Amasse a banana e misture com o ovo, o leite e a canela.",
      "Junte a aveia, o whey e o fermento até formar uma massa.",
      "Despeje num refratário pequeno untado.",
      "Asse a 180°C por ~25 min até firmar. Porcione pra até 4 dias."
    ]
  },
  {
    "id": "c21",
    "meal": "cafe",
    "name": "Overnight oats de morango e amendoim",
    "emoji": "🥣",
    "hue": 335,
    "kcal": 340,
    "p": 34,
    "c": 36,
    "f": 9,
    "ing": [
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        100,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        80,
        "g",
        "morango",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        5,
        "g",
        "mel",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture a aveia, o whey, o leite e o mel num pote.",
      "Junte metade do morango picado e mexa.",
      "Tampe e leve à geladeira de um dia pro outro.",
      "Cubra com o restante do morango e a pasta de amendoim."
    ]
  },
  {
    "id": "a1",
    "meal": "almoco",
    "name": "Frango à parmegiana fit (no forno)",
    "tag": "🔥 Gostosa",
    "emoji": "🍗",
    "hue": 18,
    "kcal": 475,
    "p": 52,
    "c": 24,
    "f": 16,
    "ing": [
      [
        160,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "farinha de rosca integral",
        "Mercearia"
      ],
      [
        20,
        "g",
        "parmesão ralado",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        40,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        100,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        null,
        "",
        "sal e orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o filé, passe no ovo batido e depois na mistura de farinha de rosca + parmesão.",
      "Asse a 200°C por ~20 min, virando na metade, até ficar crocante (sem fritura).",
      "Cubra com o molho de tomate e a mussarela e volte ao forno até gratinar.",
      "Sirva com o arroz integral."
    ]
  },
  {
    "id": "a2",
    "meal": "almoco",
    "name": "Bowl BBQ de frango",
    "tag": "🔥 Viral",
    "emoji": "🍚",
    "hue": 28,
    "kcal": 490,
    "p": 47,
    "c": 45,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "molho barbecue",
        "Temperos e molhos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        50,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        40,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Grelhe e desfie o frango, depois misture no molho barbecue.",
      "Monte o bowl em camadas: arroz, frango BBQ e milho.",
      "Finalize com uma colher de cottage e cebolinha por cima."
    ]
  },
  {
    "id": "a3",
    "meal": "almoco",
    "name": "Escondidinho fit de patinho",
    "tag": "🔥 Gostosa",
    "emoji": "🥔",
    "hue": 35,
    "kcal": 480,
    "p": 44,
    "c": 40,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "batata-doce",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a batata-doce e amasse formando um purê; tempere com sal.",
      "Refogue a carne moída com cebola, alho, sal e pimenta.",
      "Num refratário, faça camada de carne, camada de purê e cubra com mussarela.",
      "Leve ao forno a 200°C até gratinar, ~15 min."
    ]
  },
  {
    "id": "a4",
    "meal": "almoco",
    "name": "Frango grelhado, arroz e brócolis",
    "emoji": "🍗",
    "hue": 12,
    "kcal": 480,
    "p": 48,
    "c": 46,
    "f": 10,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        150,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e limão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o frango com sal, alho e limão e grelhe até dourar.",
      "Cozinhe o brócolis no vapor por ~5 min (deve ficar firme).",
      "Sirva com o arroz integral."
    ]
  },
  {
    "id": "a5",
    "meal": "almoco",
    "name": "Tilápia grelhada com quinoa",
    "emoji": "🐟",
    "hue": 200,
    "kcal": 430,
    "p": 44,
    "c": 35,
    "f": 10,
    "ing": [
      [
        160,
        "g",
        "filé de tilápia",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "quinoa",
        "Mercearia"
      ],
      [
        1,
        "punhado",
        "folhas verdes",
        "Hortifruti"
      ],
      [
        null,
        "",
        "limão e ervas",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a quinoa em água com um pouco de sal (~15 min).",
      "Tempere a tilápia com limão e ervas e grelhe ~3 min de cada lado.",
      "Monte com as folhas verdes ao lado."
    ]
  },
  {
    "id": "a6",
    "meal": "almoco",
    "name": "Strogonoff fit de frango",
    "emoji": "🍲",
    "hue": 24,
    "kcal": 465,
    "p": 46,
    "c": 40,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        100,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        60,
        "g",
        "champignon",
        "Mercearia"
      ],
      [
        null,
        "",
        "mostarda e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure o frango em cubos com sal.",
      "Junte o molho de tomate, o champignon e um fio de mostarda.",
      "Desligue o fogo e incorpore o iogurte (não deixe ferver pra não talhar).",
      "Sirva com o arroz integral."
    ]
  },
  {
    "id": "a7",
    "meal": "almoco",
    "name": "Salmão grelhado com legumes",
    "emoji": "🐟",
    "hue": 14,
    "kcal": 470,
    "p": 42,
    "c": 22,
    "f": 24,
    "ing": [
      [
        150,
        "g",
        "filé de salmão",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "batata-doce",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "abobrinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e limão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o salmão com sal e limão.",
      "Grelhe com a pele pra baixo ~4 min, depois vire por mais 2 min.",
      "Asse ou refogue a batata-doce e a abobrinha e sirva junto."
    ]
  },
  {
    "id": "a8",
    "meal": "almoco",
    "name": "Carne magra com purê de mandioquinha",
    "emoji": "🥩",
    "hue": 10,
    "kcal": 480,
    "p": 46,
    "c": 34,
    "f": 16,
    "ing": [
      [
        150,
        "g",
        "patinho em bife",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "mandioquinha",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "vagem",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o bife com sal e alho e grelhe no ponto que preferir.",
      "Cozinhe a mandioquinha e amasse formando um purê.",
      "Refogue a vagem rapidamente e sirva tudo junto."
    ]
  },
  {
    "id": "a9",
    "meal": "almoco",
    "name": "Yakisoba fit de frango",
    "tag": "🔥 Gostosa",
    "emoji": "🍜",
    "hue": 30,
    "kcal": 460,
    "p": 40,
    "c": 50,
    "f": 10,
    "ing": [
      [
        80,
        "g",
        "macarrão integral",
        "Mercearia"
      ],
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "legumes variados",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o macarrão integral e reserve.",
      "Salteie o frango em tiras com alho em fogo alto.",
      "Junte os legumes (cenoura, brócolis, pimentão), o macarrão e o shoyu e misture."
    ]
  },
  {
    "id": "a10",
    "meal": "almoco",
    "name": "Chili de carne com feijão",
    "emoji": "🍲",
    "hue": 8,
    "kcal": 450,
    "p": 42,
    "c": 38,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "feijão vermelho cozido",
        "Mercearia"
      ],
      [
        100,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "cominho e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue a carne moída com a cebola.",
      "Junte o feijão, o molho de tomate, cominho e pimenta.",
      "Cozinhe em fogo baixo por ~15 min até encorpar."
    ]
  },
  {
    "id": "a11",
    "meal": "almoco",
    "name": "Marmita coreana de frango",
    "tag": "📱 TikTok",
    "emoji": "🍚",
    "hue": 22,
    "kcal": 480,
    "p": 46,
    "c": 48,
    "f": 10,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        100,
        "g",
        "legumes variados",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "molho gochujang",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "páprica defumada e alho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Marine o frango em cubos com iogurte, páprica defumada, alho e sal por ~15 min.",
      "Grelhe ou asse o frango até dourar.",
      "Monte o pote com o arroz e os legumes salteados.",
      "Regue o frango com o gochujang e finalize por cima."
    ]
  },
  {
    "id": "a12",
    "meal": "almoco",
    "name": "Curry tailandês de frango",
    "tag": "🔥 Gostosa",
    "emoji": "🍛",
    "hue": 32,
    "kcal": 480,
    "p": 43,
    "c": 50,
    "f": 12,
    "ing": [
      [
        180,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        60,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "ervilha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "pasta de curry vermelho",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "gengibre",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o arroz integral e reserve.",
      "Sele o frango em cubos até dourar.",
      "Junte a pasta de curry e o gengibre e refogue rápido.",
      "Adicione o leite de coco e os legumes; cozinhe até encorpar e sirva sobre o arroz."
    ]
  },
  {
    "id": "a13",
    "meal": "almoco",
    "name": "Yakisoba fit de camarão",
    "emoji": "🍜",
    "hue": 20,
    "kcal": 430,
    "p": 41,
    "c": 54,
    "f": 6,
    "ing": [
      [
        150,
        "g",
        "camarão limpo",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "macarrão integral",
        "Mercearia"
      ],
      [
        60,
        "g",
        "repolho",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o macarrão al dente e escorra.",
      "Salteie o camarão com alho em fogo alto e reserve.",
      "Refogue os legumes mantendo-os crocantes.",
      "Volte o camarão e o macarrão, regue com shoyu e misture."
    ]
  },
  {
    "id": "a14",
    "meal": "almoco",
    "name": "Moqueca leve de tilápia",
    "emoji": "🐟",
    "hue": 18,
    "kcal": 470,
    "p": 45,
    "c": 40,
    "f": 12,
    "ing": [
      [
        200,
        "g",
        "filé de tilápia",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        50,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "coentro",
        "Hortifruti"
      ],
      [
        null,
        "",
        "azeite",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere a tilápia com limão, alho e sal.",
      "Monte a panela em camadas: cebola, tomate, pimentão e o peixe.",
      "Regue com leite de coco e um fio de azeite; cozinhe tampado ~15 min.",
      "Finalize com coentro e sirva com o arroz."
    ]
  },
  {
    "id": "a15",
    "meal": "almoco",
    "name": "Bowl de salmão teriyaki",
    "tag": "🔥 Gostosa",
    "emoji": "🍣",
    "hue": 8,
    "kcal": 540,
    "p": 38,
    "c": 50,
    "f": 18,
    "ing": [
      [
        130,
        "g",
        "filé de salmão",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        60,
        "g",
        "edamame",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "molho teriyaki light",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "gergelim",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o arroz e o edamame; reserve.",
      "Grelhe o salmão e pincele com o teriyaki no fim.",
      "Corte pepino e cenoura em tiras finas.",
      "Monte o bowl com arroz, salmão e legumes; polvilhe gergelim."
    ]
  },
  {
    "id": "a16",
    "meal": "almoco",
    "name": "Frittata de forno de legumes",
    "emoji": "🍳",
    "hue": 90,
    "kcal": 360,
    "p": 37,
    "c": 10,
    "f": 18,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        2,
        "un",
        "clara de ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        50,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cebola",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Bata os ovos com as claras e o cottage; tempere.",
      "Misture o espinafre, o tomate, a cebola e o peru picado.",
      "Despeje em forma e asse a 180°C por ~22 min até firmar.",
      "Corte em fatias e guarde em potes."
    ]
  },
  {
    "id": "a17",
    "meal": "almoco",
    "name": "Curry de grão-de-bico e tofu",
    "tag": "🌱 Veg",
    "emoji": "🥘",
    "hue": 36,
    "kcal": 520,
    "p": 36,
    "c": 58,
    "f": 16,
    "ing": [
      [
        150,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        120,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        40,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        50,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        50,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "curry em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure o tofu em cubos até formar crosta e reserve.",
      "Refogue cebola, tomate e o curry em pó.",
      "Junte o grão-de-bico e o leite de coco e cozinhe ~10 min.",
      "Adicione o tofu e o espinafre no fim; sirva com o arroz."
    ]
  },
  {
    "id": "a18",
    "meal": "almoco",
    "name": "Burrito bowl de peru moído",
    "emoji": "🌯",
    "hue": 26,
    "kcal": 460,
    "p": 48,
    "c": 45,
    "f": 8,
    "ing": [
      [
        180,
        "g",
        "peito de peru moído",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "feijão preto cozido",
        "Mercearia"
      ],
      [
        40,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        30,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "cominho",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "coentro",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o arroz e reserve.",
      "Refogue o peru moído com cominho e pimenta até dourar.",
      "Aqueça o feijão e o milho temperados.",
      "Monte o bowl com arroz, peru, feijão, milho e tomate; finalize com coentro."
    ]
  },
  {
    "id": "a19",
    "meal": "almoco",
    "name": "Gratinado de atum com batata-doce",
    "emoji": "🧀",
    "hue": 42,
    "kcal": 430,
    "p": 44,
    "c": 38,
    "f": 11,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        180,
        "g",
        "batata-doce",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "requeijão light",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "tomate",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe a batata-doce e amasse com o requeijão.",
      "Refogue cebola e tomate e misture o atum escorrido.",
      "Monte: atum embaixo, purê por cima e o ovo batido.",
      "Cubra com mussarela e gratine a 200°C por ~15 min."
    ]
  },
  {
    "id": "a20",
    "meal": "almoco",
    "name": "Burrito bowl de carne moída",
    "tag": "🍱 Meal prep",
    "emoji": "🌯",
    "hue": 22,
    "kcal": 490,
    "p": 41,
    "c": 56,
    "f": 11,
    "ing": [
      [
        120,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        70,
        "g",
        "feijão preto cozido",
        "Mercearia"
      ],
      [
        40,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        30,
        "g",
        "salsa mexicana",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "tempero para taco",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue a carne em fogo alto com o tempero para taco.",
      "Aqueça o feijão e o milho escorridos.",
      "Monte o pote com arroz na base, carne, feijão e milho.",
      "Finalize com a salsa mexicana. Divide bem em potes pra semana."
    ]
  },
  {
    "id": "a21",
    "meal": "almoco",
    "name": "Bowl de frango com salsa",
    "emoji": "🍚",
    "hue": 16,
    "kcal": 450,
    "p": 45,
    "c": 48,
    "f": 8,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        50,
        "g",
        "feijão preto cozido",
        "Mercearia"
      ],
      [
        60,
        "g",
        "salsa mexicana",
        "Temperos e molhos"
      ],
      [
        5,
        "g",
        "chili em pó",
        "Temperos e molhos"
      ],
      [
        30,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Tempere o frango com o chili e cozinhe com a salsa até desfiar fácil.",
      "Desfie o frango dentro do próprio molho.",
      "Monte o pote com arroz, feijão e o frango.",
      "Finalize com uma colherada de iogurte natural."
    ]
  },
  {
    "id": "a22",
    "meal": "almoco",
    "name": "Bowl de lentilha ao curry",
    "tag": "🌱 Veg",
    "emoji": "🍛",
    "hue": 38,
    "kcal": 480,
    "p": 31,
    "c": 66,
    "f": 11,
    "ing": [
      [
        250,
        "g",
        "lentilha cozida",
        "Mercearia"
      ],
      [
        60,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        8,
        "g",
        "curry em pó",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue cebola e alho no azeite, junte o curry e o tomate picado.",
      "Adicione a lentilha e um pouco de água; cozinhe até encorpar.",
      "Misture o espinafre no fim pra murchar.",
      "Sirva sobre o arroz e finalize com o ovo frito por cima."
    ]
  },
  {
    "id": "a23",
    "meal": "almoco",
    "name": "Bowl de frango cremoso com limão e coentro",
    "tag": "🍱 Meal prep",
    "emoji": "🥗",
    "hue": 100,
    "kcal": 470,
    "p": 44,
    "c": 42,
    "f": 15,
    "ing": [
      [
        170,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        90,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        70,
        "g",
        "batata-doce",
        "Hortifruti"
      ],
      [
        45,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        10,
        "g",
        "coentro",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "jalapeño",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "páprica defumada",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "alho em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o frango com páprica, alho, sal, limão e azeite e asse a 200°C por ~24 min.",
      "Asse a batata-doce em cubos ~10 min; junte o brócolis e asse mais 10 min.",
      "Bata iogurte, coentro, jalapeño e limão até virar um molho cremoso.",
      "Monte o pote com arroz, frango e legumes; leve o molho à parte."
    ]
  },
  {
    "id": "a24",
    "meal": "almoco",
    "name": "Frango grudento com alho e mel",
    "emoji": "🍯",
    "hue": 40,
    "kcal": 380,
    "p": 39,
    "c": 38,
    "f": 8,
    "ing": [
      [
        170,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        90,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        20,
        "g",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "mel",
        "Mercearia"
      ],
      [
        10,
        "ml",
        "molho sriracha",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "gergelim",
        "Mercearia"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Corte o frango em cubos, tempere com alho e pimenta e doure ~10 min.",
      "Junte shoyu, mel e sriracha e deixe apurar até ficar pegajoso.",
      "Finalize com gergelim e cebolinha.",
      "Sirva sobre o arroz e divida nos potes."
    ]
  },
  {
    "id": "a25",
    "meal": "almoco",
    "name": "Arroz de frango à chinesa com ovo",
    "tag": "🍱 Meal prep",
    "emoji": "🍚",
    "hue": 30,
    "kcal": 460,
    "p": 46,
    "c": 48,
    "f": 9,
    "ing": [
      [
        160,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "ervilha",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "molho de pimenta doce",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Use arroz cozido do dia anterior, já frio.",
      "Sele o frango em cubos com alho até dourar; empurre pro lado e mexa o ovo na panela.",
      "Adicione arroz, ervilha, cebola, shoyu e molho de pimenta doce e salteie em fogo alto.",
      "Finalize com cebolinha e divida em porções."
    ]
  },
  {
    "id": "a26",
    "meal": "almoco",
    "name": "Bowl de farro com salmão na harissa",
    "emoji": "🐟",
    "hue": 12,
    "kcal": 500,
    "p": 36,
    "c": 30,
    "f": 24,
    "ing": [
      [
        150,
        "g",
        "filé de salmão",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "farro",
        "Mercearia"
      ],
      [
        60,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "harissa",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o farro em água com sal e escorra.",
      "Passe harissa no salmão e asse ~12 min.",
      "Pique pepino e tomate e tempere com azeite e limão.",
      "Monte o bowl com farro, salada e o salmão por cima."
    ]
  },
  {
    "id": "a27",
    "meal": "almoco",
    "name": "Bowl de tofu crocante com quinoa",
    "tag": "🌱 Veg",
    "emoji": "🍚",
    "hue": 36,
    "kcal": 450,
    "p": 26,
    "c": 45,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "quinoa",
        "Mercearia"
      ],
      [
        50,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "abacate",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Cozinhe a quinoa até secar e ficar soltinha.",
      "Corte o tofu em cubos, tempere com shoyu e asse a 200°C por ~25 min.",
      "Refogue rápido o brócolis e a cenoura no óleo de gergelim.",
      "Monte o bowl com quinoa, tofu, legumes e abacate; finalize com gergelim."
    ]
  },
  {
    "id": "a28",
    "meal": "almoco",
    "name": "Frango tandoori assado com legumes",
    "emoji": "🍗",
    "hue": 18,
    "kcal": 450,
    "p": 40,
    "c": 42,
    "f": 13,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        150,
        "g",
        "batata-doce",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "abobrinha",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Marine o frango no iogurte com alho, gengibre, páprica, cominho e sal por 20 min.",
      "Espalhe batata-doce, abobrinha e pimentão numa assadeira com azeite.",
      "Coloque o frango por cima e asse a 200°C por ~28 min.",
      "Vire na metade pra dourar por igual."
    ]
  },
  {
    "id": "a29",
    "meal": "almoco",
    "name": "Pote de frango marinado com grão-de-bico",
    "tag": "🍱 Meal prep",
    "emoji": "🍗",
    "hue": 22,
    "kcal": 430,
    "p": 50,
    "c": 24,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        70,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o frango com páprica, sal e limão; grelhe e fatie.",
      "Misture o grão-de-bico com tomate, pepino e cebola picados.",
      "Regue com azeite e limão.",
      "Monte o pote com o frango por cima e o feta esfarelado."
    ]
  },
  {
    "id": "l1",
    "meal": "lanche",
    "name": "Wrap de cottage cheese e peru",
    "tag": "🔥 Viral",
    "emoji": "🌯",
    "hue": 48,
    "kcal": 290,
    "p": 30,
    "c": 22,
    "f": 9,
    "ing": [
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        80,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "alface",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Espalhe o cottage sobre a tortilha.",
      "Cubra com as fatias de peito de peru e a alface.",
      "Enrole bem apertado e corte ao meio."
    ]
  },
  {
    "id": "l2",
    "meal": "lanche",
    "name": "Rolinho de frango com queijo",
    "tag": "🔥 Gostosa",
    "emoji": "🍗",
    "hue": 20,
    "kcal": 300,
    "p": 45,
    "c": 6,
    "f": 8,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "salsa e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Abra o peito de frango em bife fino e tempere com alho, salsa e sal.",
      "Coloque a mussarela no centro e enrole formando um rolinho.",
      "Prenda com palito e asse a 200°C por ~20 min até dourar."
    ]
  },
  {
    "id": "l3",
    "meal": "lanche",
    "name": "Cheesecake proteico de pote",
    "tag": "🔥 Gostosa",
    "emoji": "🍰",
    "hue": 330,
    "kcal": 250,
    "p": 28,
    "c": 20,
    "f": 6,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        0.5,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        60,
        "g",
        "frutas vermelhas",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "biscoito integral",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o iogurte grego com o whey até ficar cremoso.",
      "Esfarele o biscoito integral no fundo do pote.",
      "Cubra com o creme e finalize com as frutas vermelhas. Gele antes de comer."
    ]
  },
  {
    "id": "l4",
    "meal": "lanche",
    "name": "Iogurte grego com whey e frutas",
    "emoji": "🥛",
    "hue": 340,
    "kcal": 230,
    "p": 30,
    "c": 18,
    "f": 4,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        0.5,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        80,
        "g",
        "frutas vermelhas",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Misture o whey no iogurte grego.",
      "Cubra com as frutas vermelhas e sirva gelado."
    ]
  },
  {
    "id": "l5",
    "meal": "lanche",
    "name": "Sanduíche integral de atum",
    "emoji": "🥪",
    "hue": 42,
    "kcal": 280,
    "p": 28,
    "c": 26,
    "f": 8,
    "ing": [
      [
        2,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        0.25,
        "un",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        null,
        "",
        "limão e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Escorra bem o atum e misture com a cebola picada, limão e sal.",
      "Recheie o pão integral e sirva."
    ]
  },
  {
    "id": "l6",
    "meal": "lanche",
    "name": "Shake de whey com pasta de amendoim",
    "emoji": "🥤",
    "hue": 35,
    "kcal": 300,
    "p": 32,
    "c": 24,
    "f": 9,
    "ing": [
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        15,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        0.5,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Coloque todos os ingredientes no liquidificador com gelo.",
      "Bata até ficar cremoso e beba na hora."
    ]
  },
  {
    "id": "l7",
    "meal": "lanche",
    "name": "Mug cake proteico (bolo de caneca)",
    "tag": "🔥 Gostosa",
    "emoji": "🧁",
    "hue": 318,
    "kcal": 250,
    "p": 26,
    "c": 24,
    "f": 6,
    "ing": [
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        15,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        null,
        "",
        "cacau em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "fermento em pó",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o whey, a aveia, o ovo, o cacau e uma pitada de fermento numa caneca.",
      "Leve ao micro-ondas por ~1 min.",
      "Espere amornar e coma na própria caneca."
    ]
  },
  {
    "id": "l8",
    "meal": "lanche",
    "name": "Mix de castanhas com iogurte",
    "emoji": "🥜",
    "hue": 32,
    "kcal": 270,
    "p": 22,
    "c": 16,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "castanhas",
        "Mercearia"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Coloque o iogurte numa tigela.",
      "Cubra com as castanhas picadas e canela."
    ]
  },
  {
    "id": "l9",
    "meal": "lanche",
    "name": "Vitamina de frutas com whey",
    "emoji": "🥤",
    "hue": 345,
    "kcal": 280,
    "p": 30,
    "c": 34,
    "f": 4,
    "ing": [
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "morango",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Bata tudo no liquidificador com gelo até ficar cremoso."
    ]
  },
  {
    "id": "l10",
    "meal": "lanche",
    "name": "Torrada integral com ovo e abacate",
    "emoji": "🥑",
    "hue": 100,
    "kcal": 300,
    "p": 18,
    "c": 26,
    "f": 16,
    "ing": [
      [
        2,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "abacate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Torre o pão integral.",
      "Amasse o abacate com sal e pimenta e espalhe nas torradas.",
      "Frite ou faça os ovos pochê e coloque por cima."
    ]
  },
  {
    "id": "l11",
    "meal": "lanche",
    "name": "Sorvete proteico de banana (nice cream)",
    "tag": "📱 TikTok",
    "emoji": "🍦",
    "hue": 325,
    "kcal": 230,
    "p": 26,
    "c": 30,
    "f": 3,
    "ing": [
      [
        1,
        "un",
        "banana congelada",
        "Hortifruti"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        80,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Bata a banana congelada em pedaços no processador com o whey.",
      "Adicione o leite aos poucos até formar um creme de sorvete.",
      "Coma na hora ou leve ao freezer por ~30 min pra firmar."
    ]
  },
  {
    "id": "l12",
    "meal": "lanche",
    "name": "Cookie dough proteico",
    "tag": "📱 TikTok",
    "emoji": "🍪",
    "hue": 34,
    "kcal": 260,
    "p": 24,
    "c": 22,
    "f": 9,
    "ing": [
      [
        30,
        "g",
        "farinha de aveia",
        "Mercearia"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        15,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        50,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        10,
        "g",
        "gotas de chocolate 70%",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture a farinha de aveia, o whey e a pasta de amendoim.",
      "Acrescente o leite aos poucos até virar uma massa de cookie.",
      "Incorpore as gotas de chocolate e coma gelado (não vai ao forno)."
    ]
  },
  {
    "id": "l13",
    "meal": "lanche",
    "name": "Dip de buffalo chicken com cottage",
    "tag": "📱 TikTok",
    "emoji": "🌶️",
    "hue": 12,
    "kcal": 280,
    "p": 38,
    "c": 6,
    "f": 10,
    "ing": [
      [
        120,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        25,
        "g",
        "molho buffalo",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe e desfie o frango.",
      "Bata o cottage até ficar cremoso e misture com o frango e o molho buffalo.",
      "Leve ao forno ~10 min pra gratinar (opcional). Coma com palitos de cenoura e aipo."
    ]
  },
  {
    "id": "l14",
    "meal": "lanche",
    "name": "Wrap proteico de frango",
    "emoji": "🌯",
    "hue": 24,
    "kcal": 300,
    "p": 32,
    "c": 26,
    "f": 7,
    "ing": [
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        100,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "mostarda",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture o frango desfiado com o cottage e a mostarda; tempere.",
      "Espalhe o recheio sobre a tortilha e adicione alface e tomate.",
      "Enrole firme e corte ao meio pra levar."
    ]
  },
  {
    "id": "l15",
    "meal": "lanche",
    "name": "Bowl de iogurte salgado",
    "emoji": "🥣",
    "hue": 100,
    "kcal": 220,
    "p": 22,
    "c": 12,
    "f": 8,
    "ing": [
      [
        170,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        0.5,
        "un",
        "pepino",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Coloque o iogurte grego no fundo do bowl.",
      "Adicione o pepino e o tomate picados.",
      "Regue com azeite e tempere com orégano, sal e pimenta."
    ]
  },
  {
    "id": "l16",
    "meal": "lanche",
    "name": "Patê de atum com pepino",
    "emoji": "🐟",
    "hue": 190,
    "kcal": 210,
    "p": 30,
    "c": 6,
    "f": 6,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        40,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "pepino",
        "Hortifruti"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Escorra o atum e amasse com o iogurte grego.",
      "Tempere com limão, sal e pimenta.",
      "Corte o pepino em palitos e mergulhe no patê."
    ]
  },
  {
    "id": "l17",
    "meal": "lanche",
    "name": "Rolinho de peito de peru",
    "emoji": "🥬",
    "hue": 120,
    "kcal": 230,
    "p": 24,
    "c": 8,
    "f": 10,
    "ing": [
      [
        5,
        "fatia",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "requeijão light",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "cenoura",
        "Hortifruti"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Espalhe o requeijão sobre cada fatia de peru.",
      "Coloque palitos de cenoura e um pouco de alface.",
      "Enrole cada fatia como rolinho e polvilhe orégano."
    ]
  },
  {
    "id": "l18",
    "meal": "lanche",
    "name": "Panqueca salgada de frango",
    "emoji": "🥞",
    "hue": 40,
    "kcal": 300,
    "p": 30,
    "c": 16,
    "f": 12,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        60,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos com a aveia, sal e pimenta.",
      "Despeje na frigideira quente e doure dos dois lados.",
      "Recheie com o frango desfiado e a cebolinha e dobre ao meio."
    ]
  },
  {
    "id": "l19",
    "meal": "lanche",
    "name": "Snack box proteica",
    "emoji": "🍱",
    "hue": 48,
    "kcal": 300,
    "p": 30,
    "c": 6,
    "f": 18,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "queijo minas",
        "Laticínios e frios"
      ],
      [
        3,
        "fatia",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "castanha de caju",
        "Mercearia"
      ]
    ],
    "steps": [
      "Cozinhe os ovos e corte ao meio.",
      "Corte o queijo em cubos.",
      "Organize ovos, queijo, peru e tomate num pote com divisórias.",
      "Complete com um punhado de castanhas e feche."
    ]
  },
  {
    "id": "l20",
    "meal": "lanche",
    "name": "Café proteico gelado (proffee)",
    "tag": "📱 TikTok",
    "emoji": "🥤",
    "hue": 30,
    "kcal": 200,
    "p": 30,
    "c": 8,
    "f": 3,
    "ing": [
      [
        200,
        "ml",
        "café",
        "Mercearia"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        100,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Prepare o café e deixe esfriar.",
      "Na coqueteleira, junte o café, o whey e o leite.",
      "Bata bem até dissolver o whey e sirva com gelo."
    ]
  },
  {
    "id": "l21",
    "meal": "lanche",
    "name": "Sorvete proteico de morango",
    "tag": "📱 TikTok",
    "emoji": "🍦",
    "hue": 340,
    "kcal": 185,
    "p": 27,
    "c": 18,
    "f": 2,
    "ing": [
      [
        200,
        "g",
        "morango congelado",
        "Hortifruti"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ]
    ],
    "steps": [
      "Coloque o morango congelado e o whey no processador.",
      "Bata em potência alta, pingando um pouco de água até virar creme.",
      "Sirva na hora ou congele 1-2 h pra firmar."
    ]
  },
  {
    "id": "l22",
    "meal": "lanche",
    "name": "Mousse de chocolate proteica",
    "tag": "🔥 Gostosa",
    "emoji": "🍫",
    "hue": 300,
    "kcal": 190,
    "p": 32,
    "c": 14,
    "f": 3,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o iogurte grego com o whey de chocolate.",
      "Acrescente o cacau e o adoçante a gosto.",
      "Mexa até ficar liso e aerado; gele por 20 min."
    ]
  },
  {
    "id": "l23",
    "meal": "lanche",
    "name": "Brownie proteico de caneca",
    "tag": "📱 TikTok",
    "emoji": "🍫",
    "hue": 15,
    "kcal": 245,
    "p": 26,
    "c": 15,
    "f": 9,
    "ing": [
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        20,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        10,
        "g",
        "chocolate 70%",
        "Mercearia"
      ]
    ],
    "steps": [
      "Numa caneca, misture o ovo, o iogurte e o whey de chocolate.",
      "Adicione o cacau e mexa até homogêneo.",
      "Espalhe pedaços de chocolate 70% e leve ao micro-ondas ~90 s."
    ]
  },
  {
    "id": "l24",
    "meal": "lanche",
    "name": "Pudim proteico de baunilha",
    "emoji": "🍮",
    "hue": 45,
    "kcal": 195,
    "p": 24,
    "c": 17,
    "f": 3,
    "ing": [
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        10,
        "g",
        "gelatina sem sabor",
        "Mercearia"
      ],
      [
        null,
        "",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Hidrate a gelatina em água e dissolva no micro-ondas.",
      "Bata o leite com o whey de baunilha e o adoçante.",
      "Misture a gelatina e despeje em forminhas; gele por 3 h."
    ]
  },
  {
    "id": "l25",
    "meal": "lanche",
    "name": "Brigadeiro fit de whey",
    "tag": "🔥 Gostosa",
    "emoji": "🍬",
    "hue": 20,
    "kcal": 165,
    "p": 18,
    "c": 13,
    "f": 3,
    "ing": [
      [
        30,
        "g",
        "leite em pó desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey",
        "Suplementos"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        40,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Numa panela, misture o leite em pó, o whey de chocolate e o cacau.",
      "Adicione o leite aos poucos, mexendo até virar massa.",
      "Cozinhe em fogo baixo até desgrudar do fundo; esfrie e enrole em bolinhas."
    ]
  },
  {
    "id": "l26",
    "meal": "lanche",
    "name": "Salada de atum com feijão branco",
    "tag": "🍱 Meal prep",
    "emoji": "🐟",
    "hue": 190,
    "kcal": 290,
    "p": 35,
    "c": 20,
    "f": 7,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        80,
        "g",
        "feijão branco cozido",
        "Mercearia"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "salsinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Escorra o atum e o feijão branco.",
      "Pique tomate, cebola roxa e salsinha.",
      "Misture tudo com azeite, limão e sal.",
      "Sirva gelado. Guarda até 3 dias na geladeira."
    ]
  },
  {
    "id": "l27",
    "meal": "lanche",
    "name": "Nuggets de frango na air fryer",
    "tag": "📱 TikTok",
    "emoji": "🍗",
    "hue": 32,
    "kcal": 210,
    "p": 31,
    "c": 9,
    "f": 5,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        25,
        "g",
        "farinha de rosca integral",
        "Mercearia"
      ],
      [
        null,
        "",
        "páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "alho em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o frango em pedaços de 2-3 cm e tempere com sal, páprica e alho.",
      "Passe no ovo batido e depois na farinha de rosca.",
      "Air fryer a 200°C por ~11 min, virando na metade, até dourar.",
      "Reaqueça na air fryer pra manter a crocância."
    ]
  },
  {
    "id": "l28",
    "meal": "lanche",
    "name": "Bolinhos de brócolis e cheddar",
    "emoji": "🥦",
    "hue": 95,
    "kcal": 250,
    "p": 20,
    "c": 16,
    "f": 12,
    "ing": [
      [
        120,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "queijo cheddar light",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "farinha de rosca integral",
        "Mercearia"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "alho em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o brócolis no vapor, pique fino e esprema pra tirar a água.",
      "Misture com cheddar, ovo, farinha de rosca, cebolinha e alho.",
      "Modele bolinhos numa assadeira com papel-manteiga.",
      "Asse a 200°C por ~20 min, virando na metade, até dourar."
    ]
  },
  {
    "id": "l29",
    "meal": "lanche",
    "name": "Bowl crunch de tofu teriyaki",
    "tag": "🌱 Veg",
    "emoji": "🥢",
    "hue": 132,
    "kcal": 300,
    "p": 19,
    "c": 30,
    "f": 9,
    "ing": [
      [
        100,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        50,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        50,
        "g",
        "edamame",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "molho teriyaki light",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Doure os cubos de tofu na frigideira até ficarem crocantes.",
      "Envolva o tofu no molho teriyaki.",
      "Monte com arroz, edamame, pepino e cenoura ralada.",
      "Finalize com gergelim."
    ]
  },
  {
    "id": "l30",
    "meal": "lanche",
    "name": "Sopa encorpada de lentilha vermelha",
    "emoji": "🍲",
    "hue": 25,
    "kcal": 290,
    "p": 23,
    "c": 34,
    "f": 6,
    "ing": [
      [
        45,
        "g",
        "lentilha vermelha",
        "Mercearia"
      ],
      [
        50,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "cominho",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue cebola, alho e cenoura no azeite com cominho e páprica.",
      "Junte a lentilha e o tomate e cubra com água quente.",
      "Cozinhe ~20 min até desmanchar e bata parte da sopa.",
      "Junte o frango desfiado, ajuste o sal e aqueça mais 5 min."
    ]
  },
  {
    "id": "l31",
    "meal": "lanche",
    "name": "Bolinhos de grão-de-bico com espinafre e feta",
    "tag": "🌱 Veg",
    "emoji": "🧆",
    "hue": 100,
    "kcal": 295,
    "p": 17,
    "c": 31,
    "f": 10,
    "ing": [
      [
        100,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        60,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        12,
        "g",
        "farinha de trigo",
        "Mercearia"
      ],
      [
        4,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Escalde o espinafre, esprema e bata no processador com grão-de-bico, feta, cominho e farinha.",
      "Modele bolinhas achatadas com as mãos enfarinhadas.",
      "Pincele com azeite e asse a 200°C por ~20 min, virando na metade.",
      "Sirva com o iogurte grego temperado como molho."
    ]
  },
  {
    "id": "j1",
    "meal": "janta",
    "name": "Buffalo chicken wrap",
    "tag": "🔥 Viral",
    "emoji": "🌯",
    "hue": 16,
    "kcal": 420,
    "p": 48,
    "c": 26,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "molho buffalo",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        40,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cenoura",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Grelhe o frango em tiras e misture no molho buffalo.",
      "Espalhe o cottage na tortilha.",
      "Adicione o frango, a alface e a cenoura ralada e enrole."
    ]
  },
  {
    "id": "j2",
    "meal": "janta",
    "name": "Pizza de frango (crosta proteica)",
    "tag": "🔥 Gostosa",
    "emoji": "🍕",
    "hue": 6,
    "kcal": 365,
    "p": 44,
    "c": 14,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        40,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Processe/desfie bem o frango cozido e misture com o ovo formando uma massa.",
      "Espalhe numa forma forrada e asse a 200°C por ~12 min pra firmar a base.",
      "Cubra com molho de tomate, mussarela e orégano e volte ao forno até gratinar."
    ]
  },
  {
    "id": "j3",
    "meal": "janta",
    "name": "Almôndegas ao sugo fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍝",
    "hue": 4,
    "kcal": 405,
    "p": 42,
    "c": 24,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e manjericão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture a carne com o ovo, alho e sal e modele as almôndegas.",
      "Doure as almôndegas numa panela.",
      "Junte o molho de tomate e cozinhe por ~10 min. Finalize com manjericão.",
      "Sirva com o arroz integral."
    ]
  },
  {
    "id": "j4",
    "meal": "janta",
    "name": "Omelete recheado de frango",
    "emoji": "🍳",
    "hue": 90,
    "kcal": 340,
    "p": 38,
    "c": 8,
    "f": 16,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        0.5,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.25,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "orégano e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue o frango desfiado com cebola e tomate picados.",
      "Bata os ovos com sal e despeje na frigideira.",
      "Quando firmar, coloque o recheio no centro e dobre a omelete."
    ]
  },
  {
    "id": "j5",
    "meal": "janta",
    "name": "Frango xadrez fit",
    "emoji": "🍗",
    "hue": 26,
    "kcal": 360,
    "p": 42,
    "c": 22,
    "f": 10,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        0.5,
        "un",
        "pimentão",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "gengibre",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Corte o frango em cubos e salteie em fogo alto com pouco óleo.",
      "Adicione o pimentão, o brócolis, o alho e o gengibre.",
      "Finalize com o shoyu light e salteie mais 2 min."
    ]
  },
  {
    "id": "j6",
    "meal": "janta",
    "name": "Salada de atum com grão-de-bico",
    "emoji": "🥗",
    "hue": 120,
    "kcal": 380,
    "p": 34,
    "c": 30,
    "f": 12,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        120,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        0.5,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "pepino",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal e limão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Escorra o atum e o grão-de-bico.",
      "Pique o tomate e o pepino e misture tudo numa tigela.",
      "Tempere com azeite, limão e sal e sirva frio."
    ]
  },
  {
    "id": "j7",
    "meal": "janta",
    "name": "Sopa de legumes com frango",
    "emoji": "🍲",
    "hue": 30,
    "kcal": 320,
    "p": 38,
    "c": 24,
    "f": 6,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "legumes variados",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal e salsa",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue a cebola e o frango em cubos.",
      "Junte os legumes (cenoura, abobrinha, chuchu) e cubra com água.",
      "Cozinhe ~20 min, ajuste o sal e finalize com salsa."
    ]
  },
  {
    "id": "j8",
    "meal": "janta",
    "name": "Camarão salteado com legumes",
    "emoji": "🍤",
    "hue": 15,
    "kcal": 340,
    "p": 40,
    "c": 14,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "camarão limpo",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "abobrinha e pimentão",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Salteie o camarão com alho no azeite ~3 min (não deixe borrachudo).",
      "Junte a abobrinha e o pimentão em tiras.",
      "Finalize com limão e sal."
    ]
  },
  {
    "id": "j9",
    "meal": "janta",
    "name": "Berinjela recheada com carne",
    "tag": "🔥 Gostosa",
    "emoji": "🍆",
    "hue": 285,
    "kcal": 360,
    "p": 38,
    "c": 20,
    "f": 14,
    "ing": [
      [
        1,
        "un",
        "berinjela",
        "Hortifruti"
      ],
      [
        130,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        30,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte a berinjela ao meio e retire parte da polpa.",
      "Refogue a carne com o molho de tomate e a polpa picada.",
      "Recheie as metades, cubra com mussarela e asse a 200°C até gratinar."
    ]
  },
  {
    "id": "j10",
    "meal": "janta",
    "name": "Tofu grelhado com legumes",
    "tag": "🌱 Veg",
    "emoji": "🥗",
    "hue": 135,
    "kcal": 330,
    "p": 28,
    "c": 22,
    "f": 16,
    "ing": [
      [
        180,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        150,
        "g",
        "brócolis e cenoura",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "gengibre",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Corte o tofu em cubos e grelhe até dourar dos lados.",
      "Salteie o brócolis e a cenoura com alho e gengibre.",
      "Junte o tofu e o shoyu e misture rapidamente."
    ]
  },
  {
    "id": "j11",
    "meal": "janta",
    "name": "Frango crispy de air fryer",
    "tag": "📱 TikTok",
    "emoji": "🍗",
    "hue": 28,
    "kcal": 380,
    "p": 50,
    "c": 18,
    "f": 10,
    "ing": [
      [
        170,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "farinha panko integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        null,
        "",
        "páprica, alho e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o frango em iscas e tempere com páprica, alho e sal.",
      "Passe cada isca no ovo batido e depois no panko.",
      "Air fryer a 200°C por ~14 min, virando na metade, até ficar bem crocante."
    ]
  },
  {
    "id": "j12",
    "meal": "janta",
    "name": "Chicken cheddar ranch wrap",
    "tag": "📱 TikTok",
    "emoji": "🌯",
    "hue": 20,
    "kcal": 440,
    "p": 46,
    "c": 28,
    "f": 16,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        30,
        "g",
        "queijo cheddar light",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "molho ranch light",
        "Temperos e molhos"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Grelhe e desfie o frango.",
      "Monte na tortilha com o cheddar, o ranch e a alface.",
      "Enrole e doure na frigideira quente ~1 min de cada lado pra ficar crispy."
    ]
  },
  {
    "id": "j13",
    "meal": "janta",
    "name": "Wrap de atum com cottage",
    "emoji": "🌯",
    "hue": 200,
    "kcal": 380,
    "p": 34,
    "c": 30,
    "f": 12,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        60,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "mostarda e limão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Escorra o atum e misture com o cottage, mostarda e limão.",
      "Aqueça a tortilha rapidamente.",
      "Espalhe o recheio, cubra com alface e tomate e enrole firme."
    ]
  },
  {
    "id": "j14",
    "meal": "janta",
    "name": "Stir-fry de carne com brócolis",
    "emoji": "🥩",
    "hue": 10,
    "kcal": 400,
    "p": 36,
    "c": 20,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "patinho em bife",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimentão",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "gengibre",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Aqueça bem a frigideira e sele a carne em tiras.",
      "Retire a carne e salteie os legumes com alho e gengibre.",
      "Volte a carne, adicione o shoyu e misture por 1 min."
    ]
  },
  {
    "id": "j15",
    "meal": "janta",
    "name": "Abobrinha recheada de tofu",
    "tag": "🌱 Veg",
    "emoji": "🥒",
    "hue": 130,
    "kcal": 330,
    "p": 30,
    "c": 18,
    "f": 16,
    "ing": [
      [
        2,
        "un",
        "abobrinha",
        "Hortifruti"
      ],
      [
        200,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "parmesão ralado",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "cominho e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte as abobrinhas ao meio e retire o miolo.",
      "Esfarele o tofu e refogue com alho, molho e temperos.",
      "Recheie as abobrinhas, polvilhe parmesão e asse a 200°C por ~25 min."
    ]
  },
  {
    "id": "j16",
    "meal": "janta",
    "name": "Hambúrguer fit de peru",
    "tag": "🔥 Gostosa",
    "emoji": "🍔",
    "hue": 22,
    "kcal": 350,
    "p": 35,
    "c": 24,
    "f": 11,
    "ing": [
      [
        150,
        "g",
        "peito de peru moído",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "pão integral",
        "Mercearia"
      ],
      [
        1,
        "punhado",
        "alface",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "mostarda",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "páprica e sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o peru moído e modele o hambúrguer.",
      "Grelhe ~4 min de cada lado.",
      "Monte no pão com alface, tomate e mostarda."
    ]
  },
  {
    "id": "j17",
    "meal": "janta",
    "name": "Salmão grelhado com aspargos",
    "emoji": "🐟",
    "hue": 195,
    "kcal": 420,
    "p": 34,
    "c": 8,
    "f": 27,
    "ing": [
      [
        150,
        "g",
        "filé de salmão",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "aspargos",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal e limão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o salmão com sal, limão e pimenta.",
      "Grelhe com a pele pra baixo até dourar.",
      "Salteie os aspargos com alho e azeite e sirva junto."
    ]
  },
  {
    "id": "j18",
    "meal": "janta",
    "name": "Egg roll na tigela",
    "tag": "🍱 Meal prep",
    "emoji": "🥢",
    "hue": 25,
    "kcal": 460,
    "p": 46,
    "c": 18,
    "f": 21,
    "ing": [
      [
        140,
        "g",
        "carne moída suína",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "repolho",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "cebolinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sriracha",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure a carne com alho e gengibre no óleo de gergelim.",
      "Junte o repolho fatiado e a cenoura ralada e refogue até murchar.",
      "Tempere com o shoyu, abra espaço e mexa o ovo na panela.",
      "Finalize com cebolinha e sriracha a gosto."
    ]
  },
  {
    "id": "j19",
    "meal": "janta",
    "name": "Fajita de frango na assadeira",
    "tag": "🍱 Meal prep",
    "emoji": "🫑",
    "hue": 14,
    "kcal": 470,
    "p": 50,
    "c": 32,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        8,
        "g",
        "tempero para fajita",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Fatie frango, pimentão e cebola e misture com o azeite e o tempero.",
      "Espalhe numa assadeira e asse a 220°C por ~20 min, mexendo na metade.",
      "Esprema limão por cima ao sair do forno.",
      "Sirva com a tortilha. Guarda em potes por até 4 dias."
    ]
  },
  {
    "id": "j20",
    "meal": "janta",
    "name": "Taco bowl de carne (low carb)",
    "emoji": "🌮",
    "hue": 10,
    "kcal": 450,
    "p": 48,
    "c": 25,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "feijão preto cozido",
        "Mercearia"
      ],
      [
        30,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        20,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        10,
        "g",
        "tempero para taco",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue a carne com o tempero para taco e um pouco de água até ficar suculenta.",
      "Pique alface e tomate; escorra feijão e milho.",
      "Monte o pote com base de alface, a carne e os demais itens.",
      "Finalize com o queijo ralado. Monte a alface na hora de comer."
    ]
  },
  {
    "id": "j21",
    "meal": "janta",
    "name": "Frango teriyaki de assadeira",
    "tag": "🍱 Meal prep",
    "emoji": "🍱",
    "hue": 18,
    "kcal": 360,
    "p": 40,
    "c": 20,
    "f": 13,
    "ing": [
      [
        180,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "mel",
        "Mercearia"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "amido de milho",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture shoyu, mel, alho e amido pro molho teriyaki.",
      "Distribua o frango de um lado da assadeira e os legumes do outro.",
      "Pincele o molho e asse a 200°C por ~22 min.",
      "Doure no grill 3-5 min pra caramelizar e divida em potes."
    ]
  },
  {
    "id": "j22",
    "meal": "janta",
    "name": "Macarrão de carne com pimenta",
    "tag": "🔥 Gostosa",
    "emoji": "🍜",
    "hue": 8,
    "kcal": 490,
    "p": 42,
    "c": 40,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        45,
        "g",
        "macarrão integral",
        "Mercearia"
      ],
      [
        45,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "repolho",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "shoyu light",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "gochujang",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "mel",
        "Mercearia"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o macarrão e reserve um pouco da água do cozimento.",
      "Doure a carne em fogo alto até ficar crocante e reserve.",
      "Refogue brócolis, cenoura e repolho até murcharem.",
      "Misture shoyu, gochujang, mel e a água do macarrão; junte tudo e finalize com cebolinha."
    ]
  },
  {
    "id": "j23",
    "meal": "janta",
    "name": "Frango firecracker",
    "tag": "🔥 Gostosa",
    "emoji": "🌶️",
    "hue": 12,
    "kcal": 430,
    "p": 44,
    "c": 36,
    "f": 8,
    "ing": [
      [
        180,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        90,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        20,
        "g",
        "mel",
        "Mercearia"
      ],
      [
        15,
        "g",
        "molho de pimenta",
        "Temperos e molhos"
      ],
      [
        10,
        "ml",
        "vinagre de maçã",
        "Temperos e molhos"
      ],
      [
        5,
        "g",
        "amido de milho",
        "Mercearia"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Corte o frango em cubos e sele em fogo alto até dourar.",
      "Misture mel, molho de pimenta, vinagre e alho.",
      "Junte o molho ao frango e engrosse com o amido dissolvido em água.",
      "Deixe apurar até formar um brilho grudento. Sirva sobre o arroz."
    ]
  },
  {
    "id": "j24",
    "meal": "janta",
    "name": "Salada morna de cevadinha com frango e cogumelo",
    "emoji": "🍗",
    "hue": 34,
    "kcal": 450,
    "p": 40,
    "c": 34,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "cevadinha",
        "Mercearia"
      ],
      [
        80,
        "g",
        "cogumelo",
        "Hortifruti"
      ],
      [
        1,
        "punhado",
        "rúcula",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe a cevadinha al dente e escorra.",
      "Grelhe o frango temperado e fatie.",
      "Refogue o cogumelo com alho e um fio de azeite.",
      "Junte tudo à cevadinha e finalize com rúcula fresca."
    ]
  },
  {
    "id": "j25",
    "meal": "janta",
    "name": "Bowl de bulgur com tofu ao limão e edamame",
    "tag": "🌱 Veg",
    "emoji": "🌿",
    "hue": 135,
    "kcal": 500,
    "p": 37,
    "c": 40,
    "f": 20,
    "ing": [
      [
        200,
        "g",
        "tofu firme",
        "Laticínios e frios"
      ],
      [
        100,
        "g",
        "edamame",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "bulgur",
        "Mercearia"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "salsinha",
        "Hortifruti"
      ],
      [
        null,
        "",
        "hortelã",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Hidrate o bulgur em água quente por ~15 min e escorra.",
      "Doure o tofu em cubos até crocante e regue com limão.",
      "Cozinhe rápido o edamame e pique tomate e ervas.",
      "Misture o bulgur com as ervas e monte com o tofu e o edamame."
    ]
  },
  {
    "id": "j26",
    "meal": "janta",
    "name": "Quinoa com camarão e lentilha ao curry",
    "emoji": "🍤",
    "hue": 20,
    "kcal": 470,
    "p": 41,
    "c": 38,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "camarão limpo",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "quinoa",
        "Mercearia"
      ],
      [
        60,
        "g",
        "lentilha cozida",
        "Mercearia"
      ],
      [
        30,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        null,
        "",
        "curry em pó",
        "Temperos e molhos"
      ],
      [
        1,
        "punhado",
        "espinafre",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a quinoa e a lentilha até ficarem macias.",
      "Refogue o camarão no azeite com o curry por poucos minutos.",
      "Acrescente o leite de coco e o espinafre e deixe encorpar.",
      "Sirva o camarão sobre a quinoa com a lentilha."
    ]
  },
  {
    "id": "j27",
    "meal": "janta",
    "name": "Salada mediterrânea de grão-de-bico com feta",
    "tag": "🌱 Veg",
    "emoji": "🥗",
    "hue": 190,
    "kcal": 490,
    "p": 24,
    "c": 48,
    "f": 22,
    "ing": [
      [
        240,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        40,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        80,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "salsinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Escorra e lave o grão-de-bico.",
      "Pique pepino, tomate, pimentão e cebola roxa.",
      "Misture tudo com o feta esfarelado e a salsinha.",
      "Regue com azeite e limão, tempere e sirva gelado."
    ]
  },
  {
    "id": "j28",
    "meal": "janta",
    "name": "Wrap de tempeh grelhado com homus",
    "tag": "🌱 Veg",
    "emoji": "🌯",
    "hue": 38,
    "kcal": 450,
    "p": 28,
    "c": 45,
    "f": 18,
    "ing": [
      [
        100,
        "g",
        "tempeh",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "tortilha integral",
        "Mercearia"
      ],
      [
        30,
        "g",
        "homus",
        "Mercearia"
      ],
      [
        40,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "shoyu light",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o tempeh em fatias e marine no shoyu por 10 min.",
      "Grelhe o tempeh até dourar dos dois lados.",
      "Espalhe o homus na tortilha e adicione alface, tomate e cebola.",
      "Coloque o tempeh, enrole firme e corte ao meio."
    ]
  },
  {
    "id": "j29",
    "meal": "janta",
    "name": "Bowl grego de frango com feta",
    "emoji": "🥙",
    "hue": 45,
    "kcal": 490,
    "p": 46,
    "c": 32,
    "f": 22,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "quinoa",
        "Mercearia"
      ],
      [
        60,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        10,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o frango com orégano e sal e grelhe.",
      "Pique pepino, tomate e cebola roxa.",
      "Monte com a quinoa cozida na base.",
      "Cubra com o feta esfarelado e regue com azeite."
    ]
  },
  {
    "id": "j30",
    "meal": "janta",
    "name": "Almôndegas de frango ao sugo com abobrinha",
    "tag": "🔥 Gostosa",
    "emoji": "🍝",
    "hue": 6,
    "kcal": 460,
    "p": 50,
    "c": 28,
    "f": 16,
    "ing": [
      [
        150,
        "g",
        "frango moído",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "farinha de rosca integral",
        "Mercearia"
      ],
      [
        120,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        100,
        "g",
        "abobrinha",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "parmesão ralado",
        "Laticínios e frios"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Misture frango, ovo, alho e farinha de rosca e molde as almôndegas.",
      "Asse a 200°C por ~15 min até dourar.",
      "Aqueça no molho de tomate por alguns minutos.",
      "Sirva sobre a abobrinha em fitas e finalize com parmesão."
    ]
  },
  {
    "id": "j31",
    "meal": "janta",
    "name": "Curry de grão-de-bico, espinafre e frango",
    "emoji": "🍛",
    "hue": 38,
    "kcal": 465,
    "p": 37,
    "c": 36,
    "f": 17,
    "ing": [
      [
        120,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        60,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        100,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "curry em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure o frango em cubos no azeite e reserve.",
      "Refogue cebola, alho e gengibre; junte curry e o tomate picado.",
      "Volte o frango, adicione o grão-de-bico e o leite de coco e cozinhe ~12 min.",
      "Misture o espinafre no fim, ajuste o sal e sirva."
    ]
  },
  {
    "id": "x1",
    "meal": "almoco",
    "name": "Frango Teriyaki com Arroz",
    "tag": "🍱 Meal prep",
    "emoji": "🍗",
    "hue": 18,
    "kcal": 430,
    "p": 41,
    "c": 48,
    "f": 9,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        10,
        "ml",
        "mel",
        "Mercearia"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        60,
        "g",
        "brócolis",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture shoyu, mel, gengibre e alho ralados para o molho teriyaki.",
      "Doure o frango em fatias no óleo de gergelim até selar.",
      "Junte o molho e cozinhe até engrossar e caramelizar.",
      "Sirva sobre o arroz com brócolis no vapor e salpique gergelim."
    ]
  },
  {
    "id": "x2",
    "meal": "janta",
    "name": "Katsu de Frango de Forno",
    "tag": "🔥 Gostosa",
    "emoji": "🍱",
    "hue": 36,
    "kcal": 460,
    "p": 43,
    "c": 38,
    "f": 13,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "farinha panko",
        "Mercearia"
      ],
      [
        20,
        "g",
        "farinha de trigo",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "ketchup",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "molho inglês",
        "Temperos e molhos"
      ],
      [
        80,
        "g",
        "repolho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Abra o frango em bife fino, passe na farinha, no ovo e no panko.",
      "Asse a 200°C por 20 min virando na metade, até dourar e ficar crocante.",
      "Misture shoyu, ketchup e molho inglês para o molho katsu.",
      "Sirva fatiado sobre repolho cru bem fininho, regado com o molho."
    ]
  },
  {
    "id": "x3",
    "meal": "almoco",
    "name": "Poke Bowl de Salmão",
    "tag": "📱 TikTok",
    "emoji": "🐟",
    "hue": 200,
    "kcal": 480,
    "p": 33,
    "c": 44,
    "f": 20,
    "ing": [
      [
        120,
        "g",
        "salmão",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        30,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "abacate",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Corte o salmão cru em cubos e marine no shoyu com óleo de gergelim por 10 min.",
      "Monte a tigela com o arroz morno na base.",
      "Distribua o salmão, pepino, cenoura ralada e abacate em fatias.",
      "Finalize com gergelim e um fio da marinada."
    ]
  },
  {
    "id": "x4",
    "meal": "almoco",
    "name": "Bibimbap Coreano",
    "tag": "🔥 Gostosa",
    "emoji": "🍲",
    "hue": 5,
    "kcal": 500,
    "p": 35,
    "c": 50,
    "f": 15,
    "ing": [
      [
        100,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        50,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "broto de feijão",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "gochujang",
        "Temperos e molhos"
      ],
      [
        20,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue a carne moída com shoyu até dourar.",
      "Salteie separadamente cenoura, espinafre e broto de feijão.",
      "Monte o arroz na tigela e disponha carne e legumes em setores.",
      "Frite o ovo com gema mole por cima e sirva com gochujang e óleo de gergelim."
    ]
  },
  {
    "id": "x5",
    "meal": "janta",
    "name": "Bulgogi de Carne",
    "tag": "🍱 Meal prep",
    "emoji": "🥩",
    "hue": 25,
    "kcal": 510,
    "p": 42,
    "c": 40,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "alcatra",
        "Carnes e ovos"
      ],
      [
        30,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        30,
        "g",
        "maçã",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        10,
        "ml",
        "mel",
        "Mercearia"
      ],
      [
        50,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        5,
        "g",
        "gergelim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Fatie a carne bem fina e marine com shoyu, maçã ralada, alho, mel e óleo de gergelim por 20 min.",
      "Aqueça uma frigideira bem quente e grelhe a carne com a cebola em rodelas.",
      "Salteie rápido até caramelizar sem soltar muita água.",
      "Sirva com o arroz e finalize com gergelim."
    ]
  },
  {
    "id": "x6",
    "meal": "almoco",
    "name": "Pad Thai Fit de Camarão",
    "tag": "🔥 Gostosa",
    "emoji": "🍤",
    "hue": 45,
    "kcal": 470,
    "p": 34,
    "c": 50,
    "f": 12,
    "ing": [
      [
        120,
        "g",
        "camarão",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "macarrão de arroz",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "broto de feijão",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "molho de peixe",
        "Temperos e molhos"
      ],
      [
        15,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "amendoim",
        "Mercearia"
      ],
      [
        10,
        "g",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Hidrate o macarrão de arroz até ficar al dente e escorra.",
      "Salteie o camarão, empurre para o lado e mexa o ovo na frigideira.",
      "Junte o macarrão, molho de peixe, shoyu e suco de limão e misture.",
      "Acrescente o broto de feijão, finalize com amendoim triturado e cebolinha."
    ]
  },
  {
    "id": "x7",
    "meal": "janta",
    "name": "Curry Verde Tailandês de Frango",
    "tag": "🔥 Gostosa",
    "emoji": "🍛",
    "hue": 120,
    "kcal": 520,
    "p": 38,
    "c": 35,
    "f": 22,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "ml",
        "leite de coco",
        "Mercearia"
      ],
      [
        20,
        "g",
        "pasta de curry verde",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "abobrinha",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "molho de peixe",
        "Temperos e molhos"
      ],
      [
        80,
        "g",
        "arroz",
        "Mercearia"
      ]
    ],
    "steps": [
      "Refogue a pasta de curry no leite de coco até soltar o aroma.",
      "Junte o frango em cubos e cozinhe até selar.",
      "Adicione abobrinha, pimentão e o molho de peixe e cozinhe até amaciar.",
      "Sirva bem quente acompanhado do arroz."
    ]
  },
  {
    "id": "x8",
    "meal": "almoco",
    "name": "Frango Kung Pao",
    "tag": "🍱 Meal prep",
    "emoji": "🥜",
    "hue": 10,
    "kcal": 500,
    "p": 42,
    "c": 40,
    "f": 18,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        25,
        "g",
        "amendoim",
        "Mercearia"
      ],
      [
        30,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        10,
        "ml",
        "vinagre de arroz",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "pimenta",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        5,
        "g",
        "amido de milho",
        "Mercearia"
      ]
    ],
    "steps": [
      "Corte o frango em cubos e sele em fogo alto até dourar.",
      "Refogue alho, gengibre e pimenta, junte o pimentão.",
      "Misture shoyu, vinagre e amido dissolvido e jogue na panela até engrossar.",
      "Acrescente o amendoim e sirva sobre o arroz."
    ]
  },
  {
    "id": "x9",
    "meal": "lanche",
    "name": "Gyoza de Porco",
    "tag": "📱 TikTok",
    "emoji": "🥟",
    "hue": 60,
    "kcal": 300,
    "p": 24,
    "c": 28,
    "f": 10,
    "ing": [
      [
        100,
        "g",
        "lombo suíno moído",
        "Carnes e ovos"
      ],
      [
        8,
        "un",
        "massa para pastel",
        "Mercearia"
      ],
      [
        50,
        "g",
        "repolho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "cebolinha",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture o lombo moído com repolho picado, cebolinha, alho, shoyu e óleo de gergelim.",
      "Recheie os discos de massa e feche fazendo dobras na borda.",
      "Doure a base numa frigideira antiaderente por 2 min.",
      "Adicione um pouco de líquido, tampe e cozinhe no vapor até a massa ficar translúcida."
    ]
  },
  {
    "id": "x10",
    "meal": "janta",
    "name": "Ramen Proteico",
    "tag": "🔥 Gostosa",
    "emoji": "🍜",
    "hue": 280,
    "kcal": 520,
    "p": 46,
    "c": 50,
    "f": 12,
    "ing": [
      [
        80,
        "g",
        "macarrão",
        "Mercearia"
      ],
      [
        120,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "missô",
        "Temperos e molhos"
      ],
      [
        30,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        50,
        "g",
        "cogumelo",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "milho",
        "Mercearia"
      ],
      [
        10,
        "g",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o frango no caldo temperado com missô e shoyu e desfie.",
      "Cozinhe o ovo por 7 min para gema cremosa e corte ao meio.",
      "Cozinhe o macarrão no próprio caldo com os cogumelos.",
      "Monte a tigela com macarrão, caldo, frango, ovo, milho e cebolinha."
    ]
  },
  {
    "id": "x11",
    "meal": "lanche",
    "name": "Larb - Salada Thai de Carne",
    "tag": "🍱 Meal prep",
    "emoji": "🥗",
    "hue": 90,
    "kcal": 220,
    "p": 25,
    "c": 8,
    "f": 10,
    "ing": [
      [
        120,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        15,
        "ml",
        "molho de peixe",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimenta",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "hortelã",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "coentro",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "alface",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Refogue a carne moída em fogo alto até soltar, sem óleo.",
      "Desligue e tempere com molho de peixe, suco de limão e pimenta.",
      "Misture cebola roxa fatiada, hortelã e coentro picados.",
      "Sirva morno sobre folhas de alface."
    ]
  },
  {
    "id": "x12",
    "meal": "janta",
    "name": "Tofu Apimentado Coreano",
    "tag": "🌱 Veg",
    "emoji": "🌶️",
    "hue": 350,
    "kcal": 430,
    "p": 32,
    "c": 40,
    "f": 16,
    "ing": [
      [
        250,
        "g",
        "tofu",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "edamame",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "gochujang",
        "Temperos e molhos"
      ],
      [
        20,
        "ml",
        "shoyu",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "óleo de gergelim",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "cebolinha",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "arroz",
        "Mercearia"
      ]
    ],
    "steps": [
      "Corte o tofu em cubos e doure numa frigideira antiaderente até firmar.",
      "Misture gochujang, shoyu, alho e óleo de gergelim para o molho.",
      "Envolva o tofu no molho e junte o edamame cozido.",
      "Sirva sobre o arroz com cebolinha picada por cima."
    ]
  },
  {
    "id": "x13",
    "meal": "lanche",
    "name": "Rolinho Vietnamita de Camarão",
    "tag": "📱 TikTok",
    "emoji": "🌯",
    "hue": 160,
    "kcal": 240,
    "p": 20,
    "c": 30,
    "f": 5,
    "ing": [
      [
        3,
        "un",
        "papel de arroz",
        "Mercearia"
      ],
      [
        80,
        "g",
        "camarão",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "macarrão de arroz",
        "Mercearia"
      ],
      [
        30,
        "g",
        "cenoura",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "hortelã",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "molho de peixe",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o camarão e o macarrão de arroz e escorra bem.",
      "Umedeça cada papel de arroz até ficar maleável.",
      "Recheie com alface, macarrão, cenoura, pepino, hortelã e camarão e enrole firme.",
      "Sirva com molho de peixe misturado ao suco de limão."
    ]
  },
  {
    "id": "x14",
    "meal": "cafe",
    "name": "Tamago Sando - Sanduíche de Ovo",
    "tag": "📱 TikTok",
    "emoji": "🥪",
    "hue": 50,
    "kcal": 340,
    "p": 23,
    "c": 28,
    "f": 15,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        2,
        "fatia",
        "pão de forma integral",
        "Mercearia"
      ],
      [
        15,
        "g",
        "maionese",
        "Temperos e molhos"
      ],
      [
        5,
        "g",
        "mostarda",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe os ovos por 9 min, descasque e amasse com garfo.",
      "Misture com maionese e mostarda até virar um creme.",
      "Recheie o pão de forma sem casca com o creme de ovo.",
      "Prense levemente, corte ao meio e sirva."
    ]
  },
  {
    "id": "x15",
    "meal": "almoco",
    "name": "Strogonoff de frango fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍗",
    "hue": 24,
    "kcal": 430,
    "p": 42,
    "c": 38,
    "f": 11,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ],
      [
        80,
        "g",
        "cogumelo paris",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "extrato de tomate",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "mostarda",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue cebola e alho e doure o frango em cubos.",
      "Junte cogumelos, extrato de tomate e mostarda e cozinhe.",
      "Desligue o fogo e misture o iogurte para não talhar.",
      "Sirva com o arroz integral cozido."
    ]
  },
  {
    "id": "x16",
    "meal": "almoco",
    "name": "Escondidinho de carne fit",
    "tag": "🍱 Meal prep",
    "emoji": "🥘",
    "hue": 36,
    "kcal": 460,
    "p": 41,
    "c": 40,
    "f": 13,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        300,
        "g",
        "mandioca",
        "Hortifruti"
      ],
      [
        100,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "extrato de tomate",
        "Temperos e molhos"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a mandioca e amasse com o leite formando purê.",
      "Refogue cebola, alho e a carne moída com extrato de tomate.",
      "Monte a carne no fundo e cubra com o purê.",
      "Espalhe o cottage por cima e leve ao forno para gratinar."
    ]
  },
  {
    "id": "x17",
    "meal": "janta",
    "name": "Moqueca de peixe fit",
    "tag": "🔥 Gostosa",
    "emoji": "🐟",
    "hue": 18,
    "kcal": 390,
    "p": 40,
    "c": 18,
    "f": 16,
    "ing": [
      [
        180,
        "g",
        "filé de tilápia",
        "Carnes e ovos"
      ],
      [
        100,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimentão",
        "Hortifruti"
      ],
      [
        20,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "coentro",
        "Hortifruti"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere a tilápia com limão e sal.",
      "Monte camadas de cebola, tomate e pimentão na panela.",
      "Coloque o peixe, regue o leite de coco e o azeite.",
      "Cozinhe tampado por 15 min e finalize com coentro."
    ]
  },
  {
    "id": "x18",
    "meal": "almoco",
    "name": "Baião de dois fit",
    "tag": "🍱 Meal prep",
    "emoji": "🍲",
    "hue": 45,
    "kcal": 470,
    "p": 33,
    "c": 55,
    "f": 11,
    "ing": [
      [
        80,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        120,
        "g",
        "feijão fradinho",
        "Mercearia"
      ],
      [
        80,
        "g",
        "carne seca dessalgada",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "queijo coalho light",
        "Laticínios e frios"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "cheiro-verde",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o feijão fradinho e reserve o caldo.",
      "Desfie e refogue a carne seca com cebola e alho.",
      "Junte o arroz, o feijão e um pouco do caldo e cozinhe.",
      "Finalize com queijo coalho e cheiro-verde."
    ]
  },
  {
    "id": "x19",
    "meal": "almoco",
    "name": "Frango com quiabo fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍗",
    "hue": 90,
    "kcal": 400,
    "p": 44,
    "c": 22,
    "f": 13,
    "ing": [
      [
        170,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "quiabo",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "fubá",
        "Mercearia"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure o frango em cubos com cebola e alho.",
      "Salteie o quiabo à parte para não embuchar.",
      "Junte o quiabo, tomate e um pouco de água ao frango.",
      "Sirva com angu de fubá cozido."
    ]
  },
  {
    "id": "x20",
    "meal": "almoco",
    "name": "Feijoada light",
    "tag": "🍱 Meal prep",
    "emoji": "🫘",
    "hue": 15,
    "kcal": 480,
    "p": 38,
    "c": 48,
    "f": 13,
    "ing": [
      [
        130,
        "g",
        "feijão preto",
        "Mercearia"
      ],
      [
        80,
        "g",
        "lombo suíno magro",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "carne seca dessalgada",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "paio light",
        "Carnes e ovos"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "laranja",
        "Hortifruti"
      ],
      [
        null,
        "",
        "louro",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Dessalgue as carnes e cozinhe o feijão com louro.",
      "Doure lombo, carne seca e paio com cebola e alho.",
      "Junte as carnes ao feijão e cozinhe até engrossar.",
      "Sirva com couve e gomos de laranja."
    ]
  },
  {
    "id": "x21",
    "meal": "janta",
    "name": "Bobó de camarão fit",
    "tag": "🔥 Gostosa",
    "emoji": "🦐",
    "hue": 28,
    "kcal": 410,
    "p": 36,
    "c": 30,
    "f": 16,
    "ing": [
      [
        160,
        "g",
        "camarão limpo",
        "Carnes e ovos"
      ],
      [
        250,
        "g",
        "mandioca",
        "Hortifruti"
      ],
      [
        80,
        "ml",
        "leite de coco light",
        "Mercearia"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimentão",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "azeite de dendê",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "coentro",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe a mandioca e bata com o leite de coco formando creme.",
      "Refogue cebola, pimentão e tomate no dendê.",
      "Junte o camarão e cozinhe rapidamente.",
      "Misture o creme de mandioca e finalize com coentro."
    ]
  },
  {
    "id": "x22",
    "meal": "almoco",
    "name": "Galinhada fit",
    "tag": "🍱 Meal prep",
    "emoji": "🍚",
    "hue": 50,
    "kcal": 450,
    "p": 40,
    "c": 50,
    "f": 9,
    "ing": [
      [
        160,
        "g",
        "sobrecoxa sem pele",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "arroz integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        null,
        "",
        "açafrão",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "cheiro-verde",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure a sobrecoxa em cubos com cebola, alho e açafrão.",
      "Junte o arroz e refogue rapidamente.",
      "Adicione água quente, tomate e milho e cozinhe.",
      "Finalize com cheiro-verde ao ponto do arroz."
    ]
  },
  {
    "id": "x23",
    "meal": "lanche",
    "name": "Panqueca de carne proteica",
    "tag": "📱 TikTok",
    "emoji": "🌮",
    "hue": 30,
    "kcal": 300,
    "p": 30,
    "c": 22,
    "f": 10,
    "ing": [
      [
        100,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "farinha de aveia",
        "Mercearia"
      ],
      [
        80,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "extrato de tomate",
        "Temperos e molhos"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata ovo, aveia e leite formando a massa da panqueca.",
      "Faça os discos finos em frigideira antiaderente.",
      "Refogue a carne com cebola e extrato de tomate.",
      "Recheie as panquecas e regue com o molho."
    ]
  },
  {
    "id": "x24",
    "meal": "lanche",
    "name": "Cuscuz proteico",
    "tag": "🍱 Meal prep",
    "emoji": "🌽",
    "hue": 48,
    "kcal": 280,
    "p": 26,
    "c": 30,
    "f": 7,
    "ing": [
      [
        80,
        "g",
        "flocão de milho",
        "Mercearia"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "frango desfiado",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "cheiro-verde",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Hidrate o flocão com sal e uma pitada de água.",
      "Misture o frango desfiado, tomate e cheiro-verde.",
      "Prense na cuscuzeira ou forma até firmar.",
      "Sirva com ovos mexidos por cima."
    ]
  },
  {
    "id": "x25",
    "meal": "janta",
    "name": "Vaca atolada fit",
    "tag": "🔥 Gostosa",
    "emoji": "🥩",
    "hue": 20,
    "kcal": 470,
    "p": 42,
    "c": 35,
    "f": 16,
    "ing": [
      [
        180,
        "g",
        "músculo bovino",
        "Carnes e ovos"
      ],
      [
        250,
        "g",
        "mandioca",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        15,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "cheiro-verde",
        "Hortifruti"
      ],
      [
        null,
        "",
        "louro",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Doure o músculo em cubos com cebola, alho e louro.",
      "Cozinhe na pressão com água até ficar macio.",
      "Junte a mandioca em pedaços e cozinhe até atolar.",
      "Finalize com tomate e cheiro-verde."
    ]
  },
  {
    "id": "x26",
    "meal": "janta",
    "name": "Peixe na telha fit",
    "tag": "🔥 Gostosa",
    "emoji": "🐟",
    "hue": 200,
    "kcal": 380,
    "p": 41,
    "c": 16,
    "f": 16,
    "ing": [
      [
        190,
        "g",
        "filé de merluza",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "tomate",
        "Hortifruti"
      ],
      [
        0.5,
        "un",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimentão",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        20,
        "ml",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "limão",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "cheiro-verde",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere a merluza com limão, sal e azeite.",
      "Forre a telha com rodelas de cebola, tomate e pimentão.",
      "Coloque o peixe e cubra com o cottage.",
      "Asse no forno por 20 min e finalize com cheiro-verde."
    ]
  },
  {
    "id": "x27",
    "meal": "cafe",
    "name": "Waffle Proteico Salgado de Frango",
    "tag": "🔥 Gostosa",
    "emoji": "🧇",
    "hue": 35,
    "kcal": 370,
    "p": 32,
    "c": 21,
    "f": 18,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "farinha de aveia",
        "Mercearia"
      ],
      [
        20,
        "g",
        "queijo mussarela",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "frango desfiado",
        "Carnes e ovos"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos com a farinha de aveia e o sal até formar massa homogênea.",
      "Misture o frango desfiado e a mussarela na massa.",
      "Despeje na máquina de waffle quente e feche por 4 a 5 minutos.",
      "Sirva dourado e crocante."
    ]
  },
  {
    "id": "x28",
    "meal": "cafe",
    "name": "Burrito de Café da Manhã",
    "tag": "🔥 Gostosa",
    "emoji": "🌯",
    "hue": 15,
    "kcal": 380,
    "p": 32,
    "c": 22,
    "f": 19,
    "ing": [
      [
        1,
        "un",
        "tortilla integral",
        "Mercearia"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "frango desfiado",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "queijo mussarela",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Mexa os ovos na frigideira com um pouco de sal até ficarem cremosos.",
      "Aqueça a tortilla e recheie com os ovos, o frango e o queijo.",
      "Enrole apertado dobrando as laterais.",
      "Grelhe o burrito na frigideira 1 minuto de cada lado para selar."
    ]
  },
  {
    "id": "x29",
    "meal": "cafe",
    "name": "Cottage Bowl Salgado",
    "emoji": "🥣",
    "hue": 120,
    "kcal": 296,
    "p": 34,
    "c": 11,
    "f": 11,
    "ing": [
      [
        200,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        null,
        "",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o ovo por 8 minutos, descasque e corte ao meio.",
      "Pique o tomate e o pepino em cubinhos.",
      "Monte o cottage na tigela e disponha o ovo e os legumes por cima.",
      "Finalize com orégano e uma pitada de sal."
    ]
  },
  {
    "id": "x30",
    "meal": "cafe",
    "name": "Muffins de Ovo com Espinafre",
    "tag": "🔥 Gostosa",
    "emoji": "🧁",
    "hue": 50,
    "kcal": 350,
    "p": 31,
    "c": 5,
    "f": 23,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "queijo mussarela",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos com sal e misture o espinafre picado, o queijo e o peito de peru.",
      "Distribua a mistura em forminhas de muffin untadas.",
      "Asse em forno a 180C por 18 a 20 minutos até firmar.",
      "Espere amornar e desenforme."
    ]
  },
  {
    "id": "x31",
    "meal": "cafe",
    "name": "Smoothie Proteico de Banana e Aveia",
    "emoji": "🥤",
    "hue": 280,
    "kcal": 374,
    "p": 35,
    "c": 53,
    "f": 4,
    "ing": [
      [
        1,
        "scoop",
        "whey protein",
        "Suplementos"
      ],
      [
        100,
        "g",
        "banana",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        150,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Coloque todos os ingredientes no liquidificador.",
      "Bata por 1 minuto até ficar cremoso.",
      "Ajuste a consistência com mais leite se preferir.",
      "Sirva gelado com canela por cima."
    ]
  },
  {
    "id": "x32",
    "meal": "cafe",
    "name": "Pão de Queijo Fit de Frigideira",
    "tag": "🔥 Gostosa",
    "emoji": "🧀",
    "hue": 45,
    "kcal": 360,
    "p": 25,
    "c": 35,
    "f": 14,
    "ing": [
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "goma de tapioca",
        "Mercearia"
      ],
      [
        40,
        "g",
        "queijo minas",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "whey protein",
        "Suplementos"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture o ovo, a goma de tapioca, o whey e o sal em uma tigela.",
      "Acrescente o queijo minas picado e mexa bem.",
      "Despeje a massa em frigideira antiaderente quente.",
      "Doure 3 minutos de cada lado em fogo baixo."
    ]
  },
  {
    "id": "x33",
    "meal": "cafe",
    "name": "Tapioca Recheada com Frango",
    "emoji": "🫓",
    "hue": 60,
    "kcal": 280,
    "p": 22,
    "c": 33,
    "f": 7,
    "ing": [
      [
        40,
        "g",
        "goma de tapioca",
        "Mercearia"
      ],
      [
        60,
        "g",
        "frango desfiado",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "queijo mussarela",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Espalhe a goma peneirada na frigideira quente até formar o disco.",
      "Quando firmar, vire a tapioca com cuidado.",
      "Recheie com o frango desfiado e o queijo.",
      "Dobre ao meio e sirva quente."
    ]
  },
  {
    "id": "x34",
    "meal": "cafe",
    "name": "Iogurte com Granola Caseira",
    "emoji": "🥛",
    "hue": 25,
    "kcal": 345,
    "p": 31,
    "c": 32,
    "f": 10,
    "ing": [
      [
        150,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "granola",
        "Mercearia"
      ],
      [
        15,
        "g",
        "whey protein",
        "Suplementos"
      ],
      [
        50,
        "g",
        "morango",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Misture o whey ao iogurte até dissolver bem.",
      "Coloque a mistura em uma tigela.",
      "Cubra com a granola caseira e os morangos picados.",
      "Sirva imediatamente para manter a granola crocante."
    ]
  },
  {
    "id": "x35",
    "meal": "cafe",
    "name": "Torrada com Ricota, Ovo e Tomate",
    "emoji": "🍞",
    "hue": 200,
    "kcal": 379,
    "p": 25,
    "c": 25,
    "f": 18,
    "ing": [
      [
        2,
        "fatia",
        "pão integral",
        "Mercearia"
      ],
      [
        60,
        "g",
        "ricota",
        "Laticínios e frios"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Torre as fatias de pão até ficarem crocantes.",
      "Amasse a ricota com sal e espalhe sobre as torradas.",
      "Frite os ovos em frigideira antiaderente.",
      "Monte o ovo e as rodelas de tomate por cima."
    ]
  },
  {
    "id": "x36",
    "meal": "cafe",
    "name": "Mingau Salgado de Aveia com Ovo",
    "emoji": "🍲",
    "hue": 90,
    "kcal": 354,
    "p": 32,
    "c": 28,
    "f": 13,
    "ing": [
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        150,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "frango desfiado",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "queijo mussarela",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Cozinhe a aveia com o leite em fogo baixo até engrossar.",
      "Adicione o frango desfiado e o queijo, mexendo bem.",
      "Abra um espaço no centro e cozinhe o ovo dentro do mingau.",
      "Tempere com sal e sirva quente."
    ]
  },
  {
    "id": "x37",
    "meal": "cafe",
    "name": "Chia Pudding Proteico",
    "tag": "🌱 Veg",
    "emoji": "🍮",
    "hue": 270,
    "kcal": 337,
    "p": 35,
    "c": 29,
    "f": 10,
    "ing": [
      [
        25,
        "g",
        "semente de chia",
        "Mercearia"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        1,
        "scoop",
        "whey protein",
        "Suplementos"
      ],
      [
        50,
        "g",
        "frutas vermelhas",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Dissolva o whey no leite mexendo bem.",
      "Adicione a chia e mexa para não empelotar.",
      "Leve à geladeira por no mínimo 4 horas ou de um dia para o outro.",
      "Sirva com as frutas vermelhas por cima."
    ]
  },
  {
    "id": "x38",
    "meal": "cafe",
    "name": "Protein Pancake de Chocolate",
    "tag": "📱 TikTok",
    "emoji": "🥞",
    "hue": 20,
    "kcal": 349,
    "p": 36,
    "c": 37,
    "f": 10,
    "ing": [
      [
        1,
        "scoop",
        "whey protein",
        "Suplementos"
      ],
      [
        20,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "banana",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ]
    ],
    "steps": [
      "Amasse a banana e misture com o ovo, o whey, a aveia e o cacau.",
      "Bata até formar uma massa homogênea.",
      "Faça panquecas pequenas em frigideira antiaderente quente.",
      "Doure 2 minutos de cada lado e empilhe."
    ]
  },
  {
    "id": "x39",
    "meal": "cafe",
    "name": "Shakshuka de Grão-de-Bico",
    "tag": "🌱 Veg",
    "emoji": "🍳",
    "hue": 5,
    "kcal": 357,
    "p": 23,
    "c": 29,
    "f": 18,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "grão-de-bico cozido",
        "Mercearia"
      ],
      [
        30,
        "g",
        "queijo branco",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Refogue o pimentão e o tomate picados até formar um molho.",
      "Junte o grão-de-bico e tempere com sal e páprica.",
      "Abra espaços no molho e quebre os ovos dentro.",
      "Tampe e cozinhe até as claras firmarem, finalize com queijo esfarelado."
    ]
  },
  {
    "id": "x40",
    "meal": "cafe",
    "name": "Overnight Oats de Morango",
    "emoji": "🍓",
    "hue": 340,
    "kcal": 349,
    "p": 35,
    "c": 43,
    "f": 5,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        1,
        "scoop",
        "whey protein",
        "Suplementos"
      ],
      [
        150,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        80,
        "g",
        "morango",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Misture a aveia, o whey e o leite em um pote com tampa.",
      "Adicione metade dos morangos picados e mexa.",
      "Leve à geladeira de um dia para o outro.",
      "Sirva gelado com o restante dos morangos por cima."
    ]
  },
  {
    "id": "x41",
    "meal": "lanche",
    "name": "Petit gâteau fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍫",
    "hue": 25,
    "kcal": 215,
    "p": 28,
    "c": 13,
    "f": 6,
    "ing": [
      [
        30,
        "g",
        "whey chocolate",
        "Suplementos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        30,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        3,
        "g",
        "fermento em pó",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o ovo, o leite, o whey, o cacau e o adoçante até virar uma massa lisa.",
      "Acrescente o fermento e mexa rapidamente.",
      "Despeje em uma forminha untada e leve ao forno a 200°C por 8 a 10 minutos.",
      "O centro deve ficar molinho. Desenforme e sirva quente."
    ]
  },
  {
    "id": "x42",
    "meal": "lanche",
    "name": "Torta de limão proteica",
    "tag": "📱 TikTok",
    "emoji": "🍋",
    "hue": 55,
    "kcal": 225,
    "p": 26,
    "c": 18,
    "f": 4,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        30,
        "ml",
        "suco de limão",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "farelo de aveia",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o farelo de aveia com um pouco de adoçante e forre o fundo de um pote como base.",
      "Bata o iogurte com o whey, o suco de limão e o adoçante até encorpar.",
      "Despeje o creme sobre a base e alise por cima.",
      "Leve à geladeira por pelo menos 1 hora antes de servir."
    ]
  },
  {
    "id": "x43",
    "meal": "lanche",
    "name": "Beijinho fit",
    "emoji": "🥥",
    "hue": 40,
    "kcal": 180,
    "p": 17,
    "c": 14,
    "f": 6,
    "ing": [
      [
        120,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        20,
        "g",
        "leite em pó desnatado",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "coco ralado",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o iogurte, o whey e o leite em pó até formar uma massa firme.",
      "Adicione metade do coco ralado e o adoçante e mexa bem.",
      "Leve à geladeira por 30 minutos para firmar.",
      "Faça bolinhas e passe no coco ralado restante."
    ]
  },
  {
    "id": "x44",
    "meal": "lanche",
    "name": "Pudim de chocolate proteico",
    "emoji": "🍮",
    "hue": 20,
    "kcal": 175,
    "p": 25,
    "c": 11,
    "f": 3,
    "ing": [
      [
        30,
        "g",
        "whey chocolate",
        "Suplementos"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        8,
        "g",
        "gelatina sem sabor",
        "Mercearia"
      ],
      [
        8,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Dissolva a gelatina sem sabor em um pouco de leite morno.",
      "Bata o restante do leite com o whey, o cacau e o adoçante.",
      "Junte a gelatina dissolvida e misture bem.",
      "Despeje em uma forminha e leve à geladeira por 3 horas até firmar."
    ]
  },
  {
    "id": "x45",
    "meal": "lanche",
    "name": "Pavê proteico",
    "tag": "🔥 Gostosa",
    "emoji": "🍰",
    "hue": 35,
    "kcal": 250,
    "p": 23,
    "c": 22,
    "f": 7,
    "ing": [
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        10,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture o iogurte com o whey e o adoçante para o creme branco.",
      "Separe metade do creme e adicione o cacau para o creme de chocolate.",
      "Monte em camadas em um pote: aveia, creme branco, aveia, creme de chocolate.",
      "Finalize com cacau polvilhado e gele por 1 hora."
    ]
  },
  {
    "id": "x46",
    "meal": "lanche",
    "name": "Banana toffee proteica",
    "emoji": "🍌",
    "hue": 48,
    "kcal": 280,
    "p": 20,
    "c": 30,
    "f": 9,
    "ing": [
      [
        1,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        15,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        100,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        null,
        "g",
        "canela em pó",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte a banana em rodelas e grelhe em frigideira antiaderente até dourar.",
      "Misture o iogurte com o whey até virar um creme.",
      "Monte em um pote alternando creme e banana grelhada.",
      "Regue com a pasta de amendoim aquecida e polvilhe canela."
    ]
  },
  {
    "id": "x47",
    "meal": "lanche",
    "name": "Protein fudge",
    "tag": "📱 TikTok",
    "emoji": "🟤",
    "hue": 15,
    "kcal": 200,
    "p": 18,
    "c": 10,
    "f": 10,
    "ing": [
      [
        25,
        "g",
        "whey chocolate",
        "Suplementos"
      ],
      [
        20,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        8,
        "g",
        "cacau em pó",
        "Mercearia"
      ],
      [
        30,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Misture o whey, o cacau e a pasta de amendoim em uma tigela.",
      "Adicione o leite aos poucos até formar uma massa moldável.",
      "Espalhe em uma forminha forrada e alise por cima.",
      "Leve ao congelador por 30 minutos e corte em quadradinhos."
    ]
  },
  {
    "id": "x48",
    "meal": "lanche",
    "name": "Panqueca doce recheada",
    "emoji": "🥞",
    "hue": 42,
    "kcal": 290,
    "p": 25,
    "c": 30,
    "f": 8,
    "ing": [
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        15,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        1,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Bata o ovo, a aveia, o whey e metade da banana no liquidificador.",
      "Faça as panquecas em frigideira antiaderente dos dois lados.",
      "Recheie com o iogurte grego e o restante da banana em rodelas.",
      "Dobre a panqueca e sirva em seguida."
    ]
  },
  {
    "id": "x49",
    "meal": "lanche",
    "name": "Gelatina proteica",
    "emoji": "🍧",
    "hue": 340,
    "kcal": 150,
    "p": 20,
    "c": 8,
    "f": 2,
    "ing": [
      [
        15,
        "g",
        "gelatina em pó",
        "Mercearia"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        100,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        8,
        "g",
        "gelatina sem sabor",
        "Mercearia"
      ]
    ],
    "steps": [
      "Prepare a gelatina de fruta conforme a embalagem e deixe amornar.",
      "Bata o iogurte com o whey até ficar cremoso.",
      "Misture o iogurte batido à gelatina ainda líquida.",
      "Distribua em taças e leve à geladeira por 3 horas até firmar."
    ]
  },
  {
    "id": "x50",
    "meal": "lanche",
    "name": "Cookies proteicos",
    "tag": "🔥 Gostosa",
    "emoji": "🍪",
    "hue": 33,
    "kcal": 185,
    "p": 16,
    "c": 15,
    "f": 7,
    "ing": [
      [
        40,
        "g",
        "aveia em flocos",
        "Mercearia"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        15,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        15,
        "g",
        "gotas de chocolate",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture a aveia, o whey, a pasta de amendoim e o ovo até formar a massa.",
      "Acrescente as gotas de chocolate e mexa.",
      "Modele os cookies e disponha em uma assadeira forrada.",
      "Asse a 180°C por 12 a 15 minutos até dourar as bordas."
    ]
  },
  {
    "id": "x51",
    "meal": "lanche",
    "name": "Dadinho de leite ninho fit",
    "tag": "📱 TikTok",
    "emoji": "🥛",
    "hue": 210,
    "kcal": 190,
    "p": 18,
    "c": 16,
    "f": 4,
    "ing": [
      [
        120,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "leite em pó desnatado",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        8,
        "g",
        "gelatina sem sabor",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Dissolva a gelatina sem sabor em um pouco de leite morno.",
      "Bata o iogurte com o leite em pó, o whey e o adoçante.",
      "Junte a gelatina e misture bem.",
      "Despeje em um pote raso, gele por 4 horas e corte em cubinhos."
    ]
  },
  {
    "id": "x52",
    "meal": "lanche",
    "name": "Açaí bowl proteico",
    "tag": "📱 TikTok",
    "emoji": "🍇",
    "hue": 280,
    "kcal": 285,
    "p": 21,
    "c": 34,
    "f": 7,
    "ing": [
      [
        100,
        "g",
        "polpa de açaí",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "whey baunilha",
        "Suplementos"
      ],
      [
        1,
        "un",
        "banana",
        "Hortifruti"
      ],
      [
        25,
        "g",
        "granola",
        "Mercearia"
      ],
      [
        null,
        "g",
        "adoçante",
        "Mercearia"
      ]
    ],
    "steps": [
      "Bata a polpa de açaí com o whey, metade da banana e o adoçante até ficar cremoso.",
      "Despeje o creme grosso em uma tigela.",
      "Cubra com o restante da banana em rodelas e a granola.",
      "Sirva imediatamente bem gelado."
    ]
  },
  {
    "id": "x53",
    "meal": "almoco",
    "name": "Frango tikka masala fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍛",
    "hue": 25,
    "kcal": 470,
    "p": 46,
    "c": 38,
    "f": 13,
    "ing": [
      [
        180,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ],
      [
        200,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "garam masala",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "curry em pó",
        "Temperos e molhos"
      ],
      [
        60,
        "g",
        "arroz integral",
        "Mercearia"
      ]
    ],
    "steps": [
      "Corte o frango em cubos e marine com metade do iogurte, alho, gengibre e temperos por 15 min.",
      "Sele o frango numa frigideira quente até dourar e reserve.",
      "Refogue cebola, junte o tomate batido e cozinhe até formar molho encorpado.",
      "Volte o frango, misture o restante do iogurte e ajuste o sal; sirva com o arroz."
    ]
  },
  {
    "id": "x54",
    "meal": "janta",
    "name": "Curry de grão-de-bico",
    "tag": "🌱 Veg",
    "emoji": "🫘",
    "hue": 40,
    "kcal": 420,
    "p": 32,
    "c": 55,
    "f": 10,
    "ing": [
      [
        1,
        "lata",
        "grão-de-bico",
        "Mercearia"
      ],
      [
        200,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        90,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "curry em pó",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cúrcuma",
        "Temperos e molhos"
      ],
      [
        30,
        "g",
        "proteína isolada sem sabor",
        "Suplementos"
      ],
      [
        50,
        "g",
        "espinafre",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Refogue cebola, alho e gengibre com cominho, curry e cúrcuma.",
      "Adicione o tomate batido e cozinhe até apurar.",
      "Junte o grão-de-bico escorrido e um pouco de líquido; cozinhe 10 min.",
      "Desligue, incorpore o espinafre e a proteína dissolvida fora do fogo forte."
    ]
  },
  {
    "id": "x55",
    "meal": "almoco",
    "name": "Dal de lentilha",
    "tag": "🌱 Veg",
    "emoji": "🥣",
    "hue": 50,
    "kcal": 430,
    "p": 33,
    "c": 60,
    "f": 8,
    "ing": [
      [
        120,
        "g",
        "lentilha",
        "Mercearia"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "gengibre",
        "Hortifruti"
      ],
      [
        4,
        "g",
        "cúrcuma",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        2,
        "g",
        "coentro em pó",
        "Temperos e molhos"
      ],
      [
        25,
        "g",
        "proteína isolada sem sabor",
        "Suplementos"
      ]
    ],
    "steps": [
      "Cozinhe a lentilha com a cúrcuma até ficar macia e cremosa.",
      "À parte, refogue cebola, alho, gengibre e cominho.",
      "Junte o tomate picado ao refogado e cozinhe até desmanchar.",
      "Misture tudo à lentilha, ajuste o sal e finalize com a proteína dissolvida."
    ]
  },
  {
    "id": "x56",
    "meal": "janta",
    "name": "Kofta de patinho assada",
    "tag": "🍱 Meal prep",
    "emoji": "🧆",
    "hue": 15,
    "kcal": 400,
    "p": 42,
    "c": 12,
    "f": 19,
    "ing": [
      [
        200,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        4,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "canela",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "salsa",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "farinha de aveia",
        "Mercearia"
      ]
    ],
    "steps": [
      "Misture a carne com cebola ralada, alho, ovo, salsa e especiarias.",
      "Junte a farinha de aveia e modele em formato de charutos alongados.",
      "Disponha numa assadeira e asse a 200°C por cerca de 20 min, virando na metade.",
      "Sirva com salada ou iogurte temperado."
    ]
  },
  {
    "id": "x57",
    "meal": "almoco",
    "name": "Kebab de frango no espeto",
    "tag": "🔥 Gostosa",
    "emoji": "🍢",
    "hue": 30,
    "kcal": 440,
    "p": 48,
    "c": 30,
    "f": 12,
    "ing": [
      [
        200,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        100,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        70,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pão sírio integral",
        "Mercearia"
      ]
    ],
    "steps": [
      "Marine cubos de frango com iogurte, alho, páprica, cominho e limão por 20 min.",
      "Monte os espetos alternando frango, pimentão e cebola.",
      "Grelhe na frigideira ou forno alto até dourar por todos os lados.",
      "Sirva com o pão sírio aquecido."
    ]
  },
  {
    "id": "x58",
    "meal": "almoco",
    "name": "Shawarma fit de frango",
    "tag": "📱 TikTok",
    "emoji": "🌯",
    "hue": 20,
    "kcal": 460,
    "p": 47,
    "c": 40,
    "f": 12,
    "ing": [
      [
        200,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        4,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        2,
        "g",
        "canela",
        "Temperos e molhos"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "pão sírio integral",
        "Mercearia"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Tempere o frango em tiras com páprica, cominho, canela, alho e limão.",
      "Grelhe em frigideira quente até dourar e ficar suculento.",
      "Misture o iogurte com um pouco de alho e limão para o molho.",
      "Recheie o pão com o frango, tomate, pepino e regue com o molho."
    ]
  },
  {
    "id": "x59",
    "meal": "janta",
    "name": "Kibe assado de patinho",
    "tag": "🍱 Meal prep",
    "emoji": "🥙",
    "hue": 35,
    "kcal": 430,
    "p": 40,
    "c": 35,
    "f": 14,
    "ing": [
      [
        180,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "trigo para quibe",
        "Mercearia"
      ],
      [
        60,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "hortelã",
        "Hortifruti"
      ],
      [
        4,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "pimenta síria",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Hidrate o trigo em água por 30 min e esprema bem para tirar o excesso.",
      "Processe o trigo com a carne, cebola, hortelã e especiarias até ligar.",
      "Espalhe numa assadeira, marque losangos e regue com limão.",
      "Asse a 200°C por cerca de 25 min até dourar."
    ]
  },
  {
    "id": "x60",
    "meal": "lanche",
    "name": "Homus com frango desfiado",
    "tag": "🍱 Meal prep",
    "emoji": "🫓",
    "hue": 45,
    "kcal": 300,
    "p": 28,
    "c": 25,
    "f": 10,
    "ing": [
      [
        120,
        "g",
        "grão-de-bico",
        "Mercearia"
      ],
      [
        15,
        "g",
        "tahine",
        "Temperos e molhos"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        100,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        3,
        "g",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata o grão-de-bico cozido com tahine, limão, alho e cominho até ficar cremoso.",
      "Tempere e grelhe o frango, depois desfie em tiras.",
      "Espalhe o homus no prato e cubra com o frango.",
      "Finalize com páprica polvilhada por cima."
    ]
  },
  {
    "id": "x61",
    "meal": "lanche",
    "name": "Falafel assado",
    "tag": "🌱 Veg",
    "emoji": "🧆",
    "hue": 90,
    "kcal": 260,
    "p": 18,
    "c": 32,
    "f": 7,
    "ing": [
      [
        120,
        "g",
        "grão-de-bico",
        "Mercearia"
      ],
      [
        50,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "salsa",
        "Hortifruti"
      ],
      [
        4,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        2,
        "g",
        "coentro em pó",
        "Temperos e molhos"
      ],
      [
        20,
        "g",
        "farinha de grão-de-bico",
        "Mercearia"
      ],
      [
        15,
        "g",
        "proteína isolada sem sabor",
        "Suplementos"
      ]
    ],
    "steps": [
      "Processe o grão-de-bico cru demolhado com cebola, alho, salsa e especiarias.",
      "Junte a farinha e a proteína até dar liga; modele bolinhas.",
      "Disponha na assadeira e pincele com pouco azeite.",
      "Asse a 200°C por 25 min, virando na metade, até dourar."
    ]
  },
  {
    "id": "x62",
    "meal": "almoco",
    "name": "Tabule com frango grelhado",
    "tag": "🌱 Veg",
    "emoji": "🥗",
    "hue": 110,
    "kcal": 420,
    "p": 42,
    "c": 40,
    "f": 10,
    "ing": [
      [
        60,
        "g",
        "trigo para quibe",
        "Mercearia"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "salsa",
        "Hortifruti"
      ],
      [
        15,
        "g",
        "hortelã",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        180,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        4,
        "g",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Hidrate o trigo em água por 30 min e escorra bem.",
      "Misture o trigo com tomate, pepino, salsa e hortelã picados e limão.",
      "Tempere o frango com cominho e grelhe até dourar; fatie.",
      "Sirva o tabule com o frango por cima."
    ]
  },
  {
    "id": "x63",
    "meal": "cafe",
    "name": "Iogurte com especiarias e ovo",
    "tag": "📱 TikTok",
    "emoji": "🥛",
    "hue": 200,
    "kcal": 300,
    "p": 30,
    "c": 20,
    "f": 11,
    "ing": [
      [
        200,
        "g",
        "iogurte natural desnatado",
        "Laticínios e frios"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        2,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        50,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "hortelã",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe os ovos por 8 min, descasque e corte ao meio.",
      "Misture o iogurte com alho ralado, hortelã, cominho e sal.",
      "Rale o pepino, esprema e incorpore ao iogurte.",
      "Sirva os ovos sobre o raita e finalize com páprica."
    ]
  },
  {
    "id": "x64",
    "meal": "cafe",
    "name": "Ovos mexidos à indiana",
    "tag": "🔥 Gostosa",
    "emoji": "🍳",
    "hue": 55,
    "kcal": 320,
    "p": 30,
    "c": 15,
    "f": 17,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "clara de ovo",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        3,
        "g",
        "cúrcuma",
        "Temperos e molhos"
      ],
      [
        3,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "coentro",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Refogue cebola e alho com cúrcuma e cominho até dourar.",
      "Adicione o tomate picado e cozinhe até amaciar.",
      "Junte os ovos batidos com a clara e mexa em fogo baixo.",
      "Finalize com coentro fresco e sirva quente."
    ]
  },
  {
    "id": "x65",
    "meal": "cafe",
    "name": "Shakshuka proteica",
    "tag": "🔥 Gostosa",
    "emoji": "🍳",
    "hue": 12,
    "kcal": 320,
    "p": 23,
    "c": 15,
    "f": 18,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "pimentão vermelho",
        "Hortifruti"
      ],
      [
        60,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        1,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        1,
        "g",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue cebola, alho e pimentão no azeite até murchar.",
      "Junte o tomate picado, páprica e cominho e cozinhe até virar molho.",
      "Abra buracos no molho e quebre os ovos dentro.",
      "Tampe e cozinhe em fogo baixo até as claras firmarem."
    ]
  },
  {
    "id": "x66",
    "meal": "cafe",
    "name": "Frittata de espinafre e ricota",
    "tag": "🍱 Meal prep",
    "emoji": "🥧",
    "hue": 95,
    "kcal": 300,
    "p": 26,
    "c": 7,
    "f": 19,
    "ing": [
      [
        3,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        60,
        "g",
        "ricota",
        "Laticínios e frios"
      ],
      [
        50,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "tomate seco",
        "Mercearia"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        null,
        "g",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata os ovos com a ricota e o sal.",
      "Refogue cebola e espinafre no azeite até murchar.",
      "Despeje os ovos na frigideira, junte o tomate seco e mexa levemente.",
      "Tampe e cozinhe em fogo baixo até dourar por baixo, depois vire."
    ]
  },
  {
    "id": "x67",
    "meal": "almoco",
    "name": "Macarrão proteico com frango",
    "tag": "🍱 Meal prep",
    "emoji": "🍝",
    "hue": 30,
    "kcal": 490,
    "p": 43,
    "c": 56,
    "f": 9,
    "ing": [
      [
        80,
        "g",
        "macarrão integral",
        "Mercearia"
      ],
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        2,
        "g",
        "manjericão",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o macarrão al dente na água com sal.",
      "Sele o frango em cubos no azeite com alho e cebola.",
      "Acrescente o molho de tomate e o manjericão e cozinhe 5 minutos.",
      "Misture o macarrão ao molho e sirva quente."
    ]
  },
  {
    "id": "x68",
    "meal": "janta",
    "name": "Lasanha fit de abobrinha",
    "tag": "🔥 Gostosa",
    "emoji": "🍆",
    "hue": 110,
    "kcal": 420,
    "p": 39,
    "c": 19,
    "f": 20,
    "ing": [
      [
        200,
        "g",
        "abobrinha",
        "Hortifruti"
      ],
      [
        130,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        70,
        "g",
        "ricota",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "mussarela",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Fatie a abobrinha no comprimento e grelhe rápido para secar.",
      "Refogue a carne com cebola e alho e junte o molho de tomate.",
      "Monte camadas de abobrinha, carne e ricota num refratário.",
      "Cubra com mussarela e leve ao forno até gratinar."
    ]
  },
  {
    "id": "x69",
    "meal": "almoco",
    "name": "Frango caprese",
    "tag": "🔥 Gostosa",
    "emoji": "🍅",
    "hue": 5,
    "kcal": 400,
    "p": 48,
    "c": 8,
    "f": 18,
    "ing": [
      [
        160,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "mussarela",
        "Laticínios e frios"
      ],
      [
        100,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        5,
        "un",
        "manjericão",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        5,
        "ml",
        "vinagre balsâmico",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Abra o filé de frango, tempere e grelhe dos dois lados.",
      "Cubra com fatias de tomate e mussarela.",
      "Tampe até derreter o queijo.",
      "Finalize com manjericão, azeite e balsâmico."
    ]
  },
  {
    "id": "x70",
    "meal": "janta",
    "name": "Almôndegas ao sugo",
    "tag": "🍱 Meal prep",
    "emoji": "🧆",
    "hue": 18,
    "kcal": 430,
    "p": 41,
    "c": 18,
    "f": 20,
    "ing": [
      [
        160,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "farinha de aveia",
        "Mercearia"
      ],
      [
        180,
        "g",
        "molho de tomate",
        "Temperos e molhos"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        2,
        "g",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Misture a carne com ovo, aveia, cebola picada e sal.",
      "Modele as almôndegas com as mãos.",
      "Doure as almôndegas na frigideira antiaderente.",
      "Junte o molho de tomate e orégano e cozinhe 10 minutos."
    ]
  },
  {
    "id": "x71",
    "meal": "almoco",
    "name": "Risoto fit de frango",
    "emoji": "🍚",
    "hue": 48,
    "kcal": 470,
    "p": 38,
    "c": 60,
    "f": 8,
    "ing": [
      [
        70,
        "g",
        "arroz arbóreo",
        "Mercearia"
      ],
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        200,
        "ml",
        "caldo de legumes",
        "Temperos e molhos"
      ],
      [
        15,
        "g",
        "queijo parmesão",
        "Laticínios e frios"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        30,
        "g",
        "ervilha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Refogue cebola e o frango em cubos no azeite.",
      "Junte o arroz e mexa por 1 minuto.",
      "Adicione o caldo aos poucos, mexendo até o arroz ficar cremoso.",
      "Finalize com ervilha e parmesão."
    ]
  },
  {
    "id": "x72",
    "meal": "almoco",
    "name": "Salada caesar com frango",
    "tag": "🔥 Gostosa",
    "emoji": "🥗",
    "hue": 82,
    "kcal": 400,
    "p": 45,
    "c": 20,
    "f": 15,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "pão integral",
        "Mercearia"
      ],
      [
        80,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        15,
        "g",
        "queijo parmesão",
        "Laticínios e frios"
      ],
      [
        5,
        "ml",
        "mostarda",
        "Temperos e molhos"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Grelhe o frango temperado e corte em tiras.",
      "Torre o pão em cubos para os croutons.",
      "Misture iogurte, mostarda, alho e parmesão para o molho.",
      "Monte a alface com frango, croutons e o molho por cima."
    ]
  },
  {
    "id": "x73",
    "meal": "janta",
    "name": "Tilápia ao pesto",
    "emoji": "🐟",
    "hue": 130,
    "kcal": 380,
    "p": 41,
    "c": 6,
    "f": 20,
    "ing": [
      [
        180,
        "g",
        "filé de tilápia",
        "Carnes e ovos"
      ],
      [
        15,
        "g",
        "manjericão",
        "Hortifruti"
      ],
      [
        10,
        "g",
        "castanha de caju",
        "Mercearia"
      ],
      [
        15,
        "g",
        "queijo parmesão",
        "Laticínios e frios"
      ],
      [
        10,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "sal",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Bata manjericão, castanha, alho, parmesão e azeite até virar pesto.",
      "Tempere a tilápia e grelhe na frigideira antiaderente.",
      "Espalhe o pesto sobre o peixe.",
      "Aqueça mais 1 minuto e sirva."
    ]
  },
  {
    "id": "x74",
    "meal": "almoco",
    "name": "Bowl grego de frango",
    "tag": "🍱 Meal prep",
    "emoji": "🥙",
    "hue": 200,
    "kcal": 460,
    "p": 42,
    "c": 36,
    "f": 15,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "grão de bico",
        "Mercearia"
      ],
      [
        80,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "queijo feta",
        "Laticínios e frios"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ]
    ],
    "steps": [
      "Tempere o frango com orégano e grelhe em cubos.",
      "Pique pepino e tomate e escorra o grão de bico.",
      "Monte a tigela com todos os ingredientes.",
      "Regue com iogurte, azeite e finalize com feta."
    ]
  },
  {
    "id": "x75",
    "meal": "janta",
    "name": "Souvlaki de frango",
    "tag": "📱 TikTok",
    "emoji": "🍢",
    "hue": 220,
    "kcal": 390,
    "p": 46,
    "c": 12,
    "f": 16,
    "ing": [
      [
        170,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "iogurte natural",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "pepino",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "suco de limão",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        2,
        "g",
        "orégano",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o frango em cubos e marine com limão, alho, azeite e orégano.",
      "Espete os cubos e grelhe até dourar por todos os lados.",
      "Rale o pepino e misture ao iogurte com alho para o tzatziki.",
      "Sirva os espetinhos com o molho."
    ]
  },
  {
    "id": "x76",
    "meal": "lanche",
    "name": "Atum com feijão branco",
    "tag": "🍱 Meal prep",
    "emoji": "🥫",
    "hue": 40,
    "kcal": 300,
    "p": 32,
    "c": 23,
    "f": 6,
    "ing": [
      [
        1,
        "lata",
        "atum em água",
        "Mercearia"
      ],
      [
        120,
        "g",
        "feijão branco",
        "Mercearia"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola roxa",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "suco de limão",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "azeite",
        "Mercearia"
      ],
      [
        5,
        "g",
        "salsinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Escorra o atum e o feijão branco.",
      "Pique tomate, cebola roxa e salsinha.",
      "Misture tudo numa tigela.",
      "Tempere com limão, azeite e sal e sirva frio."
    ]
  },
  {
    "id": "x77",
    "meal": "cafe",
    "name": "Ovos rancheros fit",
    "tag": "🔥 Gostosa",
    "emoji": "🍳",
    "hue": 18,
    "kcal": 330,
    "p": 19,
    "c": 34,
    "f": 13,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "tortilla de milho",
        "Mercearia"
      ],
      [
        60,
        "g",
        "feijão preto",
        "Mercearia"
      ],
      [
        120,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "pimenta jalapeño",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "óleo",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "coentro",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Refogue cebola, alho e tomate picado com a pimenta até formar molho.",
      "Aqueça o feijão e amasse levemente com um pouco do molho.",
      "Frite os ovos no fio de óleo mantendo a gema mole.",
      "Aqueça a tortilla, espalhe o feijão, cubra com o molho e os ovos e finalize com coentro."
    ]
  },
  {
    "id": "x78",
    "meal": "cafe",
    "name": "Burrito matinal de ovo e frango",
    "tag": "🍱 Meal prep",
    "emoji": "🌯",
    "hue": 42,
    "kcal": 345,
    "p": 32,
    "c": 27,
    "f": 11,
    "ing": [
      [
        1,
        "un",
        "tortilla de trigo",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "clara de ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "queijo muçarela",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        5,
        "ml",
        "óleo",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Grelhe o frango em cubos temperado com páprica e sal.",
      "Refogue pimentão e cebola, junte o frango e mexa os ovos com a clara na panela.",
      "Aqueça a tortilla e recheie com a mistura e o queijo.",
      "Enrole firme como burrito e sele na frigideira quente por 1 minuto de cada lado."
    ]
  },
  {
    "id": "x79",
    "meal": "almoco",
    "name": "Bowl mexicano de frango",
    "tag": "🍱 Meal prep",
    "emoji": "🥗",
    "hue": 95,
    "kcal": 480,
    "p": 45,
    "c": 52,
    "f": 11,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        150,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        80,
        "g",
        "feijão preto",
        "Mercearia"
      ],
      [
        40,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        60,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        5,
        "ml",
        "óleo",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Tempere o frango em cubos com cominho, sal e limão e grelhe no fio de óleo.",
      "Aqueça o arroz e o feijão preto temperados.",
      "Monte o bowl com base de arroz, feijão, frango e milho.",
      "Finalize com alface, tomate picado e um esguicho de limão."
    ]
  },
  {
    "id": "x80",
    "meal": "almoco",
    "name": "Enchiladas fit de frango",
    "tag": "🔥 Gostosa",
    "emoji": "🌶️",
    "hue": 8,
    "kcal": 515,
    "p": 47,
    "c": 40,
    "f": 16,
    "ing": [
      [
        2,
        "un",
        "tortilla de milho",
        "Mercearia"
      ],
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "queijo muçarela",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "requeijão",
        "Laticínios e frios"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "un",
        "pimenta jalapeño",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe e desfie o frango temperado com páprica e sal.",
      "Bata tomate, cebola, alho e pimenta e reduza numa panela para o molho.",
      "Recheie as tortillas com frango, enrole e disponha num refratário.",
      "Cubra com o molho, o requeijão e o queijo e leve ao forno até gratinar."
    ]
  },
  {
    "id": "x81",
    "meal": "almoco",
    "name": "Chili con carne fit",
    "tag": "🍱 Meal prep",
    "emoji": "🫘",
    "hue": 22,
    "kcal": 470,
    "p": 43,
    "c": 38,
    "f": 14,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        120,
        "g",
        "feijão carioca",
        "Mercearia"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "milho verde",
        "Mercearia"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Refogue cebola, alho e pimentão e adicione a carne moída para dourar.",
      "Junte cominho, páprica e o tomate picado e cozinhe até apurar.",
      "Acrescente o feijão e o milho e deixe ferver por 10 minutos.",
      "Ajuste o sal e sirva bem quente."
    ]
  },
  {
    "id": "x82",
    "meal": "almoco",
    "name": "Sopa azteca de frango",
    "tag": "🔥 Gostosa",
    "emoji": "🍲",
    "hue": 30,
    "kcal": 430,
    "p": 42,
    "c": 30,
    "f": 15,
    "ing": [
      [
        130,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        200,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "tortilla de milho",
        "Mercearia"
      ],
      [
        40,
        "g",
        "abacate",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "queijo muçarela",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "pimenta jalapeño",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "coentro",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o frango, desfie e reserve o caldo.",
      "Bata tomate, cebola e pimenta, refogue e junte ao caldo para o creme.",
      "Adicione o frango desfiado e deixe ferver por 5 minutos.",
      "Sirva com tiras de tortilla tostada, abacate, queijo, coentro e limão."
    ]
  },
  {
    "id": "x83",
    "meal": "janta",
    "name": "Fajitas de frango",
    "tag": "🔥 Gostosa",
    "emoji": "🫓",
    "hue": 48,
    "kcal": 440,
    "p": 46,
    "c": 30,
    "f": 13,
    "ing": [
      [
        150,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        1,
        "un",
        "tortilla de trigo",
        "Mercearia"
      ],
      [
        100,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "óleo",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Corte o frango em tiras e tempere com páprica, cominho, sal e limão.",
      "Grelhe em fogo alto no óleo até dourar e reserve.",
      "Na mesma frigideira salteie pimentão e cebola em tiras al dente.",
      "Junte tudo e sirva na tortilla quente."
    ]
  },
  {
    "id": "x84",
    "meal": "janta",
    "name": "Tacos de alface com carne moída",
    "tag": "📱 TikTok",
    "emoji": "🥬",
    "hue": 110,
    "kcal": 380,
    "p": 40,
    "c": 14,
    "f": 17,
    "ing": [
      [
        150,
        "g",
        "patinho moído",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        80,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "queijo muçarela",
        "Laticínios e frios"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "cominho",
        "Temperos e molhos"
      ],
      [
        null,
        "un",
        "pimenta jalapeño",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Doure a carne moída com cebola, cominho e sal.",
      "Separe folhas grandes de alface para servir de casquinha.",
      "Preencha cada folha com a carne e monte como taco.",
      "Cubra com tomate, queijo ralado, pimenta e limão."
    ]
  },
  {
    "id": "x85",
    "meal": "janta",
    "name": "Carne desfiada mexicana",
    "tag": "🍱 Meal prep",
    "emoji": "🥩",
    "hue": 12,
    "kcal": 420,
    "p": 44,
    "c": 28,
    "f": 14,
    "ing": [
      [
        160,
        "g",
        "acém",
        "Carnes e ovos"
      ],
      [
        80,
        "g",
        "feijão preto",
        "Mercearia"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "cominho",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o acém na pressão até ficar macio e desfie.",
      "Refogue cebola, alho e pimentão com páprica e cominho.",
      "Junte a carne desfiada e o tomate picado e apure o molho.",
      "Sirva com o feijão preto aquecido ao lado."
    ]
  },
  {
    "id": "x86",
    "meal": "janta",
    "name": "Camarão à mexicana",
    "tag": "🔥 Gostosa",
    "emoji": "🦐",
    "hue": 5,
    "kcal": 430,
    "p": 40,
    "c": 32,
    "f": 12,
    "ing": [
      [
        180,
        "g",
        "camarão",
        "Carnes e ovos"
      ],
      [
        100,
        "g",
        "arroz",
        "Mercearia"
      ],
      [
        150,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        50,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        2,
        "dente",
        "alho",
        "Hortifruti"
      ],
      [
        1,
        "un",
        "limão",
        "Hortifruti"
      ],
      [
        10,
        "ml",
        "óleo",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "coentro",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Tempere o camarão com alho, sal e limão.",
      "Refogue cebola e pimentão no óleo, junte o tomate e cozinhe até formar molho.",
      "Adicione o camarão e cozinhe por 4 minutos até ficar rosado.",
      "Finalize com coentro e sirva sobre o arroz."
    ]
  },
  {
    "id": "x87",
    "meal": "lanche",
    "name": "Quesadilla fit de frango",
    "tag": "📱 TikTok",
    "emoji": "🧀",
    "hue": 40,
    "kcal": 315,
    "p": 30,
    "c": 26,
    "f": 11,
    "ing": [
      [
        1,
        "un",
        "tortilla de trigo",
        "Mercearia"
      ],
      [
        60,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        25,
        "g",
        "queijo muçarela",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "pimentão",
        "Hortifruti"
      ],
      [
        20,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Grelhe e desfie o frango temperado com páprica.",
      "Recheie metade da tortilla com frango, queijo, pimentão e cebola.",
      "Dobre e doure na frigideira antiaderente dos dois lados até o queijo derreter.",
      "Corte em triângulos e sirva."
    ]
  },
  {
    "id": "x88",
    "meal": "lanche",
    "name": "Tostada de feijão com queijo",
    "tag": "🌱 Veg",
    "emoji": "🫓",
    "hue": 78,
    "kcal": 250,
    "p": 15,
    "c": 34,
    "f": 6,
    "ing": [
      [
        1,
        "un",
        "tortilla de milho",
        "Mercearia"
      ],
      [
        80,
        "g",
        "feijão preto",
        "Mercearia"
      ],
      [
        60,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        60,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "coentro",
        "Hortifruti"
      ],
      [
        null,
        "un",
        "pimenta jalapeño",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Toste a tortilla no forno ou frigideira até ficar crocante.",
      "Amasse o feijão preto temperado e espalhe sobre a tortilla.",
      "Cubra com o queijo cottage e o tomate picado.",
      "Finalize com coentro e pimenta a gosto."
    ]
  },
  {
    "id": "x89",
    "meal": "lanche",
    "name": "Ovo recheado com atum",
    "tag": "🔥 Gostosa",
    "emoji": "🥚",
    "hue": 45,
    "kcal": 230,
    "p": 24,
    "c": 3,
    "f": 14,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "atum",
        "Mercearia"
      ],
      [
        20,
        "g",
        "requeijão light",
        "Laticínios e frios"
      ],
      [
        null,
        "g",
        "mostarda",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe os ovos por 9 min e corte ao meio, retirando as gemas.",
      "Amasse as gemas com o atum, o requeijão e a mostarda.",
      "Tempere com sal e cebolinha e recheie as claras.",
      "Sirva gelado."
    ]
  },
  {
    "id": "x90",
    "meal": "lanche",
    "name": "Edamame temperado",
    "tag": "🌱 Veg",
    "emoji": "🫛",
    "hue": 110,
    "kcal": 210,
    "p": 18,
    "c": 14,
    "f": 9,
    "ing": [
      [
        150,
        "g",
        "edamame",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "gergelim",
        "Mercearia"
      ],
      [
        null,
        "g",
        "sal",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "pimenta",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Cozinhe o edamame em água fervente por 5 min e escorra.",
      "Tempere com sal, pimenta e gergelim.",
      "Sirva morno ou gelado, chupando os grãos das vagens."
    ]
  },
  {
    "id": "x91",
    "meal": "lanche",
    "name": "Mini quiche fit de frigideira",
    "tag": "🔥 Gostosa",
    "emoji": "🍳",
    "hue": 30,
    "kcal": 270,
    "p": 24,
    "c": 3,
    "f": 17,
    "ing": [
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "peito de peru",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "queijo minas",
        "Laticínios e frios"
      ],
      [
        30,
        "g",
        "espinafre",
        "Hortifruti"
      ],
      [
        30,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Bata os ovos com o leite e uma pitada de sal.",
      "Junte o peito de peru picado, o queijo e o espinafre.",
      "Despeje em forminhas ou frigideira antiaderente tampada.",
      "Cozinhe em fogo baixo por 8 min até firmar."
    ]
  },
  {
    "id": "x92",
    "meal": "lanche",
    "name": "Bolinho de atum assado",
    "tag": "📱 TikTok",
    "emoji": "🐟",
    "hue": 200,
    "kcal": 300,
    "p": 35,
    "c": 14,
    "f": 10,
    "ing": [
      [
        120,
        "g",
        "atum",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        20,
        "g",
        "aveia",
        "Mercearia"
      ],
      [
        30,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "salsa",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Misture o atum escorrido, o ovo, a aveia e a cebola picada.",
      "Tempere com salsa e sal e modele bolinhos.",
      "Disponha em forma forrada e leve ao forno a 200°C.",
      "Asse por 20 min, virando na metade do tempo."
    ]
  },
  {
    "id": "x93",
    "meal": "lanche",
    "name": "Chips de grão-de-bico com dip",
    "tag": "🌱 Veg",
    "emoji": "🧆",
    "hue": 38,
    "kcal": 260,
    "p": 24,
    "c": 34,
    "f": 6,
    "ing": [
      [
        100,
        "g",
        "grão-de-bico",
        "Mercearia"
      ],
      [
        150,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        5,
        "g",
        "azeite",
        "Temperos e molhos"
      ],
      [
        null,
        "g",
        "páprica",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Seque o grão-de-bico cozido e misture com azeite e páprica.",
      "Asse a 200°C por 25 min até ficar crocante.",
      "Tempere o iogurte com sal e ervas para o dip.",
      "Sirva os chips com o dip gelado."
    ]
  },
  {
    "id": "x94",
    "meal": "lanche",
    "name": "Salada de frango em pote",
    "emoji": "🥗",
    "hue": 130,
    "kcal": 250,
    "p": 31,
    "c": 10,
    "f": 9,
    "ing": [
      [
        90,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        30,
        "g",
        "milho",
        "Mercearia"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        40,
        "g",
        "alface",
        "Hortifruti"
      ],
      [
        30,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Desfie o frango cozido e tempere com sal.",
      "No pote, faça camadas de iogurte, frango, milho e tomate.",
      "Finalize com a alface picada por cima.",
      "Feche o pote e leve para consumir; misture na hora."
    ]
  },
  {
    "id": "x95",
    "meal": "lanche",
    "name": "Cottage com torrada integral",
    "emoji": "🧀",
    "hue": 50,
    "kcal": 280,
    "p": 25,
    "c": 16,
    "f": 12,
    "ing": [
      [
        150,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        2,
        "un",
        "torrada integral",
        "Mercearia"
      ],
      [
        1,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Cozinhe o ovo e corte em rodelas.",
      "Tempere o cottage com sal e pimenta.",
      "Espalhe o cottage sobre as torradas.",
      "Cubra com ovo e tomate fatiados."
    ]
  },
  {
    "id": "x96",
    "meal": "lanche",
    "name": "Shake pós-treino de aveia",
    "emoji": "🥤",
    "hue": 25,
    "kcal": 306,
    "p": 33,
    "c": 25,
    "f": 8,
    "ing": [
      [
        30,
        "g",
        "whey protein",
        "Suplementos"
      ],
      [
        150,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        20,
        "g",
        "aveia",
        "Mercearia"
      ],
      [
        10,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ]
    ],
    "steps": [
      "Coloque o leite, a aveia e a pasta de amendoim no liquidificador.",
      "Adicione o whey e bata por 30 s.",
      "Ajuste a consistência com mais leite se precisar.",
      "Sirva imediatamente após o treino."
    ]
  },
  {
    "id": "x97",
    "meal": "lanche",
    "name": "Barra de proteína caseira",
    "tag": "📱 TikTok",
    "emoji": "🍫",
    "hue": 18,
    "kcal": 250,
    "p": 21,
    "c": 18,
    "f": 10,
    "ing": [
      [
        20,
        "g",
        "whey protein",
        "Suplementos"
      ],
      [
        20,
        "g",
        "aveia",
        "Mercearia"
      ],
      [
        15,
        "g",
        "pasta de amendoim",
        "Mercearia"
      ],
      [
        15,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ]
    ],
    "steps": [
      "Misture o whey, a aveia e a pasta de amendoim.",
      "Adicione o leite aos poucos até formar uma massa.",
      "Modele em formato de barra e prense bem.",
      "Leve à geladeira por 1 h antes de consumir."
    ]
  },
  {
    "id": "x98",
    "meal": "lanche",
    "name": "Pipoca proteica",
    "tag": "🌱 Veg",
    "emoji": "🍿",
    "hue": 60,
    "kcal": 290,
    "p": 19,
    "c": 23,
    "f": 13,
    "ing": [
      [
        25,
        "g",
        "milho de pipoca",
        "Mercearia"
      ],
      [
        25,
        "g",
        "queijo parmesão",
        "Laticínios e frios"
      ],
      [
        12,
        "g",
        "levedura nutricional",
        "Mercearia"
      ],
      [
        5,
        "g",
        "azeite",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Estoure o milho de pipoca com o azeite na panela.",
      "Ainda quente, polvilhe o parmesão ralado.",
      "Adicione a levedura nutricional e uma pitada de sal.",
      "Misture bem e sirva na hora."
    ]
  },
  {
    "id": "x99",
    "meal": "lanche",
    "name": "Guacamole com ovo",
    "tag": "🔥 Gostosa",
    "emoji": "🥑",
    "hue": 95,
    "kcal": 275,
    "p": 20,
    "c": 10,
    "f": 19,
    "ing": [
      [
        70,
        "g",
        "abacate",
        "Hortifruti"
      ],
      [
        2,
        "un",
        "ovo",
        "Carnes e ovos"
      ],
      [
        50,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        40,
        "g",
        "tomate",
        "Hortifruti"
      ],
      [
        null,
        "g",
        "limão",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Amasse o abacate com suco de limão e sal.",
      "Junte o tomate picado e o cottage.",
      "Cozinhe os ovos, pique e misture ao guacamole.",
      "Sirva gelado com palitos de legumes."
    ]
  },
  {
    "id": "x100",
    "meal": "lanche",
    "name": "Shake proteico de café",
    "emoji": "☕",
    "hue": 22,
    "kcal": 190,
    "p": 31,
    "c": 13,
    "f": 2,
    "ing": [
      [
        30,
        "g",
        "whey protein",
        "Suplementos"
      ],
      [
        200,
        "ml",
        "leite desnatado",
        "Laticínios e frios"
      ],
      [
        100,
        "ml",
        "café",
        "Mercearia"
      ],
      [
        null,
        "g",
        "canela",
        "Temperos e molhos"
      ]
    ],
    "steps": [
      "Prepare o café e deixe esfriar.",
      "Bata o leite, o café e o whey no shaker ou liquidificador.",
      "Polvilhe canela por cima.",
      "Sirva bem gelado."
    ]
  },
  {
    "id": "x101",
    "meal": "janta",
    "name": "Hot pocket de frango buffalo",
    "tag": "📱 TikTok",
    "emoji": "🥟",
    "hue": 16,
    "kcal": 425,
    "p": 50,
    "c": 44,
    "f": 4,
    "ing": [
      [
        50,
        "g",
        "farinha de trigo",
        "Mercearia"
      ],
      [
        50,
        "g",
        "iogurte grego natural",
        "Laticínios e frios"
      ],
      [
        115,
        "g",
        "peito de frango",
        "Carnes e ovos"
      ],
      [
        40,
        "g",
        "mussarela light",
        "Laticínios e frios"
      ],
      [
        35,
        "g",
        "queijo cottage",
        "Laticínios e frios"
      ],
      [
        25,
        "g",
        "molho buffalo",
        "Temperos e molhos"
      ],
      [
        10,
        "g",
        "cebola",
        "Hortifruti"
      ],
      [
        5,
        "g",
        "cream cheese light",
        "Laticínios e frios"
      ],
      [
        null,
        "",
        "fermento em pó",
        "Mercearia"
      ],
      [
        null,
        "",
        "sal de alho e páprica",
        "Temperos e molhos"
      ],
      [
        null,
        "",
        "cebolinha",
        "Hortifruti"
      ]
    ],
    "steps": [
      "Massa: misture a farinha, o iogurte grego, uma pitada de fermento e temperos até formar uma massa lisa.",
      "Recheio: cozinhe e desfie o frango e refogue com a cebola, o molho buffalo e temperos.",
      "Molho proteico: bata o cottage, o cream cheese, um pouco de leite e molho buffalo; misture ao frango com a mussarela.",
      "Abra a massa, recheie, feche em formato de hot pocket e sele bem as bordas.",
      "Asse a 200°C por ~20 min até dourar (ou air fryer). Congela bem por até 1 mês."
    ]
  }
];

export const GOALS = { kcal: 1900, protein: 160, carb: 180, fat: 55 };

export const MEAL_META = [
  { id: "cafe", name: "Café da manhã" },
  { id: "almoco", name: "Almoço" },
  { id: "lanche", name: "Lanche da tarde" },
  { id: "janta", name: "Janta" },
] as const;

export const MEAL_NAME: Record<string, string> = Object.fromEntries(
  MEAL_META.map((m) => [m.id, m.name])
);

export const DAYS = ["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
export const DAYS_SHORT = ["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
export const CAT_ORDER = ["Hortifruti","Carnes e ovos","Laticínios e frios","Mercearia","Suplementos","Temperos e molhos"];
