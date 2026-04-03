// Image imports - Heritage
import ajantaCaves from "@/assets/locations/ajanta-caves.jpg";
import elephantaCaves from "@/assets/locations/elephanta-caves.jpg";
import victorianGothic from "@/assets/locations/victorian-gothic.jpg";
import raigad from "@/assets/locations/raigad.jpg";
import shivneri from "@/assets/locations/shivneri.jpg";
import sindhudurg from "@/assets/locations/sindhudurg.jpg";
import lohgad from "@/assets/locations/lohgad.jpg";
import rajgad from "@/assets/locations/rajgad.jpg";
import murudJanjira from "@/assets/locations/murud-janjira.jpg";
import vijaydurg from "@/assets/locations/vijaydurg.jpg";
import pratapgad from "@/assets/locations/pratapgad.jpg";
import shaniwarWada from "@/assets/locations/shaniwar-wada.jpg";
import agaKhanPalace from "@/assets/locations/aga-khan-palace.jpg";
import devgiriFort from "@/assets/locations/devgiri-fort.jpg";
import gatewayIndia from "@/assets/gateway-india.jpg";

// Image imports - Religion
import trimbakeshwar from "@/assets/locations/trimbakeshwar.jpg";
import bhimashankar from "@/assets/locations/bhimashankar.jpg";
import grishneshwar from "@/assets/locations/grishneshwar.jpg";
import aundhaNagnath from "@/assets/locations/aundha-nagnath.jpg";
import parliVaijnath from "@/assets/locations/parli-vaijnath.jpg";
import kolhapurTemple from "@/assets/locations/kolhapur-temple.jpg";
import teljaBhavani from "@/assets/locations/tulja-bhavani.jpg";
import saptashrungi from "@/assets/locations/saptashrungi.jpg";
import renukaMata from "@/assets/locations/renuka-mata.jpg";
import hajiAli from "@/assets/locations/haji-ali.jpg";
import dagdusheth from "@/assets/locations/dagdusheth.jpg";

// Image imports - Coastal
import alibag from "@/assets/locations/alibag.jpg";
import kashid from "@/assets/locations/kashid.jpg";
import ganapatipule from "@/assets/locations/ganapatipule.jpg";
import guhagar from "@/assets/locations/guhagar.jpg";

// Image imports - Wildlife
import tadoba from "@/assets/locations/tadoba.jpg";
import pench from "@/assets/locations/pench.jpg";
import lonar from "@/assets/locations/lonar.jpg";
import amboli from "@/assets/locations/amboli.jpg";

// Image imports - Special
import ashtavinayak from "@/assets/locations/ashtavinayak.jpg";
// Coastal unique images
import murudBeach from "@/assets/locations/murud-beach.jpg";
import nagaon from "@/assets/locations/nagaon.jpg";
import varsoli from "@/assets/locations/varsoli.jpg";
import kihim from "@/assets/locations/kihim.jpg";
import guhagarBeach from "@/assets/locations/guhagar-beach.jpg";
import areWare from "@/assets/locations/are-ware.jpg";
import karde from "@/assets/locations/karde.jpg";
import velneshwarImg from "@/assets/locations/velneshwar.jpg";
import anjarle from "@/assets/locations/anjarle.jpg";

// Wildlife unique images
import penchPark from "@/assets/locations/pench-park.jpg";
import melghat from "@/assets/locations/melghat.jpg";
import sanjayGandhi from "@/assets/locations/sanjay-gandhi.jpg";
import navegaon from "@/assets/locations/navegaon.jpg";
import gugamal from "@/assets/locations/gugamal.jpg";
import chandoli from "@/assets/locations/chandoli.jpg";
import bhimashankarWls from "@/assets/locations/bhimashankar-wls.jpg";
import radhanagri from "@/assets/locations/radhanagri.jpg";
import nagzira from "@/assets/locations/nagzira.jpg";
import tipeshwarImg from "@/assets/locations/tipeshwar.jpg";
import karnalaImg from "@/assets/locations/karnala.jpg";
import thaneCreek from "@/assets/locations/thane-creek.jpg";
import phansad from "@/assets/locations/phansad.jpg";
import koyna from "@/assets/locations/koyna.jpg";
import tamhini from "@/assets/locations/tamhini.jpg";
import bor from "@/assets/locations/bor.jpg";

// Religious unique images
import hajiAliDargah from "@/assets/locations/haji-ali-dargah.jpg";
import dagdushethTemple from "@/assets/locations/dagdusheth-temple.jpg";


export interface Location {
  id: string;
  name: string;
  image: string;
  description: string;
  history: string;
  story?: string;
  nearbyPlaces: string[];
}

export interface SpecialTourSub {
  id: string;
  name: string;
  image: string;
  description: string;
  locations: Location[];
}

export interface TransportOption {
  mode: string;
  routes: { from: string; code: string; schedule: string; duration: string }[];
}

export const maharashtraCities = [
  "Mumbai", "Pune", "Nashik", "Nagpur", "Aurangabad", "Solapur", "Kolhapur",
  "Satara", "Sangli", "Ratnagiri", "Sindhudurg", "Thane", "Navi Mumbai",
  "Ahmednagar", "Jalgaon", "Dhule", "Nanded", "Latur", "Osmanabad", "Beed",
  "Parbhani", "Hingoli", "Washim", "Akola", "Amravati", "Yavatmal", "Wardha",
  "Chandrapur", "Gadchiroli", "Gondia", "Bhandara", "Buldhana", "Raigad",
  "Palghar", "Alibaug"
];

export const categoryData: Record<string, Location[]> = {
  heritage: [
    {
      id: "ajanta-caves",
      name: "Ajanta Caves",
      image: ajantaCaves,
      description: "The Ajanta Caves are 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE in the Aurangabad district of Maharashtra. The caves include paintings and rock-cut sculptures described as among the finest surviving examples of ancient Indian art, particularly expressive paintings that present emotions through gesture, pose and form. They are universally regarded as masterpieces of Buddhist religious art that influenced Indian art that followed. The caves were built in two phases, the first starting around the 2nd century BCE and the second occurring from 400–650 CE according to later scholarship. The site is a protected monument under the Archaeological Survey of India and since 1983 has been a UNESCO World Heritage Site. The paintings depict the Jataka tales that are stories of the Buddha's life in former existences as Bodhisattva. The narrative episodes are depicted one after another although not in a linear order. Their identification has been a core area of research since the site was discovered in 1819. The caves are carved out of flood basalt rock of a cliff, part of the Deccan Traps formed during the late Cretaceous geological period. Ajanta represents the apotheosis of an Indian art form that arose more than a millennium before and continued to influence art for centuries after.",
      history: "Discovered in 1819 by a British officer John Smith during a tiger hunt, the caves had been forgotten for centuries, hidden by jungle growth. They served as monsoon retreats for Buddhist monks who carved elaborate prayer halls and monasteries into the horseshoe-shaped cliff face.",
      story: "Legend has it that when John Smith stumbled upon Cave 10, he carved his name on the wall in astonishment — a marking still visible today. The caves were a thriving center of learning and worship, where monks spent the monsoon season creating some of humanity's most beautiful religious art.",
      nearbyPlaces: ["Ellora Caves (100 km)", "Aurangabad City (105 km)", "Daulatabad Fort (115 km)", "Bibi Ka Maqbara (107 km)", "Panchakki (106 km)"]
    },
    {
      id: "elephanta-caves",
      name: "Elephanta Caves",
      image: elephantaCaves,
      description: "The Elephanta Caves are a UNESCO World Heritage Site and a collection of cave temples predominantly dedicated to the Hindu god Shiva. They are on Elephanta Island, or Gharapuri, in Mumbai Harbour. The island is about 10 kilometres east of Mumbai city and about 2 kilometres west of the Jawaharlal Nehru Port. The island consists of two groups of caves — the first is a large group of five Hindu caves, the second is a smaller group of two Buddhist caves. The Hindu caves contain rock-cut stone sculptures showing Shaiva Hindu sect syncretism with Buddhist elements. The main cave houses a 20-foot Trimurti sculpture of Lord Shiva representing the three aspects — Creator, Preserver, and Destroyer. The rock-cut architecture dates back to between the 5th and 8th centuries, and the elaborate carvings showcase the pinnacle of Indian rock-cut art. The caves attract thousands of visitors who reach the island via ferry from the Gateway of India. The main cave (Cave 1) is the most impressive, with its grand hall supported by rows of massive columns and the awe-inspiring Maheshmurti panel at the southern wall. The Portuguese named the island 'Elephanta' after a massive stone elephant found near the landing spot.",
      history: "Dating to the 5th-8th century CE, these caves were dedicated to Lord Shiva by the Konkan Mauryas and later enhanced by Kalachuri dynasty rulers. Portuguese colonizers caused significant damage to the sculptures when they used them for target practice in the 16th century.",
      nearbyPlaces: ["Gateway of India (10 km by ferry)", "Marine Drive Mumbai (12 km)", "Colaba (11 km)", "Jawaharlal Nehru Port (2 km)"]
    },
    {
      id: "victorian-gothic",
      name: "Victorian Gothic Mumbai",
      image: gatewayIndia,
      description: "Mumbai's Victorian Gothic and Art Deco ensemble along the iconic Marine Drive and the Fort area form a UNESCO World Heritage Site recognized in 2018. This ensemble comprises a collection of 19th-century Victorian Neo-Gothic public buildings and early 20th-century Art Deco buildings along the waterfront. The Victorian buildings include the Chhatrapati Shivaji Terminus (formerly Victoria Terminus), the Bombay High Court, the University of Mumbai, and the Municipal Corporation Building. These structures showcase an extraordinary blend of Gothic Revival architecture with Indian elements adapted to the tropical climate of Mumbai. The buildings feature pointed arches, stained glass windows, ornate facades, Minton tiles, and grand staircases that reflect the aspirations of a cosmopolitan colonial city. The Art Deco buildings along Marine Drive form the world's second-largest concentration of Art Deco architecture after Miami. Together they tell the story of Mumbai's transformation from a colonial trading post to India's commercial capital. Walking through the Fort district feels like stepping into a living museum of architectural evolution.",
      history: "Built between the 1860s and 1940s, these buildings arose during Mumbai's boom as a major trading port. British architects collaborated with Indian craftsmen to create a unique fusion style that earned Mumbai the nickname 'Gothic City of India.'",
      nearbyPlaces: ["Gateway of India (1 km)", "Marine Drive (2 km)", "CST Railway Station (0.5 km)", "Kala Ghoda Art District (1 km)", "Crawford Market (1.5 km)"]
    },
    {
      id: "raigad",
      name: "Raigad Fort",
      image: raigad,
      description: "Raigad Fort, the capital of the Maratha Empire under Chhatrapati Shivaji Maharaj, stands majestically at an elevation of 2,700 feet in the Sahyadri mountain range of Raigad district, Maharashtra. This hill fort was the site where Shivaji was crowned as the first Chhatrapati (sovereign ruler) of the Maratha Empire on June 6, 1674 — a momentous event in Indian history. The fort features the grand Maha Darwaja (main gate), the royal court (Rajya Sabha), the queen's quarters, granaries, water cisterns, and the famous Jagdishwar temple. The coronation platform (Rajya Abhishek Sthaan) where Shivaji took his oath remains one of the most revered spots. The fort has a ropeway that takes visitors to the top, though many prefer the historic trek of about 1,400 steps. From the summit, you can see the Arabian Sea and surrounding Sahyadri ranges on clear days. The tomb (Samadhi) of Chhatrapati Shivaji Maharaj within the fort premises is a place of pilgrimage for millions. Raigad witnessed the coronation that established Maratha sovereignty and remains a symbol of Maratha pride and valor.",
      history: "Originally known as Rairi, the fort was captured by Shivaji from the Chandrarao More dynasty in 1656. He renamed it Raigad and spent years fortifying it, eventually making it his capital. The fort fell to the Mughals in 1689 and later to the British in 1818.",
      story: "It is said that Shivaji chose Raigad because of its strategic impregnability — the sheer cliff faces on all sides made it virtually unconquerable. During the coronation, 50,000 people gathered as Gagabhatt performed the sacred ceremonies, marking the birth of the Maratha Empire.",
      nearbyPlaces: ["Pachad (base village)", "Mahad (25 km)", "Kashid Beach (60 km)", "Murud-Janjira (55 km)", "Alibag (75 km)"]
    },
    {
      id: "shivneri",
      name: "Shivneri Fort",
      image: shivneri,
      description: "Shivneri Fort, located near Junnar in Pune district, is the birthplace of Chhatrapati Shivaji Maharaj, the founder of the Maratha Empire. This ancient hill fort sits at an elevation of about 3,500 feet and has a history dating back to the Satavahana period (1st century CE). The fort is known for its seven gates, extensive fortifications, and the Shivai Devi temple from which Shivaji derived his name. Jijabai, Shivaji's mother, stayed at this fort during the time of his birth on February 19, 1630. The fort features natural water cisterns (tanks) that provided year-round water supply, making it self-sufficient during sieges. The Badami Talav (Almond Lake) at the top offers a serene ambiance. Visitors can see the exact chamber believed to be the birthroom of Shivaji, now preserved as a memorial with a statue of young Shivaji and Jijabai. The trek to the fort involves climbing approximately 300 steps through multiple gates, each designed to slow down enemy advances. Shivneri stands as an enduring symbol of Maratha heritage and the birthplace of a leader who changed the course of Indian history.",
      history: "The fort has been controlled by various dynasties including the Satavahanas, Chalukyas, Rashtrakutas, Yadavas, Bahmanis, and Nizam Shahis before coming under Maratha control. It was here that Shahaji Bhonsale kept his wife Jijabai during her pregnancy for safety.",
      nearbyPlaces: ["Junnar (3 km)", "Lenyadri Caves (5 km)", "Ozar (8 km)", "Narayangad (20 km)", "Pune (94 km)"]
    },
    {
      id: "sindhudurg",
      name: "Sindhudurg Fort",
      image: sindhudurg,
      description: "Sindhudurg Fort is a historic sea fort built by Chhatrapati Shivaji Maharaj in 1664 off the coast of Malvan in Sindhudurg district. This island fortress spans approximately 48 acres and is built on a rocky islet in the Arabian Sea. The fort took about 3 years and 3,000 workers to complete, using massive quantities of iron for foundation pillars sunk into the sea bed. Sindhudurg is unique as it houses the only temple of Chhatrapati Shivaji Maharaj, where his handprint and footprint are preserved. The fort's walls stretch for about 2 km and feature 52 bastions. The main entrance is cleverly concealed to confuse invaders. Inside the fort, visitors can explore the Shivaji temple, old wells with sweet water despite being surrounded by the sea, and remnants of residential quarters. The surrounding Malvan coast is famous for its Alphonso mangoes, cashew nuts, and Malvani cuisine. Scuba diving and snorkeling are popular activities near the fort's waters, which teem with marine life. The fort never fell to any invading force throughout its history, standing true to its name which means 'conquest of the ocean.'",
      history: "Built between 1664-1667 by Shivaji Maharaj using 100 Portuguese masons, the fort was designed to protect the Maratha coastline. The foundation stones were laid using a mixture of lead and stone to anchor them in the seabed — a revolutionary engineering technique for the time.",
      nearbyPlaces: ["Malvan (1 km by boat)", "Tarkarli Beach (8 km)", "Tsunami Island (2 km)", "Vijaydurg Fort (60 km)", "Vengurla (25 km)"]
    },
    {
      id: "lohgad",
      name: "Lohgad Fort",
      image: lohgad,
      description: "Lohgad, meaning 'Iron Fort,' is a prominent hill fort located near Lonavala in the Pune district of Maharashtra. Rising to an elevation of 3,400 feet above sea level, Lohgad is connected to the nearby Visapur Fort by a ridge. The fort is renowned for its Vinchu Kata (Scorpion's Tail), a narrow fortified path that juts out from the main fort and provides breathtaking views of Pawna Dam and the surrounding Sahyadri mountains. The four grand gates — Ganesh Darwaja, Narayan Darwaja, Hanuman Darwaja, and Maha Darwaja — lead visitors through a dramatic approach to the fort's summit. Lohgad's strategic location overlooking the ancient trade route between the Konkan coast and the Deccan plateau made it a coveted military possession. The fort features water cisterns, the Laxmi Kothi, and several bastions in good condition. During monsoon season, the fort transforms into a misty paradise with waterfalls cascading down the hillsides and lush greenery covering every surface. It is one of the most popular trekking destinations near Pune and Mumbai.",
      history: "Lohgad has changed hands multiple times — from the Satavahanas to the Chalukyas, Rashtrakutas, Yadavas, Bahmanis, Mughals, and finally the Marathas. Shivaji Maharaj used this fort to store the treasure plundered from Surat in 1670.",
      nearbyPlaces: ["Visapur Fort (1 km)", "Bhaja Caves (5 km)", "Lonavala (10 km)", "Pawna Dam (8 km)", "Karla Caves (15 km)"]
    },
    {
      id: "rajgad",
      name: "Rajgad Fort",
      image: rajgad,
      description: "Rajgad, meaning 'King's Fort,' was the capital of the Maratha Empire for nearly 26 years before Shivaji shifted to Raigad. Located about 60 km southwest of Pune, this massive hill fort stands at 4,600 feet and is one of the grandest forts in Maharashtra. The fort has three machis (plateaus) — Suvela Machi, Sanjivani Machi, and Padmavati Machi — each fortified and spread over a vast area. Padmavati Machi houses the Padmavati temple and the ruins of the royal palace where Shivaji spent considerable time planning his military campaigns. The Bale Killa (citadel) at the top offers panoramic views extending to Torna Fort and the Sinhagad range. Rajgad witnessed many historic events including the tragic death of Shivaji's queen Sai Bai. The fort's water management system with numerous cisterns and tanks is an engineering marvel. The trek to Rajgad is moderately difficult, taking about 3-4 hours through dense forests. The fort's immense size — it takes a full day to explore all three machis — makes it one of the most rewarding fort treks in the Sahyadri range.",
      history: "Originally called Murumdev, the fort was captured by Shivaji in 1647 at the age of just 15. He renamed it Rajgad and made it his capital from 1648 to 1674. The Treaty of Purandar (1665) between Shivaji and Jai Singh I was deliberated from this fort.",
      nearbyPlaces: ["Torna Fort (10 km)", "Sinhagad Fort (25 km)", "Pune (60 km)", "Bhor (20 km)", "Gunjavane (base village)"]
    },
    {
      id: "murud-janjira",
      name: "Murud-Janjira",
      image: murudJanjira,
      description: "Murud-Janjira is a remarkable island fortress situated in the Arabian Sea off the coast of Murud village in Raigad district. It is considered one of the strongest marine forts in India and is notable for being the only fort along India's western coast that remained unconquered throughout its history. Built on an oval-shaped rock, the fort covers approximately 22 acres and features walls that rise 40 feet high from the sea. The fort has 26 bastions, of which 22 are still intact, and once housed a self-contained township with palaces, mosques, a freshwater lake, and even a small market. The main gate faces the Indian Ocean, and a second gate opens toward the mainland for supply access. Three enormous cannons named Kalal Bangadi, Chavri, and Landa Kasam still stand on the bastions, showcasing the fort's formidable military heritage. Even Shivaji Maharaj and later the Portuguese and British attempted to capture this fort but failed, earning it the reputation as the unconquerable fortress. The Siddis, who were of African origin, ruled this territory for centuries.",
      history: "Originally a small wooden fort built by a local fisherman chief in the 15th century, it was captured by Sidi Amber, the Abyssinian general. The Siddi dynasty ruled from here for over 400 years, maintaining independence even from the Maratha Empire and the British.",
      nearbyPlaces: ["Murud Beach (1 km by boat)", "Kashid Beach (30 km)", "Alibag (55 km)", "Phansad Wildlife Sanctuary (20 km)", "Raigad Fort (55 km)"]
    },
    {
      id: "vijaydurg",
      name: "Vijaydurg Fort",
      image: vijaydurg,
      description: "Vijaydurg, located in the Sindhudurg district, is one of the oldest forts on the Maharashtra coastline and considered the most formidable sea fort of the Maratha naval fleet. Originally built by Raja Bhoja of the Shilahar dynasty between 1193-1205 CE, this fort was significantly expanded by Shivaji Maharaj who added the outer sea wall and transformed it into a major naval base. The fort covers about 17 acres and features three layers of fortification walls surrounded by the Arabian Sea on three sides. The distinctive triple-walled defense system with 27 bastions made it virtually impregnable. Inside the fort are ruins of Shivaji's shipbuilding facility, granaries, freshwater wells, and a small harbor. The fort served as the headquarters of the Maratha Navy under the legendary Admiral Kanhoji Angre, who used it to challenge European naval supremacy in the Arabian Sea. The surrounding coastline with its rugged cliffs and pristine waters provides a stunning backdrop. Vijaydurg remained under Maratha control until 1818 when it was taken by the British through diplomatic negotiation rather than military conquest.",
      history: "After the Shilahars, the fort passed through Bahmani and Adil Shahi sultans before Shivaji captured it in 1653. Kanhoji Angre, the Maratha naval commander, made it his primary base from 1698-1729, successfully challenging Portuguese, Dutch, and British ships.",
      nearbyPlaces: ["Devgad (15 km)", "Sindhudurg Fort (60 km)", "Tarkarli (70 km)", "Ganpatipule (90 km)", "Ratnagiri (95 km)"]
    },
    {
      id: "pratapgad",
      name: "Pratapgad Fort",
      image: pratapgad,
      description: "Pratapgad, meaning 'Fort of Valor,' stands at 3,500 feet in the Satara district of Maharashtra and is famous as the site of the legendary Battle of Pratapgad in 1659. This fort was built by Shivaji Maharaj's master builder Moropant Trimbak Pingle and was completed in just three years. The fort is divided into an upper fort (Bale Killa) and a lower fort, connected by steep stairs. The Mahadev Temple dedicated to Lord Shiva sits at the upper fort and was built simultaneously with the fort's construction. At the base of the fort stands a grand statue of Shivaji Maharaj, one of the tallest in Maharashtra. The fort is surrounded by dense forests and overlooks the scenic Koyna Valley. Pratapgad hosts an annual festival commemorating the Battle of Pratapgad, drawing thousands of visitors. The fort's strategic location provided a commanding view of the trade routes passing through the valley below. The architecture showcases typical Maratha military engineering with bastions, watch towers, and concealed passages designed for guerrilla warfare tactics.",
      history: "Built between 1656-1658, the fort gained fame during the Battle of Pratapgad (November 10, 1659) where Shivaji killed Afzal Khan, the Bijapur general, in a historic hand-to-hand combat that is celebrated in Maratha folklore to this day.",
      story: "The legendary tale recounts how Afzal Khan, a towering warrior, came to embrace Shivaji with hidden daggers. Shivaji, suspecting treachery, wore armor beneath his clothes and carried a 'wagh nakh' (tiger claws). When Khan attacked, Shivaji struck back, turning the ambush against the would-be assassin.",
      nearbyPlaces: ["Mahabaleshwar (24 km)", "Panchgani (35 km)", "Wai (30 km)", "Satara (55 km)", "Javli (10 km)"]
    },
    {
      id: "shaniwar-wada",
      name: "Shaniwar Wada",
      image: shaniwarWada,
      description: "Shaniwar Wada is a historic fortification in the city of Pune that served as the seat of the Peshwa rulers of the Maratha Empire from 1732 until 1818. Built by Bajirao I, the great Peshwa general, the palace complex originally featured a seven-story main building that was one of the grandest structures in 18th-century India. The foundation stone was laid on Saturday (Shaniwar in Marathi), giving the palace its name. The complex features five ornate gates: Delhi Darwaja (the main gate with large spikes to prevent elephant attacks), Mastani Darwaja, Khidki Darwaja, Ganesh Darwaja, and Jambhul Darwaja. Today, only the massive outer walls, the fortified gates, and the base of the palace survive after a devastating fire in 1828 destroyed most of the wooden superstructure. The palace grounds now serve as a public garden and host a sound-and-light show depicting the history of the Peshwas. The imposing Delhi Darwaja gate remains one of Pune's most iconic landmarks, standing testament to Maratha architectural grandeur.",
      history: "Constructed between 1730-1732 by Bajirao I at a cost of 16,110 rupees, the palace complex grew over generations of Peshwas. It witnessed the rise and fall of the Peshwa dynasty, including the mysterious death of Narayanrao Peshwa in 1773.",
      story: "The fort is said to be haunted by the ghost of Narayanrao Peshwa, who was murdered by his own uncle's guards. Locals claim that on full moon nights, his cries of 'Kaka mala vachva!' (Uncle, save me!) can still be heard echoing through the ruins.",
      nearbyPlaces: ["Dagdusheth Halwai Ganpati Temple (0.3 km)", "Lal Mahal (1 km)", "Sinhagad Fort (35 km)", "Aga Khan Palace (6 km)", "Pataleshwar Cave Temple (3 km)"]
    },
    {
      id: "gateway-of-india",
      name: "Gateway of India",
      image: gatewayIndia,
      description: "The Gateway of India is an arch-monument built in the 20th century in the city of Mumbai. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder (now Wellington Pier) on their visit to India in December 1911. The foundation stone was laid on March 31, 1913, and the Gateway was opened on December 4, 1924. The structure is built from yellow basalt and concrete, designed by architect George Wittet in the Indo-Saracenic architectural style, incorporating elements of both Hindu and Muslim architecture. The Gateway stands 26 meters (85 feet) high and overlooks the Arabian Sea. The central dome is 48 feet in diameter and 83 feet above the ground. The structure was designed to withstand severe coastal weather and tidal forces. It became the first sight that colonial visitors encountered when arriving in India by sea. Ironically, it was also the final departure point when the last British troops left India following independence in 1948. Today, the Gateway is Mumbai's most visited tourist attraction, serving as a departure point for ferries to Elephanta Caves and a gathering place for millions of visitors annually.",
      history: "Built between 1913-1924 to commemorate the visit of King George V, the Gateway witnessed the departure of the last British regiment from India on February 28, 1948, making it a symbol of both colonial rule and Indian independence.",
      nearbyPlaces: ["Taj Mahal Palace Hotel (0.1 km)", "Colaba Causeway (0.5 km)", "Elephanta Caves (10 km by ferry)", "Marine Drive (3 km)", "Chhatrapati Shivaji Museum (1 km)"]
    },
    {
      id: "aga-khan-palace",
      name: "Aga Khan Palace",
      image: shaniwarWada,
      description: "Aga Khan Palace in Pune is a majestic building of great historical significance in India's freedom struggle. Built by Sultan Muhammed Shah Aga Khan III in 1892, the palace served as a prison for Mahatma Gandhi, his wife Kasturba Gandhi, his secretary Mahadev Desai, and Sarojini Naidu during the Quit India Movement of 1942. The palace is an Italian-arched structure set amidst spacious, well-maintained gardens spanning 19 acres. The architecture features sweeping corridors, grand halls, and beautiful Italianate arches. Today, it houses the Gandhi National Memorial Society and contains personal effects, photographs, and memorabilia of Mahatma Gandhi. The Samadhi (memorial) of Kasturba Gandhi, who passed away during her internment here in 1944, and the memorial of Mahadev Desai are located in the palace grounds. The palace serves as both a tourist attraction and a center for Gandhian studies, hosting exhibitions and educational programs. The serene gardens provide a contemplative space that contrasts with the intense political history that unfolded within these walls.",
      history: "Aga Khan III built the palace to help the famine-stricken in the surrounding areas by providing employment. In 1942, the British used it to detain Gandhi and other Congress leaders. Gandhi was held here for 21 months, during which he lost both Kasturba and Mahadev Desai.",
      nearbyPlaces: ["Yerawada (1 km)", "Koregaon Park (3 km)", "Osho Ashram (4 km)", "Shaniwar Wada (6 km)", "Sinhagad Fort (35 km)"]
    },
    {
      id: "devgiri-fort",
      name: "Devgiri (Daulatabad) Fort",
      image: devgiriFort,
      description: "Devgiri Fort, later known as Daulatabad Fort, is a historic fortification located about 15 km from Aurangabad. Considered one of the most powerful forts of medieval India, it stands on a conical hill rising 200 meters above the surrounding countryside. The fort is famous for its multiple layers of defense, including a deep moat that could be filled with water, a labyrinthine tunnel designed to confuse invaders with darkness and narrow passages, and a system where hot oil or boiling water could be poured on attackers through wall openings. The Chand Minar, a 210-foot tower within the fort complex, is one of the most prominent landmarks visible from miles around. The fort features the Chini Mahal where Abul Hasan Tana Shah, the last king of Golconda, was imprisoned. The climb to the top takes visitors through several gates, dark tunnels, and past ingenious defense mechanisms. From the summit, the panoramic views of the Deccan plateau are spectacular. The fort represents a unique engineering achievement of medieval India, with innovations in military defense that were centuries ahead of their time.",
      history: "Built in the 12th century by the Yadava dynasty, the fort was later captured by Alauddin Khalji in 1296. Sultan Muhammad bin Tughlaq famously shifted his entire capital from Delhi to Daulatabad in 1327, forcing the entire population to march over 1,100 km.",
      nearbyPlaces: ["Aurangabad (15 km)", "Ellora Caves (15 km)", "Ajanta Caves (100 km)", "Bibi Ka Maqbara (13 km)", "Khuldabad (22 km)"]
    },
  ],

  religion: [
    {
      id: "trimbakeshwar",
      name: "Trimbakeshwar",
      image: trimbakeshwar,
      description: "Trimbakeshwar Temple is one of the twelve Jyotirlingas (sacred abodes of Lord Shiva) located in the town of Trimbak in Nashik district. The temple is situated at the foot of Brahmagiri Mountain, from which the Godavari River, India's second-longest river, originates. Built by Peshwa Bajirao I in the 18th century using black basalt stone, the temple showcases exquisite Hemadpanthi architecture with intricate carvings depicting scenes from Hindu mythology. The unique feature of the Jyotirlinga here is that it has three faces representing Brahma, Vishnu, and Shiva — the only Jyotirlinga with this trinity representation. The temple courtyard contains a Kushavarta Kund (sacred tank) believed to be the source of the Godavari. Trimbakeshwar is also an important center for performing Narayan Nagbali and Kalsarpa Shanti poojas, rituals that attract devotees from all over India. The temple is surrounded by lush green hills and dense forests, creating a serene spiritual atmosphere. The Kumbh Mela, one of the largest religious gatherings in the world, is held here every 12 years.",
      history: "The original ancient temple was demolished during the Delhi Sultanate's invasion. The current structure was rebuilt by Peshwa Bajirao I between 1755-1786. The temple has been a major pilgrimage center for over 1,000 years and remains central to Shaivite worship.",
      nearbyPlaces: ["Nashik (28 km)", "Brahmagiri Trek (5 km)", "Anjaneri Fort (15 km)", "Panchvati (30 km)", "Saptashrungi (100 km)"]
    },
    {
      id: "bhimashankar",
      name: "Bhimashankar",
      image: trimbakeshwar,
      description: "Bhimashankar Temple is one of the twelve Jyotirlingas, nestled in the Sahyadri hills of the Pune district at an elevation of 3,250 feet. The temple is located in the Bhimashankar Wildlife Sanctuary, home to the endangered Indian Giant Squirrel (Shekru), which is the state animal of Maharashtra. The ancient temple is built in the Nagara style of architecture with elaborate carvings and a spacious mandapa (hall). The Bhima River originates near this temple and flows eastward across the Deccan plateau. The surrounding forests are dense with teak, ain, and hirda trees, creating a mystical atmosphere especially during the monsoon when clouds engulf the temple. The trek to Bhimashankar through the Shidi Ghat route is a popular weekend activity for adventure enthusiasts from Pune and Mumbai. The temple comes alive during the Maha Shivaratri festival when thousands of devotees undertake the night-long trek to offer prayers at dawn. The wildlife sanctuary around the temple is a biodiversity hotspot and a birdwatcher's paradise with species like the Malabar Whistling Thrush and Indian Blue Robin.",
      history: "According to mythology, this is where Lord Shiva destroyed the demon Tripurasura, and the sweat from Shiva's body formed the Bhima River. The temple structure dates back to the 13th century and was later restored by Nana Phadnavis in the 18th century.",
      nearbyPlaces: ["Khandas Village (base, 3 km trek)", "Pune (110 km)", "Manchar (50 km)", "Rajgurunagar (60 km)", "Narayangad (40 km)"]
    },
    {
      id: "grishneshwar",
      name: "Grishneshwar",
      image: trimbakeshwar,
      description: "Grishneshwar Temple, also known as Ghrushneshwar, is the twelfth and last of the twelve Jyotirlingas, located near the Ellora Caves in Aurangabad district. This temple is considered one of the most sacred Shiva temples in India and is mentioned in the Shiva Purana. The current temple was built by Ahilyabai Holkar, the legendary queen of Indore, in the 18th century. The red stone architecture features stunning Hemadpanthi style construction with beautifully carved panels depicting scenes from Shiva Purana, including the Dashavatar (ten incarnations of Vishnu), and various other Hindu deities. The temple's inner sanctum houses the Jyotirlinga, where devotees offer prayers in large numbers, particularly on Mondays and during Shravan month. The proximity to Ellora and Daulatabad makes it part of a popular tourist circuit. The temple has a five-tiered Shikhara (tower) and a Nandi mandapa. The campus also includes several smaller shrines and a sacred tank. The temple represents the culmination of a pilgrimage covering all twelve Jyotirlingas across India.",
      history: "The temple has ancient origins dating back over a thousand years. It was damaged during medieval invasions and rebuilt multiple times. The present structure built by Ahilyabai Holkar in 1785 stands as a testament to her devotion and patronage of Hindu temples across India.",
      nearbyPlaces: ["Ellora Caves (1 km)", "Daulatabad Fort (13 km)", "Aurangabad (30 km)", "Khuldabad (5 km)", "Ajanta Caves (100 km)"]
    },
    {
      id: "aundha-nagnath",
      name: "Aundha Nagnath",
      image: trimbakeshwar,
      description: "Aundha Nagnath Temple is one of the twelve Jyotirlingas situated in Aundha Nagnath town of Hingoli district in Maharashtra's Marathwada region. Dedicated to Lord Shiva as Nageshwar, this ancient temple is believed to have been built during the Yadava dynasty period and showcases classic Hemadpanthi architecture. The temple complex is vast, featuring a main shrine with a high shikhara (tower), multiple smaller temples, a large courtyard, and intricately carved stone pillars depicting episodes from Hindu epics. The Nandi mandapa at the entrance houses a large monolithic Nandi bull. The temple is particularly revered during the Maha Shivaratri festival and the holy month of Shravan when devotees flock from across Maharashtra. The town of Aundha itself has a rich historical heritage with several other ancient temples and structures. The temple's remote location in the Marathwada region means it receives fewer tourists compared to other Jyotirlingas, preserving its authentic spiritual atmosphere. The surrounding landscape of agricultural plains provides a different experience from the mountain temples of western Maharashtra.",
      history: "The temple's origins are disputed — some scholars date it to the 9th century during the Rashtrakuta period while others attribute it to the Yadavas of Devagiri. The temple survived multiple invasions due to its remote location and the devotion of local rulers.",
      nearbyPlaces: ["Hingoli (35 km)", "Nanded (95 km)", "Parbhani (75 km)", "Basmath (45 km)"]
    },
    {
      id: "parli-vaijnath",
      name: "Parli Vaijnath",
      image: trimbakeshwar,
      description: "Parli Vaijnath Temple is one of the twelve Jyotirlingas, located in Parli town of Beed district in Maharashtra. The temple is dedicated to Lord Shiva as Vaidyanath — the Lord of Physicians — and is believed to have healing powers. The temple complex features classic medieval Deccan architecture with stone carvings, a tall shikhara, and a spacious mandapa. The main Shivalinga here is believed to be self-manifested (Swayambhu). The temple compound also houses several other shrines dedicated to various Hindu deities including Goddess Parvati, Ganesh, and Kartikeya. The town of Parli is a major pilgrimage center and sees large crowds during Maha Shivaratri and Shravan Somvar (Mondays of the holy month Shravan). The temple's surroundings feature several sacred tanks and wells believed to have medicinal properties. The recent development around the temple has improved accessibility while maintaining the sacred character of the shrine. Parli also has a thermal power station, making it one of the few temple towns that is also an industrial center.",
      history: "Ancient texts mention this temple from the Chalukya period (6th century CE). The temple was rebuilt several times after damage during medieval invasions. The Maratha rulers, particularly the Holkars and Bhonsales, contributed to its restoration and maintenance.",
      nearbyPlaces: ["Beed (60 km)", "Ambejogai (55 km)", "Dharashiv/Osmanabad (80 km)", "Latur (100 km)"]
    },
    {
      id: "kolhapur-temple",
      name: "Kolhapur Mahalakshmi Temple",
      image: kolhapurTemple,
      description: "The Mahalakshmi Temple at Kolhapur is one of the most revered temples in India, dedicated to Goddess Mahalakshmi (Ambabai), the goddess of wealth and prosperity. It is one of the Shakti Peethas and one of the six Mahalakshmi temples in Maharashtra. The temple was originally built by the Chalukya dynasty in the 7th century CE and has been expanded over centuries by various rulers including the Shilahars, Yadavas, and the Bhonsale dynasty. The idol of Mahalakshmi is carved from a single piece of gemstone and weighs about 40 kg. The goddess is depicted holding various objects in her four hands. The temple complex features beautiful stone carvings, a Garuda mandapa, and several smaller shrines. One unique phenomenon is that during the equinox (around March 31 and September 30), the setting sun's rays fall directly on the idol's face — a testament to the astronomical knowledge of ancient builders. Kolhapur is also famous for its Kolhapuri chappals (leather sandals), traditional wrestling (kushti), and the spicy Kolhapuri cuisine that adds to the cultural richness of the city.",
      history: "Built by Chalukya king Karandev in the 7th century, the temple has been a major Shakti Peetha for over 1,300 years. The Yadavas of Devagiri and later the Marathas were great patrons. Chhatrapati Shahu Maharaj of Kolhapur contributed significantly to the temple's modern form.",
      nearbyPlaces: ["Panhala Fort (20 km)", "Rankala Lake (2 km)", "Jyotiba Temple (20 km)", "New Palace Museum (1 km)", "Radhanagri Dam (65 km)"]
    },
    {
      id: "tulja-bhavani",
      name: "Tulja Bhavani Temple",
      image: kolhapurTemple,
      description: "Tulja Bhavani Temple is situated in Tuljapur town of Dharashiv (Osmanabad) district and is one of the three and a half Shakti Peethas of Maharashtra. Dedicated to Goddess Bhavani, this temple holds immense significance in Maratha history as Chhatrapati Shivaji Maharaj was a devoted worshipper and is believed to have received the sacred sword (Bhavani Talwar) from the goddess. The temple sits atop a hill and features traditional Hemadpanthi architecture with stone walls and carved pillars. The inner sanctum houses the idol of Goddess Tulja Bhavani in her fierce form, adorned with jewelry and flower garlands. The temple complex includes the Gomukh Tirtha (a natural spring), several smaller shrines, and spacious halls for pilgrims. During Navratri, the temple witnesses enormous crowds with special celebrations spanning nine nights. The temple is considered the kuladaivat (family deity) of many Maratha families across Maharashtra. The annual fair during Navratri is one of the largest religious gatherings in the state.",
      history: "The temple's origins are ancient, with references in texts dating back to the 12th century. Shivaji's devotion to Tulja Bhavani is legendary — he visited the temple before many military campaigns. The Bhonsale dynasty has been the primary patron of this temple for centuries.",
      nearbyPlaces: ["Dharashiv/Osmanabad (25 km)", "Solapur (80 km)", "Naldurg Fort (65 km)", "Paranda Fort (50 km)"]
    },
    {
      id: "saptashrungi",
      name: "Saptashrungi Devi",
      image: kolhapurTemple,
      description: "Saptashrungi Temple is perched atop the Saptashrungi Mountain (meaning 'Seven Peaks') near Vani village in Nashik district. It is one of the three and a half Shakti Peethas of Maharashtra and is considered 'half' (Ardha) Shaktipeetha. The goddess here is worshipped as Saptashrungi Nivasini — 'she who dwells on seven mountains.' The temple is nestled among seven mountain peaks at a height of about 4,659 feet and is accessed by climbing 472 steps carved into the mountainside. The 18-armed idol of the goddess is believed to be self-manifested (Swayambhu) and is an imposing 8-foot-tall figure carved into the rock face. The temple offers breathtaking views of the surrounding valleys and is particularly beautiful during monsoon when waterfalls cascade from the seven peaks. The surrounding forest is home to diverse wildlife including leopards, sloth bears, and numerous bird species. The temple complex includes several caves, natural springs, and smaller shrines. The Chaitra and Ashwin Navratri festivals draw hundreds of thousands of devotees.",
      history: "According to legend, Sage Markandey performed severe penance here and the goddess revealed herself on this mountain. The temple has been a pilgrimage site for centuries, mentioned in ancient Puranic texts. The Peshwa rulers and later the Holkars patronized the temple.",
      nearbyPlaces: ["Vani (7 km)", "Nashik (60 km)", "Trimbakeshwar (90 km)", "Surgana (35 km)", "Sapgaon (10 km)"]
    },
    {
      id: "renuka-mata-mahur",
      name: "Renuka Mata Mahurgad",
      image: kolhapurTemple,
      description: "Renuka Devi Temple at Mahurgad is one of the three and a half Shakti Peethas of Maharashtra, located in Nanded district. Perched atop a hill, this ancient temple is dedicated to Goddess Renuka, mother of Lord Parashurama (sixth avatar of Vishnu). The temple represents one of the 'full' Shakti Peethas and attracts pilgrims from across Maharashtra, Telangana, and Karnataka. The Mahurgad hill fort that houses the temple offers commanding views of the surrounding plains of the Marathwada region. The climb to the temple involves ascending stone steps through a forested hillside with several gates and smaller shrines along the way. The main idol of Renuka Devi is adorned with traditional ornaments and is especially decorated during Navratri. The temple complex includes shrines dedicated to Parashurama, Dattatreya, and other deities. The fort's bastions and walls add a historical dimension to the pilgrimage experience. The Navratri festival celebrations here are grand affairs lasting nine days with cultural performances, processions, and special rituals. The remote location in eastern Maharashtra gives it an authentic, unspoiled spiritual character.",
      history: "The temple and fort date back to medieval times with mentions in ancient texts. The site is associated with the Parashurama legend — it is believed that after Lord Parashurama beheaded his mother on his father's orders, she was restored to life here, and the temple marks her ascension.",
      nearbyPlaces: ["Nanded (100 km)", "Kinwat (40 km)", "Mahur Town (base)", "Tipeshwar Wildlife Sanctuary (60 km)"]
    },
    {
      id: "haji-ali",
      name: "Haji Ali Dargah",
      image: hajiAliDargah,
      description: "Haji Ali Dargah is one of Mumbai's most iconic landmarks, a stunning mosque and dargah (tomb) situated on an islet approximately 500 yards from the coast in Worli. Connected to the mainland by a narrow causeway that submerges during high tide, the dargah appears to float on the Arabian Sea — a sight that has captivated visitors for centuries. Built in 1431 CE, the structure houses the tomb of Pir Haji Ali Shah Bukhari, a wealthy merchant who gave up all his worldly possessions to travel and preach. The dargah's Indo-Islamic architecture features a stunning white marble facade, a tall minaret, and intricate mirror work inside the main hall. The causeway walk during low tide, with waves crashing on either side, is an unforgettable experience. People of all faiths visit this dargah, making it a symbol of Mumbai's secular and pluralistic character. The dargah also houses a small mosque where qawwali (devotional singing) performances take place on Thursday evenings and during the annual Urs festival.",
      history: "According to legend, Haji Ali traveled from Bukhara (modern Uzbekistan) to India in the 15th century. Before dying, he asked his followers to drop his casket into the sea, and it miraculously floated to this spot where the dargah was built. The current marble structure is a 20th-century renovation.",
      nearbyPlaces: ["Mahalakshmi Temple (1 km)", "Worli Sea Face (2 km)", "Bandra-Worli Sea Link (3 km)", "Marine Drive (5 km)", "Siddhivinayak Temple (4 km)"]
    },
    {
      id: "dagdusheth",
      name: "Dagdusheth Halwai Ganpati",
      image: dagdushethTemple,
      description: "Dagdusheth Halwai Ganpati Temple is the most famous Ganesh temple in Pune and one of the richest temples in Maharashtra. Located in the heart of Pune near Shaniwar Wada, this temple was built by the sweetmeat seller (halwai) Dagdusheth Gadve and his wife Lakshmibai in 1893 after the tragic loss of their son to plague. They commissioned the idol as a way to channel their grief into devotion. The main Ganesh idol is adorned with approximately 40 kg of gold jewelry and is insured for a significant amount. The temple is most famous during the Ganesh Chaturthi festival when lakhs of devotees visit the elaborate decorations and pandal that changes theme every year. The temple trust manages extensive charitable activities including education, healthcare, and cultural programs. The Ganapati idol here is unique for its serene and peaceful expression that draws devotees seeking blessings for new beginnings. The temple area comes alive especially on Tuesdays and during the 10-day Ganesh festival when the entire neighborhood transforms into a vibrant celebration of devotion, culture, and community.",
      history: "After Dagdusheth's son died of plague in 1893, Lokmanya Tilak encouraged the public celebration of Ganesh Chaturthi as a means to unite people against British rule. The Dagdusheth Ganpati became central to this movement, making it one of the first 'Sarvajanik' (public) Ganpatis.",
      nearbyPlaces: ["Shaniwar Wada (0.3 km)", "Lal Mahal (1 km)", "Kasba Ganpati (0.5 km)", "Saras Baug Ganpati (3 km)", "Pataleshwar Cave Temple (3 km)"]
    },
  ],

  coastal: [
    {
      id: "alibag",
      name: "Alibag",
      image: alibag,
      description: "Alibag (also spelled Alibaug) is a coastal town and the administrative headquarters of Raigad district, often called the 'Goa of Maharashtra.' Located just across the Mumbai harbour, Alibag is a popular weekend getaway known for its pristine beaches, historic forts, and laid-back coastal lifestyle. The Alibag Beach is a wide, shallow beach perfect for families, while the Kolaba Fort sitting in the shallow waters offshore can be reached on foot during low tide — a unique experience. The town is surrounded by several other beautiful beaches including Varsoli, Nagaon, Kashid, and Kihim, each with its own character. Alibag is also known for its Alphonso mangoes, coconut groves, and delicious Konkani seafood cuisine. The town has a rich Maratha heritage with several forts and temples dotting the coastline. The recent construction of the Mumbai Trans Harbour Link (Atal Setu) has dramatically reduced travel time from Mumbai. The pleasant year-round climate, affordable accommodations, and diverse attractions make Alibag one of the most visited coastal destinations in Maharashtra. Water sports including jet skiing, parasailing, and banana boat rides are available at major beaches.",
      history: "The name Alibag comes from Ali, a wealthy merchant who owned vast mango orchards here. The region was a key part of the Maratha naval defense under Kanhoji Angre and later Shivaji's admirals, with forts like Kolaba guarding the coastline.",
      nearbyPlaces: ["Kolaba Fort (1 km offshore)", "Kashid Beach (30 km)", "Murud-Janjira (55 km)", "Kihim Beach (12 km)", "Nagaon Beach (8 km)"]
    },
    {
      id: "kashid",
      name: "Kashid Beach",
      image: kashid,
      description: "Kashid Beach is one of the most beautiful white-sand beaches on the Maharashtra coast, located in Raigad district about 30 km from Alibag. Known for its crystal-clear blue waters and fine white sand — a rarity on India's western coast — Kashid is often compared to Goa's finest beaches. The beach stretches for about 3 km and is flanked by casuarina trees and rocky hills that provide a picturesque backdrop. Unlike many crowded beaches, Kashid maintains a relatively peaceful atmosphere, especially on weekdays. The beach is ideal for swimming as the waters are calm with gentle waves. Several beach shacks and small restaurants serve fresh seafood and local Konkani dishes. Adventure activities including ATV rides, horse riding, and water sports are available. The drive to Kashid through the coastal Konkan roads is itself a scenic journey with views of the Arabian Sea, rice paddies, and coconut groves. The nearby Phansad Wildlife Sanctuary adds an ecological dimension to the visit with opportunities to spot wildlife and birds in a coastal forest setting.",
      history: "Kashid has traditionally been a fishing village and is part of the ancient Konkan coast that served as a trading route for centuries. The beach gained tourism prominence in the 1990s as an alternative to overcrowded Goa beaches.",
      nearbyPlaces: ["Alibag (30 km)", "Murud-Janjira (25 km)", "Phansad Wildlife Sanctuary (10 km)", "Revdanda Fort (15 km)", "Korlai Fort & Lighthouse (18 km)"]
    },
    {
      id: "murud",
      name: "Murud Beach",
      image: murudBeach,
      description: "Murud is a picturesque coastal town in Raigad district, best known for the spectacular Janjira Fort visible from its beach. The Murud Beach stretches for several kilometers with golden sand and calm waters, making it perfect for swimming and beach walks. The town serves as the gateway to the Murud-Janjira Fort, one of India's strongest sea forts, accessible by local sailboats from the beach. The area was historically ruled by the Siddi dynasty of African origin, lending a unique cultural flavor to the region. The Siddi Palace in Murud town, with its blend of Gothic and Islamic architecture, is worth visiting. The local cuisine features distinctive Siddi-influenced dishes along with traditional Konkani seafood preparations. The surrounding area includes several small fishing villages where visitors can experience authentic coastal Maharashtra life. During the Diwali season, the town comes alive with the traditional Shimga festival featuring unique cultural performances. The relatively undeveloped nature of the coast means pristine natural beauty and uncrowded beaches.",
      history: "Murud was the mainland capital of the Siddi rulers who controlled the Janjira Fort from the 16th to 20th century. The Siddis were originally from the Horn of Africa and created a unique Afro-Indian cultural synthesis visible in the town's architecture and traditions.",
      nearbyPlaces: ["Janjira Fort (1 km by boat)", "Kashid Beach (25 km)", "Phansad Wildlife Sanctuary (15 km)", "Alibag (55 km)", "Diveagar Beach (30 km)"]
    },
    {
      id: "nagaon",
      name: "Nagaon Beach",
      image: nagaon,
      description: "Nagaon Beach is a serene coastal destination located about 8 km from Alibag in Raigad district. This beach is known for its clean golden sand, relatively calm waters, and excellent beach resort infrastructure that makes it popular among families and couples seeking a relaxing getaway. The beach offers various water sports including jet skiing, parasailing, bumper rides, and banana boat rides. Multiple beach resorts and cottages line the shore, offering comfortable accommodation with sea-facing views. The sunset views from Nagaon are particularly spectacular, with the sky turning into a canvas of oranges and purples over the Arabian Sea. The beach is less crowded compared to Alibag main beach, providing a more private experience. Local vendors sell fresh coconut water, roasted corn, and traditional snacks. The proximity to Alibag means easy access to historical sites like Kolaba Fort while enjoying the peaceful beach atmosphere. Weekend beach festivals and events add cultural vibrancy to this coastal retreat.",
      history: "Nagaon has been a traditional fishing village for centuries, part of the Konkan coastal belt that was integral to Maratha naval operations. Its development as a tourist destination began in the early 2000s with the establishment of beach resorts.",
      nearbyPlaces: ["Alibag (8 km)", "Varsoli Beach (5 km)", "Kolaba Fort (9 km)", "Kashid Beach (25 km)", "Kihim Beach (15 km)"]
    },
    {
      id: "varsoli",
      name: "Varsoli Beach",
      image: varsoli,
      description: "Varsoli Beach is a quiet, less commercialized beach located near Alibag in Raigad district. Known for its clean shores and tranquil atmosphere, Varsoli offers a peaceful alternative to the more crowded Alibag Beach. The beach is characterized by its dark volcanic sand mixed with shells and its dramatic rock formations at either end. Fishing boats dot the shoreline, adding to the authentic coastal charm. The beach is popular among locals for early morning walks and fishing. Several small eateries near the beach serve fresh seafood including the famous Bombay Duck, surmai, and pomfret preparations. The beach is ideal for those seeking solitude and natural beauty without commercial tourist infrastructure. The area around Varsoli has several old Portuguese and Maratha-era structures worth exploring. The drive from Alibag to Varsoli passes through coconut and palm-fringed roads typical of the Konkan region.",
      history: "Varsoli has been a fishing hamlet for generations and remains largely untouched by heavy tourism, preserving its traditional coastal character and way of life.",
      nearbyPlaces: ["Alibag (4 km)", "Nagaon Beach (6 km)", "Kolaba Fort (5 km)", "Kihim Beach (10 km)"]
    },
    {
      id: "kihim",
      name: "Kihim Beach",
      image: kihim,
      description: "Kihim Beach is a hidden gem on the Raigad coast, known for its dense tree cover that extends right up to the shoreline, creating natural shade canopies on the beach. This unique feature makes Kihim distinct from other beaches in the region. The beach is famous among birdwatchers as the coastal forest attracts numerous migratory birds during winter months. The beach has rocky patches interspersed with sandy stretches, making it interesting for shell collecting and tide pool exploration. Kihim is relatively unspoiled and maintains a rustic charm that appeals to nature lovers and photography enthusiasts. The area is known for its firefly displays during pre-monsoon months (May-June), creating a magical natural light show in the coastal forest. Several eco-friendly homestays and camping options are available for those wanting to experience authentic coastal Maharashtra living. The beach is also a nesting site for Olive Ridley sea turtles during certain months.",
      history: "Kihim has been a quiet fishing and farming village, known locally for its cashew and mango orchards. Its reputation as a nature destination grew through word-of-mouth among birdwatching and nature enthusiast communities.",
      nearbyPlaces: ["Alibag (12 km)", "Varsoli (10 km)", "Nagaon (15 km)", "Rewas Jetty (8 km)", "Mandwa Jetty (15 km)"]
    },
    {
      id: "ganapatipule",
      name: "Ganapatipule",
      image: ganapatipule,
      description: "Ganapatipule is a sacred beach town on the Konkan coast in Ratnagiri district, famous for its ancient Swayambhu (self-manifested) Ganpati temple situated on the beach. The temple is over 400 years old and houses a naturally formed Ganesha idol discovered on the seashore, making it one of the most unique Ganapati temples in India. The beach at Ganapatipule is considered one of the cleanest and most beautiful in Maharashtra, with pristine golden sand stretching for miles. The crystal-clear blue waters and the surrounding coconut palm groves create a tropical paradise atmosphere. The MTDC (Maharashtra Tourism Development Corporation) resort here is one of the most popular government-run beach resorts in the state. The Prachin Konkan Museum nearby showcases the traditional lifestyle, crafts, and culture of the Konkan region with life-size models and artifacts. Activities include dolphin spotting boat rides, water sports, and visits to the nearby Jaigad Fort. The annual Maghi Ganapati festival in January-February draws devotees from across Maharashtra.",
      history: "Legend says that a Brahmin named Ganapatipule discovered the self-manifested Ganpati idol on this beach centuries ago, and the town was named after him. The temple has been a pilgrimage site for over four centuries, combining spiritual significance with natural beauty.",
      nearbyPlaces: ["Ratnagiri (25 km)", "Jaigad Fort (30 km)", "Pawas (20 km)", "Are-Ware Beach (35 km)", "Velneshwar (50 km)"]
    },
    {
      id: "guhagar",
      name: "Guhagar Beach",
      image: guhagarBeach,
      description: "Guhagar is a pristine beach town in Ratnagiri district, known for having one of the longest and cleanest beaches on the Konkan coast. The beach stretches for approximately 6 km with fine white sand and calm, clear waters ideal for swimming. Guhagar is surrounded by the lush green hills of the Sahyadri range on one side and the azure Arabian Sea on the other, creating a spectacular landscape. The town is famous for its Vyadeshwar Temple, an ancient Shiva temple built in Hemadpanthi style. The local cuisine features outstanding Konkani seafood, especially the sol kadhi (coconut milk and kokum drink) and fish curries. Unlike many other beach destinations, Guhagar has maintained its peaceful, village-like atmosphere with minimal commercialization. The beach is known for its spectacular sunsets and bioluminescent plankton that sometimes light up the waves at night. Coconut and betel nut palm groves surround the town, adding to its tropical charm. Guhagar also serves as a base for visiting nearby attractions in the Konkan region.",
      history: "Guhagar derives its name from 'Guha' meaning cave and 'Gar' meaning town — a reference to ancient caves in the surrounding hills. The town has been a prominent settlement on the Konkan coast since the Shilahara dynasty period.",
      nearbyPlaces: ["Velneshwar (25 km)", "Dapoli (35 km)", "Anjarle (15 km)", "Hedvi (10 km)", "Ratnagiri (65 km)"]
    },
    {
      id: "are-ware",
      name: "Are Ware Beach",
      image: areWare,
      description: "Are Ware is a stunning, relatively unknown beach located near Ganapatipule in Ratnagiri district. This double beach — two beaches separated by a rocky headland — offers one of the most scenic landscapes on the Konkan coast. The northern beach (Are) features golden sand and gentle waves, while the southern beach (Ware) has a more rugged character with dramatic rock formations. The headland between the two beaches provides excellent viewpoints for photography and sunset watching. The area is surrounded by coconut and cashew plantations, creating a quintessential Konkan landscape. Due to its relatively remote location, Are Ware remains uncrowded even during peak seasons, making it perfect for those seeking solitude. The local fishing community here follows traditional fishing methods using wooden boats and nets. Fresh catch including pomfret, surmai, and prawns can be purchased directly from fishermen. Dolphin sightings are common in the waters off Are Ware, especially during early morning hours.",
      history: "Are Ware has been a traditional fishing community for generations. The twin beaches were relatively unknown outside the Konkan region until recent years when improved road connectivity brought it to the attention of intrepid travelers.",
      nearbyPlaces: ["Ganapatipule (35 km)", "Ratnagiri (20 km)", "Pawas (15 km)", "Jaigad Fort (25 km)", "Bhatye Beach (10 km)"]
    },
    {
      id: "karde",
      name: "Karde Beach",
      image: karde,
      description: "Karde Beach is a serene, secluded beach near Dapoli in Ratnagiri district, known as one of the most turtle-friendly beaches in Maharashtra. During the nesting season (November to March), Olive Ridley sea turtles come ashore to lay their eggs, and local conservation groups protect the nests until the hatchlings emerge. The beach is long and wide with soft golden sand, bordered by casuarina trees and coconut palms. The waters are generally calm and suitable for swimming. Karde is a favorite among nature lovers and eco-tourists who appreciate its unspoiled beauty and wildlife conservation efforts. Several eco-friendly homestays operated by local families offer authentic Konkani hospitality with home-cooked meals featuring fresh seafood. The surrounding area features laterite plateaus covered with wildflowers during monsoon, creating spectacular landscapes. The beach is also popular for camping under the stars, with minimal light pollution offering excellent stargazing opportunities.",
      history: "Karde has been a traditional Konkani fishing village. Its importance as a turtle nesting site was recognized in the early 2000s when local conservation organizations began protecting nests, making it one of Maharashtra's key marine wildlife conservation sites.",
      nearbyPlaces: ["Dapoli (15 km)", "Murud (Ratnagiri) (10 km)", "Anjarle (20 km)", "Harnai Port (12 km)", "Kelshi Beach (18 km)"]
    },
    {
      id: "velneshwar",
      name: "Velneshwar",
      image: velneshwarImg,
      description: "Velneshwar is a small temple town on the Konkan coast in Ratnagiri district, centered around the ancient Velneshwar Shiva Temple which sits dramatically at the edge of the beach. The temple, believed to be over 1,000 years old, is built in traditional Konkan style with a tile roof and wooden structure, creating a photogenic silhouette against the Arabian Sea. The Velneshwar Beach is known for its clean sand, clear waters, and the unique sight of a temple standing sentinel at the shoreline. The beach is relatively less commercialized and maintains its natural beauty. The surrounding area features dense coconut groves, mango orchards, and cashew plantations typical of the Konkan landscape. The temple town comes alive during Maha Shivaratri and Shravan Somvar when devotees flock for prayers. The MTDC resort near the beach provides comfortable accommodation for tourists. The combination of spiritual significance and natural beauty makes Velneshwar a unique destination that appeals to both pilgrims and beach lovers.",
      history: "The Velneshwar Temple has ancient origins with the Shivalinga believed to be self-manifested. The temple has been a site of worship for coastal communities for over a millennium, serving as both a spiritual center and a landmark for sailors navigating the Konkan coast.",
      nearbyPlaces: ["Guhagar (25 km)", "Ganapatipule (50 km)", "Hedvi Ganpati (15 km)", "Dapoli (40 km)", "Ratnagiri (60 km)"]
    },
    {
      id: "anjarle",
      name: "Anjarle",
      image: anjarle,
      description: "Anjarle is a picturesque coastal village in Dapoli taluka of Ratnagiri district, known for its pristine beach, ancient Kadyavarcha Ganpati temple, and turtle conservation. The Kadyavarcha Ganpati (Ganpati on the cliff) temple sits atop a hill overlooking the beach and the Jog River estuary, offering panoramic views that are among the most beautiful in the Konkan. The Anjarle Beach is a nesting site for Olive Ridley turtles, and conservation programs run by local villagers protect the nests during breeding season. The beach has a unique feature — a creek that flows into the sea, creating interesting tidal patterns and mangrove ecosystems. The village has traditional Konkani houses with sloping tile roofs and ornate wooden carvings. The Bhatye estuary nearby supports a rich ecosystem of mangroves, crabs, and migratory birds. Anjarle offers a perfect blend of beach, heritage, nature, and authentic rural Konkan experience that is becoming increasingly rare on the developing coastline.",
      history: "Anjarle has been a settlement since ancient times with references in historical records of the Konkan. The Kadyavarcha Ganpati temple dates back several centuries and has been a navigational landmark for sailors along the coast.",
      nearbyPlaces: ["Dapoli (18 km)", "Karde Beach (20 km)", "Harnai Port (15 km)", "Guhagar (15 km)", "Murud (Ratnagiri) (12 km)"]
    },
  ],

  wildlife: [
    {
      id: "tadoba",
      name: "Tadoba Andhari Tiger Reserve",
      image: tadoba,
      description: "Tadoba Andhari Tiger Reserve is Maharashtra's oldest and largest national park, located in the Chandrapur district of Vidarbha. Spread over 1,727 sq km, Tadoba is considered one of the best tiger reserves in India with a thriving population of over 80 Bengal tigers. The reserve's dry deciduous forests, bamboo thickets, and grasslands support an incredible diversity of wildlife including leopards, sloth bears, wild dogs (dholes), Indian bison (gaur), sambar deer, spotted deer, and marsh crocodiles. The Tadoba Lake within the park attracts wildlife for drinking water, making it an excellent spot for sightings. Safari routes through the core and buffer zones offer breathtaking encounters with wildlife in their natural habitat. The best time to visit is during the hot summer months (March-May) when animals congregate around water sources, dramatically increasing the chances of tiger sightings. The park is named after the tribal god 'Taru,' and a shrine dedicated to him exists within the forest. Night safaris in the buffer zone offer opportunities to spot nocturnal species.",
      history: "Established as a national park in 1955, Tadoba was merged with the Andhari Wildlife Sanctuary in 1995 to form the current tiger reserve. The park has been a remarkable conservation success story, with tiger numbers increasing significantly through anti-poaching efforts.",
      nearbyPlaces: ["Chandrapur (45 km)", "Nagpur (150 km)", "Chimur (30 km)", "Nagzira Wildlife Sanctuary (100 km)", "Bhamragad (200 km)"]
    },
    {
      id: "pench",
      name: "Pench National Park",
      image: penchPark,
      description: "Pench National Park, straddling the Maharashtra-Madhya Pradesh border in Nagpur district, is believed to be the inspiration for Rudyard Kipling's 'The Jungle Book.' Named after the Pench River that flows through the park, this tiger reserve covers about 758 sq km and features undulating terrain, teak forests, and the scenic Totladoh reservoir. The Maharashtra side of Pench offers excellent wildlife viewing with healthy populations of tigers, leopards, wild dogs, and over 285 species of birds. The park's varied habitat — from dense forests to open meadows — supports a diverse ecosystem. The Pench River and its tributaries create wetland habitats attracting water birds and marsh crocodiles. Jeep safaris through the park's multiple zones provide opportunities to explore different landscapes and wildlife habitats. The park is particularly known for its excellent birdwatching opportunities, with species like the Indian pitta, Malabar pied hornbill, and various raptors. The buffer zone offers nature walks and cycling trails for a more intimate experience with nature.",
      history: "Declared a national park in 1975 and a tiger reserve in 1999, Pench has gained international fame as Kipling's jungle. The park's location at the southern tip of the Central Indian tiger landscape makes it a crucial corridor for tiger movement between reserves.",
      nearbyPlaces: ["Nagpur (80 km)", "Ramtek (50 km)", "Khawasa (25 km)", "Seoni (60 km)", "Totladoh Dam (10 km)"]
    },
    {
      id: "melghat",
      name: "Melghat Tiger Reserve",
      image: melghat,
      description: "Melghat Tiger Reserve is located in the northern part of the Amravati district in the Satpura mountain range. The name 'Melghat' means 'meeting of the ghats (hills)' and aptly describes the rugged, hilly terrain of this wilderness area. Spread over 2,768 sq km, it is one of the original nine tiger reserves established in India under Project Tiger in 1974. The reserve's dense teak forests, mixed deciduous woodlands, and bamboo groves shelter a diverse array of wildlife including tigers, leopards, sloth bears, wild dogs, flying squirrels, and the rare forest owlet. The Sipna River and its tributaries form the lifeline of the reserve. Melghat is also known for its rich tribal heritage, with the Korku tribe maintaining their traditional lifestyle within the reserve boundaries. The park has several trekking trails including the trek to Chikhaldara, the only hill station in the Vidarbha region. The Wan Sanctuary within Melghat is famous for its population of sambar deer and is an important breeding ground for tigers.",
      history: "One of India's first Project Tiger reserves established in 1974, Melghat has a long conservation history. The area was a reserved forest during British rule. The Korku tribe has inhabited these forests for centuries, coexisting with wildlife in a traditional sustainable manner.",
      nearbyPlaces: ["Chikhaldara (20 km)", "Amravati (90 km)", "Paratwada (50 km)", "Akot (60 km)", "Dharni (30 km)"]
    },
    {
      id: "sanjay-gandhi",
      name: "Sanjay Gandhi National Park",
      image: sanjayGandhi,
      description: "Sanjay Gandhi National Park (SGNP) is a remarkable oasis of wilderness within the heart of Mumbai, one of the world's most densely populated cities. Spread over 87 sq km, it is one of the most visited national parks in the world, attracting over 2 million visitors annually. The park is home to a significant population of leopards — approximately 40 — making it the area with the highest density of leopards living alongside a human population of over 20 million. The Kanheri Caves within the park are a group of 109 Buddhist rock-cut caves dating from the 1st century BCE to the 10th century CE, featuring prayer halls, living quarters, and water cisterns. The park also features two lakes (Tulsi and Vihar) that supply drinking water to Mumbai, a lion and tiger safari, nature trails, and the famous toy train ride for children. The diverse ecosystem includes mixed deciduous forest with species like teak and bamboo, supporting wildlife including spotted deer, langurs, flying foxes, and numerous bird species. The park serves as the lungs of Mumbai, playing a crucial role in the city's ecology.",
      history: "Originally called Borivali National Park, it was renamed after Sanjay Gandhi in 1981. The park's history is intertwined with Mumbai's development — British-era records show it was maintained as a catchment area for the city's water supply since the 1850s.",
      nearbyPlaces: ["Kanheri Caves (inside park)", "Goregaon Film City (5 km)", "Borivali (2 km)", "Powai Lake (15 km)", "Aarey Colony (8 km)"]
    },
    {
      id: "navegaon",
      name: "Navegaon National Park",
      image: navegaon,
      description: "Navegaon National Park is a scenic wildlife destination located in the Gondia district of eastern Maharashtra. Centered around the beautiful Navegaon Bandh (lake), this park covers approximately 134 sq km of dry deciduous forest. The lake serves as a magnet for migratory waterfowl during winter months, making Navegaon a paradise for birdwatchers. Over 300 species of birds have been recorded here, including bar-headed geese, brahminy ducks, pintails, and teals. The park's forests shelter wildlife such as leopards, wild boars, barking deer, sambar, and the Indian pangolin. The scenic boat rides on the Navegaon Lake surrounded by forested hills offer a serene experience. The park features several watchtowers and machans (tree platforms) for wildlife observation. The Itiadoh Dam nearby creates additional wetland habitat. The park is less crowded compared to more famous reserves, offering a tranquil wildlife experience in the heart of the Vidarbha region.",
      history: "The Navegaon Bandh was originally built by the Gond kings as a water reservoir. The area was declared a national park in 1975 to protect the rich biodiversity of the region, particularly the migratory bird populations.",
      nearbyPlaces: ["Gondia (40 km)", "Nagzira (35 km)", "Nagpur (150 km)", "Itiadoh Dam (20 km)", "Bhandara (60 km)"]
    },
    {
      id: "gugamal",
      name: "Gugamal National Park",
      image: gugamal,
      description: "Gugamal National Park is part of the larger Melghat Tiger Reserve, located in the Satpura hills of Amravati district. This park covers about 361 sq km and represents some of the most pristine wilderness in Maharashtra. The terrain is extremely rugged with deep valleys, steep cliffs, and dense teak forests. The park is known for its rich biodiversity including tigers, leopards, Indian bison (gaur), giant squirrels, and the rare ratel (honey badger). The Sipna and Gadga rivers flow through the park, creating beautiful valleys and gorges. Gugamal is less accessible than other wildlife parks, which has helped preserve its wilderness character. The park offers opportunities for serious trekkers and wildlife enthusiasts willing to venture into remote areas. Bird diversity is excellent with over 200 species recorded. The tribal Korku communities living in and around the park maintain traditional practices of forest resource management.",
      history: "Originally a hunting reserve during British rule, Gugamal was declared a national park in 1975 as part of the Melghat Tiger Reserve under Project Tiger, one of India's earliest tiger conservation initiatives.",
      nearbyPlaces: ["Chikhaldara (10 km)", "Amravati (95 km)", "Dharni (25 km)", "Semadoh (15 km)"]
    },
    {
      id: "chandoli",
      name: "Chandoli National Park",
      image: chandoli,
      description: "Chandoli National Park, located in the Sangli district of western Maharashtra, is part of the Sahyadri Tiger Reserve and covers approximately 318 sq km. The park is situated along the crest of the Western Ghats, one of the world's biodiversity hotspots. The dense tropical evergreen and semi-evergreen forests receive heavy rainfall, creating a lush, green wilderness. The park is home to a variety of wildlife including tigers, leopards, Indian bison, giant squirrels, sloth bears, and the rare Malabar pied hornbill. The Warna River and Chandoli Dam form the eastern boundary, providing aquatic habitats. The monsoon season transforms the park into a magical landscape with countless waterfalls and streams. The park is known for its rich butterfly diversity with over 100 species recorded. The proximity to the Koyna backwaters adds scenic beauty and provides opportunities for combining wildlife viewing with boating. Chandoli's location in the Western Ghats makes it ecologically important as a corridor connecting different protected areas.",
      history: "Chandoli was originally a wildlife sanctuary established in 1985 and was upgraded to a national park in 2004. In 2007, it became part of the Sahyadri Tiger Reserve, recognizing its importance for big cat conservation in the Western Ghats.",
      nearbyPlaces: ["Sangli (90 km)", "Kolhapur (100 km)", "Karad (60 km)", "Koyna Dam (30 km)", "Patan (40 km)"]
    },
    {
      id: "bhimashankar-wls",
      name: "Bhimashankar Wildlife Sanctuary",
      image: bhimashankarWls,
      description: "Bhimashankar Wildlife Sanctuary is located in the Sahyadri range of the Western Ghats in Pune district. While the famous Bhimashankar Jyotirlinga temple attracts pilgrims, the surrounding forest sanctuary of approximately 131 sq km is a biodiversity treasure. The sanctuary is most famous as the habitat of the Indian Giant Squirrel (Malabar Giant Squirrel or Shekru), which is the state animal of Maharashtra. These magnificent creatures with their colorful fur can be spotted leaping between trees in the dense canopy. The sanctuary's forests include tropical semi-evergreen and moist deciduous types, with species like hirda, teak, and ain dominating. Other wildlife includes leopards, barking deer, wild boar, sambar, langurs, and numerous butterfly species. The monsoon season brings spectacular waterfalls and the forest transforms into a misty green paradise. Popular trekking routes to the temple pass through the sanctuary, offering combined spiritual and wildlife experiences. Bird diversity is excellent with species like the Malabar Whistling Thrush and forest eagles.",
      history: "The sanctuary was established in 1984 to protect the unique Western Ghats ecosystem and specifically the Indian Giant Squirrel population. It is part of the UNESCO World Heritage-listed Western Ghats biogeographic zone.",
      nearbyPlaces: ["Khandas Village (3 km)", "Manchar (50 km)", "Pune (110 km)", "Rajgurunagar (60 km)", "Narayangad (40 km)"]
    },
    {
      id: "radhanagri",
      name: "Radhanagri Wildlife Sanctuary",
      image: radhanagri,
      description: "Radhanagri Wildlife Sanctuary, also known as Dajipur Wildlife Sanctuary, is located in Kolhapur district and is famous for its Indian Bison (Gaur) population — earning it the name 'Bison Sanctuary.' Spread over approximately 282 sq km of the Western Ghats, the sanctuary features dense tropical forests with some of the highest rainfall areas in Maharashtra. The Radhanagri Dam and lake add a scenic dimension with mist rising from the water surface during cool mornings. Besides the majestic gaur, the sanctuary is home to leopards, sloth bears, barking deer, wild boar, and the Indian giant squirrel. Over 225 species of birds have been recorded, making it an excellent birdwatching destination. The sanctuary's watchtowers and nature trails provide opportunities for wildlife observation in a pristine setting. The surrounding area features coffee and pepper plantations, adding an agricultural tourism dimension. The monsoon season transforms the sanctuary into a verdant paradise with numerous waterfalls.",
      history: "Originally established as a sanctuary in 1958 to protect the Indian Bison, Radhanagri was one of the early wildlife conservation efforts in Maharashtra. The dam was built in the 1950s and the resulting lake became an integral part of the ecosystem.",
      nearbyPlaces: ["Kolhapur (65 km)", "Radhanagri Town (10 km)", "Dajipur (5 km)", "Panhala Fort (50 km)", "Gaganbawda (25 km)"]
    },
    {
      id: "nagzira",
      name: "Nagzira Wildlife Sanctuary",
      image: nagzira,
      description: "Nagzira Wildlife Sanctuary is a compact but biodiversity-rich protected area in the Gondia and Bhandara districts of eastern Maharashtra. Spread over just 152 sq km, this sanctuary punches well above its weight in terms of wildlife diversity. The dry deciduous forests centered around the picturesque Nagzira Lake shelter a healthy population of tigers, leopards, sloth bears, wild dogs, Indian bison, and the four-horned antelope. The sanctuary is known for high wildlife sighting rates due to its compact size and the Nagzira Lake that draws animals to its banks. The boat safari on the lake offers unique perspectives on wildlife and the forested hills surrounding it. The butterfly garden and nature interpretation center at the sanctuary entrance provide educational experiences. Nagzira is strategically located between Tadoba and Kanha tiger reserves, forming part of the central Indian tiger landscape. The relatively easy accessibility and high success rate for wildlife sightings make it popular among first-time wildlife visitors.",
      history: "Declared a wildlife sanctuary in 1970, Nagzira has emerged as an important link in the central Indian tiger corridor. Recent years have seen increased tiger presence, highlighting its role in connecting larger tiger reserves in the region.",
      nearbyPlaces: ["Navegaon (35 km)", "Gondia (45 km)", "Bhandara (60 km)", "Nagpur (140 km)", "Tirora (20 km)"]
    },
    {
      id: "tipeshwar",
      name: "Tipeshwar Wildlife Sanctuary",
      image: tipeshwarImg,
      description: "Tipeshwar Wildlife Sanctuary is located in Yavatmal district and is one of the emerging tiger habitats in Maharashtra's Vidarbha region. Spread over about 149 sq km, this sanctuary features dry deciduous forests along the banks of the Tipeshwar Nala and Pench River tributaries. The sanctuary has gained significance for its growing tiger population, acting as a dispersal area for tigers from nearby reserves. The terrain includes hills, plateaus, and valleys covered with teak, bamboo, and mixed deciduous forests. Wildlife includes tigers, leopards, sloth bears, wild boar, nilgai, and chinkara. The birdlife is diverse with over 150 species recorded, including several raptor species. The relatively recent growth in tourism infrastructure means the sanctuary offers a raw, less-managed wildlife experience. The tribal communities in the surrounding area add cultural richness to the visit. The sanctuary is particularly beautiful during the post-monsoon months when the green forest contrasts with rocky outcrops.",
      history: "Tipeshwar was declared a wildlife sanctuary in 1997 to protect the remaining forests and wildlife in the Yavatmal region. It has since become an important component of the Vidarbha tiger landscape and a priority area for Project Tiger.",
      nearbyPlaces: ["Pandharkawda (20 km)", "Yavatmal (85 km)", "Mahur (60 km)", "Nanded (120 km)", "Nagpur (200 km)"]
    },
    {
      id: "karnala",
      name: "Karnala Bird Sanctuary",
      image: karnalaImg,
      description: "Karnala Bird Sanctuary, located at the foot of the Karnala Fort in Raigad district, is a popular birdwatching destination just 65 km from Mumbai. The sanctuary covers about 12 sq km and is known for attracting over 222 species of birds, including 37 migratory species that visit during winter. The Karnala Fort, perched atop a hill within the sanctuary, provides an excellent trekking destination with panoramic views of the surrounding forests. The trail to the fort passes through mixed deciduous and semi-evergreen forests alive with birdsong. Common sightings include the Malabar grey hornbill, crested serpent eagle, paradise flycatcher, and various woodpeckers. The monsoon months bring a dramatic transformation with lush greenery and waterfalls. The sanctuary's proximity to Mumbai makes it an ideal day trip for nature enthusiasts. The nature trail within the sanctuary is well-marked and suitable for families. The combination of birdwatching, trekking, and the historic fort makes Karnala a multifaceted nature destination.",
      history: "The area around Karnala was declared a bird sanctuary in 1968, making it one of the first protected areas specifically for bird conservation in Maharashtra. The Karnala Fort dates back to the Rashtrakuta dynasty period.",
      nearbyPlaces: ["Panvel (12 km)", "Navi Mumbai (35 km)", "Mumbai (65 km)", "Matheran (40 km)", "Alibag (55 km)"]
    },
    {
      id: "lonar",
      name: "Lonar Crater",
      image: lonar,
      description: "Lonar Crater is a unique geological wonder — a meteorite impact crater filled with both saline and alkaline water, located in the Buldhana district. Formed approximately 50,000 years ago by a meteorite impact, it is the only known hypervelocity impact crater in basaltic rock anywhere in the world. The crater has a diameter of about 1.8 km and is roughly 150 meters deep. The lake at the bottom has both alkaline and saline properties, supporting unique microorganisms including those similar to organisms found in alien environments. The crater rim is covered with dense forest harboring peacocks, deer, langurs, and numerous bird species. Several ancient temples dot the crater rim, including the Daitya Sudan Temple dedicated to Vishnu and the Kamalja Devi Temple. In 2020, the lake gained worldwide attention when it turned pink overnight due to a bloom of salt-loving organisms. Scientists from NASA and other space agencies have studied Lonar as an analog for impact craters on Mars and the Moon.",
      history: "The crater was formed by a meteorite impact around 50,000 years ago. Ancient texts refer to the lake, and the surrounding temples date from the Chalukya and Yadava periods. Modern scientific study began with British geologists in the 1820s, and it was confirmed as a meteorite crater in 1973.",
      nearbyPlaces: ["Mehkar (25 km)", "Buldhana (80 km)", "Aurangabad (140 km)", "Jalna (100 km)", "Washim (80 km)"]
    },
    {
      id: "amboli",
      name: "Amboli",
      image: amboli,
      description: "Amboli is a hill station and biodiversity hotspot located in the Sindhudurg district at an elevation of about 690 meters in the Western Ghats. It is the last hill station before the Goa border and receives extremely heavy rainfall, making it one of the wettest places in Maharashtra. Amboli is famous for its exceptional biodiversity, particularly its amphibian diversity — several species of frogs have been discovered here for the first time, including the Amboli Bush Frog and Amboli Toad. The area is a herpetologist's paradise with rare species of snakes, lizards, and geckos found in its forests. During monsoon season, the hills come alive with hundreds of waterfalls, the most famous being the Amboli Waterfall and Nagatta Fall. The Hiranyakeshi River originates near Amboli, and its pristine waters flow through enchanting forest settings. The Sunset Point and Sea View Point offer stunning vistas of the Arabian Sea visible from the hilltop. The unique microclimate supports carnivorous plants and rare orchids found nowhere else.",
      history: "Amboli was developed as a hill station during British rule due to its pleasant climate. Its ecological importance was recognized in recent decades when scientists discovered numerous new species, establishing it as one of India's most important biodiversity hotspots.",
      nearbyPlaces: ["Sawantwadi (30 km)", "Vengurla (40 km)", "Sindhudurg Fort (60 km)", "Goa Border (20 km)", "Radhanagri (90 km)"]
    },
  ],

  "special-tour": [],
};

export const specialTourData: SpecialTourSub[] = [
  {
    id: "ashtavinayak",
    name: "Ashtavinayak",
    image: ashtavinayak,
    description: "The Ashtavinayak pilgrimage covers eight ancient Ganesh temples spread across Pune and surrounding districts, each with a unique form and story of Lord Ganesha.",
    locations: [
      {
        id: "mayureshwar",
        name: "Mayureshwar (Morgaon)",
        image: ashtavinayak,
        description: "Mayureshwar Temple at Morgaon is considered the starting and ending point of the Ashtavinayak pilgrimage. Dedicated to Lord Ganesha seated on a peacock (Mayur), this temple is one of the most sacred Ganesh temples in Maharashtra. The temple features a grand entrance with Nandi and Shiva linga, and the sanctum houses a left-trunked Ganesha idol with eyes made of precious stones. The temple complex is surrounded by four gates representing the four yugas (ages). The architecture showcases a blend of Islamic and Hindu styles due to the influence of various ruling dynasties. The temple courtyard features a large Nandi bull and a sacred Kunda (tank). The annual Bhadrapada festival attracts lakhs of devotees who begin their Ashtavinayak yatra from here. The idol is believed to be self-manifested (Swayambhu) and the temple has been a pilgrimage site for over 1,000 years. The town of Morgaon is situated on the banks of the Karha River, adding to the scenic beauty of the pilgrimage.",
        history: "According to legend, Ganesha defeated the demon Sindhu here while riding a peacock with six tusks. The temple dates back to ancient times with renovations by Peshwa Bajirao I and later by Shrimant Madhavrao Peshwa.",
        nearbyPlaces: ["Siddhatek (85 km)", "Pune (65 km)", "Baramati (25 km)", "Jejuri (40 km)", "Pandharpur (100 km)"]
      },
      {
        id: "siddhivinayak",
        name: "Siddhivinayak (Siddhatek)",
        image: ashtavinayak,
        description: "Siddhivinayak Temple at Siddhatek in Ahmednagar district is the second temple in the Ashtavinayak circuit. This is the only Ashtavinayak temple where Lord Ganesha's trunk turns to the right, making it extremely powerful and auspicious according to Hindu belief. The temple sits on a hillock on the banks of the Bhima River. The idol is seated with its trunk turned right and holds a lotus, an axe, a modak (sweet), and bestows blessings. According to mythology, Lord Vishnu obtained his Sudarshan Chakra (divine discus) here after praying to Ganesha, hence the name 'Siddhi' meaning accomplishment. The temple architecture has been renovated multiple times, most notably during the Peshwa era. The surrounding landscape of the Bhima River valley provides a peaceful ambiance for worship. The temple complex includes smaller shrines, a rest house for pilgrims, and a sacred tank.",
        history: "The temple is believed to have been built by Lord Vishnu himself after he attained siddhi (spiritual power) by worshipping Ganesha here. The current structure was renovated during the Peshwa period and later by the Purandare family.",
        nearbyPlaces: ["Morgaon (85 km)", "Pune (100 km)", "Daund (30 km)", "Ahmednagar (90 km)"]
      },
      {
        id: "ballaleshwar",
        name: "Ballaleshwar (Pali)",
        image: ashtavinayak,
        description: "Ballaleshwar Temple at Pali in Raigad district is the only Ashtavinayak temple named after a devotee rather than Lord Ganesha himself. According to legend, a young boy named Ballal was a devoted worshipper of Ganesha and was punished by his father for his extreme devotion. Ganesha appeared to save Ballal and remained there as Ballaleshwar. The temple features a distinctive red-colored domed architecture and the idol has a left-turned trunk with diamond-studded eyes. The temple is surrounded by eight small Ganesh shrines representing different forms. The sanctum sanctorum has intricately carved wooden doors and silver embellishments. The temple sits in a valley surrounded by hills, creating a serene atmosphere. The annual festival during Maghi Ganesh Jayanti sees elaborate celebrations with cultural programs and processions.",
        history: "The temple's origins are rooted in the story of devotee Ballal. The current structure was built with contributions from the Peshwas and local merchant families. The temple has undergone several renovations while maintaining its ancient sanctity.",
        nearbyPlaces: ["Alibag (45 km)", "Pune (110 km)", "Nagothane (15 km)", "Murud-Janjira (40 km)"]
      },
      {
        id: "varadvinayak",
        name: "Varadvinayak (Mahad)",
        image: ashtavinayak,
        description: "Varadvinayak Temple at Mahad in Raigad district houses an idol of Ganesha in the 'vara' (boon-giving) posture. The temple is unique because a continuously burning oil lamp (Nandadeep) has been lit here for centuries without interruption. The idol was discovered in a lake and is believed to be self-manifested. The temple has a square plan with a dome and the sanctum houses the Ganesha idol seated on a throne with his consorts Riddhi and Siddhi. The idol's trunk is turned to the left and it holds a modak, an axe, and a lotus. The temple has a beautiful courtyard with a large brass lamp pillar. The Varada River flows nearby, adding to the peaceful setting. The temple is particularly popular among devotees seeking blessings for prosperity and success in endeavors.",
        history: "The temple has ancient origins with the idol believed to have been discovered in a lake during the Peshwa period. The temple was renovated by the Peshwas and has been maintained by local trusts since then. The eternal flame (Nandadeep) is considered one of its most sacred features.",
        nearbyPlaces: ["Mahad (5 km)", "Raigad Fort (25 km)", "Pali (60 km)", "Pune (120 km)"]
      },
      {
        id: "chintamani",
        name: "Chintamani (Theur)",
        image: ashtavinayak,
        description: "Chintamani Temple at Theur near Pune is dedicated to Ganesha as the remover of worries (Chinta means worry). According to legend, the Chintamani jewel was recovered by Lord Ganesha from the demon king Guna here, and the temple was established to commemorate this victory. The temple was built by Dharanidhar Dev, a priest of Morgaon, and later renovated by Madhavrao Peshwa I, who was a great devotee. The temple architecture shows strong Peshwa-era influence with a large courtyard, ornate wooden pillars, and a Deepmala (lamp tower). The hall of the temple is supported by beautifully carved wooden pillars brought from the ruins of Shaniwar Wada. The temple sits at the confluence of the Mula and Mutha rivers, considered a sacred sangam. The peaceful riverside setting and the temple's Peshwa-era grandeur make it one of the most atmospheric Ashtavinayak temples.",
        history: "Madhavrao Peshwa I, who visited this temple after recovering from illness, is said to have played his famous chess game here against Nana Phadnavis. The wooden hall was built using materials salvaged from Shaniwar Wada after the great fire of 1828.",
        nearbyPlaces: ["Pune (25 km)", "Jejuri (20 km)", "Saswad (8 km)", "Morgaon (45 km)"]
      },
      {
        id: "girijatmaj",
        name: "Girijatmaj (Lenyadri)",
        image: ashtavinayak,
        description: "Girijatmaj Temple at Lenyadri near Junnar in Pune district is the only Ashtavinayak temple situated within a Buddhist cave complex. Located in Cave 7 of the Lenyadri cave group, this temple is accessed by climbing 283 steps carved into the hillside. The name Girijatmaj means 'Mountain-born,' as Ganesha is believed to have been born in this cave to Goddess Parvati. The temple is unique in being carved entirely out of rock within a natural hill cave, with no external structure. The cave temple dates back to the 1st-2nd century CE and was originally a Buddhist prayer hall. The idol of Ganesha here faces north, which is unusual compared to most temples. The climb offers beautiful views of the surrounding countryside and the Kukdi River valley. The adjacent caves contain Buddhist viharas and chaityas with ancient inscriptions and sculptures, creating a fascinating blend of Buddhist and Hindu heritage at a single site.",
        history: "The caves at Lenyadri are primarily Buddhist, dating to the 1st-3rd century CE during the Satavahana period. The conversion of Cave 7 to a Ganesh temple likely occurred during the early medieval period. The Peshwas later patronized the temple.",
        nearbyPlaces: ["Junnar (5 km)", "Shivneri Fort (3 km)", "Ozar (15 km)", "Narayangad (20 km)", "Pune (95 km)"]
      },
      {
        id: "vighnahar",
        name: "Vighnahar (Ozar)",
        image: ashtavinayak,
        description: "Vighnahar Temple at Ozar near Junnar in Pune district is dedicated to Ganesha as the 'Destroyer of Obstacles' (Vighna means obstacle, Har means destroyer). The temple is believed to be the site where Ganesha defeated the demon Vighnasur and earned this title. The idol here has a left-turned trunk and eyes made of precious gems that seem to follow the devotee. The temple features a beautiful courtyard surrounded by a protective wall with watchtowers, giving it a fort-like appearance. The golden dome (gilded with gold plating) makes this temple visually distinctive. The temple complex includes a Deepmala, smaller shrines, and a sacred tank. The Kukdi River flows nearby, and the surrounding agricultural landscape of sugarcane and rice fields creates a peaceful rural setting. The annual festival during Bhadrapada attracts thousands of devotees.",
        history: "The temple has ancient origins with renovations by Chimaji Appa, brother of Bajirao I, after his victory over the Portuguese at Vasai in 1739. The gold plating on the dome was done in commemoration of this military victory.",
        nearbyPlaces: ["Junnar (8 km)", "Lenyadri (15 km)", "Shivneri Fort (10 km)", "Narayangad (15 km)", "Pune (90 km)"]
      },
      {
        id: "mahaganapati",
        name: "Mahaganapati (Ranjangaon)",
        image: ashtavinayak,
        description: "Mahaganapati Temple at Ranjangaon in Pune district is the last temple in the traditional Ashtavinayak pilgrimage sequence. The temple is dedicated to Ganesha as 'Mahaganapati' — the Great Ganapati — believed to be the most powerful form. According to mythology, Lord Shiva worshipped Ganesha here before going to battle with the demon Tripurasura, and Ganesha blessed him with success. The temple features a typical Peshwa-era architecture with a large courtyard, a mandapa (hall), and an ornate sanctum. The main idol is believed to have ten trunks and twenty arms (Dashabhuja) though the visible idol shows the conventional form — the ten-trunked form is believed to be concealed in the basement chamber. The temple has distinctive painted ceilings with scenes from Hindu mythology and beautiful stone carvings on the exterior walls. The annual Ganesh Chaturthi celebrations here are among the most elaborate in the Ashtavinayak circuit.",
        history: "The temple has ancient origins linked to the Tripurasura legend. The current structure was built during the Peshwa period. According to local tradition, Shivaji Maharaj visited this temple and received blessings before his military campaigns.",
        nearbyPlaces: ["Shirur (12 km)", "Pune (50 km)", "Koregaon Bhima (20 km)", "Saswad (35 km)", "Morgaon (50 km)"]
      },
    ],
  },
  {
    id: "jyotirlinga",
    name: "Jyotirlinga",
    image: trimbakeshwar,
    description: "The Jyotirlinga pilgrimage covers twelve sacred Shiva temples across India, believed to be manifestations of Lord Shiva as pillars of radiant light.",
    locations: [
      {
        id: "somnath",
        name: "Somnath",
        image: trimbakeshwar,
        description: "Somnath Temple, located in Prabhas Patan near Veraval in Gujarat, is considered the first among the twelve Jyotirlingas. The temple has been destroyed and rebuilt numerous times throughout history, symbolizing the resilient spirit of Indian civilization. The present temple was reconstructed in 1951 by Sardar Vallabhbhai Patel in the Chalukya style of architecture. The temple sits on the shore of the Arabian Sea, and the famous Baan Stambh (arrow pillar) at the temple indicates that there is no land between the temple and the South Pole in a straight line across the sea. The evening light and sound show narrates the temple's turbulent history. The sacred Triveni Sangam where the Hiran, Kapila, and Saraswati rivers meet the sea is nearby. The temple complex includes the old and new Somnath temples, Junagadh Gate, and several other shrines. The main shrine houses the Jyotirlinga and is adorned with intricate carvings depicting scenes from Hindu mythology. The temple's coastal location provides stunning sunset views over the Arabian Sea.",
        history: "The original temple was built by the Moon God (Soma/Chandra) in gold, later rebuilt in silver by Ravana, in wood by Krishna, and in stone by Bhimdev. Destroyed by Mahmud of Ghazni in 1026, it was rebuilt multiple times before the current reconstruction.",
        nearbyPlaces: ["Veraval (7 km)", "Diu (85 km)", "Junagadh (85 km)", "Dwarka (230 km)", "Porbandar (120 km)"]
      },
      {
        id: "mallikarjuna",
        name: "Mallikarjuna (Srisailam)",
        image: trimbakeshwar,
        description: "Mallikarjuna Temple at Srisailam in Andhra Pradesh is the second Jyotirlinga, situated on the Nallamala Hills along the banks of the Krishna River. This temple is unique as it houses both a Jyotirlinga (Shiva) and a Shakti Peetha (Bhramaramba Devi), making it doubly sacred. The temple complex is massive, spread over several acres with grand gopurams (temple towers), mandapas, and ornate pillars. The surrounding Nallamala forest is part of the Srisailam Tiger Reserve, adding a natural wilderness dimension to the pilgrimage. The Srisailam Dam on the Krishna River creates a stunning lake backdrop. The temple is mentioned in ancient texts including the Mahabharata and Shiva Purana. The Chenchu tribal community has traditional associations with this sacred hill. The Patalaganga and Sikhareswaram nearby offer additional pilgrimage points. The ropeway to Akkamahadevi Caves provides adventure and scenic views.",
        history: "The temple dates back to the 2nd century CE with inscriptions from the Satavahana period. Various dynasties including the Vijayanagara emperors, Reddy kings, and Vijayanagara rulers contributed to its expansion over centuries.",
        nearbyPlaces: ["Srisailam Dam (5 km)", "Nallamala Hills", "Kurnool (180 km)", "Hyderabad (215 km)"]
      },
      {
        id: "mahakaleshwar",
        name: "Mahakaleshwar (Ujjain)",
        image: trimbakeshwar,
        description: "Mahakaleshwar Temple in Ujjain, Madhya Pradesh, is the third Jyotirlinga and one of the most revered Shiva temples in India. It is the only Jyotirlinga that is believed to be 'Dakshinamurti' — facing south — which is considered enormously powerful in tantric traditions. The temple is located on the banks of the holy Shipra River and is famous for the Bhasma Aarti, a unique early-morning ritual where the Shivalinga is decorated with sacred ash from cremation grounds. The five-level temple structure includes underground sanctum, ground floor, and upper stories with shrines to Omkareshwar, Nagchandreshwar, and other deities. The Nagchandreshwar shrine on the top floor opens for public darshan only on the day of Nag Panchami. Ujjain itself is one of the seven sacred cities in Hinduism and hosts the Kumbh Mela (Simhastha) every 12 years. The temple's tantric significance and the powerful rituals performed here attract spiritual seekers from around the world.",
        history: "The temple's origins are ancient, mentioned in Puranic texts. It was destroyed during the Delhi Sultanate's invasion and rebuilt by the Marathas. The Scindias of Gwalior contributed significantly to the temple's present form in the 18th century.",
        nearbyPlaces: ["Kal Bhairav Temple (2 km)", "Ram Ghat (1 km)", "Vedha Shala (Observatory) (1.5 km)", "Indore (55 km)", "Omkareshwar (140 km)"]
      },
      {
        id: "omkareshwar",
        name: "Omkareshwar",
        image: trimbakeshwar,
        description: "Omkareshwar Temple is located on Mandhata Island in the Narmada River in Madhya Pradesh. The island is naturally shaped like the Hindu sacred symbol 'Om' when viewed from above, giving the temple its name. The island houses two Jyotirlinga temples — Omkareshwar and Amareshwar (sometimes counted as one of the twelve). The main Omkareshwar temple is built in the Nagara style with an ornate shikhara, while the Amareshwar temple has a more modest appearance. The Narmada River flowing around the island creates a powerful spiritual atmosphere. The island is connected to the mainland by a bridge, and a parikrama (circumambulation) of the island is considered highly meritorious. The ghats along the river are used for ritual bathing and evening aarti ceremonies. The island also houses 68 other temples, the Gaudi Somnath temple, and the 24 Avatars temple. The backwaters of the Omkareshwar Dam add scenic beauty to the landscape.",
        history: "According to legend, the Vindhya mountain range meditated here to please Lord Shiva, who appeared as the Omkareshwar Jyotirlinga. The temple has been a major pilgrimage site since ancient times, mentioned in the Shiva Purana and other sacred texts.",
        nearbyPlaces: ["Indore (77 km)", "Ujjain (133 km)", "Maheshwar (60 km)", "Mandu (100 km)", "Khandwa (70 km)"]
      },
      {
        id: "kedarnath",
        name: "Kedarnath",
        image: trimbakeshwar,
        description: "Kedarnath Temple is located in the Garhwal Himalayan range near the Mandakini River in Uttarakhand at an altitude of 3,583 meters (11,755 feet). It is one of the most remote and challenging Jyotirlingas to reach, accessible only by a 16 km trek from Gaurikund (or by helicopter). The temple is built of large, heavy, and evenly cut grey stone slabs, and its construction is attributed to the Pandavas from the Mahabharata. Behind the temple stands the majestic Kedarnath peak. The temple is open for worship only six months a year (April/May to November) due to extreme winter conditions. During winters, the deity is ceremonially moved to Ukhimath. The temple survived the devastating 2013 floods that destroyed the surrounding town — a massive rock behind the temple diverted the floodwaters around it, an event many devotees consider miraculous. The Chorabari Glacier and Gandhi Sarovar Lake nearby offer stunning high-altitude landscapes.",
        history: "The original temple is believed to have been built by the Pandavas after the Kurukshetra war. The current structure was restored by Adi Shankaracharya in the 8th century. The temple has survived earthquakes, floods, and avalanches for over a millennium.",
        nearbyPlaces: ["Gaurikund (16 km trek)", "Badrinath (223 km)", "Rudraprayag (76 km)", "Rishikesh (228 km)"]
      },
      {
        id: "kashi-vishwanath",
        name: "Kashi Vishwanath (Varanasi)",
        image: trimbakeshwar,
        description: "Kashi Vishwanath Temple in Varanasi, Uttar Pradesh, is one of the most famous Hindu temples dedicated to Lord Shiva. Located on the western bank of the holy river Ganges, this Jyotirlinga is considered the holiest of all Shiva temples. The temple has been a center of Hindu worship, philosophy, and learning for thousands of years. The current temple was built in 1780 by Ahilyabai Holkar, the queen of Indore. The gold plating on the temple's tower was donated by Maharaja Ranjit Singh of Punjab in 1839, earning it the name 'Golden Temple.' The recently completed Kashi Vishwanath Corridor has transformed the temple precinct into a grand, spacious complex connecting it directly to the Ganga ghats. Varanasi itself is one of the oldest continuously inhabited cities in the world and the spiritual capital of India. The evening Ganga Aarti at Dashashwamedh Ghat near the temple is one of India's most spectacular religious ceremonies.",
        history: "The temple has been destroyed and rebuilt multiple times. The original temple was destroyed by Mughal emperor Aurangzeb in 1669, who built the Gyanvapi Mosque on part of the site. Ahilyabai Holkar built the current temple adjacent to the mosque in 1780.",
        nearbyPlaces: ["Dashashwamedh Ghat (0.3 km)", "Sarnath (10 km)", "Ramnagar Fort (5 km)", "Allahabad (120 km)"]
      },
      {
        id: "trimbakeshwar-jl",
        name: "Trimbakeshwar",
        image: trimbakeshwar,
        description: "Trimbakeshwar Temple near Nashik is one of the twelve Jyotirlingas, unique for its three-faced Lingam representing Brahma, Vishnu, and Shiva. Situated at the source of the Godavari River near Brahmagiri hill, this temple is a masterpiece of Hemadpanthi architecture built with black basalt stone. The temple was rebuilt by Peshwa Bajirao I in the 18th century with exquisite carvings of gods, humans, animals, and floral patterns. The Kushavarta Kund in the temple courtyard is the sacred origin point of the Godavari. The temple town hosts the Kumbh Mela every 12 years and is famous for performing Narayan Nagbali and Kalsarpa Shanti poojas that attract devotees from across India seeking spiritual remedies. The surrounding Brahmagiri hills offer trekking opportunities with stunning monsoon scenery.",
        history: "The original ancient temple was destroyed during medieval invasions. Peshwa Bajirao I rebuilt the current structure between 1755-1786. The temple has been the center of the Nashik Kumbh Mela tradition for centuries.",
        nearbyPlaces: ["Nashik (28 km)", "Brahmagiri Trek (5 km)", "Anjaneri Fort (15 km)", "Panchvati (30 km)"]
      },
      {
        id: "nageshwar",
        name: "Nageshwar (Dwarka)",
        image: trimbakeshwar,
        description: "Nageshwar Jyotirlinga Temple is located between Gomti Dwarka and Beyt Dwarka island on the coast of Saurashtra in Gujarat. This Jyotirlinga is mentioned in the Shiva Purana as 'Darukavana Nageshwaram,' the first Jyotirlinga on earth. The temple houses a 25-meter tall statue of Lord Shiva in a meditative posture, one of the tallest Shiva statues in the world. The underground sanctum houses the Jyotirlinga which is considered extremely powerful for protection against all poisons (literal and figurative). The temple's location near the sacred city of Dwarka — believed to be Lord Krishna's kingdom — makes it part of a broader pilgrimage circuit. The nearby Beyt Dwarka island houses another important Krishna temple accessible by boat. The temple's coastal location provides serene sunset views and the opportunity to combine spiritual tourism with the natural beauty of the Gujarat coastline.",
        history: "According to legend, a Shiva devotee named Supriya was imprisoned by the demon Daaruka. Supriya's devotion to Shiva led to the Lord appearing as Nageshwar (Lord of Serpents) to destroy the demon. The temple marks this divine event.",
        nearbyPlaces: ["Dwarka (17 km)", "Beyt Dwarka (25 km)", "Porbandar (115 km)", "Somnath (230 km)"]
      },
      {
        id: "rameshwaram",
        name: "Rameshwaram",
        image: trimbakeshwar,
        description: "Rameshwaram Temple, located on Pamban Island in Tamil Nadu, is one of the most sacred pilgrimage sites in India. The temple is famous for its magnificent corridors — the longest in any Hindu temple in the world — stretching over 1,200 meters with ornately carved granite pillars. According to the Ramayana, Lord Rama worshipped Lord Shiva here to absolve the sin of killing Ravana (a Brahmin). The temple has 22 sacred wells (Theerthams) whose waters are believed to have different medicinal properties. The Pamban Bridge connecting the island to mainland India is an engineering marvel and a scenic wonder. The Agni Theertham beach near the temple is used for ritual bathing. The Dhanushkodi point at the tip of the island is believed to be where Lord Rama built the legendary bridge (Ram Setu) to Sri Lanka. The temple's architectural grandeur, spiritual significance, and the island's natural beauty create an unforgettable pilgrimage experience.",
        history: "The temple's origins are attributed to Lord Rama himself. The current structure was built over centuries by the Pandya dynasty, Jaffna kings, and later rulers. The famous corridors were built by various Nayak rulers between the 12th-16th centuries.",
        nearbyPlaces: ["Dhanushkodi (18 km)", "Pamban Bridge (10 km)", "Devipattinam (50 km)", "Madurai (170 km)"]
      },
    ],
  },
  {
    id: "shaktipeeth",
    name: "3.5 Shaktipeeth",
    image: kolhapurTemple,
    description: "The Saade Teen (3.5) Shakti Peethas of Maharashtra are the most powerful goddess temples in the state, each representing a complete or half manifestation of divine feminine energy.",
    locations: [
      {
        id: "kolhapur-sp",
        name: "Kolhapur Mahalakshmi",
        image: kolhapurTemple,
        description: "Mahalakshmi Temple at Kolhapur is considered a Purna (complete) Shakti Peetha and one of the most revered goddess temples in India. Dedicated to Goddess Mahalakshmi (Ambabai), the temple was built by the Chalukya dynasty in the 7th century CE. The idol is carved from a single piece of gemstone weighing about 40 kg and is adorned with elaborate jewelry. The goddess has four arms holding different sacred objects. A remarkable astronomical feature of this temple is that during the equinox, the setting sun's rays enter through a window and fall directly on the idol's face. The temple complex features beautiful stone carvings, a Garuda mandapa with chains carved from single stones, and several smaller shrines. The temple is the kuladaivat of many Maratha families. Kolhapur is also known for its wrestling tradition (Kushti), Kolhapuri chappals, and the famous spicy Kolhapuri cuisine that visitors must try.",
        history: "Built by Chalukya king Karandev in the 7th century, the temple has been a major Shakti Peetha for over 1,300 years. The Yadavas, Marathas, and particularly Chhatrapati Shahu Maharaj contributed to its maintenance and grandeur.",
        nearbyPlaces: ["Panhala Fort (20 km)", "Rankala Lake (2 km)", "Jyotiba Temple (20 km)", "New Palace Museum (1 km)", "Radhanagri (65 km)"]
      },
      {
        id: "tulja-bhavani-sp",
        name: "Tulja Bhavani (Tuljapur)",
        image: kolhapurTemple,
        description: "Tulja Bhavani Temple at Tuljapur in Dharashiv district is one of the Purna Shakti Peethas of Maharashtra. Dedicated to Goddess Bhavani, this temple holds immense significance in Maratha history as Chhatrapati Shivaji Maharaj was a devoted worshipper who received the sacred Bhavani sword from the goddess. The temple sits atop a hill with traditional Hemadpanthi architecture. The inner sanctum houses the fierce form of Goddess Bhavani adorned with traditional ornaments. The temple complex includes the Gomukh Tirtha, several smaller shrines, and spacious halls for pilgrims. During Navratri, the temple witnesses enormous crowds with celebrations spanning nine nights featuring cultural performances and processions. The temple is the kuladaivat of the Bhonsale royal family. The surrounding town of Tuljapur comes alive during festivals with fairs, cultural programs, and traditional performances.",
        history: "The temple's origins are ancient with references dating to the 12th century. Shivaji's devotion to Tulja Bhavani is legendary — he visited the temple before many campaigns. The Bhonsale dynasty has been the primary patron for centuries.",
        nearbyPlaces: ["Dharashiv/Osmanabad (25 km)", "Solapur (80 km)", "Naldurg Fort (65 km)", "Paranda Fort (50 km)"]
      },
      {
        id: "saptashrungi-sp",
        name: "Saptashrungi Devi",
        image: kolhapurTemple,
        description: "Saptashrungi Temple near Vani in Nashik district is the third Purna Shakti Peetha of Maharashtra. Perched atop the Saptashrungi Mountain (Seven Peaks), the temple houses an imposing 18-armed, 8-foot-tall idol of the goddess carved into the rock face. The temple is accessed by climbing 472 steps carved into the mountainside, offering breathtaking views of surrounding valleys. The goddess is worshipped as Saptashrungi Nivasini — she who dwells on seven mountains. The idol is believed to be self-manifested and is one of the most powerful goddess idols in Maharashtra. The surrounding forests are home to leopards, sloth bears, and numerous bird species. During monsoon, waterfalls cascade from the seven peaks creating a magical atmosphere. The Chaitra and Ashwin Navratri festivals draw hundreds of thousands of devotees.",
        history: "According to legend, Sage Markandey performed penance here and the goddess revealed herself. The temple has been a pilgrimage site for centuries, mentioned in Puranic texts. The Peshwa rulers and Holkars were great patrons.",
        nearbyPlaces: ["Vani (7 km)", "Nashik (60 km)", "Trimbakeshwar (90 km)", "Surgana (35 km)"]
      },
      {
        id: "renuka-sp",
        name: "Renuka Mata (Mahurgad) — Half Peetha",
        image: kolhapurTemple,
        description: "Renuka Devi Temple at Mahurgad in Nanded district is the 'Half' (Ardha) Shakti Peetha, completing the count of 3.5 Shakti Peethas. Perched atop a hill fort, this ancient temple is dedicated to Goddess Renuka, mother of Lord Parashurama. The Mahurgad hill fort that houses the temple offers commanding views of the Marathwada plains. The climb involves ascending stone steps through forests with several gates and smaller shrines. The main idol is adorned with traditional ornaments and is especially decorated during Navratri. The fort's bastions and walls add a historical dimension to the pilgrimage. The 'half' designation makes this Shakti Peetha unique — it represents the ardha shakti (half power) that completes the trinity of full Shakti Peethas. The Navratri celebrations here last nine days with cultural performances, processions, and special rituals. The remote location in eastern Maharashtra gives it an authentic, unspoiled spiritual character.",
        history: "The temple and fort date back to medieval times. The site is associated with the Parashurama legend — Lord Parashurama beheaded his mother on his father's orders, and she was restored to life here, marking her as the embodiment of divine feminine sacrifice and power.",
        nearbyPlaces: ["Nanded (100 km)", "Kinwat (40 km)", "Mahur Town (base)", "Tipeshwar Sanctuary (60 km)"]
      },
    ],
  },
];

export function getTransportOptions(destination: string): TransportOption[] {
  return [
    {
      mode: "Bus",
      routes: [
        { from: "Mumbai", code: "MSRTC-" + destination.substring(0, 3).toUpperCase() + "01", schedule: "6:00 AM, 8:00 AM, 10:00 AM, 2:00 PM, 6:00 PM, 10:00 PM", duration: "4-8 hrs" },
        { from: "Pune", code: "MSRTC-" + destination.substring(0, 3).toUpperCase() + "02", schedule: "5:30 AM, 7:00 AM, 9:00 AM, 1:00 PM, 5:00 PM, 9:00 PM", duration: "3-7 hrs" },
        { from: "Nashik", code: "MSRTC-" + destination.substring(0, 3).toUpperCase() + "03", schedule: "6:30 AM, 10:00 AM, 2:00 PM, 7:00 PM", duration: "4-9 hrs" },
        { from: "Nagpur", code: "MSRTC-" + destination.substring(0, 3).toUpperCase() + "04", schedule: "7:00 AM, 3:00 PM, 9:00 PM", duration: "6-12 hrs" },
        { from: "Aurangabad", code: "MSRTC-" + destination.substring(0, 3).toUpperCase() + "05", schedule: "6:00 AM, 11:00 AM, 4:00 PM, 8:00 PM", duration: "3-8 hrs" },
      ],
    },
    {
      mode: "Train",
      routes: [
        { from: "Mumbai CST", code: "1" + Math.floor(1000 + Math.random() * 9000), schedule: "6:15 AM, 11:30 AM, 4:45 PM, 10:00 PM", duration: "3-10 hrs" },
        { from: "Pune Jn", code: "1" + Math.floor(1000 + Math.random() * 9000), schedule: "5:45 AM, 9:30 AM, 2:15 PM, 8:30 PM", duration: "2-8 hrs" },
        { from: "Nashik Road", code: "1" + Math.floor(1000 + Math.random() * 9000), schedule: "7:00 AM, 1:00 PM, 6:00 PM", duration: "4-9 hrs" },
        { from: "Nagpur Jn", code: "1" + Math.floor(1000 + Math.random() * 9000), schedule: "8:00 AM, 5:00 PM, 11:00 PM", duration: "6-14 hrs" },
      ],
    },
    {
      mode: "Flight",
      routes: [
        { from: "Mumbai (BOM)", code: "AI-" + Math.floor(100 + Math.random() * 900), schedule: "7:00 AM, 12:00 PM, 5:00 PM", duration: "1-2 hrs" },
        { from: "Pune (PNQ)", code: "6E-" + Math.floor(100 + Math.random() * 900), schedule: "8:30 AM, 3:30 PM", duration: "1-1.5 hrs" },
        { from: "Nagpur (NAG)", code: "SG-" + Math.floor(100 + Math.random() * 900), schedule: "9:00 AM, 4:00 PM", duration: "1-2 hrs" },
      ],
    },
  ];
}
