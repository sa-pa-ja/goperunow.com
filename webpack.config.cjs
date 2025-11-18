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
      "Discover Peru & South America: Best Travel Destinations, Indigenous Culture & Horseback Adventures | Spirit of the Andes",
    description:
      "Explore the best places to visit in South America with our comprehensive Peru travel guide. Discover Machu Picchu, indigenous Peruvian culture, horseback riding tours through the Andes, and top tourist destinations across Latin America. Plan your dream South America travel adventure with expert insights on things to do in Peru, native communities, and unforgettable riding experiences. Your gateway to authentic Latin America tourism starts here.",
    keywords:
      "best places to visit in south america, best place to travel south america, places to visit in south america, south america travel destinations, tourist places in south america, best places to visit in america continent, south america destination, latin america tourism, tourism in south america, latin tour, spirit of the andes, machu picchu, horseback riding tours, horse riding tours, horseback riding lessons, horse riding classes, adult horseback riding lessons, horseback riding lessons for adults, western riding lessons, horseback riding price, horse lessons, indigenous peoples of peru, indigenous groups in peru, indigenous tribes in peru, indigenous peru, indigenous peruvians, native peruvian, peru indigenous population, things to do in peru, things to do in peru south america, things to see and do in peru, places to visit in peru, peru travel destinations, travel destinations peru, places to go in peru, visit peru, travel to peru, travel in peru, traveling to peru, traveling in peru",
    canonical: "https://goperunow.com/",
    og_title: "Go Peru Now – Horseback Adventures",
    og_description: "Experience the Andes on horseback.",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Go Peru Now – Horseback Adventures","description":"Discover authentic horseback riding tours in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/about-us/about-us.html",
    filename: "components/about-us/about-us.html",
    title:
      "About Spirit of the Andes | Peru Travel Experts, Machu Picchu Tours & Cusco Horseback Riding Adventures",
    description:
      "Discover why we're among the best South America travel destinations specialists. Offering authentic Peru ayahuasca retreats, Cusco horseback riding tours, Machu Picchu tickets, and customized South America vacation packages. Experience the Temple of the Moon, Cusco city tours, and unforgettable adventures in Peru's most breathtaking tourist places with expert guides.",
    keywords:
      "best places to travel south america, best places to travel to in south america, best place to travel in south america, best south america travel destinations, best south american destination, best places in south america to travel, best places to go south america, best travel destinations in south america, south america holiday packages, south america travel packages, south america vacation packages, vacations to south america, ayahuasca retreat in peru, ayahuasca retreat peru, ayahuasca retreats in peru, peru ayahuasca retreat, ayahuasca in peru, cusco horseback riding, cusco horse riding, horse riding cusco, horseback riding cusco peru, horseback riding in cusco, copa america 2024 tickets, argentina vs chile tickets, peru vs argentina tickets, peru vs colombia, ecuador vs peru, colombia vs peru, peru tourist places, tourist destination in peru, tourist places in peru, peru travel destinations, places to visit in peru, places to visit in peru south america, travel destinations peru, places to go in peru, places of peru, great places to visit in peru, machu picchu tickets, machu picchu ticket, machu picchu admission ticket, machu picchu pass, tickets for machu picchu, aguas calientes, peru machu picchu, cusco city tours, cusco city tour, cusco peru city tour, temple of the moon peru, temple of the moon, moon temple peru",
    canonical: "https://goperunow.com/about-us",
    og_title: "About Us – Go Peru Now",
    og_description: "Meet the Go Peru Now team and our story.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Go Peru Now","description":"Learn about Go Peru Now and our team.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/book-now/book-now.html",
    filename: "components/book-now/book-now.html",
    title:
      "Book Your Peru Adventure | Rainbow Mountain Tours, Machu Picchu & Andes Horseback Riding | Spirit of the Andes",
    description:
      "Book your unforgettable Peru journey today! Experience Rainbow Mountain tours from Cusco, explore Machu Picchu, discover Andes Mountains horseback riding adventures, and immerse in authentic cultural experiences. Learn the best time to travel South America, weather conditions, and travel benefits. Expert equestrian tours and cultural immersion await in the Peruvian Andes.",
    keywords:
      "benefits of travel, travel benefits, benefits of traveling, why is important to travel, weather in south america, south america weather, best time to travel south america, best time to go to south america, best time to travel to south america, weather of south america, culture experience, cultural immersion, apus meaning, apu meaning, tall in the saddle, tall in the saddle 1944, equestrian tours, horse riding tours, horseback riding tours, horseback riding travel, horse riding trips, horseback riding tour, horseback riding trip, rainbow mountain peru from cusco, rainbow mountain perú, rainbow mountains peru, peru rainbow mountain, rainbow mountain tour, rainbow mountain tour from cusco, rainbow mountain tour peru, rainbow mountains peru tour, tour rainbow mountain peru, andes mountains, andes mountain range, andes mountains range, andean peru, andes mountains peru, andes peru, peru andes mountains, machu picchu, machu picchu peru, machu picchu perú, where is machu picchu in peru, where is machu picchu, things to do in peru, things to do in peru south america",
    canonical: "https://goperunow.com/book-now",
    og_title: "Book Now – Go Peru Now",
    og_description: "Reserve your horseback tour in Peru.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Reservation","name":"Book Now – Go Peru Now","description":"Book your horseback adventure in Peru now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/contact-us/contact-us.html",
    filename: "components/contact-us/contact-us.html",
    title:
      "Contact Spirit of the Andes | Peru Travel Experts in Cusco | Plan Your Peru Adventure Today",
    description:
      "Contact our Peru travel experts to plan your dream adventure. Get personalized recommendations for things to do in Peru, Cusco attractions, tourist destinations, and accommodation at Marriott Cusco or Palacio del Inka. Located in Cusco, we're your local guides to Peru's best places to visit and unforgettable experiences.",
    keywords:
      "things to do in peru, things to do in peru south america, things to see and do in peru, peru tourist attractions, peru tourist places, attractions peru, peru tourism and attractions, tourism and attractions in peru, tourist destination in peru, tourist places in peru, peru travel destinations, places to visit in peru, places to visit in peru south america, travel destinations peru, places to go in peru, places of peru, great places to visit in peru, what to do in peru, what to see and do in peru, peru hop, things to do in cusco, things to do in peru cusco, cusco attractions, things to do in cusco city peru, cusco things to see, things to do in cusco city, things to do in cusco town, must do cusco, marriott cusco, cusco peru marriott, marriott peru cusco, palacio del inka a luxury collection hotel, palacio del inka luxury collection hotel in cusco",
    canonical: "https://goperunow.com/contact-us",
    og_title: "Contact Us – Go Peru Now",
    og_description: "Get in touch with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"ContactPage","name":"Contact Us – Go Peru Now","description":"Contact Go Peru Now for questions or support.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/faq/faq.html",
    filename: "components/faq/faq.html",
    title:
      "Peru Travel FAQ | South America Tours, Rainbow Mountain & Bucket List Destinations Guide",
    description:
      "Get answers to your Peru travel questions! Plan your bucket list trip with our comprehensive FAQ covering South America tour packages, Rainbow Mountain tours from Cusco, ayahuasca retreats, Peru itineraries, free walking tours, and the best places to visit in Peru. Expert advice for your dream South American vacation.",
    keywords:
      "travel bucket list, bucket list travel, travelling stories, bucket list places to go, bucket list places to visit, bucket list destinations, bucket list of places to see, bucket list of places to travel, bucket list travel places, south america tour packages, south america travel packages, south america vacation packages, south america holiday packages, south america tours packages, trips to south america, south america tours, south america trip, tours south america, cusco sacred valley, rainbow mountain peru from cusco, rainbow mountain perú, rainbow mountains peru, peru rainbow mountain, peru rainbow mountains tour, rainbow mountain tour, rainbow mountain tours cusco, rainbow mountain tours from cusco, rainbow mountain tour from cusco, rainbow mountain tour peru, travel in peru, travel peru, traveling through peru, peru travel itinerary, peru itinerary, traveling in peru, traveling to peru, travel to peru, peru travel, ayahuasca retreat in peru, ayahuasca retreat peru, ayahuasca retreats in peru, peru ayahuasca retreat, peru travel destinations, places to visit in peru, places to visit in peru south america, best places to visit in peru, best places in peru, best places to travel peru, best places in peru to travel, best places peru, best place to visit peru, temple of the moon peru, temple of the moon, moon temple peru, free walking tour, free walking tours, free walk tour, walking tour free",
    canonical: "https://goperunow.com/faq",
    og_title: "FAQ – Go Peru Now",
    og_description: "Answers to common questions about our horseback tours.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","name":"FAQ – Go Peru Now","description":"Frequently asked questions about Go Peru Now horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/horsesback-experiences/horsesback-experiences.html",
    filename: "components/horsesback-experiences/horsesback-experiences.html",
    title:
      "Horseback Riding Adventures Peru | Best South America Travel & Bucket List Experiences | Spirit of the Andes",
    description:
      "Experience unforgettable horseback riding adventures through Peru's Andes Mountains. Discover the best places to travel in South America with our bucket list adventures, explore Peru tourist attractions on horseback, and create extraordinary travel experiences. From Cusco to Sacred Valley, ride through Peru's most spectacular destinations.",
    keywords:
      "best places to travel south america, best place to travel south america, best places to visit in south america, best places to travel to in south america, best cities to visit in south america, best place to travel in south america, best south america travel destinations, best south american destination, travel experiences, travelling experiences, bucket list adventures, bucket list for adventurers, bucket list of adventures, bucket list adventure, peru tourist attractions, peru tourist places, attractions peru, peru tourism and attractions, tourism and attractions in peru, tourist attractions in peru, tourist destination in peru, tourist places in peru, things to do in peru, things to do in peru south america, things to see and do in peru, peru travel destinations, places to visit in peru, places to visit in peru south america, travel destinations peru, places to go in peru, peru itinerary",
    canonical: "https://goperunow.com/horsesback-experiences",
    og_title: "Horseback Experiences – Go Peru Now",
    og_description: "Discover our horseback riding experiences.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Horseback Experiences – Go Peru Now","description":"Explore unique horseback riding experiences in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/3-hours/3-hours.html",
    filename: "components/our-tours/3-hours/3-hours.html",
    title:
      "3-Hour Sacred Valley & Machu Picchu Region Tours | Peru Hiking Adventures | Spirit of the Andes",
    description:
      "Discover our 3-hour guided tours exploring Peru's Sacred Valley, Machu Picchu region hiking trails, and Nazca Lines geoglyphs. Perfect introduction to Peru's archaeological wonders with expert guides. Explore the map of Peru's most spectacular destinations in short, unforgettable adventures near Cusco.",
    keywords:
      "machu picchu hike, peru hiking machu picchu, hiking machu picchu, peru hike, peru hiking, hike in peru, hiking peru, hiking in peru, peru hikers, peru sacred valley, sacred valley in peru, sacred valley of peru, the sacred valley peru, sacred valley, sacred valley cusco hotel, sacred valley peru hotels, sacred valley hotel, machu picchu, machu picchu peru, machu picchu perú, machu picchu en perú, where is machu picchu in peru, where is machu picchu, peru machu picchu, machu picchu what is it, geoglyphs nazca, line of nazca, nazca lines, nazca lines nazca peru, nazca peru lines, map of peru, map of peru in south america, map of peru south america, peru map, country of peru map",
    canonical: "https://goperunow.com/our-tours/3-hours",
    og_title: "3 Hours Tour – Go Peru Now",
    og_description: "Experience a 3-hour horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"3 Hours Tour – Go Peru Now","description":"Enjoy a 3-hour horseback tour in Cusco.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/4-hours/4-hours.html",
    filename: "components/our-tours/4-hours/4-hours.html",
    title:
      "4-Hour Horseback Riding Tours Peru | Equestrian Adventures & Trail Rides | Spirit of the Andes",
    description:
      "Experience unforgettable 4-hour horseback riding tours through Peru's stunning landscapes. Explore equestrian adventures with expert guides, discover Peru tourist attractions on horseback, and enjoy trail rides on quality horse breeds. Perfect horseback riding vacations combining culture and adventure near Cusco.",
    keywords:
      "tall in the saddle, tall in the saddle 1944, equestrian tours, horseback riding trip, horseback riding trips, horse riding tours, horseback riding tours, horseback riding travel, horse riding tour, horse riding trips, horseback riding tour, horse riding, horseback riding, horses ride, horse rides, horse ride, horse riding trail rides, riding horses, trail rides horses, horseback riding vacations, equestrian vacation, horse riding vacation, peru tour, tours to peru, peruvian tours, peru tours, tour packages to peru, peru tour packages, peru tourism and attractions, peru tourist places, tourist destination in peru, tourist places in peru, horse vacations, vacation horseback riding, vacations with horseback riding, horse breed, horse breeds, horses breeds, breed of horses",
    canonical: "https://goperunow.com/our-tours/4-hours",
    og_title: "4 Hours Tour – Go Peru Now",
    og_description: "Experience a 4-hour horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"4 Hours Tour – Go Peru Now","description":"Enjoy a 4-hour horseback tour in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/apu-katunki/apu-katunki.html",
    filename: "components/our-tours/apu-katunki/apu-katunki.html",
    title:
      "Apu Katunki Mountain Lodge Peru | Ecotourism & Wildlife Adventures in Sacred Valley | Spirit of the Andes",
    description:
      "Experience Apu Katunki mountain lodge—Peru's premier ecotourism destination in the Sacred Valley. Encounter Peruvian animals and wildlife on ecological tours, explore the best places to visit in South America, and enjoy sustainable lodge accommodations surrounded by Andean peaks. Perfect Peru travel destination for nature lovers.",
    keywords:
      "best place to travel south america, best places to visit in south america, best places to visit in america continent, places to visit in south america, south america travel destinations, tourist places in south america, mountain lodge, lodges in the mountains, lodge in the mountains, peru travel destinations, animals in peru, animals of peru, peru animals, peruvian animals, peruvian wildlife, peru country animal, animal encounters, ecotour, eco tours, ecological tours, ecotourism tours",
    canonical: "https://goperunow.com/our-tours/apu-katunki",
    og_title: "Apu Katunki Tour – Go Peru Now",
    og_description: "Ride to Apu Katunki with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Apu Katunki Tour – Go Peru Now","description":"Horseback riding tour to Apu Katunki.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/half-day/half-day.html",
    filename: "components/our-tours/half-day/half-day.html",
    title:
      "Half-Day Tours Peru | Machu Picchu, Lake Titicaca & Amazon Rainforest Adventures | Spirit of the Andes",
    description:
      "Discover Peru's highlights with our half-day guided tours. Explore Machu Picchu region, Lake Titicaca shores, Peruvian Amazon rainforest, and stunning lagoons including Humantay Lake. Perfect introduction to South America's best beaches, waterfalls, and natural wonders. Expert guides, flexible scheduling, unforgettable experiences.",
    keywords:
      "best beaches in south america, best beach south america, best beach in south america, south america best beaches, top beaches south america, lagoon, lake titicaca, titicaca lake, titicaca, lago titicaca, humantay lake, best caribbean islands to visit, best caribbean islands, caribbean islands to visit, best islands to visit, best island to visit, best islands to travel, best islands caribbean, best island caribbean, best islands in the caribbean, machu picchu, machu picchu peru, iguazu falls, iguazu falls argentina, iguazu falls brazil, iguazu waterfalls, iguazu waterfalls argentina, peruvian amazon, amazon jungle peru, amazon rainforest peru, peruvian amazon rainforest, peru jungle, manu national park",
    canonical: "https://goperunow.com/our-tours/half-day",
    og_title: "Half Day Tour – Go Peru Now",
    og_description: "Experience a half-day horseback adventure.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Half Day Tour – Go Peru Now","description":"Enjoy a half-day horseback tour in Peru.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    filename: "components/our-tours/huchuy-qosqo/huchuy-qosqo.html",
    title:
      "Huchuy Qosqo Trek Peru | Bucket List Travel Adventure to Cusco & Machu Picchu | Spirit of the Andes",
    description:
      "Experience the Huchuy Qosqo trek—a bucket list travel adventure through Cusco Peru's stunning landscapes. Trek past alpacas in Peru, explore Peruvian wildlife, and combine with Machu Picchu visits. Join alpaca expeditions through the Sacred Valley, encounter animals of Peru, and create travelling stories worth sharing. Perfect bucket list destinations for adventure seekers.",
    keywords:
      "travel bucket list, bucket list travel, travelling stories, bucket list places to go, bucket list places to visit, bucket list destinations, bucket list of places to see, bucket list of places to travel, bucket list travel places, cusco in peru, cusco peru, peru cusco, alpacas in peru, machu picchu en perú, machu picchu peru, machu picchu perú, where is machu picchu in peru, where is machu picchu, peruvian amazon, amazon jungle peru, amazon rainforest peru, peruvian amazon rainforest, peru jungle, alpaca expeditions, alpaca expedition, alpaca expeditions peru, peruvian wildlife, animals of peru, peru animals, animals in peru, peruvian animals, peru country animal",
    canonical: "https://goperunow.com/our-tours/huchuy-qosqo",
    og_title: "Huchuy Qosqo Tour – Go Peru Now",
    og_description: "Ride to Huchuy Qosqo with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Huchuy Qosqo Tour – Go Peru Now","description":"Horseback riding tour to Huchuy Qosqo.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    filename:
      "components/our-tours/yanaqocha-qeullaqocha/yanaqocha-qeullaqocha.html",
    title:
      "Yanaqocha & Qeullaqocha Lakes Trek Peru | Off the Beaten Path Sacred Valley Adventure | Spirit of the Andes",
    description:
      "Discover Yanaqocha and Qeullaqocha lakes—off the beaten path treasures near Cusco's Sacred Valley. Expert Peru travel company offering photography tours, nature relaxation experiences, and authentic itineraries. Explore hidden things to do in Peru beyond Rainbow Mountain and Salkantay trek routes. Book with trusted travel agency in Peru.",
    keywords:
      "peru travel company, travel agency for peru, travel agency in peru, travellers photography, photography travel, things to do in lima, things to do in lima peru, things to do in peru, things to see and do in lima peru, things to see and do in peru, peru travel destinations, what to do in lima, what to do in peru lima, what to do peru, what to see and do in peru, off the beaten path, off-the-beaten-path, off beaten path, nature music, relaxation videos, relaxing nature music, nature relaxation, salkantay trekking, salkantay trek, cusco salkantay trek, peru salkantay, rainbow mountain tour, peruvian tours, peru travel itinerary, travel in peru, travel peru, visit to peru, travel itinerary for peru, itinerary for peru, peru travel itineraries, travel itinerary peru, travel itinerary to peru, cusco sacred valley, sacred valley cusco, cusco peru sacred valley, peru sacred valley, sacred valley cusco peru, sacred valley in peru, sacred valley of peru, the sacred valley peru, sacred valley of the incas peru, sacred valley",
    canonical: "https://goperunow.com/our-tours/yanaqocha-qeullaqocha",
    og_title: "Yanaqocha & Qeullaqocha Tour – Go Peru Now",
    og_description: "Ride to Yanaqocha & Qeullaqocha with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"TouristAttraction","name":"Yanaqocha & Qeullaqocha Tour – Go Peru Now","description":"Horseback riding tour to Yanaqocha & Qeullaqocha.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/partnerships-and-community/partnerships-and-community.html",
    filename:
      "components/partnerships-and-community/partnerships-and-community.html",
    title:
      "Community Partnerships Peru | Quechua Culture & Traditional Peruvian Food Experiences | Spirit of the Andes",
    description:
      "Discover authentic community partnerships in Peru. Experience Quechua culture, traditional Peruvian food and meals, learn the Inca language, and support sustainable mountaineering tourism. Expert Peru travel company connecting travelers with Quechua people and communities. Explore Apu meaning and cultural traditions.",
    keywords:
      "peru food, food in peru, foods from peru, peru traditional food, peru typical food, traditional peruvian meals, typical peruvian food, popular food of peru, culture experience, apus meaning, apu meaning, mountaineering peru, mountaineering in peru, peru mountaineering, tours to peru, things to do in peru south america, tour to peru, peru travel company, travel in peru, visit to peru, travel peru, quechua, language quechua, quechua language, quechua languages, quechua people, quechua ethnic group, inca language, spanish food, spanish foods, dishes from spain, spanish dish, spanish dishes, spanish food dishes",
    canonical: "https://goperunow.com/partnerships-and-community",
    og_title: "Partnerships & Community – Go Peru Now",
    og_description: "Discover our community involvement.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Partnerships & Community – Go Peru Now","description":"Learn about our partnerships and community projects.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template:
      "./src/components/resources-and-policies/resources-and-policies.html",
    filename: "components/resources-and-policies/resources-and-policies.html",
    title:
      "Peru Travel Resources & Policies | Rainbow Mountain Tours, Quechua Language Guide & Cusco Attractions | Spirit of the Andes",
    description:
      "Essential Peru travel resources: Rainbow Mountain tour information, Quechua language translator tools, Cusco attractions guide, and company policies. Learn Apu meaning, plan rainbow mountain tours Cusco, translate Quechua, and discover things to do in Cusco. Complete travel resource center.",
    keywords:
      "apus meaning, apu meaning, rainbow mountain tour, rainbow mountains peru tour, rainbow mountain tour peru, rainbow mountain tours cusco, rainbow mountain peru tour, rainbow mountain tours peru, language quechua, quechua language, quechua languages, inca language, quechua language translator, quechua translator, translate quechua, quechua translate, translator quechua, quechua language translation, things to do in cusco, things to do in peru cusco, cusco attractions, cusco things to see, things to do in cusco city peru, things to do in cusco town",
    canonical: "https://goperunow.com/resources-and-policies",
    og_title: "Resources & Policies – Go Peru Now",
    og_description: "Information about our resources and policies.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Resources & Policies – Go Peru Now","description":"Read our resources and policies for horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/safety-and-trust/safety-and-trust.html",
    filename: "components/safety-and-trust/safety-and-trust.html",
    title:
      "Peru Travel Safety & Trust | Horseback Riding Tours, Machu Picchu Visits & Peruvian Food Experiences | Spirit of the Andes",
    description:
      "Trusted Peru travel with comprehensive safety standards. Experience secure horseback riding tours, guided Machu Picchu Peru visits, authentic Peruvian food adventures, and learn Pachamama meaning. Expert horse riding excursions, equestrian vacations, and cultural immersion with licensed guides ensuring traveler safety throughout Peru.",
    keywords:
      "horseback riding trip, horseback riding trips, horse riding tour, horse riding tours, horseback riding tour, horseback riding tours, horseback riding excursions, horseback vacation, horse vacation, equestrian vacation, machu picchu, machu picchu peru, machu picchu perú, machu picchu en perú, where is machu picchu in peru, where is machu picchu, pachamama meaning, meaning of pachamama, pacha mama meaning, cuisine in peru, food peru, foods of peru, peru food, peruvian food, peruvian meals, perú food, cuisine of peru, food in peru, peru foods",
    canonical: "https://goperunow.com/safety-and-trust",
    og_title: "Safety & Trust – Go Peru Now",
    og_description: "Our commitment to safety and trust.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Safety & Trust – Go Peru Now","description":"Learn about our safety and trust policies.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/special-offers/special-offers.html",
    filename: "components/special-offers/special-offers.html",
    title:
      "Special Offers Peru | South America Vacation Packages & Affordable Family Travel Deals | Spirit of the Andes",
    description:
      "Exclusive Peru travel deals and south america vacation packages. Discover cheap family vacations, affordable destinations, and package deals to south america. Flash pack adventures, Machu Picchu tours, and Andes Mountains experiences. Find cheapest places to travel with google flights integration. Best value tourist places in Peru.",
    keywords:
      "south american vacation packages, south america vacation packages, south america holiday packages, south america travel packages, package deals to south america, flash pack, flash pack uk, flash pack travel, flashpack tours, flashpack tour, cheap destinations to travel, cheapest places to travel, places to travel, cheapest countries to travel, cheapest countries to visit, cheapest country to travel, cheap countries to travel, affordable family vacations, cheap family vacation, cheap family vacations, peru tourist places, tourist places in peru, peru travel destinations, places to visit in peru, places to visit in peru south america, travel destinations peru, what to visit in peru, places of peru, great places to visit in peru, place to visit peru, google flight, google flights, flight google, flights google, machu picchu, andes mountain, andes mountains, mountain range andes",
    canonical: "https://goperunow.com/special-offers",
    og_title: "Special Offers – Go Peru Now",
    og_description: "Get the best deals on horseback adventures.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Offer","name":"Special Offers – Go Peru Now","description":"Check out our special offers for horseback tours.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },
  {
    template: "./src/components/work-with-us/work-with-us.html",
    filename: "components/work-with-us/work-with-us.html",
    title: "Work With Us – Go Peru Now",
    description: "Join the Go Peru Now team.",
    keywords: "work, jobs, Go Peru Now, Peru",
    canonical: "https://goperunow.com/work-with-us",
    og_title: "Work With Us – Go Peru Now",
    og_description: "Explore career opportunities with Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Work With Us – Go Peru Now","description":"Join the Go Peru Now team.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
  },

  {
    template: "./src/components/us/who-we-are.html",
    filename: "components/us/who-we-are.html",
    title: "Who We Are – Go Peru Now",
    description: "Learn more about Go Peru Now.",
    keywords: "who we are, Go Peru Now, Peru",
    canonical: "https://goperunow.com/us/who-we-are",
    og_title: "Who We Are – Go Peru Now",
    og_description: "Discover the story behind Go Peru Now.",
    // og_image: "assets/gpn-logo/logo-go-peru-now.png",
    twitter_card: "summary_large_image",
    twitter_site: "@goperunow",
    schemaMarkup: `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Who We Are – Go Peru Now","description":"Learn more about Go Peru Now.","image":"https://goperunow.com/assets/logo-go-peru-now.png"}</script>`,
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
