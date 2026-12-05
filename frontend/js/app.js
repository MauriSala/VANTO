const PRODUCTS = [
  {
    id: "classic-black",
    category: "drill",
    name: "Negro clásico",
    price: 80000,
    description: "Pantalón clásico negro para hombre, diseñado para ofrecer un estilo elegante, moderno y atemporal. Su tonalidad versátil permite crear diferentes combinaciones, desde looks casuales y urbanos hasta conjuntos más formales. Ideal para jornadas laborales, reuniones, salidas y diferentes ocasiones, puede combinarse fácilmente con camisas, polos, camisetas y cualquier tipo de calzado.",
    colors: ["#1a1a1a", "#5b5b5b", "#b9b9b9"],
    image: "img/drill-clasico-negro-frente.webp",
    gallery: [
      { src: "img/drill-clasico-negro-frente.webp", alt: "Pantalón negro clásico de frente" },
      { src: "img/drill-clasico-negro-mosaico.webp", alt: "Detalles del pantalón negro clásico" },
      { src: "img/drill-clasico-negro-doblado.webp", alt: "Pantalón negro clásico doblado" },
      { src: "img/drill-clasico-negro-atras.webp", alt: "Pantalón negro clásico por detrás" }
    ],
    ideas: [
      {
        src: "img/combinacion-clasico-negro.webp",
        alt: "Combinación de pantalón negro con suéter claro",
        caption: "Buzo blanco cuello tortuga, pantalón negro y tenis blancos para un estilo limpio y moderno."
      },
      {
        src: "img/Gemini_Generated_Image_k82yz0k82yz0k82y.webp",
        alt: "Combinación de pantalón negro con camisa verde oliva",
        caption: "Camisa verde oliva y tenis negros para un outfit casual que combina fácilmente para un look Versátil y Atemporal."
      },
      {
        src: "img/Gemini_Generated_Image_y172vey172vey172.webp",
        alt: "Combinación formal de pantalón negro con blazer",
        caption: "Blazer negro, camisa azul claro y zapatos negros para un look elegante y Sofisticado."
      }
    ]
  },
  {
    id: "khaki",
    category: "drill",
    name: "Arena clásico",
    price: 80000,
    description: "Pantalón clásico color arena para hombre, diseñado para ofrecer un estilo natural, moderno y versátil. Su tonalidad cálida aporta una apariencia limpia y relajada, ideal para diferentes ocasiones, desde jornadas laborales hasta salidas casuales. Fácil de combinar con camisas, polos, camisetas y diferentes tipos de calzado, es una opción que aporta comodidad y elegancia a cualquier look.",
    colors: ["#c4a574", "#8b7355", "#e6d3b3"],
    image: "img/drill-clasico-arena-frente.webp",
    gallery: [
      { src: "img/drill-clasico-arena-frente.webp", alt: "Pantalón clásico arena de frente" },
      { src: "img/drill-clasico-arena-mosaico.webp", alt: "Detalles del pantalón clásico arena" },
      { src: "img/drill-clasico-arena-doblado.webp", alt: "Pantalón clásico arena doblado" },
      { src: "img/drill-clasico-arena-atras.webp", alt: "Pantalón clásico arena por detrás" }
    ]
  },
  {
    id: "navy-blue",
    category: "drill",
    name: "Azul oscuro clásico",
    price: 80000,
    description: "Pantalón clásico azul oscuro para hombre, diseñado para ofrecer un estilo elegante, moderno y versátil. Su tonalidad profunda aporta una apariencia sobria y sofisticada, convirtiéndolo en una prenda ideal para jornadas laborales, reuniones y ocasiones casuales o semiformales. Fácil de combinar con camisas, polos, camisetas y calzado de diferentes estilos, es una opción que aporta distinción y comodidad a cualquier look.",
    colors: ["#1d2a44", "#4d5b73", "#111111"],
    image: "img/drill-clasico-azul-obscuro-frente.webp",
    gallery: [
      { src: "img/drill-clasico-azul-obscuro-frente.webp", alt: "Pantalón clásico azul obscuro de frente" },
      { src: "img/drill-clasico-azul-obscuro-mosaico.webp", alt: "Detalles del pantalón clásico azul obscuro" },
      { src: "img/drill-clasico-azul-obscuro-doblado.webp", alt: "Pantalón clásico azul obscuro doblado" },
      { src: "img/drill-clasico-azul-obscuro-atras.webp", alt: "Pantalón clásico azul obscuro por detrás" }
    ]
  },
  {
    id: "charcoal",
    category: "drill",
    name: "Gris oscuro clásico",
    price: 80000,
    description: "Pantalón clásico gris para hombre, diseñado para ofrecer un estilo moderno, sobrio y versátil. Su tonalidad profunda aporta una apariencia elegante y urbana, ideal para diferentes ocasiones, desde jornadas laborales hasta reuniones y planes casuales. Fácil de combinar con camisas, polos, camisetas y calzado de vestir o casual, es una prenda esencial que aporta comodidad y estilo a cualquier look.",
    colors: ["#4a4a4a", "#7a7a7a", "#2b2b2b"],
    image: "img/drill-clasico-gris-frente.webp",
    gallery: [
      { src: "img/drill-clasico-gris-frente.webp", alt: "Pantalón clásico gris de frente" },
      { src: "img/drill-clasico-gris-mosaico.webp", alt: "Detalles del pantalón clásico gris" },
      { src: "img/drill-clasico-gris-doblado.webp", alt: "Pantalón clásico gris doblado" },
      { src: "img/drill-clasico-gris-atras.webp", alt: "Pantalón clásico gris por detrás" }
    ]
  },
  {
    id: "classic-olive",
    category: "drill",
    name: "Verde oliva clásico",
    price: 80000,
    description: "Pantalón clásico verde oliva para hombre, con un estilo versátil y atemporal. Su tono natural es fácil de combinar y resulta ideal para el uso diario, jornadas laborales y salidas casuales.",
    colors: ["#556b2f", "#71834a", "#3f5024"],
    image: "img/drill-clasico-verde-oliva-frente.webp",
    gallery: [
      { src: "img/drill-clasico-verde-oliva-frente.webp", alt: "Pantalón clásico verde oliva de frente" },
      { src: "img/drill-clasico-verde-oliva-mosaico.webp", alt: "Detalles del pantalón clásico verde oliva" },
      { src: "img/drill-clasico-verde-oliva-doblado.webp", alt: "Pantalón clásico verde oliva doblado" },
      { src: "img/drill-clasico-verde-oliva-atras.webp", alt: "Pantalón clásico verde oliva por detrás" }
    ]
  },
  {
    id: "classic-petroleum",
    category: "drill",
    name: "Petróleo clásico",
    price: 80000,
    description: "Pantalón clásico color petróleo para hombre, diseñado para aportar un estilo moderno y distinguido. Su tono profundo combina fácilmente con prendas casuales y formales.",
    colors: ["#164e58", "#276873", "#103942"],
    image: "img/drill-clasico-petroleo-frente.webp",
    gallery: [
      { src: "img/drill-clasico-petroleo-frente.webp", alt: "Pantalón clásico color petróleo de frente" },
      { src: "img/drill-clasico-petroleo-mosaico.webp", alt: "Detalles del pantalón clásico color petróleo" },
      { src: "img/drill-clasico-petroleo-doblado.webp", alt: "Pantalón clásico color petróleo doblado" },
      { src: "img/drill-clasico-petroleo-atras.webp", alt: "Pantalón clásico color petróleo por detrás" }
    ]
  },
  {
    id: "classic-chocolate",
    category: "drill",
    name: "Chocolate clásico",
    price: 80000,
    description: "Pantalón clásico color chocolate para hombre, una opción cómoda y versátil con un tono cálido que combina muy bien con diferentes estilos.",
    colors: ["#5b3827", "#79513a", "#3d281e"],
    image: "img/drill-clasico-chocolate-frente.webp",
    gallery: [
      { src: "img/drill-clasico-chocolate-frente.webp", alt: "Pantalón clásico color chocolate de frente" },
      { src: "img/drill-clasico-chocolate-mosaico.webp", alt: "Detalles del pantalón clásico color chocolate" },
      { src: "img/drill-clasico-chocolate-doblado.webp", alt: "Pantalón clásico color chocolate doblado" },
      { src: "img/drill-clasico-chocolate-atras.webp", alt: "Pantalón clásico color chocolate por detrás" }
    ]
  },
  {
    id: "classic-beige",
    category: "drill",
    name: "Beige clásico",
    price: 80000,
    description: "Pantalón clásico beige para hombre, de estilo limpio y versátil. Su tono neutro facilita combinarlo con camisas, polos y camisetas para distintas ocasiones.",
    colors: ["#c8b58b", "#dfd0ad", "#aa956b"],
    image: "img/drill-clasico-beige-frente.webp",
    gallery: [
      { src: "img/drill-clasico-beige-frente.webp", alt: "Pantalón clásico beige de frente" },
      { src: "img/drill-clasico-beige-mosaico.webp", alt: "Detalles del pantalón clásico beige" },
      { src: "img/drill-clasico-beige-doblado.webp", alt: "Pantalón clásico beige doblado" },
      { src: "img/drill-clasico-beige-atras.webp", alt: "Pantalón clásico beige por detrás" }
    ]
  },
  {
    id: "tactical-black",
    category: "cargo",
    name: "Negro",
    price: 90000,
    description: "Pantalón cargo negro para hombre, diseñado para ofrecer un estilo moderno, versátil y funcional. Su diseño combina comodidad y practicidad, ideal para crear looks urbanos, casuales o deportivos. Cuenta con cintura elástica y resorte en la bota para un ajuste cómodo, además de un cordón ajustable que permite adaptarlo a la cintura. También incorpora pasadores para utilizar con correa, según la preferencia del usuario. Dispone de seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, ideales para llevar objetos personales. Su color negro facilita la combinación con diferentes prendas y estilos.",
    colors: ["#111111", "#3a3a3a", "#6d6d6d"],
    image: "img/cargo-negro-frente.webp",
    gallery: [
      { src: "img/cargo-negro-frente.webp", alt: "Pantalón cargo negro de frente" },
      { src: "img/cargo-negro-doblado.webp", alt: "Pantalón cargo negro doblado" },
      { src: "img/cargo-negro-atras.webp", alt: "Pantalón cargo negro por detrás" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-negro-1.webp", alt: "Sugerencia para combinar el pantalón cargo negro 1", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón cargo negro resalta con carácter frente al fondo de concreto industrial." },
      { src: "img/sugerencia-cargo-negro-2.webp", alt: "Sugerencia para combinar el pantalón cargo negro 2", caption: "Un estilo <strong>Casual chic</strong> de carácter <strong>versátil / atemporal</strong>, donde el pantalón cargo negro aporta sobriedad y equilibrio al entorno cálido de otoño." },
      { src: "img/sugerencia-cargo-negro-3.webp", alt: "Sugerencia para combinar el pantalón cargo negro 3", caption: "Un look <strong>Smart casual</strong> de aire <strong>minimalista</strong>, donde el pantalón cargo negro destaca con gran elegancia contrastando con el sendero natural otoñal." }
    ]
  },
  {
    id: "olive-green",
    category: "cargo",
    name: "Azul Obscuro",
    price: 90000,
    description: "Pantalón cargo azul oscuro para hombre, diseñado para quienes buscan una prenda cómoda, práctica y fácil de combinar. Su tonalidad sobria aporta un estilo moderno y versátil, adecuado para ocasiones casuales y para el uso diario. Incorpora cintura elástica y resorte en la bota para brindar un ajuste confortable, junto con un cordón ajustable opcional que permite adaptar la cintura. Además, cuenta con pasadores para utilizar con correa. Su diseño incluye seis bolsillos: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, que ofrecen espacio práctico para guardar objetos personales.",
    colors: ["#4a5a32", "#6e7b4b", "#2f3b22"],
    image: "img/cargo-azul-obscuro-frente.webp",
    gallery: [
      { src: "img/cargo-azul-obscuro-frente.webp", alt: "Pantalón cargo azul obscuro de frente" },
      { src: "img/cargo-azul-obscuro-doblado.webp", alt: "Pantalón cargo azul obscuro doblado" },
      { src: "img/cargo-azul-obscuro-atras.webp", alt: "Pantalón cargo azul obscuro por detrás" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-azul-oscuro-1.webp", alt: "Sugerencia para combinar el pantalón cargo azul oscuro 1", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de aire <strong>vanguardista</strong>, donde el pantalón azul oscuro equilibra las tonalidades claras frente al fondo urbano." },
      { src: "img/sugerencia-cargo-azul-oscuro-2.webp", alt: "Sugerencia para combinar el pantalón cargo azul oscuro 2", caption: "Un look <strong>Urbano / Streetwear</strong> de estilo <strong>versátil / atemporal</strong>, donde el pantalón azul oscuro resalta con fuerza contrastando con la sudadera." },
      { src: "img/sugerencia-cargo-azul-oscuro-3.webp", alt: "Sugerencia para combinar el pantalón cargo azul oscuro 3", caption: "Un estilo <strong>Smart casual</strong> de tono <strong>sofisticado</strong>, donde el pantalón azul oscuro aporta una elegancia estructurada frente a la frescura de la camisa beige." }
    ]
  },
  {
    id: "sand-beige",
    category: "cargo",
    name: "Beige claro",
    price: 90000,
    description: "Pantalón cargo beige claro para hombre, ideal para quienes prefieren un estilo fresco, moderno y versátil. Su tono neutro permite combinarlo fácilmente con camisetas, polos, camisas y diferentes tipos de calzado, convirtiéndolo en una excelente opción para looks casuales y urbanos. Cuenta con cintura elástica y resorte en la bota para mayor comodidad, además de un cordón ajustable que puede utilizarse para un mejor ajuste o dejarse de lado al usar una correa gracias a sus pasadores. Incorpora seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, que aportan practicidad y refuerzan su diseño cargo.",
    colors: ["#cbb48a", "#a89068", "#e2d3b5"],
    image: "img/cargo-beige-claro-frente.webp",
    gallery: [
      { src: "img/cargo-beige-claro-frente.webp", alt: "Pantalón cargo beige claro de frente" },
      { src: "img/cargo-beige-doblado.webp", alt: "Pantalón cargo beige claro doblado" },
      { src: "img/cargo-beige-atras.webp", alt: "Pantalón cargo beige claro por detrás" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-beige-claro-1.webp", alt: "Sugerencia para combinar el pantalón cargo beige claro 1", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón cargo beige claro resalta creando contraste sobre un fondo urbano." },
      { src: "img/sugerencia-cargo-beige-claro-2.webp", alt: "Sugerencia para combinar el pantalón cargo beige claro 2", caption: "Un estilo <strong>Casual chic</strong> de carácter <strong>versátil / atemporal</strong>, donde el pantalón cargo beige claro aporta luminosidad y equilibrio en un paseo." },
      { src: "img/sugerencia-cargo-beige-claro-3.webp", alt: "Sugerencia para combinar el pantalón cargo beige claro 3", caption: "Un look <strong>Smart casual</strong> de tono <strong>sofisticado</strong>, donde el pantalón cargo beige claro destaca ofreciendo elegancia limpia en un entorno al aire libre." }
    ]
  },
  {
    id: "steel-grey",
    category: "cargo",
    name: "Gris oscuro",
    price: 90000,
    description: "Pantalón cargo gris para hombre, creado para ofrecer una combinación equilibrada de comodidad, funcionalidad y estilo contemporáneo. Su color neutro facilita la creación de diferentes conjuntos, desde looks urbanos hasta combinaciones casuales para el día a día. Presenta cintura elástica y resorte en la bota para un ajuste cómodo, así como un cordón ajustable opcional que permite adaptar la cintura a la preferencia del usuario. También dispone de pasadores para utilizar con correa. Su diseño funcional incorpora seis bolsillos: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, proporcionando espacio práctico para llevar los objetos esenciales.",
    colors: ["#6f6f6f", "#9a9a9a", "#3f3f3f"],
    image: "img/cargo-gris-frente.webp",
    gallery: [
      { src: "img/cargo-gris-frente.webp", alt: "Pantalón cargo gris de frente" },
      { src: "img/cargo-gris-doblado.webp", alt: "Pantalón cargo gris doblado" },
      { src: "img/cargo-gris-atras.webp", alt: "Pantalón cargo gris por detrás" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-gris-1.webp", alt: "Sugerencia para combinar el pantalón cargo gris 1", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón cargo gris equilibra el contraste frente a la chaqueta blanca en un entorno moderno." },
      { src: "img/sugerencia-cargo-gris-2.webp", alt: "Sugerencia para combinar el pantalón cargo gris 2", caption: "Un look <strong>Urbano / Streetwear</strong> de estilo <strong>minimalista</strong>, donde el pantalón cargo gris resalta con sobriedad en armonía con la sudadera clara." },
      { src: "img/sugerencia-cargo-gris-3.webp", alt: "Sugerencia para combinar el pantalón cargo gris 3", caption: "Un estilo <strong>Smart casual</strong> de carácter <strong>versátil / atemporal</strong>, donde el pantalón cargo gris aporta elegancia y estructura sobre un fondo urbano." }
    ]
  },
  {
    id: "cargo-khaki",
    category: "cargo",
    name: "Caqui",
    price: 90000,
    description: "Pantalón cargo caqui para hombre, diseñado para ofrecer un estilo moderno, versátil y funcional. Su tono neutro aporta una estética casual, fresca y fácil de combinar, ideal para crear looks urbanos o de aventura urbana. Cuenta con cintura elástica y resorte en la bota para un ajuste cómodo, además de un cordón ajustable que permite adaptarlo a la cintura. También incorpora pasadores para utilizar con correa, según la preferencia del usuario. Dispone de seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, ideales para llevar objetos personales. Su color caqui facilita la combinación con diferentes prendas, tonos tierra y estilos para cualquier ocasión.",
    colors: ["#9b8a5a", "#b3a371", "#766a45"],
    image: "img/cargo-caqui-frente.webp",
    gallery: [
      { src: "img/cargo-caqui-frente.webp", alt: "Pantalón cargo caqui de frente" },
      { src: "img/cargo-caqui-atras.webp", alt: "Pantalón cargo caqui por detrás" },
      { src: "img/cargo-caqui-doblado.webp", alt: "Pantalón cargo caqui doblado" },
      { src: "img/cargo-caqui-frente-min.webp", alt: "Pantalón cargo caqui de frente, vista alternativa" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-caqui-1.webp", alt: "Sugerencia para combinar el pantalón cargo caqui 1", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de aire <strong>vanguardista</strong>, donde el pantalón cargo caqui equilibra los tonos azules en un paisaje arquitectónico moderno." },
      { src: "img/sugerencia-cargo-caqui-2.webp", alt: "Sugerencia para combinar el pantalón cargo caqui 2", caption: "Un estilo <strong>Smart casual</strong> de tono <strong>sofisticado</strong>, donde el pantalón cargo caqui aporta calidez y elegancia en perfecta consonancia." },
      { src: "img/sugerencia-cargo-caqui-3.webp", alt: "Sugerencia para combinar el pantalón cargo caqui 3", caption: "Un look <strong>Casual chic</strong> de carácter <strong>minimalista</strong>, donde el pantalón cargo caqui destaca sutilmente integrándose con elegancia en un estudio neutro." }
    ]
  },
  {
    id: "cargo-chocolate",
    category: "cargo",
    name: "Chocolate",
    price: 90000,
    description: "Pantalón cargo color chocolate para hombre, diseñado para ofrecer un estilo moderno, versátil y funcional. Su tono marrón profundo aporta una estética cálida, elegante y fácil de combinar, ideal para crear looks urbanos, otoñales o casuales con mucha personalidad. Cuenta con cintura elástica y resorte en la bota para un ajuste cómodo, además de un cordón ajustable que permite adaptarlo a la cintura. También incorpora pasadores para utilizar con correa, según la preferencia del usuario. Dispone de seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, ideales para llevar objetos personales. Su color chocolate facilita la combinación con diferentes prendas, tonos tierra y estilos para cualquier ocasión.",
    colors: ["#5b3827", "#79513a", "#3d281e"],
    image: "img/cargo-chocolate-frente.webp",
    gallery: [
      { src: "img/cargo-chocolate-frente.webp", alt: "Pantalón cargo color chocolate de frente" },
      { src: "img/cargo-chocolate-atras.webp", alt: "Pantalón cargo color chocolate por detrás" },
      { src: "img/cargo-chocolate-doblado.webp", alt: "Pantalón cargo color chocolate doblado" },
      { src: "img/cargo-chocolate-frente-min.webp", alt: "Pantalón cargo color chocolate de frente, vista alternativa" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-chocolate-1.webp", alt: "Sugerencia para combinar el pantalón cargo chocolate 1", caption: "Un estilo <strong>Smart casual</strong> de carácter <strong>versátil / atemporal</strong>, donde el pantalón café chocolate aporta una sobriedad cálida." },
      { src: "img/sugerencia-cargo-chocolate-2.webp", alt: "Sugerencia para combinar el pantalón cargo chocolate 2", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón café chocolate equilibra con elegancia el refrescante contraste de la sudadera clara." },
      { src: "img/sugerencia-cargo-chocolate-3.webp", alt: "Sugerencia para combinar el pantalón cargo chocolate 3", caption: "Un look <strong>Casual chic</strong> de aire <strong>sofisticado</strong>, donde el pantalón café chocolate destaca con firmeza aportando profundidad frente a la sobrecamisa verde." }
    ]
  },
  {
    id: "cargo-petroleum",
    category: "cargo",
    name: "Petróleo",
    price: 90000,
    description: "Pantalón cargo color petróleo para hombre, diseñado para ofrecer un estilo moderno, versátil y funcional. Su tono azul oscuro con matices verdosos aporta una estética sofisticada, contemporánea y original, ideal para crear looks urbanos o casuales con un toque distintivo. Cuenta con cintura elástica y resorte en la bota para un ajuste cómodo, además de un cordón ajustable que permite adaptarlo a la cintura. También incorpora pasadores para utilizar con correa, según la preferencia del usuario. Dispone de seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, ideales para llevar objetos personales. Su color petróleo facilita la combinación con diferentes prendas y estilos para cualquier ocasión.",
    colors: ["#164e58", "#276873", "#103942"],
    image: "img/cargo-petroleo-frente.webp",
    gallery: [
      { src: "img/cargo-petroleo-frente.webp", alt: "Pantalón cargo color petróleo de frente" },
      { src: "img/cargo-petroleo-atras.webp", alt: "Pantalón cargo color petróleo por detrás" },
      { src: "img/cargo-petroleo-doblado.webp", alt: "Pantalón cargo color petróleo doblado" },
      { src: "img/cargo-petroleo-frente-min.webp", alt: "Pantalón cargo color petróleo de frente, vista alternativa" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-petroleo-1.webp", alt: "Sugerencia para combinar el pantalón cargo petróleo 1", caption: "Un estilo <strong>Smart casual</strong> de toque <strong>sofisticado</strong>, donde el pantalón azul petróleo aporta modernidad y distinción en una arquitectura urbana." },
      { src: "img/sugerencia-cargo-petroleo-2.webp", alt: "Sugerencia para combinar el pantalón cargo petróleo 2", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de aire <strong>vanguardista</strong>, donde el pantalón azul petróleo resalta contrastando con la camiseta rosada, que te hará resaltar en cualquier ocasión." },
      { src: "img/sugerencia-cargo-petroleo-3.webp", alt: "Sugerencia para combinar el pantalón cargo petróleo 3", caption: "Un look <strong>Casual chic</strong> de carácter <strong>minimalista</strong>, donde el pantalón azul petróleo destaca con elegancia nocturna sobria frente a la camisa negra. Ideal para las noches." }
    ]
  },
  {
    id: "cargo-olive",
    category: "cargo",
    name: "Verde oliva",
    price: 90000,
    description: "Pantalón cargo color verde oliva para hombre, diseñado para ofrecer un estilo moderno, versátil y funcional. Su tono militar aporta una estética auténtica, descomplicada y de inspiración outdoor, ideal para crear looks urbanos, aventureros o casuales con gran carácter. Cuenta con cintura elástica y resorte en la bota para un ajuste cómodo, además de un cordón ajustable que permite adaptarlo a la cintura. También incorpora pasadores para utilizar con correa, según la preferencia del usuario. Dispone de seis bolsillos funcionales: dos delanteros, dos traseros con tapa y botón, y dos laterales con tapa, ideales para llevar objetos personales. Su color verde oliva facilita la combinación con diferentes prendas, tonos tierra y estilos para cualquier ocasión.",
    colors: ["#556b2f", "#71834a", "#3f5024"],
    image: "img/cargo-verde-oliva-frente.webp",
    gallery: [
      { src: "img/cargo-verde-oliva-frente.webp", alt: "Pantalón cargo verde oliva de frente" },
      { src: "img/cargo-verde-oliva-atras.webp", alt: "Pantalón cargo verde oliva por detrás" },
      { src: "img/cargo-verde-oliva-frente-min.webp", alt: "Pantalón cargo verde oliva de frente, vista alternativa" },
      { src: "img/cargo-verde-oliva-doblado.webp", alt: "Pantalón cargo verde oliva doblado" }
    ],
    ideas: [
      { src: "img/sugerencia-cargo-verde-oliva-1.webp", alt: "Sugerencia para combinar el pantalón cargo verde oliva 1", caption: "Un estilo <strong>Smart casual</strong> de carácter <strong>versátil / atemporal</strong>, donde el pantalón verde oliva aporta naturalidad y calidez." },
      { src: "img/sugerencia-cargo-verde-oliva-2.webp", alt: "Sugerencia para combinar el pantalón cargo verde oliva 2", caption: "Un look <strong>Casual chic</strong> de corte <strong>minimalista</strong>, donde el pantalón verde oliva resalta con elegancia limpia junto a la sudadera clara." },
      { src: "img/sugerencia-cargo-verde-oliva-3.webp", alt: "Sugerencia para combinar el pantalón cargo verde oliva 3", caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón verde oliva equilibra el contraste deportivo de la chaqueta azul." }
    ]
  }
];

const COLOR_IDEAS = {
  arena: [
    {
      src: "img/sugerencia-arena1.webp",
      alt: "Sugerencia para combinar el pantalón color arena 1",
      caption: "Un estilo <strong>Casual chic</strong> fresco y moderno donde destaca el pantalón color arena, ofreciendo una combinación <strong>versátil</strong> e impecable."
    },
    {
      src: "img/sugerencia-arena-2.webp",
      alt: "Sugerencia para combinar el pantalón color arena 2",
      caption: "Un look <strong>Smart casual</strong> elegante y <strong>sofisticado</strong>, impecablemente equilibrado con el versátil pantalón color arena como pieza central."
    },
    {
      src: "img/sugerencia-arena-3.webp",
      alt: "Sugerencia para combinar el pantalón color arena 3",
      caption: "Un atuendo <strong>Urbano / Streetwear</strong> de carácter <strong>atemporal</strong>, donde el pantalón color arena aporta ligereza y neutralidad perfecta."
    }
  ],
  beige: [
    {
      src: "img/sugerencia-beige-1.webp",
      alt: "Sugerencia para combinar el pantalón beige 1",
      caption: "Este look Smart casual destaca por un pantalón chino beige Versátil y Atemporal, ideal para cualquier ocasión, combinado con una chamarra de mezclilla."
    },
    {
      src: "img/sugerencia-beige-2.webp",
      alt: "Sugerencia para combinar el pantalón beige 2",
      caption: "Ideal para climas templados o de transición y se adapta perfectamente a salidas casuales de día, entornos universitarios o creativos, viajes o fines de semana. Ofrece la comodidad necesaria sin perder el estilo."
    },
    {
      src: "img/sugerencia-beige-3.webp",
      alt: "Sugerencia para combinar el pantalón beige 3",
      caption: "Versátil y perfecto para situaciones donde necesitas verte arreglado pero sin llegar a la formalidad de un traje completo; proyecta sofisticación, madurez y un excelente manejo de la situación."
    }
  ],
  "azul obscuro": [
    {
      src: "img/sugerencia-azul-obscuro-1.webp",
      alt: "Sugerencia para combinar el pantalón azul obscuro 1",
      caption: "Un look <strong>Casual chic</strong> fresco y <strong>monocromático</strong>, donde el pantalón azul oscuro resalta con elegancia junto a las zapatillas blancas."
    },
    {
      src: "img/sugerencia-azul-obscuro-2.webp",
      alt: "Sugerencia para combinar el pantalón azul obscuro 2",
      caption: "Un estilo <strong>Ejecutivo / Business</strong> de corte <strong>minimalista</strong>, con el pantalón azul oscuro ofreciendo una sobriedad versátil e impecable."
    },
    {
      src: "img/sugerencia-azul-obscuro-3.webp",
      alt: "Sugerencia para combinar el pantalón azul obscuro 3",
      caption: "Un atuendo <strong>Urbano / Streetwear</strong> de toque <strong>vanguardista</strong>, donde el pantalón azul oscuro equilibra el contraste del fondo blanco."
    }
  ],
  gris: [
    {
      src: "img/sugerencia-gris-1.webp",
      alt: "Sugerencia para combinar el pantalón gris 1",
      caption: "El pantalón gris clásico combina con camiseta blanca, chaqueta denim azul y zapatillas blancas para un estilo versátil, relajado y atemporal."
    },
    {
      src: "img/sugerencia-gris-2.webp",
      alt: "Sugerencia para combinar el pantalón gris 2",
      caption: "La mezcla de <strong>gris medio + verde olivo + gris oscuro</strong> forma una paleta neutra sobria (<em>Smart Casual</em>), ideal para eventos de día o de noche, reuniones semi-formales o una cena elegante."
    },
    {
      src: "img/sugerencia-gris-3.webp",
      alt: "Sugerencia para combinar el pantalón gris 3",
      caption: "El pantalón gris clásico destaca con camiseta oversize negra, chaqueta bomber y sneakers modernos, creando un look urbano, vanguardista y lleno de personalidad."
    }
  ],
  chocolate: [
    {
      src: "img/sugerencia-marron-chocolate-1.webp",
      alt: "Sugerencia para combinar el pantalón chocolate 1",
      caption: "Este <strong>smart casual</strong> combina un blazer camel con suéter beige. Destaca un <strong>pantalón color chocolate de corte entallado</strong>, aportando un aire <strong>sofisticado</strong> y <strong>versátil</strong>."
    },
    {
      src: "img/sugerencia-marron-chocolate-2.webp",
      alt: "Sugerencia para combinar el pantalón chocolate 2",
      caption: "Este look <strong>casual chic</strong> combina chaqueta denim y playera blanca. Resalta un <strong>pantalón marrón oscuro estilizado</strong>, creando un estilo <strong>urbano</strong>, <strong>minimalista</strong> y muy <strong>versátil</strong>."
    },
    {
      src: "img/sugerencia-marron-chocolate-3.webp",
      alt: "Sugerencia para combinar el pantalón chocolate 3",
      caption: "Un atuendo <strong>urbano / streetwear</strong> con sudadera y gorro negros. Destaca el <strong>pantalón marrón de corte recto</strong>, logrando un contraste moderno, <strong>vanguardista</strong> y <strong>minimalista</strong>."
    }
  ],
  petroleo: [
    {
      src: "img/sugerencia-petroleo-1.webp",
      alt: "Sugerencia para combinar el pantalón petróleo 1",
      caption: "Ideal para la oficina, una reunión de negocios o un evento formal de día. El pantalón de drill petróleo funciona como una alternativa moderna al clásico pantalón de vestir gris o negro."
    },
    {
      src: "img/sugerencia-petroleo-2.webp",
      alt: "Sugerencia para combinar el pantalón petróleo 2",
      caption: "Esta combinación es perfecta para una cena, una cita o un evento social nocturno donde quieres destacar sin usar un traje completo."
    },
    {
      src: "img/sugerencia-petroleo-3.webp",
      alt: "Sugerencia para combinar el pantalón petróleo 3",
      caption: "Un enfoque moderno, relajado y con mucha personalidad para salidas de fin de semana o planes casuales con amigos."
    }
  ],
  "verde oliva": [
    {
      src: "img/sugerencia-verde-oliva-1.webp",
      alt: "Sugerencia para combinar el pantalón verde oliva 1",
      caption: "Este look resalta un <strong>pantalón verde oliva versátil / atemporal</strong> con polo beige y tenis minimalistas, logrando un estilo impecable y <strong>sofisticado</strong>."
    },
    {
      src: "img/sugerencia-verde-oliva-2.webp",
      alt: "Sugerencia para combinar el pantalón verde oliva 2",
      caption: "Estilo <strong>urbano / streetwear</strong> moderno. El <strong>pantalón verde oliva</strong> destaca con camiseta oversize negra, proyectando una vibra juvenil, cómoda y muy <strong>vanguardista</strong>."
    },
    {
      src: "img/sugerencia-verde-oliva-3.webp",
      alt: "Sugerencia para combinar el pantalón verde oliva 3",
      caption: "El pantalón verde oliva destaca con camisa blanca, blazer beige y zapatos de cuero marrón, creando un look sofisticado y moderno."
    }
  ]
};

const money = (value) => `$${value.toLocaleString("es-CO")} COP`;
const cartKey = "drillco-cart";
const ORDER_API_URL = "https://script.google.com/macros/s/AKfycbyVRK0bqH5to3_spk87g7wOFtyQghvLuv2oiWgW5zl-QzMoHvlUcdBkVDegnb70OCNm/exec"
// const WHATSAPP_NUMBER = "573102572167";

const savedCart = JSON.parse(localStorage.getItem(cartKey) || "[]");
const currentPrices = new Map(PRODUCTS.map((product) => [product.id, product.price]));
const MUNICIPALITIES_BY_DEPARTMENT = {
  "Amazonas": ["Leticia", "Puerto Nariño"],
  "Antioquia": ["Medellín", "Bello", "Itagüí", "Envigado", "Rionegro", "Apartadó", "Turbo", "Caucasia"],
  "Arauca": ["Arauca", "Saravena", "Tame", "Arauquita"],
  "Atlántico": ["Barranquilla", "Soledad", "Malambo", "Galapa", "Puerto Colombia", "Sabanalarga"],
  "Bogotá D. C.": ["Bogotá"],
  "Bolívar": ["Cartagena", "Magangué", "Turbaco", "Arjona", "El Carmen de Bolívar"],
  "Boyacá": ["Tunja", "Duitama", "Sogamoso", "Chiquinquirá", "Paipa", "Puerto Boyacá"],
  "Caldas": ["Manizales", "La Dorada", "Chinchiná", "Villamaría", "Riosucio"],
  "Caquetá": ["Florencia", "San Vicente del Caguán", "Puerto Rico", "Belén de los Andaquíes"],
  "Casanare": ["Yopal", "Aguazul", "Villanueva", "Paz de Ariporo", "Tauramena"],
  "Cauca": ["Popayán", "Santander de Quilichao", "Puerto Tejada", "Patía", "Guapi"],
  "Cesar": ["Valledupar", "Aguachica", "Agustín Codazzi", "Bosconia", "Curumaní"],
  "Chocó": ["Quibdó", "Istmina", "Tadó", "Condoto", "Acandí"],
  "Córdoba": ["Montería", "Cereté", "Lorica", "Sahagún", "Planeta Rica", "Montelíbano"],
  "Cundinamarca": ["Soacha", "Chía", "Zipaquirá", "Facatativá", "Fusagasugá", "Girardot", "Mosquera", "Madrid", "Funza", "Cajicá"],
  "Guainía": ["Inírida"],
  "Guaviare": ["San José del Guaviare", "Calamar", "El Retorno"],
  "Huila": ["Neiva", "Pitalito", "Garzón", "La Plata", "Campoalegre", "Gigante"],
  "La Guajira": ["Riohacha", "Maicao", "Uribia", "Fonseca", "San Juan del Cesar", "Villanueva"],
  "Magdalena": ["Santa Marta", "Ciénaga", "Fundación", "Plato", "El Banco", "Zona Bananera"],
  "Meta": ["Villavicencio", "Acacías", "Granada", "Puerto López", "Restrepo", "Cumaral"],
  "Nariño": ["Pasto", "Ipiales", "Tumaco", "Túquerres", "La Unión", "Samaniego"],
  "Norte de Santander": ["Cúcuta", "Ocaña", "Pamplona", "Villa del Rosario", "Los Patios", "Tibú"],
  "Putumayo": ["Mocoa", "Puerto Asís", "Orito", "Villagarzón", "Valle del Guamuez"],
  "Quindío": ["Armenia", "Calarcá", "Montenegro", "La Tebaida", "Quimbaya", "Circasia"],
  "Risaralda": ["Pereira", "Dosquebradas", "Santa Rosa de Cabal", "La Virginia", "Marsella"],
  "San Andrés y Providencia": ["San Andrés", "Providencia"],
  "Santander": ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja", "San Gil", "Socorro"],
  "Sucre": ["Sincelejo", "Corozal", "Sampués", "San Marcos", "Tolú", "Coveñas"],
  "Tolima": ["Ibagué", "Espinal", "Melgar", "Honda", "Líbano", "Mariquita", "Chaparral"],
  "Valle del Cauca": ["Cali", "Palmira", "Buenaventura", "Tuluá", "Buga", "Cartago", "Yumbo", "Jamundí", "Candelaria"],
  "Vaupés": ["Mitú", "Caruru"],
  "Vichada": ["Puerto Carreño", "La Primavera", "Cumaribo"]
};

const SHIPPING_COST_BY_DEPARTMENT = {
  "Bogotá D. C.": 0,
  "Cundinamarca": 15000,
  "Boyacá": 15000,
  "Meta": 15000,
  "Tolima": 15000,
  "Caldas": 20000,
  "Huila": 20000,
  "Quindío": 20000,
  "Risaralda": 20000,
  "Santander": 20000,
  "Valle del Cauca": 20000,
  "Antioquia": 20000,
  "Atlántico": 20000,
  "Bolívar": 20000,
  "Magdalena": 20000,
  "Norte de Santander": 20000,
  "Cauca": 25000,
  "Cesar": 25000,
  "Córdoba": 25000,
  "Sucre": 25000,
  "Casanare": 25000,
  "La Guajira": 25000,
  "Nariño": 25000,
  "Caquetá": 25000,
  "Putumayo": 30000,
  "Arauca": 30000,
  "Chocó": 30000,
  "Guaviare": 30000,
  "Amazonas": 56000,
  "Guainía": 56000,
  "Vichada": 56000,
  "San Andrés y Providencia": 59000,
  "Vaupés": 59000
};

const state = {
  cart: savedCart.map((item) => ({ ...item, price: currentPrices.get(item.id) || 80000 }))
};

function saveCart() {
  localStorage.setItem(cartKey, JSON.stringify(state.cart));
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function createOrder(form) {
  const formData = new FormData(form);
  const firstName = String(formData.get("nombre") || "").trim();
  const lastName = String(formData.get("apellido") || "").trim();
  const phone = String(formData.get("telefono") || "").trim();
  const phoneDigits = phone.replace(/\D/g, "");
  const address = String(formData.get("direccion") || "").trim();
  const neighborhood = String(formData.get("barrio") || "").trim();
  const additionalInfo = String(formData.get("informacion") || "").trim();
  const department = String(formData.get("departamento") || "Bogotá D. C.");
  const municipality = department === "Bogotá D. C."
    ? "Bogotá"
    : String(formData.get("municipio") || "").trim();
  const paymentMethod = String(formData.get("metodo-pago") || "");
  const paymentMedium = paymentMethod === "linea"
    ? String(formData.get("pago-linea") || "")
    : "No aplica";

  if ([firstName, lastName, phone, address, neighborhood].some((value) => !value)) {
    throw new Error("Completa todos los campos obligatorios.");
  }
  if (department !== "Bogotá D. C." && paymentMethod === "contraentrega") {
    throw new Error("El pago contraentrega solo está disponible en Bogotá D. C.");
  }
  if (!MUNICIPALITIES_BY_DEPARTMENT[department]) {
    throw new Error("Selecciona un departamento válido.");
  }
  if (!municipality || !MUNICIPALITIES_BY_DEPARTMENT[department].includes(municipality)) {
    throw new Error("Selecciona un municipio válido.");
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    throw new Error("Ingresa un teléfono válido de entre 10 y 15 dígitos.");
  }
  if (!["contraentrega", "linea"].includes(paymentMethod)) {
    throw new Error("Selecciona un método de pago válido.");
  }
  if (paymentMethod === "linea" && !["Nequi", "Bre-B"].includes(paymentMedium)) {
    throw new Error("Selecciona un medio de pago en línea.");
  }
  if (!state.cart.length) {
    throw new Error("Tu carrito está vacío.");
  }

  const shippingCost = SHIPPING_COST_BY_DEPARTMENT[department];
  if (shippingCost == null) {
    throw new Error("Selecciona un departamento válido.");
  }

  const items = state.cart.map((item) => {
    const quantity = Number(item.qty);
    const unitPrice = Number(item.price);
    if (!item.name || !["drill", "cargo"].includes(item.category) || !item.size || !Number.isInteger(quantity) || quantity < 1 || !Number.isFinite(unitPrice) || unitPrice <= 0) {
      throw new Error("Hay un producto del carrito con datos incompletos. Revisa la talla y la cantidad.");
    }
    return {
      id: String(item.id),
      name: String(item.name),
      category: item.category,
      size: String(item.size),
      color: String(item.color || ""),
      quantity,
      unitPrice
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return {
    orderId: crypto.randomUUID(),
    customer: { firstName, lastName, phone, address, neighborhood, department, municipality, additionalInfo },
    paymentMethod,
    paymentMedium,
    items,
    total: subtotal,
    shippingCost,
    grandTotal: subtotal + shippingCost
  };
}

function saveOrder(order) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    const form = document.createElement("form");
    const requestId = order.orderId;
    frame.name = `order-response-${requestId}`;
    frame.hidden = true;
    form.hidden = true;
    form.method = "POST";
    form.action = ORDER_API_URL;
    form.target = frame.name;

    [["requestId", requestId], ["payload", JSON.stringify(order)]].forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.append(input);
    });

    let settled = false;
    const finish = (error, result) => {
      if (settled) return;
      settled = true;
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timeout);
      form.remove();
      frame.remove();
      if (error) reject(error);
      else resolve(result);
    };
    const onMessage = (event) => {
      if (event.data?.requestId !== requestId || typeof event.data.ok !== "boolean") return;
      if (event.data.ok) finish(null, event.data);
      else finish(new Error(event.data.message || "No se pudo guardar el pedido."));
    };
    const timeout = window.setTimeout(() => {
      finish(new Error("El servidor no confirmó el pedido. Revisa tu conexión antes de volver a intentarlo."));
    }, 45000);

    window.addEventListener("message", onMessage);
    document.body.append(frame, form);
    form.submit();
  });
}

/*
function buildWhatsAppMessage(order) {
  const fullName = `${order.customer.firstName} ${order.customer.lastName}`;
  const products = order.items.map((item) =>
    `- ${item.name} | Talla: ${item.size} | Cantidad: ${item.quantity} | ${money(item.unitPrice * item.quantity)}`
  ).join("\n");
  const payment = order.paymentMethod === "linea"
    ? `Pago en línea - ${order.paymentMedium}`
    : "Pago contraentrega";

  return [
    "Hola Drill Co.",
    "",
    "Quiero confirmar el siguiente pedido:",
    "",
    `Nombre: ${fullName}`,
    `Teléfono: ${order.customer.phone}`,
    `Dirección: ${order.customer.address}`,
    `Barrio: ${order.customer.neighborhood}`,
    "",
    "Productos:",
    products,
    "",
    "Método de pago:",
    payment,
    "",
    "Total:",
    money(order.total)
  ].join("\n");
}
*/

function productCard(product) {
  const displayName = product.name.replace(" oscuro", "");

  return `
    <article class="product-card" data-id="${product.id}">
      <a class="product-card__image" href="detalle.html?id=${product.id}" aria-label="Ver detalles de ${displayName}">
        <img src="${product.image}" alt="${displayName}, pantalones" loading="lazy">
      </a>
      <h3 class="product-card__name">${displayName}</h3>
      <p class="product-card__price">${money(product.price)}</p>
      <a class="product-details-link" href="detalle.html?id=${product.id}">Detalles</a>
    </article>
  `;
}

function renderProducts() {
  document.querySelectorAll(".product-grid").forEach((grid) => {
    const category = grid.dataset.category;
    grid.innerHTML = PRODUCTS.filter((item) => item.category === category).map(productCard).join("");
  });
}

function renderCart() {
  const list = document.getElementById("cart-items");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  const quantity = cartCount();

  count.textContent = String(quantity);
  count.hidden = quantity === 0;
  total.textContent = money(cartTotal());

  if (!state.cart.length) {
    list.innerHTML = `<p class="empty-cart">Tu carrito está vacío. Añade unos pantalones de drill para empezar.</p>`;
    return;
  }

  list.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>${money(item.price)}</p>
          <p class="cart-item__details">Talla: ${item.size || "No seleccionada"}</p>
          <div class="qty">
            <button data-action="minus">-</button>
            <span>${item.qty}</span>
            <button data-action="plus">+</button>
          </div>
        </div>
        <button class="icon-btn" data-action="remove" aria-label="Remove">
          <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    `
    )
    .join("");
}

function addToCart(product, quantity = 1, options = {}) {
  const safeQuantity = Math.max(1, Number(quantity) || 1);
  const existing = state.cart.find(
    (item) => item.id === product.id && item.size === options.size && item.color === options.color
  );
  if (existing) {
    existing.qty += safeQuantity;
  } else {
    state.cart.push({ ...product, ...options, qty: safeQuantity });
  }
  saveCart();
  renderCart();
  showToast(`${product.name} se ha añadido al carrito`);
}

function updateQty(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }
  saveCart();
  renderCart();
}

function showToast(message, duration = 2200) {
  const toast = document.getElementById("toast");
  const messageElement = document.createElement("span");
  messageElement.className = "toast__message";
  messageElement.textContent = message;
  toast.replaceChildren(messageElement);
  toast.classList.remove("toast--persistent");
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  if (duration > 0) {
    showToast.timer = window.setTimeout(() => {
      toast.hidden = true;
    }, duration);
  }
}

function showPersistentToast(message) {
  showToast(message, 0);
  const toast = document.getElementById("toast");
  const closeButton = document.createElement("button");
  closeButton.className = "toast__close";
  closeButton.type = "button";
  closeButton.textContent = "× (cerrar)";
  closeButton.setAttribute("aria-label", "Cerrar mensaje");
  closeButton.addEventListener("click", () => {
    toast.hidden = true;
    toast.classList.remove("toast--persistent");
  });
  toast.append(closeButton);
  toast.classList.add("toast--persistent");
}

function setOverlay(show) {
  document.getElementById("overlay").hidden = !show;
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
  setOverlay(true);
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
  const searchPanel = document.getElementById("search-panel");
  if (searchPanel && searchPanel.hidden) {
    setOverlay(false);
  }
}

function openCheckout() {
  const checkoutScreen = document.getElementById("checkout-screen");
  if (!checkoutScreen) return;
  closeCart();
  checkoutScreen.hidden = false;
  setOverlay(true);
  updateCheckoutSummary();
  updatePaymentForDepartment(document.getElementById("departamento")?.value || "Bogotá D. C.");
  checkoutScreen.querySelector("input")?.focus();
}

function closeCheckout() {
  const checkoutScreen = document.getElementById("checkout-screen");
  if (!checkoutScreen) return;
  checkoutScreen.hidden = true;
  setOverlay(false);
}

function updateCheckoutSummary(department) {
  const departmentSelect = document.getElementById("departamento");
  const subtotalElement = document.getElementById("checkout-subtotal");
  const shippingElement = document.getElementById("checkout-shipping");
  const totalElement = document.getElementById("checkout-total");
  if (!departmentSelect || !subtotalElement || !shippingElement || !totalElement) return;

  const selectedDepartment = department || departmentSelect.value;
  const shippingCost = SHIPPING_COST_BY_DEPARTMENT[selectedDepartment] ?? 0;
  const subtotal = cartTotal();
  subtotalElement.textContent = money(subtotal);
  shippingElement.textContent = money(shippingCost);
  totalElement.textContent = money(subtotal + shippingCost);

  const nequiTotal = document.getElementById("nequi-total");
  if (nequiTotal) nequiTotal.textContent = money(subtotal + shippingCost);
  const brebTotal = document.getElementById("breb-total");
  if (brebTotal) brebTotal.textContent = money(subtotal + shippingCost);
}

function updateNequiPayment() {
  const nequiPayment = document.getElementById("nequi-payment");
  const brebPayment = document.getElementById("breb-payment");
  const selectedMedium = document.querySelector('[name="pago-linea"]:checked');
  if (nequiPayment) nequiPayment.hidden = selectedMedium?.value !== "Nequi";
  if (brebPayment) brebPayment.hidden = selectedMedium?.value !== "Bre-B";
}

function updatePaymentForDepartment(department) {
  const checkoutForm = document.getElementById("checkout-form");
  const onlinePayment = document.getElementById("online-payment");
  if (!checkoutForm) return;

  const isBogota = department === "Bogotá D. C.";
  checkoutForm.querySelectorAll('[name="metodo-pago"]').forEach((control) => {
    if (control.value === "contraentrega") {
      if (control.type === "radio") {
        const label = control.closest("label");
        if (label) label.hidden = !isBogota;
        control.disabled = !isBogota;
      } else {
        const option = control.querySelector('option[value="contraentrega"]');
        if (option) option.hidden = !isBogota;
        if (option) option.disabled = !isBogota;
      }
    }
  });

  const paymentMethod = checkoutForm.querySelector('[name="metodo-pago"]');
  if (!isBogota) {
    if (paymentMethod?.tagName === "SELECT") {
      paymentMethod.value = "linea";
      paymentMethod.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      checkoutForm.querySelectorAll('[name="metodo-pago"]').forEach((control) => {
        if (control.value === "linea") control.checked = true;
        else if (control.value === "contraentrega") control.checked = false;
      });
      if (onlinePayment) {
        onlinePayment.hidden = false;
        onlinePayment.querySelectorAll("input, select").forEach((input) => {
          input.required = true;
        });
      }
    }
  } else if (paymentMethod?.tagName === "SELECT") {
    const contraentregaOption = paymentMethod.querySelector('option[value="contraentrega"]');
    if (contraentregaOption) contraentregaOption.disabled = false;
  } else {
    const selectedMethod = checkoutForm.querySelector('[name="metodo-pago"]:checked')?.value;
    const isOnline = selectedMethod === "linea";
    if (onlinePayment) {
      onlinePayment.hidden = !isOnline;
      onlinePayment.querySelectorAll("input, select").forEach((input) => {
        input.required = isOnline;
      });
    }
  }
}

function renderSearch(query) {
  const results = document.getElementById("search-results");
  const term = query.trim().toLowerCase();
  if (!term) {
    results.innerHTML = "";
    return;
  }

  const matches = PRODUCTS.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(term));
  results.innerHTML = matches.length
    ? matches.map(productCard).join("")
    : `<p>No se encontraron productos para “${query}”.</p>`;
}

function getProductById(id) {
  return PRODUCTS.find((item) => item.id === id);
}

function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const productId = new URLSearchParams(window.location.search).get("id");
  const product = getProductById(productId);
  const description = product?.description || "Pantalón clásico azul para hombre, diseñado para ofrecer un estilo elegante, moderno y versátil. Su corte atemporal lo convierte en una prenda ideal para diferentes ocasiones, desde jornadas laborales hasta eventos casuales o semiformales. Fácil de combinar con camisas, polos y calzado de vestir, es una opción que aporta distinción y comodidad a cualquier look.";

  if (!product) {
    container.innerHTML = `
      <div class="product-detail__empty">
        <h1>Producto no encontrado</h1>
        <a class="btn btn--dark" href="index.html">Volver a la tienda</a>
      </div>
    `;
    return;
  }

  const displayName = product.name.replace(" oscuro", "");

  const galleryImages = product.gallery || product.colors.map((color, index) => ({
    src: product.image,
    alt: `${product.name} ${index + 1}`,
    background: color
  }));
  const ideaColor = product.name
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const baseColor = ideaColor.replace(/ clasico$/, "");
  const colorKey = baseColor === "gris oscuro"
    ? "gris"
    : baseColor === "azul oscuro"
      ? "azul obscuro"
      : baseColor;
  const combinationIdeas = product.ideas || COLOR_IDEAS[colorKey] || galleryImages.slice(0, 3);
  const thumbs = galleryImages
    .map((image, index) => `
      <button class="product-detail__thumb${index === 0 ? " is-active" : ""}" type="button" aria-label="Ver ${image.alt}" aria-pressed="${index === 0}" data-image="${image.src}" data-image-alt="${image.alt}"${image.background ? ` style="background:${image.background}"` : ""}>
        <img src="${image.src}" alt="">
      </button>
    `)
    .join("");

  container.innerHTML = `
    <div class="product-detail__layout">
      <div class="product-detail__gallery">
        <div class="product-detail__thumbs">${thumbs}</div>
        <div class="product-detail__media">
          <img src="${galleryImages[0].src}" alt="${galleryImages[0].alt}" draggable="false">
        </div>
        <p class="product-detail__color-note">El color de la prenda puede variar ligeramente según las condiciones de iluminación y la pantalla del dispositivo.</p>
      </div>

      <div class="product-detail__info">
        <h1>${displayName.toUpperCase()}</h1>
        <p class="product-detail__price">${money(product.price)}</p>

        <div class="size-guide">
          <div class="size-guide__calculator">
            <h2>📏 ¿No sabes tu talla?</h2>
            <label>Cintura (cm) <small>Ejemplo: 86</small><input id="waist-input" type="number" min="1" step="1" placeholder="86"></label>
            <label>Largo de pierna (cm) <small>Ejemplo: 102</small><input id="leg-length-input" type="number" min="1" step="1" placeholder="102"></label>
            <div class="size-guide__actions">
              <button class="btn btn--dark" id="calculate-size" type="button">Calcular mi talla</button>
              <a class="size-guide__link" href="img/guia-tallas-${product.category === "cargo" ? "cargo" : "clasico"}.webp" data-open-size-guide aria-haspopup="dialog" aria-controls="size-guide-modal">Ver guía de tallas</a>
            </div>
            <p class="size-guide__result" id="size-recommendation" aria-live="polite"></p>
          </div>
          <div class="size-guide__image">
            <img src="${product.category === "cargo" ? "img/cargo-talla.webp" : "img/medidas.webp"}" alt="Guía de medidas del pantalón: flechas para indicar cintura y largo">
          </div>
        </div>
        <dialog class="size-guide-modal" id="size-guide-modal" aria-labelledby="size-guide-modal-title">
          <button class="icon-btn size-guide-modal__close" type="button" data-close-size-guide aria-label="Cerrar guía de tallas">×</button>
          <h2 id="size-guide-modal-title">Guía de tallas</h2>
          <img src="img/guia-tallas-${product.category === "cargo" ? "cargo" : "clasico"}.webp" alt="Tabla de tallas para pantalón ${product.category === "cargo" ? "cargo" : "clásico"}">
        </dialog>

        <div class="product-detail__sizes">
          <div class="product-detail__sizes-head">
            <label>Talla: <strong id="selected-size">Selecciona una talla</strong></label>
          </div>
          <div class="size-grid">
            <button type="button" data-size="28">28</button>
            <button type="button" data-size="30">30</button>
            <button type="button" data-size="32">32</button>
            <button type="button" data-size="34">34</button>
            <button type="button" data-size="36">36</button>
          </div>
        </div>

        <div class="product-detail__purchase">
          <div class="qty-box">
            <button type="button" data-qty-action="minus" aria-label="Disminuir cantidad">-</button>
            <span>1</span>
            <button type="button" data-qty-action="plus" aria-label="Aumentar cantidad">+</button>
          </div>
          <button class="btn btn--dark product-detail__cta" type="button" data-add-product="${product.id}">AGREGAR AL CARRITO</button>
        </div>

      </div>

      <div class="product-detail__accordion">
        <div class="accordion-item is-open">
          <h3>DESCRIPCIÓN DEL PRODUCTO</h3>
          <p>${description}</p>
          <button class="product-more-trigger" type="button" data-open-product-details aria-haspopup="dialog" aria-controls="product-details-modal">
            <span aria-hidden="true">+</span> Ver más detalles
          </button>
          <div class="modal product-details-modal" id="product-details-modal" hidden role="dialog" aria-modal="true" aria-labelledby="product-details-title">
            <div class="modal__card product-details-modal__card">
              <button class="icon-btn modal__close" type="button" data-close-product-details aria-label="Cerrar detalles">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
              <h3 id="product-details-title">Detalles del producto</h3>
              <div class="product-details-modal__content">
                <h4>Características</h4>
                <ul>
                  <li><strong>Modelo:</strong> Pantalón clásico para hombre</li>
                  <li><strong>Color:</strong> ${displayName}</li>
                  <li><strong>Material:</strong> Tela drill premium</li>
                  <li><strong>Composición:</strong> 97% algodón, 3% elastano</li>
                  <li><strong>Ajuste:</strong> Cómodo y ligeramente flexible gracias al contenido de elastano</li>
                  <li><strong>Diseño:</strong> Corte clásico versátil y elegante</li>
                  <li><strong>Origen:</strong> Fabricado en Colombia</li>
                </ul>
                <h4>Beneficios</h4>
                <ul>
                  <li>Alta durabilidad y resistencia al desgaste.</li>
                  <li>Tejido transpirable con tacto suave.</li>
                  <li>Mayor libertad de movimiento gracias a su elasticidad.</li>
                  <li>Fácil de combinar con camisas, polos o prendas formales.</li>
                  <li>Ideal para oficina, reuniones, eventos y uso diario.</li>
                </ul>
                <h4>Cuidados de la prenda</h4>
                <ul>
                  <li>Lavar a una temperatura máxima de 30°C.</li>
                  <li>Utilizar un ciclo de lavado suave.</li>
                  <li>No usar blanqueador.</li>
                  <li>Secar a la sombra en tendedero.</li>
                  <li>Planchar a una temperatura máxima de 110°C.</li>
                  <li>No utilizar vapor directamente sobre la prenda.</li>
                  <li>No lavar en seco.</li>
                </ul>
                <h4>Recomendaciones de lavado</h4>
                <ul>
                  <li>Lavar con prendas de colores similares.</li>
                  <li>No dejar en remojo por períodos prolongados.</li>
                  <li>Dar la vuelta a la prenda antes de lavarla para conservar mejor el color y el acabado.</li>
                  <li>Evitar el uso de productos químicos agresivos.</li>
                  <li>Algunos tonos pueden presentar una ligera variación de color con el paso del tiempo debido al proceso natural de teñido, lo cual hace parte del carácter de la prenda.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="product-detail__ideas" aria-labelledby="product-ideas-title">
      <p class="eyebrow eyebrow--dark">Inspírate</p>
      <h2 id="product-ideas-title">Ideas para combinar este color</h2>
      <div class="product-detail__ideas-grid">
        ${combinationIdeas.map((image, index) => `
          <figure class="product-detail__idea">
            <img src="${image.src}" alt="${image.alt}" loading="lazy">
            ${image.caption ? `<figcaption>${image.caption}</figcaption>` : ""}
          </figure>
        `).join("")}
      </div>
    </section>
  `;

  const mainImage = container.querySelector(".product-detail__media img");
  container.querySelectorAll(".product-detail__thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (!mainImage) return;
      mainImage.src = thumb.dataset.image;
      mainImage.alt = thumb.dataset.imageAlt;
      container.querySelectorAll(".product-detail__thumb").forEach((item) => {
        const isActive = item === thumb;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
}

function enableProductImagePan() {
  const media = document.querySelector(".product-detail__media");
  const image = media?.querySelector("img");
  if (!media || !image) return;

  let activePointerId = null;
  let panX = 0;
  let panY = 0;
  let startPointerX = 0;
  let startPointerY = 0;
  let startPanX = 0;
  let startPanY = 0;

  const resetZoom = () => {
    activePointerId = null;
    panX = 0;
    panY = 0;
    media.classList.remove("is-zoomed", "is-dragging");
    media.style.removeProperty("--pan-x");
    media.style.removeProperty("--pan-y");
  };

  media.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") media.classList.add("is-zoomed");
  });

  media.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    media.classList.add("is-zoomed", "is-dragging");
    activePointerId = event.pointerId;
    startPointerX = event.clientX;
    startPointerY = event.clientY;
    startPanX = panX;
    startPanY = panY;
    media.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  media.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointerId) return;
    const maxPanX = Math.max(0, (image.offsetWidth * 1.6 - media.clientWidth) / 2);
    const maxPanY = Math.max(0, (image.offsetHeight * 1.6 - media.clientHeight) / 2);
    panX = Math.min(maxPanX, Math.max(-maxPanX, startPanX + event.clientX - startPointerX));
    panY = Math.min(maxPanY, Math.max(-maxPanY, startPanY + event.clientY - startPointerY));
    media.style.setProperty("--pan-x", `${panX}px`);
    media.style.setProperty("--pan-y", `${panY}px`);
  });

  media.addEventListener("pointerup", (event) => {
    if (event.pointerId !== activePointerId) return;
    activePointerId = null;
    media.classList.remove("is-dragging");
    if (!media.matches(":hover")) resetZoom();
  });

  media.addEventListener("pointercancel", resetZoom);
  media.addEventListener("pointerleave", () => {
    if (activePointerId === null) resetZoom();
  });
}

function setActiveNav() {
  const links = document.querySelectorAll(".nav__link");
  const fromTop = window.scrollY + 120;
  const sections = [...document.querySelectorAll("main section[id], .hero")];
  let current = "top";

  sections.forEach((section) => {
    if (section.offsetTop <= fromTop) {
      current = section.id || "top";
    }
  });

  links.forEach((link) => {
    const href = link.getAttribute("href").replace("#", "") || "top";
    link.classList.toggle("is-active", href === current || (current === "" && href === "top"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderProductDetail();
  enableProductImagePan();
  renderCart();

  const nav = document.getElementById("primary-nav");
  const overlay = document.getElementById("overlay");
  const menuToggle = document.getElementById("menu-toggle");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", (event) => {
      const open = nav.classList.toggle("is-open");
      event.currentTarget.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("is-open"));
    });
  }

  const productDetailsModal = document.getElementById("product-details-modal");
  const productDetailsTrigger = document.querySelector("[data-open-product-details]");
  const productDetailsClose = document.querySelector("[data-close-product-details]");
  const sizeGuideModal = document.getElementById("size-guide-modal");

  if (productDetailsModal && productDetailsTrigger && productDetailsClose) {
    const closeProductDetails = () => {
      productDetailsModal.hidden = true;
      productDetailsTrigger.focus();
    };

    productDetailsTrigger.addEventListener("click", () => {
      productDetailsModal.hidden = false;
      productDetailsClose.focus();
    });
    productDetailsClose.addEventListener("click", closeProductDetails);
    productDetailsModal.addEventListener("click", (event) => {
      if (event.target === productDetailsModal) closeProductDetails();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !productDetailsModal.hidden) closeProductDetails();
    });
  }

  document.addEventListener("click", (event) => {
    const sizeGuideTrigger = event.target.closest("[data-open-size-guide]");
    if (sizeGuideTrigger && sizeGuideModal instanceof HTMLDialogElement) {
      event.preventDefault();
      sizeGuideModal.showModal();
      return;
    }

    if (event.target.closest("[data-close-size-guide]") && sizeGuideModal instanceof HTMLDialogElement) {
      sizeGuideModal.close();
      return;
    }

    if (event.target === sizeGuideModal && sizeGuideModal instanceof HTMLDialogElement) {
      sizeGuideModal.close();
      return;
    }

    const card = event.target.closest(".product-card");
    if (!card) return;
    if (event.target.closest("a")) return;
    const product = getProductById(card.dataset.id);
    if (product) addToCart(product);
  });

  document.addEventListener("click", (event) => {
    const sizeButton = event.target.closest("[data-size]");
    if (sizeButton) {
      document.querySelectorAll(".size-grid button").forEach((button) => button.classList.remove("is-active"));
      sizeButton.classList.add("is-active");
      const selectedSize = document.getElementById("selected-size");
      if (selectedSize) selectedSize.textContent = sizeButton.dataset.size;
      return;
    }

    const calculateSizeButton = event.target.closest("#calculate-size");
    if (calculateSizeButton) {
      const waist = Number(document.getElementById("waist-input")?.value);
      const legLength = Number(document.getElementById("leg-length-input")?.value);
      const recommendation = document.getElementById("size-recommendation");
      if (!waist || !legLength || waist <= 0 || legLength <= 0) {
        recommendation.textContent = "Ingresa tu cintura y largo de pierna para calcular tu talla.";
        return;
      }

      const productId = new URLSearchParams(window.location.search).get("id");
      const product = getProductById(productId);
      const sizeChart = product?.category === "cargo"
        ? [
            { size: 28, waist: [82, 84], legLength: [102, 103] },
            { size: 30, waist: [86, 88], legLength: [103, 104] },
            { size: 32, waist: [90, 92], legLength: [104, 105] },
            { size: 34, waist: [94, 96], legLength: [105, 106] },
            { size: 36, waist: [98, 100], legLength: [106, 107] }
          ]
        : [
            { size: 28, waist: [40, 40], legLength: [104, 107] },
            { size: 30, waist: [42, 42], legLength: [104, 107] },
            { size: 32, waist: [44, 44], legLength: [104, 107] },
            { size: 34, waist: [46, 46], legLength: [104, 107] },
            { size: 36, waist: [48, 48], legLength: [104, 107] }
          ];
      const match = sizeChart.find((row) =>
        waist >= row.waist[0]
        && waist <= row.waist[1]
        && legLength >= row.legLength[0]
        && legLength <= row.legLength[1]
      );

      if (!match) {
        recommendation.textContent = "¡Lo sentimos! No encontramos tu coincidencia exacta, pero estamos aquí para ayudarte. Escríbenos y con gusto te asesoraremos para elegir la talla perfecta.";
        return;
      }

      recommendation.innerHTML = `✅ Para este pantalón te recomendamos la talla <strong>${match.size}</strong>`;
      return;
    }

    const qtyButton = event.target.closest("[data-qty-action]");
    if (qtyButton) {
      const qtyBox = qtyButton.closest(".qty-box");
      const qtyValue = qtyBox?.querySelector("span");
      if (!qtyValue) return;

      const action = qtyButton.dataset.qtyAction;
      const current = Number(qtyValue.textContent || "1");
      const nextValue = action === "plus" ? current + 1 : Math.max(1, current - 1);
      qtyValue.textContent = String(nextValue);
      return;
    }

    const button = event.target.closest("[data-add-product]");
    if (!button) return;
    const product = getProductById(button.dataset.addProduct);
    if (!product) return;

    const selectedSize = document.querySelector(".size-grid button.is-active");
    if (!selectedSize) {
      showToast("Selecciona una talla antes de continuar");
      return;
    }

    const qtyBox = document.querySelector(".qty-box");
    const qtyValue = qtyBox?.querySelector("span");
    const quantity = Number(qtyValue?.textContent || "1");
    addToCart(product, quantity, {
      size: selectedSize.dataset.size,
      color: product.name
    });
  });

  const cartOpen = document.getElementById("cart-open");
  const cartClose = document.getElementById("cart-close");
  const cartItems = document.getElementById("cart-items");
  const checkoutButton = document.getElementById("checkout-btn");
  const checkoutScreen = document.getElementById("checkout-screen");
  const checkoutBack = document.getElementById("checkout-back");
  const checkoutClose = document.getElementById("checkout-close");
  const checkoutForm = document.getElementById("checkout-form");
  const onlinePayment = document.getElementById("online-payment");
  const phoneInput = checkoutForm?.querySelector('input[name="telefono"]');
  const nequiCopy = document.getElementById("nequi-copy");
  const nequiNumber = document.getElementById("nequi-number");
  const brebCopy = document.getElementById("breb-copy");

  if (nequiCopy && nequiNumber) {
    nequiCopy.addEventListener("click", async () => {
      const number = nequiNumber.textContent.replace(/\s/g, "");
      try {
        await navigator.clipboard.writeText(number);
        nequiCopy.querySelector("span").textContent = "Copiado";
        setTimeout(() => {
          nequiCopy.querySelector("span").textContent = "Copiar";
        }, 1500);
      } catch {
        window.prompt("Copia el número Nequi:", number);
      }
    });
  }

  if (brebCopy) {
    brebCopy.addEventListener("click", async () => {
      const alias = "@BBMSL20901";
      try {
        await navigator.clipboard.writeText(alias);
        brebCopy.querySelector("span").textContent = "Copiado";
        setTimeout(() => {
          brebCopy.querySelector("span").textContent = "Copiar";
        }, 1500);
      } catch {
        window.prompt("Copia el alias Bre-B:", alias);
      }
    });
  }

  if (phoneInput instanceof HTMLInputElement) {
    const validatePhone = () => {
      const digitCount = phoneInput.value.replace(/\D/g, "").length;
      const hasValue = phoneInput.value.trim().length > 0;
      phoneInput.setCustomValidity(
        hasValue && (digitCount < 10 || digitCount > 15)
          ? "Ingresa un numero de teléfono válido de 10 dígitos."
          : ""
      );
    };

    phoneInput.addEventListener("input", validatePhone);
    phoneInput.addEventListener("change", validatePhone);
  }

  if (cartOpen) cartOpen.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (overlay) {
    overlay.addEventListener("click", () => {
      closeCart();
      const searchPanel = document.getElementById("search-panel");
      if (searchPanel) searchPanel.hidden = true;
    });
  }

  if (cartItems) {
    cartItems.addEventListener("click", (event) => {
      const row = event.target.closest(".cart-item");
      if (!row) return;
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (action === "plus") updateQty(row.dataset.id, 1);
      if (action === "minus") updateQty(row.dataset.id, -1);
      if (action === "remove") updateQty(row.dataset.id, -999);
    });
  }

  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      if (!state.cart.length) {
        showToast("Tu carrito está vacío");
        return;
      }
      openCheckout();
    });
  }

  if (checkoutBack) {
    checkoutBack.addEventListener("click", () => {
      closeCheckout();
      openCart();
    });
  }

  if (checkoutClose) {
    checkoutClose.addEventListener("click", closeCheckout);
  }

  if (checkoutForm && onlinePayment) {
    checkoutForm.addEventListener("change", (event) => {
      if (event.target.name === "pago-linea") {
        updateNequiPayment();
        return;
      }
      if (event.target.name === "departamento") {
        const municipalitySelect = document.getElementById("municipio");
        const municipalities = MUNICIPALITIES_BY_DEPARTMENT[event.target.value] || [];

        municipalitySelect.innerHTML = '<option value="">Selecciona un municipio</option>';
        municipalities.forEach((municipality) => {
          const option = document.createElement("option");
          option.value = municipality;
          option.textContent = municipality;
          municipalitySelect.append(option);
        });

        if (event.target.value === "Bogotá D. C.") {
          municipalitySelect.required = false;
          municipalitySelect.innerHTML = '<option value="Bogotá" selected>Bogotá</option>';
          municipalitySelect.value = "Bogotá";
        } else {
          municipalitySelect.required = true;
        }
        updateCheckoutSummary(event.target.value);
        updatePaymentForDepartment(event.target.value);
        return;
      }
      if (event.target.name !== "metodo-pago") return;
      const isOnline = event.target.value === "linea";
      onlinePayment.hidden = !isOnline;
      onlinePayment.querySelectorAll("input, select").forEach((input) => {
        input.required = isOnline;
      });
      if (!isOnline) {
        onlinePayment.querySelectorAll("input, select").forEach((input) => {
          if (input.type === "radio") input.checked = false;
          else if (input.tagName === "SELECT") input.value = "";
        });
      }
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitButton = checkoutForm.querySelector('[type="submit"]');
      let order;
      if (
        !ORDER_API_URL.startsWith("https://script.google.com/macros/s/") ||
        !ORDER_API_URL.endsWith("/exec") ||
        ORDER_API_URL.includes("PEGA_AQUI")
      ) {
        showToast("Configura la URL pública /exec de Apps Script antes de recibir pedidos. La URL /dev no funciona para clientes.");
        return;
      }
      try {
        order = createOrder(checkoutForm);
      } catch (error) {
        showToast(error.message);
        return;
      }

      // WhatsApp está desactivado temporalmente para probar el guardado del pedido.
      // const whatsappWindow = window.open("about:blank", "_blank");
      submitButton.disabled = true;
      submitButton.textContent = "Guardando pedido...";

      saveOrder(order)
        .then(() => {
          state.cart = [];
          saveCart();
          renderCart();
          closeCheckout();
          checkoutForm.reset();
          const municipalitySelect = document.getElementById("municipio");
          municipalitySelect.required = false;
          municipalitySelect.innerHTML = '<option value="Bogotá" selected>Bogotá</option>';
          onlinePayment.hidden = true;
          onlinePayment.querySelectorAll("input, select").forEach((input) => {
            input.required = false;
            if (input.type === "radio") input.checked = false;
            else if (input.tagName === "SELECT") input.value = "";
          });
          updateNequiPayment();
          updateCheckoutSummary("Bogotá D. C.");
          updatePaymentForDepartment("Bogotá D. C.");
          const successMessage = order.paymentMethod === "linea"
            ? "¡Tu pedido ha sido registrado con éxito! 🎉\n" +
              "Gracias por elegir Vanto y confiar en nosotros. ❤️\n" +
              "Hemos recibido la información de tu pago y estaremos verificando su confirmación. Una vez validado el ingreso del dinero, comenzaremos a preparar tu pedido para el envío.\n" +
              "¡Muy pronto tendrás tus nuevas prendas contigo! Gracias por confiar en Vanto. 🛍️"
            : "¡Tu pedido ha sido registrado con éxito! 🎉\n\n" +
              "Gracias por elegir Vanto y confiar en nosotros. Estamos preparando todo para que pronto puedas disfrutar de tu nueva prenda.\n\n" +
              "En breve nos pondremos en contacto contigo para coordinar los detalles de la entrega.\n\n" +
              "¡Esperamos que disfrutes mucho tu compra! ❤️";
          showPersistentToast(successMessage);
          // const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(order))}`;
          // if (whatsappWindow) whatsappWindow.location.href = whatsappUrl;
          // else window.location.href = whatsappUrl;
        })
        .catch((error) => {
          // whatsappWindow?.close();
          showToast(error.message || "No se pudo guardar el pedido. Inténtalo de nuevo.");
        })
        .finally(() => {
          submitButton.disabled = false;
          submitButton.textContent = "Confirmar pedido";
        });
    });
  }

  const searchPanel = document.getElementById("search-panel");
  const searchInput = document.getElementById("search-input");
  const searchOpen = document.getElementById("search-open");
  const searchClose = document.getElementById("search-close");

  if (searchOpen && searchPanel && searchInput) {
    searchOpen.addEventListener("click", () => {
      searchPanel.hidden = false;
      setOverlay(true);
      searchInput.focus();
    });
  }

  if (searchClose && searchPanel) {
    searchClose.addEventListener("click", () => {
      searchPanel.hidden = true;
      setOverlay(false);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => renderSearch(event.target.value));
  }

  const pageInfoDialog = document.getElementById("page-info-dialog");
  const pageInfoOpen = document.getElementById("page-info-open");
  const pageInfoClose = document.getElementById("page-info-close");

  if (pageInfoDialog instanceof HTMLDialogElement && pageInfoOpen && pageInfoClose) {
    pageInfoOpen.addEventListener("click", () => pageInfoDialog.showModal());
    pageInfoClose.addEventListener("click", () => pageInfoDialog.close());
    pageInfoDialog.addEventListener("click", (event) => {
      if (event.target === pageInfoDialog) pageInfoDialog.close();
    });
    pageInfoDialog.addEventListener("close", () => pageInfoOpen.focus());
  }

  const helpDialog = document.getElementById("help-dialog");
  if (helpDialog instanceof HTMLDialogElement) {
    const helpDialogTitle = document.getElementById("help-dialog-title");
    const helpDialogClose = helpDialog.querySelector(".page-info-dialog__close");
    const helpContents = helpDialog.querySelectorAll("[data-help-content]");

    document.querySelectorAll("[data-help-topic]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const topic = link.getAttribute("data-help-topic");
        const content = [...helpContents].find((section) => section.dataset.helpContent === topic);
        if (!content || !helpDialogTitle) return;

        event.preventDefault();
        helpDialogTitle.textContent = link.textContent.trim();
        helpContents.forEach((section) => {
          section.hidden = section !== content;
        });
        helpDialog.showModal();
      });
    });

    helpDialogClose.addEventListener("click", () => helpDialog.close());
    helpDialog.addEventListener("click", (event) => {
      if (event.target === helpDialog) helpDialog.close();
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();
});
