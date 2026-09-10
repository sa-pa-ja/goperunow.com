// ===================================
// WEBPACK CONFIG - SOLO FRONTEND
// Archivo: webpack.config.cjs
// ===================================

const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const SitemapPlugin = require("sitemap-webpack-plugin").default;
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require("dotenv-webpack");

const pages = [
  {
    template: "./src/index.html",
    filename: "index.html",
    title:
      "Descubre Perú y Sudamérica: Mejores Destinos de Viaje, Cultura Indígena y Aventuras a Caballo | Spirit of the Andes",
    description:
      "Explora los mejores lugares para visitar en Sudamérica con nuestra guía completa de viaje a Perú. Descubre Machu Picchu, la cultura indígena peruana, tours a caballo por los Andes y los principales destinos turísticos de Latinoamérica. Planifica tu viaje soñado por Sudamérica con recomendaciones expertas sobre qué hacer en Perú, comunidades nativas y experiencias de cabalgata inolvidables. Tu puerta de entrada al turismo auténtico en Latinoamérica comienza aquí.",
    keywords:
      "mejores lugares para visitar en sudamérica, mejor lugar para viajar por sudamérica, lugares para visitar en sudamérica, destinos de viaje en sudamérica, lugares turísticos en sudamérica, mejores lugares para visitar en el continente americano, destino en sudamérica, turismo en latinoamérica, turismo en sudamérica, tour por latinoamérica, spirit of the andes, machu picchu, tours a caballo, cabalgatas en perú, clases de equitación, lecciones de equitación, clases de equitación para adultos, clases de monta western, precio de cabalgatas, clases de cabalgata, pueblos indígenas del perú, grupos indígenas en perú, tribus indígenas en perú, perú indígena, peruanos indígenas, nativos peruanos, población indígena del perú, qué hacer en perú, cosas que hacer en perú, qué ver y hacer en perú, lugares para visitar en perú, destinos de viaje en perú, viajar a perú, visitar perú, viajar por perú",
    canonical: "https://goperunow.com/",
    og_title: "Go Peru Now – Aventuras a Caballo",
    og_description: "Vive los Andes a caballo.",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Go Peru Now – Aventuras a Caballo","description":"Descubre tours auténticos a caballo en Perú.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/about-us/about-us.html",
    filename: "components/about-us/about-us.html",
    title:
      "Sobre Spirit of the Andes | Expertos en Viajes a Perú, Tours a Machu Picchu y Cabalgatas en Cusco",
    description:
      "Descubre por qué somos especialistas en los mejores destinos de viaje en Sudamérica. Ofrecemos auténticos retiros de ayahuasca en Perú, tours a caballo en Cusco, entradas a Machu Picchu y paquetes de vacaciones personalizados por Sudamérica. Vive el Templo de la Luna, recorre la ciudad del Cusco y disfruta de aventuras inolvidables en los lugares turísticos más impresionantes de Perú, con guías expertos.",
    keywords:
      "mejores lugares para viajar por sudamérica, mejores destinos de viaje en sudamérica, mejor destino sudamericano, paquetes de vacaciones a sudamérica, paquetes de viaje a sudamérica, vacaciones a sudamérica, retiro de ayahuasca en perú, retiros de ayahuasca en perú, ayahuasca en perú, cabalgatas en cusco, paseos a caballo en cusco, cabalgatas en cusco perú, lugares turísticos de perú, destino turístico en perú, lugares turísticos en perú, destinos de viaje en perú, lugares para visitar en perú, lugares para visitar en perú sudamérica, lugares para ir en perú, grandes lugares para visitar en perú, entradas a machu picchu, boleto de ingreso a machu picchu, pase a machu picchu, aguas calientes, machu picchu perú, tours por la ciudad del cusco, tour de la ciudad de cusco perú, templo de la luna perú, templo de la luna",
    canonical: "https://goperunow.com/about-us",
    og_title: "Sobre Nosotros – Go Peru Now",
    og_description: "Conoce al equipo de Go Peru Now y nuestra historia.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Go Peru Now","description":"Conoce a Go Peru Now y a nuestro equipo.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/book-now/book-now.html",
    filename: "components/book-now/book-now.html",
    title:
      "Reserva tu Aventura en Perú | Tours a la Montaña de 7 Colores, Machu Picchu y Cabalgatas en los Andes | Spirit of the Andes",
    description:
      "¡Reserva hoy tu viaje inolvidable a Perú! Vive tours a la Montaña de 7 Colores desde Cusco, explora Machu Picchu, descubre aventuras a caballo por los Andes y sumérgete en experiencias culturales auténticas. Conoce la mejor época para viajar por Sudamérica, el clima y los beneficios de viajar. Tours ecuestres expertos e inmersión cultural te esperan en los Andes peruanos.",
    keywords:
      "beneficios de viajar, beneficios de viaje, por qué es importante viajar, clima en sudamérica, clima de sudamérica, mejor época para viajar por sudamérica, mejor momento para viajar a sudamérica, experiencia cultural, inmersión cultural, significado de apu, qué significa apu, tours ecuestres, tours a caballo, cabalgatas, viajes a caballo, montaña de 7 colores desde cusco, montaña de 7 colores perú, montaña arcoíris perú, tour a la montaña de 7 colores, tour a la montaña arcoíris desde cusco, tour montaña de colores perú, montañas de los andes, cordillera de los andes, andes peruanos, montañas de los andes en perú, machu picchu, machu picchu perú, dónde queda machu picchu, dónde está machu picchu, qué hacer en perú, qué hacer en perú sudamérica",
    canonical: "https://goperunow.com/book-now",
    og_title: "Reserva Ahora – Go Peru Now",
    og_description: "Reserva tu tour a caballo en Perú.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Reservation","name":"Reserva Ahora – Go Peru Now","description":"Reserva ya tu aventura a caballo en Perú.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/contact-us/contact-us.html",
    filename: "components/contact-us/contact-us.html",
    title:
      "Contacta a Spirit of the Andes | Expertos en Viajes a Perú en Cusco | Planifica tu Aventura Hoy",
    description:
      "Contacta a nuestros expertos en viajes a Perú para planificar la aventura de tus sueños. Recibe recomendaciones personalizadas sobre qué hacer en Perú, atractivos de Cusco, destinos turísticos y alojamiento en el Marriott Cusco o el Palacio del Inka. Ubicados en Cusco, somos tus guías locales hacia los mejores lugares para visitar en Perú y experiencias inolvidables.",
    keywords:
      "qué hacer en perú, qué hacer en perú sudamérica, qué ver y hacer en perú, atractivos turísticos de perú, lugares turísticos de perú, atractivos de perú, turismo y atractivos en perú, destino turístico en perú, destinos de viaje en perú, lugares para visitar en perú, lugares para visitar en perú sudamérica, lugares para ir en perú, grandes lugares para visitar en perú, qué hacer en cusco, atractivos de cusco, qué ver en cusco, qué hacer en la ciudad de cusco, marriott cusco, cusco perú marriott, palacio del inka a luxury collection hotel, palacio del inka cusco",
    canonical: "https://goperunow.com/contact-us",
    og_title: "Contáctanos – Go Peru Now",
    og_description: "Ponte en contacto con Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"ContactPage","name":"Contáctanos – Go Peru Now","description":"Contacta a Go Peru Now para preguntas o soporte.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/faq/faq.html",
    filename: "components/faq/faq.html",
    title:
      "Preguntas Frecuentes sobre Viajar a Perú | Tours por Sudamérica, Montaña de 7 Colores y Destinos Imperdibles",
    description:
      "¡Resuelve todas tus dudas sobre viajar a Perú! Planifica el viaje de tus sueños con nuestras preguntas frecuentes sobre paquetes de tours por Sudamérica, tours a la Montaña de 7 Colores desde Cusco, retiros de ayahuasca, itinerarios en Perú, free walking tours y los mejores lugares para visitar en Perú. Consejos de expertos para tus vacaciones soñadas por Sudamérica.",
    keywords:
      "destinos imperdibles, lugares que hay que visitar, historias de viaje, lugares para conocer antes de morir, destinos imperdibles de sudamérica, paquetes de tours por sudamérica, paquetes de viaje por sudamérica, paquetes de vacaciones a sudamérica, tours por sudamérica, viajes a sudamérica, valle sagrado del cusco, montaña de 7 colores desde cusco, montaña de 7 colores perú, montaña arcoíris perú, tour a la montaña de 7 colores, tours a la montaña de 7 colores desde cusco, viajar en perú, viajar por perú, itinerario de viaje a perú, itinerario en perú, viajar a perú, viaje a perú, retiro de ayahuasca en perú, retiros de ayahuasca en perú, destinos de viaje en perú, lugares para visitar en perú, mejores lugares para visitar en perú, mejores lugares de perú, mejores lugares para viajar en perú, templo de la luna perú, templo de la luna, free walking tour, tour a pie gratuito, caminata guiada gratuita",
    canonical: "https://goperunow.com/faq",
    og_title: "Preguntas Frecuentes – Go Peru Now",
    og_description: "Respuestas a las preguntas más comunes sobre nuestras cabalgatas.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","name":"Preguntas Frecuentes – Go Peru Now","description":"Preguntas frecuentes sobre las cabalgatas de Go Peru Now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/horsesback-experiences/horsesback-experiences.html",
    filename: "components/horsesback-experiences/horsesback-experiences.html",
    title:
      "Aventuras a Caballo en Perú | Los Mejores Viajes y Experiencias Imperdibles de Sudamérica | Spirit of the Andes",
    description:
      "Vive inolvidables aventuras a caballo por los Andes peruanos. Descubre los mejores lugares para viajar en Sudamérica con nuestras aventuras imperdibles, explora los atractivos turísticos de Perú a caballo y crea experiencias de viaje extraordinarias. Desde Cusco hasta el Valle Sagrado, cabalga por los destinos más espectaculares de Perú.",
    keywords:
      "mejores lugares para viajar por sudamérica, mejores lugares para visitar en sudamérica, mejores ciudades para visitar en sudamérica, mejores destinos de viaje en sudamérica, mejor destino sudamericano, experiencias de viaje, aventuras imperdibles, aventuras para los amantes de la adrenalina, atractivos turísticos de perú, lugares turísticos de perú, atractivos de perú, turismo y atractivos en perú, destino turístico en perú, qué hacer en perú, qué hacer en perú sudamérica, qué ver y hacer en perú, destinos de viaje en perú, lugares para visitar en perú, lugares para visitar en perú sudamérica, itinerario en perú",
    canonical: "https://goperunow.com/horsesback-experiences",
    og_title: "Experiencias a Caballo – Go Peru Now",
    og_description: "Descubre nuestras experiencias a caballo.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Experiencias a Caballo – Go Peru Now","description":"Explora experiencias únicas a caballo en Perú.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/3-hours/3-hours.html",
    filename: "components/our-tours/3-hours/3-hours.html",
    title:
      "Tour de 3 Horas por el Valle Sagrado y la Región de Machu Picchu | Aventuras de Senderismo en Perú | Spirit of the Andes",
    description:
      "Descubre nuestro tour guiado de 3 horas explorando el Valle Sagrado de Perú, senderos de la región de Machu Picchu y los geoglifos de las Líneas de Nazca. Una introducción perfecta a las maravillas arqueológicas de Perú con guías expertos. Explora el mapa de los destinos más espectaculares de Perú en aventuras cortas e inolvidables cerca de Cusco.",
    keywords:
      "caminata a machu picchu, senderismo a machu picchu en perú, caminata en perú, senderismo en perú, valle sagrado del perú, valle sagrado de perú, el valle sagrado perú, valle sagrado, hoteles en el valle sagrado cusco, hoteles en el valle sagrado perú, machu picchu, machu picchu perú, machu picchu en perú, dónde queda machu picchu, dónde está machu picchu, qué es machu picchu, geoglifos de nazca, líneas de nazca, líneas de nazca perú, mapa de perú, mapa de perú en sudamérica, mapa del país de perú",
    canonical: "https://goperunow.com/our-tours/3-hours",
    og_title: "Tour de 3 Horas – Go Peru Now",
    og_description: "Vive una aventura a caballo de 3 horas.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour de 3 Horas – Go Peru Now","description":"Disfruta de un tour a caballo de 3 horas en Cusco.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/4-hours/4-hours.html",
    filename: "components/our-tours/4-hours/4-hours.html",
    title:
      "Tours a Caballo de 4 Horas en Perú | Aventuras Ecuestres y Cabalgatas por Senderos | Spirit of the Andes",
    description:
      "Vive inolvidables tours a caballo de 4 horas por los paisajes más impresionantes de Perú. Explora aventuras ecuestres con guías expertos, descubre los atractivos turísticos de Perú a caballo y disfruta de cabalgatas por senderos con caballos de calidad. Las vacaciones a caballo perfectas, combinando cultura y aventura cerca de Cusco.",
    keywords:
      "tours ecuestres, viaje a caballo, viajes a caballo, tours a caballo, cabalgatas, viajes de equitación, cabalgata, montar a caballo, paseo a caballo, cabalgatas por senderos, vacaciones a caballo, vacaciones ecuestres, tour a perú, tours a perú, tours peruanos, paquetes de tours a perú, turismo y atractivos de perú, lugares turísticos de perú, destino turístico en perú, vacaciones con caballos, vacaciones con cabalgatas, raza de caballos, razas de caballos",
    canonical: "https://goperunow.com/our-tours/4-hours",
    og_title: "Tour de 4 Horas – Go Peru Now",
    og_description: "Vive una aventura a caballo de 4 horas.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour de 4 Horas – Go Peru Now","description":"Disfruta de un tour a caballo de 4 horas en Perú.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/apu-katunki/apu-katunki.html",
    filename: "components/our-tours/apu-katunki/apu-katunki.html",
    title:
      "Lodge de Montaña Apu Katunki, Perú | Ecoturismo y Aventuras con Fauna Silvestre en el Valle Sagrado | Spirit of the Andes",
    description:
      "Vive el lodge de montaña Apu Katunki, el destino de ecoturismo por excelencia de Perú en el Valle Sagrado. Encuentra animales y fauna silvestre peruana en tours ecológicos, explora los mejores lugares para visitar en Sudamérica y disfruta de un alojamiento sostenible rodeado de picos andinos. El destino de viaje perfecto en Perú para los amantes de la naturaleza.",
    keywords:
      "mejor lugar para viajar por sudamérica, mejores lugares para visitar en sudamérica, lugares para visitar en sudamérica, destinos de viaje en sudamérica, lugares turísticos en sudamérica, lodge de montaña, lodges de montaña, destinos de viaje en perú, animales de perú, fauna de perú, fauna silvestre peruana, animales peruanos, encuentros con animales, ecoturismo, tours ecológicos, tours de ecoturismo",
    canonical: "https://goperunow.com/our-tours/apu-katunki",
    og_title: "Tour Apu Katunki – Go Peru Now",
    og_description: "Cabalga hacia Apu Katunki con Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour Apu Katunki – Go Peru Now","description":"Tour a caballo hacia Apu Katunki.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/half-day/half-day.html",
    filename: "components/our-tours/half-day/half-day.html",
    title:
      "Tours de Medio Día en Perú | Machu Picchu, Lago Titicaca y Aventuras en la Selva Amazónica | Spirit of the Andes",
    description:
      "Descubre lo mejor de Perú con nuestros tours guiados de medio día. Explora la región de Machu Picchu, las orillas del Lago Titicaca, la selva amazónica peruana y lagunas impresionantes como la Laguna Humantay. Una introducción perfecta a las mejores playas, cataratas y maravillas naturales de Sudamérica. Guías expertos, horarios flexibles, experiencias inolvidables.",
    keywords:
      "mejores playas de sudamérica, mejor playa de sudamérica, laguna, lago titicaca, titicaca, laguna humantay, mejores islas del caribe para visitar, islas del caribe para visitar, mejores islas para visitar, machu picchu, machu picchu perú, cataratas de iguazú, cataratas del iguazú argentina, cataratas del iguazú brasil, amazonía peruana, selva amazónica perú, selva de la amazonía peruana, selva de perú, parque nacional del manu",
    canonical: "https://goperunow.com/our-tours/half-day",
    og_title: "Tour de Medio Día – Go Peru Now",
    og_description: "Vive una aventura a caballo de medio día.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour de Medio Día – Go Peru Now","description":"Disfruta de un tour a caballo de medio día en Perú.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    filename: "components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    title:
      "Trekking a Huchuy Qosqo, Perú | Aventura Imperdible hacia Cusco y Machu Picchu | Spirit of the Andes",
    description:
      "Vive el trekking a Huchuy Qosqo, una aventura de viaje imperdible por los impresionantes paisajes de Cusco, Perú. Recorre senderos junto a alpacas peruanas, explora la fauna silvestre del Perú y combina la experiencia con una visita a Machu Picchu. Únete a expediciones con alpacas por el Valle Sagrado, encuentra animales de Perú y crea historias de viaje dignas de contar. El destino imperdible perfecto para los buscadores de aventura.",
    keywords:
      "destinos imperdibles, historias de viaje, lugares que hay que visitar antes de morir, lugares imperdibles para viajar, cusco en perú, cusco perú, perú cusco, alpacas en perú, machu picchu en perú, machu picchu perú, dónde queda machu picchu, dónde está machu picchu, amazonía peruana, selva amazónica perú, selva de perú, expediciones con alpacas, expedición con alpacas, expediciones con alpacas en perú, fauna silvestre peruana, animales de perú, animales en perú, animales peruanos",
    canonical: "https://goperunow.com/our-tours/huchuy-qosqo",
    og_title: "Tour Huchuy Qosqo – Go Peru Now",
    og_description: "Cabalga hacia Huchuy Qosqo con Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour Huchuy Qosqo – Go Peru Now","description":"Tour a caballo hacia Huchuy Qosqo.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    filename:
      "components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    title:
      "Trekking a las Lagunas Yanaqocha y Qeullaqocha, Perú | Aventura Fuera de lo Turístico en el Valle Sagrado | Spirit of the Andes",
    description:
      "Descubre las lagunas Yanaqocha y Qeullaqocha, tesoros fuera de los caminos turísticos cerca del Valle Sagrado del Cusco. Agencia de viajes experta en Perú que ofrece tours fotográficos, experiencias de relajación en la naturaleza e itinerarios auténticos. Explora qué hacer en Perú más allá de la Montaña de 7 Colores y las rutas del trek de Salkantay. Reserva con una agencia de viajes confiable en Perú.",
    keywords:
      "agencia de viajes en perú, agencia de viajes para perú, fotografía de viajes, qué hacer en lima, qué hacer en lima perú, qué hacer en perú, qué ver y hacer en lima perú, qué ver y hacer en perú, destinos de viaje en perú, fuera de lo turístico, lejos del turismo tradicional, música relajante de la naturaleza, relajación en la naturaleza, trekking de salkantay, trek de salkantay, trek de salkantay desde cusco, tour a la montaña de 7 colores, tours peruanos, itinerario de viaje a perú, viajar en perú, viajar por perú, viaje a perú, itinerario para perú, valle sagrado del cusco, valle sagrado cusco, valle sagrado de perú, valle sagrado de los incas perú, valle sagrado",
    canonical: "https://goperunow.com/our-tours/yanaqocha-qeullaqocha",
    og_title: "Tour Yanaqocha y Qeullaqocha – Go Peru Now",
    og_description: "Cabalga hacia Yanaqocha y Qeullaqocha con Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Tour Yanaqocha y Qeullaqocha – Go Peru Now","description":"Tour a caballo hacia Yanaqocha y Qeullaqocha.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/partnerships-and-community/partnerships-and-community.html",
    filename:
      "components/partnerships-and-community/partnerships-and-community.html",
    title:
      "Alianzas Comunitarias en Perú | Cultura Quechua y Experiencias de Comida Tradicional Peruana | Spirit of the Andes",
    description:
      "Descubre auténticas alianzas comunitarias en Perú. Vive la cultura quechua, la comida y platos tradicionales peruanos, aprende sobre el idioma inca y apoya un turismo de montaña sostenible. Una agencia de viajes experta en Perú que conecta a los viajeros con el pueblo y las comunidades quechuas. Descubre el significado de Apu y las tradiciones culturales.",
    keywords:
      "comida peruana, comida en perú, comidas de perú, comida tradicional peruana, comida típica peruana, platos tradicionales peruanos, platos típicos del perú, comida popular de perú, experiencia cultural, significado de apu, qué significa apu, montañismo en perú, turismo de montaña en perú, tours a perú, qué hacer en perú sudamérica, agencia de viajes en perú, viajar en perú, viajar a perú, viaje a perú, quechua, idioma quechua, lengua quechua, pueblo quechua, etnia quechua, idioma inca",
    canonical: "https://goperunow.com/partnerships-and-community",
    og_title: "Alianzas y Comunidad – Go Peru Now",
    og_description: "Descubre nuestro compromiso con la comunidad.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Alianzas y Comunidad – Go Peru Now","description":"Conoce nuestras alianzas y proyectos comunitarios.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/resources-and-policies/resources-and-policies.html",
    filename: "components/resources-and-policies/resources-and-policies.html",
    title:
      "Recursos y Políticas de Viaje a Perú | Tours a la Montaña de 7 Colores, Guía del Idioma Quechua y Atractivos de Cusco | Spirit of the Andes",
    description:
      "Recursos esenciales para viajar a Perú: información sobre tours a la Montaña de 7 Colores, herramientas de traducción del idioma quechua, guía de atractivos de Cusco y políticas de la empresa. Conoce el significado de Apu, planifica tours a la montaña de colores desde Cusco, traduce quechua y descubre qué hacer en Cusco. Un centro de recursos de viaje completo.",
    keywords:
      "significado de apu, qué significa apu, tour a la montaña de 7 colores, tour a la montaña arcoíris perú, tours a la montaña de 7 colores desde cusco, idioma quechua, lengua quechua, idioma inca, traductor de quechua, traducir quechua, traducción del idioma quechua, qué hacer en cusco, qué hacer en cusco perú, atractivos de cusco, qué ver en cusco, qué hacer en la ciudad de cusco",
    canonical: "https://goperunow.com/resources-and-policies",
    og_title: "Recursos y Políticas – Go Peru Now",
    og_description: "Información sobre nuestros recursos y políticas.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Recursos y Políticas – Go Peru Now","description":"Conoce nuestros recursos y políticas para las cabalgatas.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/safety-and-trust/safety-and-trust.html",
    filename: "components/safety-and-trust/safety-and-trust.html",
    title:
      "Seguridad y Confianza al Viajar por Perú | Tours a Caballo, Visitas a Machu Picchu y Comida Peruana | Spirit of the Andes",
    description:
      "Viaja por Perú con confianza y estándares de seguridad integrales. Vive tours a caballo seguros, visitas guiadas a Machu Picchu, auténticas aventuras gastronómicas peruanas y conoce el significado de Pachamama. Excursiones a caballo expertas, vacaciones ecuestres e inmersión cultural con guías certificados que garantizan la seguridad del viajero en todo Perú.",
    keywords:
      "viaje a caballo, viajes a caballo, tour a caballo, tours a caballo, excursiones a caballo, vacaciones a caballo, vacaciones ecuestres, machu picchu, machu picchu perú, machu picchu en perú, dónde queda machu picchu, dónde está machu picchu, significado de pachamama, qué significa pachamama, gastronomía de perú, comida de perú, comidas de perú, comida peruana, platos peruanos, gastronomía peruana",
    canonical: "https://goperunow.com/safety-and-trust",
    og_title: "Seguridad y Confianza – Go Peru Now",
    og_description: "Nuestro compromiso con la seguridad y la confianza.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Seguridad y Confianza – Go Peru Now","description":"Conoce nuestras políticas de seguridad y confianza.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/special-offers/special-offers.html",
    filename: "components/special-offers/special-offers.html",
    title:
      "Ofertas Especiales en Perú | Paquetes de Vacaciones por Sudamérica y Ofertas Familiares Accesibles | Spirit of the Andes",
    description:
      "Ofertas exclusivas de viaje a Perú y paquetes de vacaciones por Sudamérica. Descubre vacaciones familiares económicas, destinos accesibles y paquetes de viaje a Sudamérica. Aventuras tipo flashpack, tours a Machu Picchu y experiencias en los Andes. Encuentra los destinos más económicos para viajar con integración de Google Flights. Los mejores lugares turísticos de Perú al mejor precio.",
    keywords:
      "paquetes de vacaciones por sudamérica, paquetes de viaje a sudamérica, ofertas de paquetes a sudamérica, viajes flashpack, tours flashpack, destinos económicos para viajar, lugares económicos para viajar, países más baratos para viajar, países económicos para viajar, vacaciones familiares accesibles, vacaciones familiares económicas, lugares turísticos de perú, destinos de viaje en perú, lugares para visitar en perú, lugares para visitar en perú sudamérica, qué visitar en perú, grandes lugares para visitar en perú, vuelos google, google flights, machu picchu, montañas de los andes, cordillera de los andes",
    canonical: "https://goperunow.com/special-offers",
    og_title: "Ofertas Especiales – Go Peru Now",
    og_description: "Obtén las mejores ofertas en aventuras a caballo.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Offer","name":"Ofertas Especiales – Go Peru Now","description":"Conoce nuestras ofertas especiales en tours a caballo.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/work-with-us/work-with-us.html",
    filename: "components/work-with-us/work-with-us.html",
    title: "Trabaja con Nosotros – Go Peru Now",
    description: "Únete al equipo de Go Peru Now.",
    keywords: "trabajo, empleos, Go Peru Now, Perú",
    canonical: "https://goperunow.com/work-with-us",
    og_title: "Trabaja con Nosotros – Go Peru Now",
    og_description: "Explora oportunidades laborales con Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Trabaja con Nosotros – Go Peru Now","description":"Únete al equipo de Go Peru Now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },

  {
    template: "./src/components/complaints-book/complaints-book.html",
    filename: "components/complaints-book/complaints-book.html",
    title:
      "Libro de Reclamaciones – Go Peru Now | Reclamos y Quejas ante INDECOPI",
    description:
      "Registra tu reclamo o queja a través del Libro de Reclamaciones virtual de Go Peru Now. Formulario gratuito conforme a la normativa peruana de protección al consumidor, con respuesta en un plazo máximo de 15 días hábiles.",
    keywords:
      "libro de reclamaciones perú, libro de reclamaciones virtual, hoja de reclamación, reclamo indecopi, queja indecopi, libro de reclamaciones go peru now, protección al consumidor perú, reclamos turismo cusco",
    canonical: "https://goperunow.com/complaints-book",
    og_title: "Libro de Reclamaciones – Go Peru Now",
    og_description:
      "Registra tu reclamo o queja de forma gratuita. Te respondemos en un máximo de 15 días hábiles.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"Libro de Reclamaciones – Go Peru Now","description":"Formulario virtual de reclamos y quejas de Go Peru Now, conforme a la normativa peruana de protección al consumidor.","publisher":{"@type":"Organization","name":"Go Peru Now"}}</script>`,
  },
  {
    template: "./src/components/us/who-we-are.html",
    filename: "components/us/who-we-are.html",
    title: "Quiénes Somos – Go Peru Now",
    description: "Conoce más sobre Go Peru Now.",
    keywords: "quiénes somos, Go Peru Now, Perú",
    canonical: "https://goperunow.com/us/who-we-are",
    og_title: "Quiénes Somos – Go Peru Now",
    og_description: "Descubre la historia detrás de Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Quiénes Somos – Go Peru Now","description":"Conoce más sobre Go Peru Now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
];

// Generate paths for the sitemap from your pages array
const paths = pages.map((page) => "/" + page.filename);
const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  mode: isProduction ? "production" : "development",
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/img/[name][ext]",
        },
      },
    ],
  },
  optimization: {
    minimize: isProduction,
    minimizer: [
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: ["default", { discardComments: { removeAll: true } }],
        },
      }),
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: isProduction,
            drop_debugger: true,
          },
          format: {
            comments: false,
          },
        },
        extractComments: false,
      }),
    ],
  },
  plugins: [
    new Dotenv({
      systemvars: true,
    }),
    ...pages.map(
      (page) =>
        new HtmlWebpackPlugin({
          ...page,
          minify: isProduction
            ? {
                removeComments: true,
                removeCommentsFromCDATA: true,
                removeCDATASectionsFromCDATA: true,
                processConditionalComments: true,
                collapseWhitespace: true,
                conservativeCollapse: false,
                preserveLineBreaks: false,
                trimCustomFragments: true,
                removeRedundantAttributes: true,
                removeEmptyAttributes: true,
                removeStyleLinkTypeAttributes: true,
                removeScriptTypeAttributes: true,
                collapseBooleanAttributes: true,
                useShortDoctype: true,
                removeOptionalTags: false,
                removeEmptyElements: false,
                minifyJS: true,
                minifyCSS: true,
                minifyURLs: true,
                quoteCharacter: '"',
                keepClosingSlash: true,
              }
            : false,
        })
    ),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: "src/css/output.css",
          to: "css/output.css",
          transform: isProduction
            ? (content) => {
                return content
                  .toString()
                  .replace(/\/\*[\s\S]*?\*\//g, "")
                  .replace(/\s+/g, " ")
                  .replace(/\s*{\s*/g, "{")
                  .replace(/\s*}\s*/g, "}")
                  .replace(/\s*;\s*/g, ";")
                  .replace(/\s*:\s*/g, ":")
                  .trim();
              }
            : undefined,
        },
        { from: "src/assets/font", to: "assets/font" },
        { from: "src/assets/img", to: "assets/img" },
      ],
    }),
    new SitemapPlugin({ base: "https://goperunow.com", paths }),
  ],

  // ✅ DEVSERVER SIN PROXY - SOLO FRONTEND
  devServer: {
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
    compress: true,
    port: 3000,
    open: true,
    hot: true,
    historyApiFallback: true, // ✅ Para SPA routing
    // ❌ PROXY REMOVIDO - Sin backend
  },

  devtool: "source-map",

  // ...existing code...
  performance: {
    hints: false, // Disable warnings
    // OR set higher limits:
    // maxEntrypointSize: 512000,
    // maxAssetSize: 512000
  },
  // ...existing code...
};
