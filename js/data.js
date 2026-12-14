const IMAGES = {
  mara: "images/photo-1523805009345-7448845a9e53.avif",
  lion: "images/photo-1546182990-dffeafbe841d.avif",
  nakuru: "images/photo-1516426122078-c23e76319801.avif",
  amboseli: "images/photo-1547471080-7cc2caa01a7e.avif",
  samburu: "images/photo-1534177616072-ef7dc120449d.avif",
  lamu: "images/photo-1507525428034-b723cf961d3e.avif",
  tsavo: "images/photo-1551009175-8a68da93d5f9.avif",
  malindi: "images/photo-1544551763-46a013bb70d5.avif",
  serengeti: "images/photo-1516426122078-c23e76319801.avif",
  ngorongoro: "images/photo-1535941339077-2dd1c7963098.avif",
  tarangire: "images/photo-1564760055775-d63b17a55c44.avif",
  eyasi: "images/photo-1523805009345-7448845a9e53.avif",
  natron: "images/photo-1509316975850-ff9c5deb0cd9.avif",
  zanzibar: "images/photo-1586861635167-e5223aadc9fe.avif",
  zanzibarHoneymoon: "images/photo-1514282401047-d79a71a590e8.avif",
  murchison: "images/photo-1544551763-46a013bb70d5.avif",
  gorilla: "images/photo-1518709268805-4e9042af9f23.avif",
  chimps: "images/photo-1540573133985-87b6da6d54a9.avif"
};

// =========================================================================
// ALL 26 SAFARI PACKAGES (COMPLETE, UNABBREVIATED FROM WEBSITE CONTENT.docx)
// =========================================================================
const SAFARI_PACKAGES = [
  // ---------------- KENYA PACKAGES (12) ----------------
  {
    id: "ke-1",
    country: "Kenya",
    title: "3 Days Mara Wildheart Escape",
    duration: "3 Days / 2 Nights",
    route: "Nairobi • Masai Mara National Reserve",
    image: IMAGES.mara,
    summary: "An iconic short road safari into the heart of the Masai Mara, home to the Big Five and the annual Great Wildebeest Migration.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI – MASAI MARA NATIONAL RESERVE",
        description: [
          "Your safari begins with a pick-up from your hotel or residence in Nairobi at approximately 7:00 AM. Depart by road for the Masai Mara National Reserve, one of Kenya’s most renowned wildlife destinations.",
          "Upon arrival, check in at your lodge and enjoy lunch before heading out for your first afternoon game drive. The Masai Mara is home to an impressive variety of wildlife, including the Big Five and numerous plains game species.",
          "The Mara River runs through the greater Mara–Serengeti ecosystem and plays an important role in supporting the region’s wildlife.",
          "During the migration season, usually between July and October, large herds of wildebeest, zebra, and gazelles move from Tanzania’s Serengeti into the Masai Mara."
        ],
        mealPlan: "Full Board",
        accommodation: "Keekorok Safari Lodge or Similar"
      },
      {
        dayTitle: "DAY 2: FULL DAY IN MASAI MARA",
        description: [
          "Begin your day with breakfast before heading out for a full-day game drive across the Masai Mara National Reserve.",
          "The day will be spent exploring the reserve’s diverse landscapes and searching for its abundant wildlife. The Masai Mara is particularly known for its large lion population and the annual wildebeest migration, when thousands of animals move through the Mara–Serengeti ecosystem.",
          "Your game drive offers opportunities to encounter different wildlife species while taking in the expansive savannah landscapes of the reserve.",
          "Optional experiences such as an early-morning hot-air balloon flight or a visit to a Maasai village can be arranged at an additional cost."
        ],
        mealPlan: "Full Board",
        accommodation: "Keekorok Safari Lodge or Similar"
      },
      {
        dayTitle: "DAY 3: MASAI MARA – NAIROBI",
        description: [
          "After breakfast, check out and begin your journey back to Nairobi.",
          "An optional lunch can be arranged at a restaurant of your choice before your onward transfer to Jomo Kenyatta International Airport for your evening flight.",
          "END OF MASAI MARA ROAD SAFARI"
        ]
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary",
      "Full-board accommodation during the safari",
      "Private safari transport",
      "Game drives in a customized safari Land Cruiser",
      "Park entrance fees for the reserves",
      "Services of a professional English-speaking safari driver-guide",
      "Applicable government taxes"
    ],
    exclusions: [
      "International flights",
      "Additional sightseeing or deviations from the agreed itinerary",
      "Personal expenses, including laundry and telephone calls",
      "Tips for the driver-guide and porters",
      "Drinks and beverages during meals"
    ]
  },
  {
    id: "ke-2",
    country: "Kenya",
    title: "4 Days Rift Valley Untamed",
    duration: "4 Days / 3 Nights",
    route: "Nairobi • Masai Mara • Lake Nakuru National Park",
    image: IMAGES.lion,
    summary: "Combine the Big Five savannah plains of the Masai Mara with the rhino sanctuary and birdlife of Lake Nakuru in the Great Rift Valley.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI – MASAI MARA NATIONAL RESERVE",
        description: [
          "A representative from Here We Go Journeys will meet you at the airport or your city hotel for a safari briefing before introducing you to your professional driver-guide.",
          "You will then depart Nairobi and travel through the scenic Great Rift Valley, with a short stop at the viewpoint to admire the spectacular landscape.",
          "Continue through the Maasai town of Narok and across the expansive savannah plains, characterized by acacia trees and natural bushland, before arriving at the Masai Mara National Reserve in time for lunch.",
          "Check-in, have lunch and head out for your first afternoon game drive, exploring the reserve in search of its diverse wildlife."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Mara Game Camp or Similar"
      },
      {
        dayTitle: "DAY 2: FULL DAY IN MASAI MARA",
        description: [
          "Spend a full day exploring the Masai Mara National Reserve with game drives scheduled according to wildlife activity, migration patterns, and prevailing weather conditions.",
          "The reserve is renowned for its exceptional wildlife concentration, including the Big Five, large prides of lions, and a wide variety of plains game.",
          "The Mara River forms an important part of the greater Mara–Serengeti ecosystem and supports a rich diversity of wildlife. Between July and October, the reserve becomes part of the spectacular Great Migration, as millions of wildebeest and thousands of zebras move from Tanzania’s Serengeti into the Masai Mara in search of fresh grazing.",
          "Your game drives will provide opportunities to explore the reserve's landscapes and observe wildlife in its natural environment."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Mara Game Camp or Similar"
      },
      {
        dayTitle: "DAY 3: MASAI MARA – LAKE NAKURU NATIONAL PARK",
        description: [
          "After an early breakfast, depart the Masai Mara and begin your journey towards Lake Nakuru.",
          "Enjoy a brief stop in Narok before continuing through the scenic Great Rift Valley. Along the way, you will pass views of Mount Longonot and the beautiful Rift Valley lakes, including Lake Naivasha and Lake Elementaita.",
          "Proceed to Lake Nakuru National Park and arrive in time for lunch. In the afternoon, head out for a game drive through the park.",
          "Lake Nakuru is surrounded by wooded and bushy savannah landscapes and supports a diverse range of wildlife. The park is particularly known for its rhinos, buffaloes, antelopes, flamingos, and numerous bird species."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Lion Hill Game Lodge or Similar"
      },
      {
        dayTitle: "DAY 4: LAKE NAKURU – NAIROBI",
        description: [
          "Begin the morning with an early game drive in Lake Nakuru National Park, giving you another opportunity to explore the park and spot wildlife in the cooler morning hours.",
          "Return to the lodge for breakfast before checking out and departing Lake Nakuru for Nairobi.",
          "Continue with your journey back to the city, arriving in Nairobi in the afternoon, where your safari comes to an end.",
          "END OF RIFT VALLEY SAVANNAH SAFARI"
        ]
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary",
      "Full-board accommodation during the safari",
      "Private safari transportation",
      "Game drives in a customized safari Land Cruiser",
      "Park entrance fees for all reserves included in the itinerary",
      "Services of a professional English-speaking safari driver-guide",
      "Applicable government taxes"
    ],
    exclusions: [
      "International flights",
      "Additional sightseeing or itinerary deviations",
      "Personal expenses such as laundry and telephone calls",
      "Tips for the driver-guide and porters",
      "Drinks and beverages during meals"
    ]
  },
  {
    id: "ke-3",
    country: "Kenya",
    title: "5 Days Wild Highlands to Mara",
    duration: "5 Days / 4 Nights",
    route: "Aberdares National Park • Lake Nakuru National Park • Masai Mara National Reserve",
    image: IMAGES.nakuru,
    summary: "Journey from misty forested tree lodges in the Aberdares across the Equator to Lake Nakuru and the golden plains of Masai Mara.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI – ABERDARE NATIONAL PARK",
        description: [
          "Your safari begins with a meet-and-greet at your hotel or the airport, where a Here We Go Journeys representative will brief you about the journey before you depart with your professional driver-guide.",
          "Travel north from Nairobi through the scenic Central Kenya highlands, passing through lush countryside and beautiful landscapes on your way to Aberdares National Park.",
          "Enjoy lunch at Aberdares Country Club before transferring at approximately 2:00 PM by a shared shuttle to your tree lodge, located within the forested surroundings of the national park.",
          "As evening sets in, settle into the lodge and enjoy wildlife viewing from the raised viewing area. The floodlit waterhole and salt lick attract a variety of animals, offering a unique opportunity to observe wildlife from the comfort of the lodge."
        ],
        mealPlan: "Full Board",
        accommodation: "The Ark Lodge or Similar"
      },
      {
        dayTitle: "DAY 2: ABERDARE – LAKE NAKURU NATIONAL PARK",
        description: [
          "After breakfast, transfer back to the base hotel and meet your safari guide before continuing towards Lake Nakuru.",
          "The journey takes you across the Equator and down into the floor of the Great Rift Valley, offering beautiful views of Kenya's changing landscapes along the way.",
          "Arrive at Lake Nakuru, check in and enjoy lunch before heading out for an afternoon game drive.",
          "Explore the park and its diverse ecosystem, with opportunities to spot wildlife such as buffaloes, white rhinos, waterbucks, lions, leopards, and Rothschild's giraffes. The lake and surrounding habitats also support a wide variety of birdlife."
        ],
        mealPlan: "Full Board",
        accommodation: "Flamingo Hill or Similar"
      },
      {
        dayTitle: "DAY 3: LAKE NAKURU – MASAI MARA NATIONAL RESERVE",
        description: [
          "Enjoy breakfast before checking out and departing for the world-renowned Masai Mara National Reserve.",
          "The journey takes you through the scenic landscapes of the Great Rift Valley and into Kenya's famous savannah.",
          "Upon arrival in the Masai Mara, check in at your lodge and enjoy lunch before setting out on your first afternoon game drive.",
          "Begin your exploration of the reserve as the afternoon light creates ideal conditions for wildlife viewing across the open plains."
        ],
        mealPlan: "Full Board",
        accommodation: "Basecamp Masai Mara or Similar"
      },
      {
        dayTitle: "DAY 4: FULL DAY IN MASAI MARA",
        description: [
          "Spend a full day discovering the Masai Mara through morning and afternoon game drives.",
          "The reserve is home to an extraordinary variety of wildlife, including lions, elephants, buffaloes, rhinos, leopards, giraffes, zebras, wildebeests, impalas, gazelles, hyenas, and topis, together with an impressive range of bird species.",
          "The Masai Mara forms part of the greater Mara–Serengeti ecosystem and is one of the key landscapes associated with the annual Great Migration. Between July and October, millions of wildebeests and zebras move through the ecosystem in search of fresh grazing, with predators closely following the herds.",
          "Enjoy the day exploring the reserve's diverse landscapes and experiencing Kenya's wildlife in its natural environment."
        ],
        mealPlan: "Full Board",
        accommodation: "Basecamp Masai Mara or Similar"
      },
      {
        dayTitle: "DAY 5: MASAI MARA – NAIROBI",
        description: [
          "After breakfast, check out and begin your journey back to Nairobi.",
          "An optional lunch can be arranged at a restaurant in the city.",
          "Upon arrival in Nairobi, you will be transferred to Jomo Kenyatta International Airport for your onward evening flight.",
          "END OF YOUR FORESTS TO SAVANNAH SAFARI"
        ]
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary",
      "Full-board accommodation during the safari",
      "Private safari transportation",
      "Game drives in a customized safari Land Cruiser",
      "Park entrance fees for all reserves included in the itinerary",
      "Services of a professional English-speaking safari driver-guide",
      "Applicable government taxes"
    ],
    exclusions: [
      "International flights",
      "Additional sightseeing or deviations from the agreed itinerary",
      "Optional activities and experiences",
      "Personal expenses such as laundry and telephone calls",
      "Tips for the driver-guide and porters",
      "Drinks and beverages during meals"
    ]
  },
  {
    id: "ke-4",
    country: "Kenya",
    title: "Kenya’s Wilderness Trail – 8 Days",
    duration: "8 Days / 7 Nights",
    route: "Nairobi • Amboseli National Park • Lake Nakuru National Park • Masai Mara National Reserve",
    image: IMAGES.amboseli,
    summary: "Explore Nairobi's cultural contrasts, Amboseli's elephant herds under Mount Kilimanjaro, Lake Nakuru, and the Masai Mara.",
    days: [
      {
        dayTitle: "DAY 1: ARRIVAL IN NAIROBI",
        description: [
          "Upon arrival at Jomo Kenyatta International Airport, complete your customs and immigration formalities before meeting our Here We Go Journeys representative. You will receive a safari briefing before being transferred to your hotel for check-in and relaxation ahead of your safari."
        ],
        mealPlan: "Bed & Breakfast",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 2: NAIROBI CITY TOUR",
        description: [
          "Enjoy a full day exploring Nairobi and discovering some of the city’s highlights. Experience the contrast between Kenya’s vibrant capital, its cultural heritage, and its modern city life before returning to your hotel."
        ],
        mealPlan: "Full Board",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 3: NAIROBI – AMBOSELI NATIONAL PARK",
        description: [
          "Depart Nairobi and travel south towards Amboseli National Park, renowned for its spectacular views of Mount Kilimanjaro and its large elephant herds. Upon arrival, continue with your safari experience and enjoy the park’s diverse landscapes and wildlife."
        ],
        mealPlan: "Full Board",
        accommodation: "Amboseli Sopa Lodge or Similar"
      },
      {
        dayTitle: "DAY 4: FULL DAY IN AMBOSELI NATIONAL PARK",
        description: [
          "Spend a full day exploring Amboseli with morning and afternoon game drives. Search for elephants, lions, buffaloes, giraffes, zebras, wildebeest and other wildlife against the dramatic backdrop of Mount Kilimanjaro."
        ],
        mealPlan: "Full Board",
        accommodation: "Amboseli Sopa Lodge or Similar"
      },
      {
        dayTitle: "DAY 5: AMBOSELI – LAKE NAKURU NATIONAL PARK",
        description: [
          "After breakfast, depart Amboseli and journey towards Lake Nakuru National Park. Enjoy the changing landscapes as you travel through Kenya before arriving at the Lake Nakuru area for your next safari experience."
        ],
        mealPlan: "Full Board",
        accommodation: "Lake Nakuru Sopa Lodge or Similar"
      },
      {
        dayTitle: "DAY 6: LAKE NAKURU – MASAI MARA NATIONAL RESERVE",
        description: [
          "After breakfast, depart for the world-famous Masai Mara National Reserve. Travel through the scenic Rift Valley and continue towards the Mara. Upon arrival, settle in, have lunch before beginning your wildlife experience in one of Africa’s most celebrated safari destinations."
        ],
        mealPlan: "Full Board",
        accommodation: "Masai Mara Lodge/Camp or Similar"
      },
      {
        dayTitle: "DAY 7: FULL DAY IN MASAI MARA",
        description: [
          "Enjoy a full day of game drives across the Masai Mara, exploring its expansive grasslands and rich wildlife. Look out for lions, elephants, buffaloes, leopards, rhinos, giraffes, zebras, wildebeest, gazelles and other wildlife.",
          "The Mara forms part of the greater Mara–Serengeti ecosystem and is especially famous for the Great Migration, which typically occurs between July and October."
        ],
        mealPlan: "Full Board",
        accommodation: "Masai Mara Lodge/Camp or Similar"
      },
      {
        dayTitle: "DAY 8: MASAI MARA – NAIROBI",
        description: [
          "After breakfast, depart the Masai Mara and travel back to Nairobi. Upon arrival, you will be transferred to the airport for your onward flight, marking the end of your Kenyan safari adventure."
        ]
      }
    ],
    inclusions: [
      "Airport transfers",
      "Full-board accommodation while on safari",
      "Bed and Breakfast accommodation in Nairobi",
      "Private safari transport",
      "Game drives in a customized safari Land Cruiser",
      "Park entrance fees to all quoted game reserves",
      "Services of a professional English-speaking safari driver-guide",
      "Applicable government taxes"
    ],
    exclusions: [
      "International and domestic flights unless specified",
      "Personal expenses",
      "Tips and gratuities",
      "Drinks and beverages",
      "Optional activities and experiences",
      "Any services not specifically mentioned under inclusions"
    ]
  },
  {
    id: "ke-5",
    country: "Kenya",
    title: "8 Days Kenya’s Golden Savannah",
    duration: "8 Days / 7 Nights",
    route: "Nairobi (Karen Tour) • Amboseli • Lake Nakuru • Masai Mara",
    image: IMAGES.amboseli,
    summary: "Includes Nairobi's Sheldrick Elephant Orphanage, Giraffe Centre & Karen Blixen Museum, followed by Amboseli, Lake Nakuru, and Masai Mara.",
    days: [
      {
        dayTitle: "DAY 1: ARRIVAL IN NAIROBI",
        description: [
          "Upon arrival at Jomo Kenyatta International Airport, complete your customs and immigration formalities before meeting our Here We Go Journeys representative. You will receive a safari briefing before being transferred to your hotel for check-in and relaxation ahead of your adventure."
        ],
        mealPlan: "Breakfast",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 2: NAIROBI CITY TOUR",
        description: [
          "After breakfast, depart your hotel at approximately 9:00 AM for a full-day Nairobi city experience.",
          "Begin with selected highlights around Nairobi’s city centre before proceeding to the Karen area. Visit the David Sheldrick Wildlife Trust, the Giraffe Centre, and the Karen Blixen Museum, offering a blend of wildlife, conservation, and cultural experiences.",
          "Lunch will be at your own arrangement, with options such as Makutano Restaurant or Galleria Mall. Later in the afternoon, return to your hotel."
        ],
        mealPlan: "Bed & Breakfast",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 3: NAIROBI – AMBOSELI NATIONAL PARK",
        description: [
          "After breakfast, depart Nairobi at approximately 7:30 AM and drive south towards Amboseli National Park.",
          "The Amboseli ecosystem is characterized by open savannah grasslands, seasonal wetlands, and marshes extending towards the Kenya–Tanzania border. The park is renowned for its large elephant herds and offers opportunities to encounter lions, cheetahs, zebras, wildebeest, and other wildlife.",
          "The area also offers opportunities to experience Maasai culture and enjoy spectacular views of Mount Kilimanjaro, which rises beyond the park.",
          "After lunch, relax before heading out for an afternoon game drive until sunset."
        ],
        mealPlan: "Full Board",
        accommodation: "Amboseli Serena Safari Lodge or Similar"
      },
      {
        dayTitle: "DAY 4: FULL DAY IN AMBOSELI NATIONAL PARK",
        description: [
          "Enjoy two game drives today, beginning with an early morning game drive when wildlife is particularly active, followed by an evening game drive.",
          "The remainder of the day is at leisure, with optional experiences available depending on your interests. These may include a Maasai village visit, tree planting, swimming, nature walks, or a massage."
        ],
        mealPlan: "Full Board",
        accommodation: "Amboseli Serena Safari Lodge or Similar"
      },
      {
        dayTitle: "DAY 5: AMBOSELI – LAKE NAKURU NATIONAL PARK",
        description: [
          "After breakfast, depart Amboseli and journey towards Lake Nakuru National Park, retracing your route towards Nairobi through the expansive Konza and Kapiti plains.",
          "Continue towards the Lake Naivasha area, where you may choose to enjoy either a picnic lunch or a hot lunch along the shores of the freshwater lake, before proceeding to Lake Nakuru.",
          "Arrive in time for an afternoon/evening game drive. Lake Nakuru National Park is known for its diverse ecosystem, comprising the lake, wooded areas, and surrounding bushland.",
          "The park supports a wide variety of wildlife, including white rhinos, lions, buffaloes, and numerous bird species. Flamingos and other water birds are among the park’s notable attractions."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Lion Hill Lodge or Similar"
      },
      {
        dayTitle: "DAY 6: LAKE NAKURU – MASAI MARA NATIONAL RESERVE",
        description: [
          "After an early breakfast, depart Lake Nakuru and head towards the legendary Masai Mara National Reserve.",
          "Travel through the scenic Rift Valley and across the expansive Kedong and Suswa plains, with a stop in the Maasai town of Narok before continuing towards the Mara.",
          "Arrive in time for lunch followed by an afternoon game drive.",
          "The Masai Mara is one of Kenya’s most renowned wildlife destinations, famous for its exceptional concentration of wildlife, including the Big Five and a wide variety of plains game.",
          "The reserve is also part of the annual Great Migration, when vast herds of wildebeest, zebras, and gazelles move between the Serengeti and Masai Mara, typically between July and October."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Mara Camp or Similar"
      },
      {
        dayTitle: "DAY 7: FULL DAY IN MASAI MARA",
        description: [
          "Spend a full day exploring the Masai Mara, with the choice of morning and evening game drives or a full-day game-viewing experience, depending on wildlife movements and weather conditions.",
          "Continue exploring the reserve’s diverse landscapes while searching for its abundant wildlife.",
          "Optional experiences may include an early morning hot-air balloon safari over the Mara plains or time to relax and enjoy the facilities at your lodge or camp."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Mara Camp or Similar"
      },
      {
        dayTitle: "DAY 8: MASAI MARA – NAIROBI",
        description: [
          "After breakfast, depart the Masai Mara and begin your journey back to Nairobi.",
          "Enjoy additional game viewing opportunities as you travel through the Mara plains and across the Great Rift Valley. Continue to Nairobi, arriving in the early afternoon.",
          "Your Kenya Classic Savannah Safari comes to an end upon arrival in Nairobi."
        ]
      }
    ],
    inclusions: [
      "Airport transfers",
      "Full-board accommodation while on safari",
      "Bed and Breakfast accommodation in Nairobi",
      "Private safari transport",
      "Game drives in a customized safari Land Cruiser",
      "Park entrance fees to all quoted game reserves",
      "Services of a professional English-speaking safari driver-guide",
      "Applicable government taxes"
    ],
    exclusions: [
      "International and domestic flights unless specified",
      "Personal expenses",
      "Tips and gratuities",
      "Drinks and beverages",
      "Optional activities and experiences",
      "Any services not specifically mentioned under inclusions"
    ]
  },
  {
    id: "ke-6",
    country: "Kenya",
    title: "10 Days Kenya Savannah Highlights",
    duration: "10 Days / 9 Nights",
    route: "Nairobi • Samburu • Ol Pejeta • Lake Nakuru • Masai Mara",
    image: IMAGES.samburu,
    summary: "Discover the Samburu Special Five, Ol Pejeta's rhino & chimpanzee sanctuaries, Lake Nakuru, and two full days in the Masai Mara.",
    days: [
      {
        dayTitle: "DAY 1: ARRIVAL IN NAIROBI",
        description: [
          "Upon arrival at Jomo Kenyatta International Airport (JKIA), you will be met by a Here We Go Journeys representative for introductions and a safari briefing. You will then be transferred to your hotel for check-in and an overnight stay."
        ],
        mealPlan: "Bed & Breakfast",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 2: NAIROBI CITY TOUR",
        description: [
          "After breakfast, depart your hotel at approximately 9:00 AM for a tour of Nairobi.",
          "The day will focus on the Karen area, where you will visit the David Sheldrick Wildlife Trust, the Giraffe Centre, and the Karen Blixen Museum. These experiences offer an introduction to Nairobi’s wildlife conservation, heritage, and cultural history.",
          "Lunch will be at your own arrangement at one of the many restaurants in the Karen area. Later in the afternoon, return to your hotel."
        ],
        mealPlan: "Bed & Breakfast",
        accommodation: "Radisson Blu Hotel or Similar"
      },
      {
        dayTitle: "DAY 3: NAIROBI – SAMBURU NATIONAL RESERVE",
        description: [
          "After an early breakfast, depart Nairobi at approximately 7:00 AM and travel north through the lush Kikuyu farmlands, passing coffee, wheat, horticultural, and other agricultural plantations.",
          "Cross the Equator before continuing through the cool central highlands and descending into the wildlife-rich northern savannah.",
          "Arrive at Samburu National Reserve in time for lunch followed by an afternoon game drive. The reserve is renowned for its unique northern wildlife species, including Grevy’s zebra, Somali ostrich, reticulated giraffe, gerenuk, and Beisa oryx, commonly known as the Samburu Special Five."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Samburu Camp or Similar"
      },
      {
        dayTitle: "DAY 4: FULL DAY IN SAMBURU",
        description: [
          "Spend a full day exploring Samburu National Reserve with morning and afternoon game drives.",
          "Continue searching for the reserve’s distinctive wildlife while enjoying the dramatic landscapes of northern Kenya.",
          "During the warmer part of the day, you may choose to visit local communities living around the reserve or relax by the swimming pool at your camp."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Samburu Camp or Similar"
      },
      {
        dayTitle: "DAY 5: SAMBURU – MOUNT KENYA – OL PEJETA CONSERVANCY",
        description: [
          "Depart Samburu and travel back towards the central Kenya highlands, enjoying scenic views of the countryside and Mount Kenya along the way.",
          "Arrive at Ol Pejeta Conservancy in time for a hot lunch at Sweetwaters Serena Camp.",
          "Ol Pejeta is renowned for its rhino conservation efforts and is home to one of East Africa’s largest black rhino sanctuaries. The conservancy also provides a sanctuary for chimpanzees and supports a diverse population of predators and other wildlife.",
          "In the afternoon, enjoy a game drive followed by a visit to the Chimpanzee Sanctuary."
        ],
        mealPlan: "Full Board",
        accommodation: "Sweetwaters Serena Camp or Similar"
      },
      {
        dayTitle: "DAY 6: OL PEJETA – LAKE NAKURU NATIONAL PARK",
        description: [
          "After breakfast, drive southwest across the Equator, with a brief stop at Thompson Falls, before descending into the Great Rift Valley towards Lake Nakuru National Park.",
          "Upon arrival, check in and enjoy lunch before heading out for an afternoon game drive at approximately 4:00 PM.",
          "Lake Nakuru is a renowned wetland ecosystem and an important habitat for both water and terrestrial bird species. The park is also a significant rhino sanctuary, supporting both black and white rhinos, alongside buffaloes, zebras, Rothschild’s giraffes, antelopes, and big cats.",
          "The area is also known for its rich birdlife, with hundreds of species recorded within the ecosystem."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Lion Hill Lodge or Similar"
      },
      {
        dayTitle: "DAY 7: LAKE NAKURU – MASAI MARA NATIONAL RESERVE",
        description: [
          "After an early breakfast, depart Lake Nakuru at approximately 7:30 AM and travel towards the legendary Masai Mara National Reserve.",
          "Drive through Maasai country with a stop in the town of Narok for refueling and a short break before continuing towards the Mara.",
          "Arrive in time for lunch followed by an afternoon game drive.",
          "The Masai Mara is famous for its exceptional concentration of wildlife, including the Big Five and a wide variety of plains game. The Mara River runs through the greater Mara–Serengeti ecosystem and plays an important role in supporting the region’s wildlife.",
          "The reserve is also renowned for the annual movement of wildebeest, zebras, and gazelles between the Serengeti in Tanzania and the Masai Mara in Kenya."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or Similar"
      },
      {
        dayTitle: "DAY 8: FULL DAY IN MASAI MARA",
        description: [
          "Spend your first full day exploring the Masai Mara National Reserve.",
          "Depending on wildlife movements and weather conditions, enjoy either morning and evening game drives or a full-day game-viewing experience.",
          "You may also choose to enhance your safari with optional experiences such as an early morning hot-air balloon safari over the Mara plains or a visit to a nearby traditional Maasai village."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or Similar"
      },
      {
        dayTitle: "DAY 9: FULL DAY IN MASAI MARA",
        description: [
          "Enjoy another full day in the Masai Mara with further opportunities to explore the reserve and encounter its diverse wildlife.",
          "Choose between morning and evening game drives or spend the day on an extended game-viewing experience, depending on the day’s wildlife movements and your preferred safari pace."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or Similar"
      },
      {
        dayTitle: "DAY 10: MASAI MARA – NAIROBI",
        description: [
          "After breakfast, depart the Masai Mara and enjoy additional game viewing opportunities as you travel through the Loita Plains and across the Great Rift Valley.",
          "Continue to Nairobi, arriving in the early afternoon. Lunch will be at your own arrangement in Nairobi before your transfer to Jomo Kenyatta International Airport for your evening homebound flight.",
          "This marks the end of your Kenya Savannah Highlights Safari."
        ]
      }
    ],
    inclusions: [
      "Airport transfers",
      "Full board accommodation (B, L, D) while on safari",
      "Bed and Breakfast in City Hotel",
      "PRIVATE transport",
      "Game drives on a safari customized Land Cruiser",
      "Park entrance fees to all quoted Game Reserves",
      "Services of a professional English speaking safari driver guide",
      "Applicable Government taxes"
    ],
    exclusions: [
      "International flights",
      "Additional sightseeing or deviation from the itinerary",
      "Items of a personal nature such as; laundry, phone calls",
      "Tip for driver guides and porters",
      "Drinks/beverages during meals"
    ]
  },
  {
    id: "ke-7",
    country: "Kenya",
    title: "6 Days Mara & Lamu Signature Escape",
    duration: "6 Days / 5 Nights",
    route: "Nairobi • Masai Mara • Lamu Island (UNESCO Old Town & Dhow Cruise)",
    image: IMAGES.lamu,
    summary: "Pair Big Five savannah game drives in the Masai Mara with Swahili coastal charm, UNESCO Lamu Old Town, and sunset dhow sailing.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI – MASAI MARA",
        description: [
          "Depart Nairobi at approximately 7:00 AM and begin your journey towards the Masai Mara. Along the way, make a stop at the Great Rift Valley Viewpoint to enjoy scenic views of the surrounding landscape and Mount Longonot. Continue to the Masai Mara and check in at the camp, followed by lunch. In the afternoon, head out for a game drive, exploring the reserve and its wildlife before returning to camp for dinner and an overnight stay."
        ],
        mealPlan: "Full Board",
        accommodation: "Mara Ntulele Camp"
      },
      {
        dayTitle: "DAY 2: FULL DAY IN MASAI MARA NATIONAL RESERVE",
        description: [
          "After breakfast, step out for a full-day game drive across the Masai Mara National Reserve. Explore the expansive savannah plains and look out for the reserve’s diverse wildlife. A picnic lunch will be served at the Mara River, allowing you to enjoy the surroundings during your safari. Continue with game viewing before returning to the camp in the evening for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Mara Ntulele Camp"
      },
      {
        dayTitle: "DAY 3: MASAI MARA – NAIROBI – LAMU",
        description: [
          "After breakfast, check out of the camp and depart the Masai Mara for Nairobi. Upon arrival, you will be transferred to Nairobi SGR terminal for your journey to Mombasa. Transfer from SGR Mombasa terminal to Lamu. Enjoy dinner and settle in for your overnight stay."
        ],
        mealPlan: "Half Board",
        accommodation: "The Majlis Resort"
      },
      {
        dayTitle: "DAY 4: LAMU ISLAND EXPERIENCE",
        description: [
          "After breakfast at approximately 8:00 AM, transfer by boat to Lamu Island. Enjoy a guided tour of Lamu Old Town, a UNESCO World Heritage Site, discovering its historic streets, architecture, and cultural heritage. You will have time for shopping at your own pleasure before proceeding to a local restaurant where you can purchase lunch at your own cost.",
          "Later, transfer back to Shela and enjoy some time to relax. In the evening, set out for a sunset dhow cruise, taking in the coastal scenery as the sun sets over the water. Return to the resort for dinner and overnight."
        ],
        mealPlan: "Half Board",
        accommodation: "The Majlis Resort"
      },
      {
        dayTitle: "DAY 5: LAMU ISLAND LEISURE DAY",
        description: [
          "Start the day with a sunrise beach walk towards the dunes, followed by breakfast at the resort. The remainder of the morning is at leisure. You may choose to arrange a massage or enjoy henna application at the house, both at your own cost.",
          "Take a lunch break before spending the afternoon at leisure. You can enjoy swimming, the coastal scenery, or evening drinks at your own cost. Later, return to the resort for dinner and overnight."
        ],
        mealPlan: "Half Board",
        accommodation: "The Majlis Resort"
      },
      {
        dayTitle: "DAY 6: LAMU – NAIROBI",
        description: [
          "Enjoy breakfast at the resort before having some free time at your own leisure. Later, transfer to Manda Airport for your flight back to Nairobi, marking the end of your Masai Mara and Lamu Island escape."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "2 nights’ accommodation at Wild Nest Mara Camp",
      "3 nights’ accommodation at The Majlis Resort",
      "Full Board meals while in the Masai Mara",
      "Half Board meals while in Lamu",
      "Park fees",
      "Guided game drives",
      "Private transport in a safari Land Cruiser",
      "Services of an experienced English-speaking driver-guide",
      "Return flights between Nairobi and Lamu",
      "Return transfers in Lamu",
      "Guided tour of Lamu Old Town",
      "Sunset dhow cruise",
      "Drinking water while on safari"
    ],
    exclusions: [
      "Soft and alcoholic drinks",
      "Lunches in Lamu",
      "Mosquito repellent",
      "Tips and gratuities",
      "Cultural trips",
      "Any extras or services not specifically mentioned under inclusions"
    ]
  },
  {
    id: "ke-8",
    country: "Kenya",
    title: "5 Days Samburu & Ol Pejeta Signature Safari",
    duration: "5 Days / 4 Nights",
    route: "Nairobi • Samburu National Reserve • Ol Pejeta Conservancy",
    image: IMAGES.samburu,
    summary: "Explore Kenya's rugged northern frontier along the Ewaso Nyiro River and visit Ol Pejeta's renowned rhino & chimpanzee sanctuaries.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI – SAMBURU NATIONAL RESERVE",
        description: [
          "Depart from Nairobi CBD at approximately 6:00 AM and journey north towards Samburu, travelling around the scenic landscapes of Mount Kenya. Continue to Samburu Sopa Lodge, arriving in time for lunch.",
          "After check-in, enjoy a relaxed afternoon at the lodge. Take some time to unwind, enjoy a swim, and admire the sunset before dinner."
        ],
        mealPlan: "Full Board",
        accommodation: "Samburu Sopa Lodge"
      },
      {
        dayTitle: "DAY 2: FULL DAY IN SAMBURU NATIONAL RESERVE",
        description: [
          "After breakfast, head into Samburu National Reserve for a full day of game viewing. The wildlife experience is particularly rewarding along the Ewaso Nyiro River, where the surrounding landscape provides an important habitat for elephants, giraffes, zebras, lions, cheetahs, buffaloes, and oryx.",
          "Samburu is also renowned for its distinctive northern wildlife, including the reticulated giraffe, which is particularly associated with northern Kenya. Continue exploring the reserve before returning to the lodge in the evening for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Samburu Sopa Lodge"
      },
      {
        dayTitle: "DAY 3: SAMBURU – OL PEJETA CONSERVANCY",
        description: [
          "After breakfast, check out and depart Samburu for Ol Pejeta Conservancy, travelling through the scenic central Kenya highlands.",
          "Arrive at Maisha Sweetwaters Camp in time for lunch and check-in. In the afternoon, venture into the conservancy for a game drive, offering opportunities to experience its diverse wildlife and beautiful landscapes.",
          "Return to the camp in the evening for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Maisha Sweetwaters Camp"
      },
      {
        dayTitle: "DAY 4: FULL DAY IN OL PEJETA CONSERVANCY",
        description: [
          "After breakfast, enjoy a half-day game drive in Ol Pejeta Conservancy, with the timing and route guided by your professional driver-guide and the day’s wildlife conditions.",
          "During your visit, you will have the opportunity to see the grave site of Sudan, the last known male northern white rhino, as well as visit the Chimpanzee Sanctuary.",
          "Later, return to the camp for lunch and spend the afternoon at leisure. You may relax at the camp, enjoy a swim, or take a nature walk."
        ],
        mealPlan: "Full Board",
        accommodation: "Maisha Sweetwaters Camp"
      },
      {
        dayTitle: "DAY 5: OL PEJETA – NAIROBI",
        description: [
          "After breakfast, check out and depart Ol Pejeta Conservancy for Nairobi. Enjoy the journey through the scenic central Kenya countryside, arriving in Nairobi at approximately 2:00 PM, marking the end of your Samburu and Ol Pejeta safari experience."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "4 nights’ accommodation as specified in the itinerary",
      "Park fees",
      "Private transport in a safari Land Cruiser",
      "Game drives in Samburu National Reserve",
      "Game drives in Ol Pejeta Conservancy",
      "Full Board meals throughout the safari",
      "Services of a professional safari driver-guide",
      "Drinking water while on safari"
    ],
    exclusions: [
      "Tips and gratuities",
      "Drinks and beverages",
      "Personal expenses",
      "Any services or activities not specifically mentioned under inclusions"
    ]
  },
  {
    id: "ke-9",
    country: "Kenya",
    title: "5 Days The Ultimate Tsavo Safari",
    duration: "5 Days / 4 Nights",
    route: "Nairobi • Tsavo East National Park • Tsavo West National Park",
    image: IMAGES.tsavo,
    summary: "Witness Tsavo East's famous red-dusted elephants, Yatta Plateau, Lugard Falls, and Tsavo West's volcanic hills & crystal-clear Mzima Springs.",
    days: [
      {
        dayTitle: "Day 1: Nairobi – Tsavo East National Park",
        description: [
          "Depart from Nairobi at 6:00 AM and travel along Mombasa Road towards Tsavo East National Park. Arrive in time for lunch, followed by check-in at the lodge.",
          "In the afternoon, enjoy a guided game drive through the park, exploring its vast savannah landscapes and looking out for elephants, giraffes, zebras, and other wildlife."
        ],
        accommodation: "Voi Wildlife Lodge (Dinner and overnight)"
      },
      {
        dayTitle: "Day 2: Explore Tsavo East National Park",
        description: [
          "After breakfast, embark on a full-day game drive with packed lunch across Tsavo East National Park. The park is renowned for its large herds of red-dusted elephants, as well as opportunities to spot lions, leopards, cheetahs, buffaloes, and various antelope species.",
          "Explore notable attractions, including the Yatta Plateau, Lugard Falls, and the Galana River, while enjoying the park's dramatic landscapes and diverse wildlife."
        ],
        mealPlan: "Breakfast, lunch, and dinner",
        accommodation: "Voi Wildlife Lodge"
      },
      {
        dayTitle: "Day 3: Tsavo East – Tsavo West National Park",
        description: [
          "Enjoy breakfast at the lodge, with opportunities to observe wildlife around the property. After breakfast, depart for Tsavo West National Park, enjoying a game drive along the way.",
          "Upon entering Tsavo West, continue with a game drive through its diverse terrain, characterised by volcanic hills, open plains, and rugged landscapes. Arrive at the lodge for lunch, followed by an afternoon game drive to explore more of the park's wildlife and scenery."
        ],
        accommodation: "Kilaguni Serena Safari Lodge (Dinner and overnight)"
      },
      {
        dayTitle: "Day 4: Explore Tsavo West National Park",
        description: [
          "After breakfast, head out for a morning game drive in Tsavo West National Park, searching for elephants, giraffes, zebras, and other wildlife.",
          "Visit Mzima Springs, a natural oasis fed by underground water from the Chyulu Hills. Enjoy the scenic surroundings and look out for hippos, crocodiles, and aquatic life where visible.",
          "Return to the lodge for lunch and spend the afternoon relaxing while enjoying the surrounding wilderness."
        ],
        accommodation: "Kilaguni Serena Safari Lodge (Dinner and overnight)"
      },
      {
        dayTitle: "Day 5: Tsavo West – Nairobi",
        description: [
          "After breakfast, check out and depart for Nairobi. Enjoy the scenic drive back to the city, arriving in the late afternoon, marking the end of your safari."
        ]
      }
    ],
    inclusions: [
      "Transport in a 4x4 Land Cruiser.",
      "Tsavo East and Tsavo West National Park entry fees.",
      "Two nights' accommodation at Voi Wildlife Lodge.",
      "Two nights' accommodation at Kilaguni Serena Safari Lodge.",
      "Full-board meals: breakfast, lunch, and dinner.",
      "Guided game drives as outlined in the itinerary.",
      "Services of an experienced, English-speaking driver-guide.",
      "Drinking water during the safari.",
      "Pick-up and drop-off in Nairobi."
    ],
    exclusions: [
      "Soft drinks and alcoholic beverages.",
      "Mosquito repellent and personal travel essentials.",
      "Tips and gratuities.",
      "Optional cultural visits and excursions.",
      "Public holiday and Christmas supplements, where applicable.",
      "Personal expenses and any services not specifically mentioned under inclusions."
    ]
  },
  {
    id: "ke-10",
    country: "Kenya",
    title: "7 Days of Untamed Beauty of Amboseli & Tsavo Explorer",
    duration: "7 Days / 6 Nights",
    route: "Nairobi • Amboseli • Tsavo West • Tsavo East",
    image: IMAGES.amboseli,
    summary: "A grand southern Kenya circuit linking Mount Kilimanjaro views in Amboseli with Mzima Springs in Tsavo West and Mudanda Rock in Tsavo East.",
    days: [
      {
        dayTitle: "Day 1: Nairobi to Amboseli National Park",
        description: [
          "Depart early from Nairobi and travel along Mombasa Road towards Amboseli National Park. Arrive in time for lunch and check in at the camp.",
          "In the afternoon, enjoy a guided game drive across the park's scenic plains, with opportunities to spot elephants, giraffes, zebras, and other wildlife against the magnificent backdrop of Mount Kilimanjaro."
        ],
        accommodation: "Sungura Safari Camp (Dinner and overnight)"
      },
      {
        dayTitle: "Day 2: Explore Amboseli National Park",
        description: [
          "After breakfast, embark on a full-day wildlife safari in Amboseli National Park. Explore its diverse habitats and observe the park's famous large herds of elephants, alongside opportunities to spot buffaloes, cheetahs, gazelles, and other wildlife.",
          "Return to the camp in the afternoon for a refreshing swim and some leisure time, enjoying the peaceful surroundings."
        ],
        mealPlan: "Breakfast, lunch, and dinner",
        accommodation: "Sungura Safari Camp"
      },
      {
        dayTitle: "Day 3: Amboseli – Tsavo West National Park",
        description: [
          "Enjoy breakfast with views of the magnificent Mount Kilimanjaro, weather permitting, before departing for Tsavo West National Park.",
          "Upon arrival, proceed with an en-route game drive through the park's rugged landscapes, volcanic formations, and scenic wilderness. Arrive at Ngulia Safari Lodge in time for lunch.",
          "In the afternoon, head out for a game drive to explore the park's diverse wildlife and natural attractions."
        ],
        accommodation: "Ngulia Safari Lodge (Dinner and overnight)"
      },
      {
        dayTitle: "Day 4: Explore Tsavo West National Park",
        description: [
          "After breakfast, step out for a morning game drive through Tsavo West National Park, searching for elephants, giraffes, zebras, and other wildlife.",
          "Visit Mzima Springs, a natural oasis renowned for its crystal-clear waters, hippos, and crocodiles. Enjoy the tranquil surroundings and observe the aquatic ecosystem from designated viewing areas.",
          "Return to the lodge for lunch and spend the afternoon relaxing while enjoying the surrounding wilderness."
        ],
        accommodation: "Ngulia Safari Lodge (Dinner and overnight)"
      },
      {
        dayTitle: "Day 5: Tsavo West – Tsavo East National Park",
        description: [
          "After breakfast, depart for Tsavo East National Park, enjoying the scenic journey through Kenya's expansive wilderness. Arrive in time for lunch and check in at Voi Safari Lodge.",
          "In the afternoon, embark on a game drive across Tsavo East's vast savannah plains, renowned for their red-dusted elephants, diverse wildlife, and striking landscapes.",
          "Return to the lodge for dinner and overnight."
        ],
        mealPlan: "Breakfast, lunch, and dinner",
        accommodation: "Voi Safari Lodge"
      },
      {
        dayTitle: "Day 6: Explore Tsavo East National Park",
        description: [
          "After an early breakfast, head out to explore Tsavo East National Park, including a visit to Mudanda Rock. This prominent rock formation acts as a natural water catchment, attracting elephants, buffaloes, and other wildlife, particularly during the dry season.",
          "Enjoy a picnic lunch in a designated area, followed by further wildlife viewing. Keep an eye out for elephants, buffaloes, baboons, velvet monkeys, and, with some luck, leopards.",
          "Continue with an afternoon game drive before returning to the lodge."
        ],
        mealPlan: "Full board — breakfast, lunch, and dinner",
        accommodation: "Voi Safari Lodge"
      },
      {
        dayTitle: "Day 7: Tsavo East – Nairobi",
        description: [
          "After breakfast, check out of the lodge by 10:00 AM and depart for Nairobi. Enjoy the scenic drive back to the city, arriving later in the day and marking the end of your Amboseli and Tsavo safari adventure."
        ]
      }
    ],
    inclusions: [
      "Transport in a 4x4 Land Cruiser.",
      "National park entry fees for Amboseli, Tsavo West, and Tsavo East.",
      "Two nights' accommodation at Sungura Safari Camp.",
      "Two nights' accommodation at Ngulia Safari Lodge.",
      "Two nights' accommodation at Voi Safari Lodge.",
      "Full-board meals: breakfast, lunch, and dinner as outlined in the itinerary.",
      "Guided game drives as specified in the itinerary.",
      "Services of an experienced, English-speaking driver-guide.",
      "Drinking water during the safari.",
      "Pick-up and drop-off in Nairobi."
    ],
    exclusions: [
      "Soft drinks and alcoholic beverages.",
      "Mosquito repellent and personal travel essentials.",
      "Tips and gratuities.",
      "Optional cultural visits and excursions.",
      "Public holiday and Christmas supplements, where applicable.",
      "Personal expenses and any services not specifically mentioned under inclusions."
    ]
  },
  {
    id: "ke-11",
    country: "Kenya",
    title: "The Ultimate Kenya Savannah Safari – 10 Days",
    duration: "10 Days / 9 Nights",
    route: "Nairobi • Samburu • Ol Pejeta • Thomson's Falls • Lake Nakuru • Maasai Mara",
    image: IMAGES.mara,
    summary: "Comprehensive 10-day Kenya expedition featuring Karen wildlife sanctuaries, Samburu Special Five, Ol Pejeta chimps & rhinos, Thomson's Falls, Lake Nakuru, and Maasai Mara.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Nairobi, Kenya",
        description: [
          "Upon arrival at Jomo Kenyatta International Airport (JKIA), you will be warmly welcomed by a representative from Here We Go Journeys for an introduction and safari briefing. You will then be transferred to your hotel for check-in and relaxation after your journey."
        ],
        mealPlan: "Bed and Breakfast",
        accommodation: "Radisson Blu Hotel Nairobi Upper Hill or similar"
      },
      {
        dayTitle: "Day 2: Nairobi City Tour",
        description: [
          "After breakfast, depart the hotel at 9:30 AM for a guided excursion exploring Nairobi's attractions, with a focus on the Karen neighborhood.",
          "Visit the David Sheldrick Wildlife Trust, renowned for its elephant conservation and orphan rehabilitation efforts, followed by the Giraffe Centre, where you can learn about endangered Rothschild's giraffes. Continue to the Karen Blixen Museum to discover the history and heritage of the celebrated Danish author and her connection to Kenya.",
          "Lunch will be at your own expense at one of the restaurants in the Karen area. In the late afternoon, return to the hotel for relaxation."
        ],
        mealPlan: "Bed and Breakfast",
        accommodation: "Radisson Blu Hotel Nairobi Upper Hill or similar"
      },
      {
        dayTitle: "Day 3: Nairobi – Samburu National Reserve",
        description: [
          "After an early breakfast, depart Nairobi at 7:00 AM and travel north through Kenya's picturesque central highlands, passing lush farmlands, coffee plantations, and other agricultural landscapes. Cross the Equator before descending into the arid northern frontier, characterized by rugged terrain and expansive savannahs.",
          "Arrive at Samburu National Reserve in time for lunch, followed by an afternoon game drive. Explore this remarkable wildlife destination, home to the renowned Samburu Special Five: Grevy's zebra, Somali ostrich, reticulated giraffe, gerenuk, and Beisa oryx. You may also encounter elephants, lions, leopards, and other wildlife."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Samburu Camp or similar"
      },
      {
        dayTitle: "Day 4: Full-Day Samburu National Reserve Safari",
        description: [
          "Spend the day exploring Samburu National Reserve with morning and afternoon game drives, offering excellent opportunities to observe the region's distinctive wildlife and spectacular landscapes.",
          "Look out for the Samburu Special Five, alongside elephants, big cats, and numerous bird species. During the heat of the day, you may choose to relax at the camp and enjoy its swimming pool or, subject to availability and additional arrangements, visit a local community to learn about Samburu culture and traditions."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Samburu Camp or similar"
      },
      {
        dayTitle: "Day 5: Samburu – Ol Pejeta Conservancy via Mount Kenya",
        description: [
          "After breakfast, depart Samburu and travel south towards the scenic central highlands, enjoying views of Mount Kenya and the surrounding countryside along the way.",
          "Arrive at Sweetwaters Serena Camp in time for lunch. In the afternoon, embark on a game drive in Ol Pejeta Conservancy, a renowned wildlife conservation destination known for its black rhino conservation programme and the Sweetwaters Chimpanzee Sanctuary.",
          "Explore the conservancy's diverse habitats, with opportunities to spot elephants, lions, rhinos, and other wildlife. Visit the chimpanzee sanctuary to learn about the rescued chimpanzees and ongoing conservation efforts."
        ],
        mealPlan: "Full Board",
        accommodation: "Sweetwaters Serena Camp or similar"
      },
      {
        dayTitle: "Day 6: Ol Pejeta – Lake Nakuru National Park",
        description: [
          "After breakfast, depart for Lake Nakuru National Park, travelling southwest across the Equator and through Kenya's scenic landscapes. En route, stop at the spectacular Thomson's Falls in Nyahururu to admire the cascading waters and surrounding scenery.",
          "Continue down into the Great Rift Valley and proceed to Lake Nakuru National Park. Arrive at the lodge for check-in and lunch before heading out for an afternoon game drive.",
          "Lake Nakuru is a renowned wildlife sanctuary, particularly celebrated for its black and white rhino populations and diverse birdlife. The park also supports Rothschild's giraffes, buffaloes, zebras, various antelope species, and predators, including lions and leopards."
        ],
        mealPlan: "Full Board",
        accommodation: "Sarova Lion Hill Lodge or similar"
      },
      {
        dayTitle: "Day 7: Lake Nakuru – Maasai Mara National Reserve",
        description: [
          "After an early breakfast, depart at 7:30 AM for Maasai Mara National Reserve, travelling through the scenic Great Rift Valley and traditional Maasai lands. Make a brief stop in Narok town for refreshments and a comfort break before continuing to the reserve.",
          "Arrive in time for lunch and check-in, followed by an afternoon game drive across the Mara's expansive grasslands.",
          "The reserve is renowned for its remarkable concentration of wildlife, including the Big Five: lions, elephants, buffaloes, leopards, and rhinos. It also supports large populations of zebras, gazelles, wildebeest, and other plains game. The Mara River forms part of the greater Mara–Serengeti ecosystem and is a key feature of the annual wildebeest migration, when millions of wildebeest and other herbivores move between Tanzania and Kenya."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or similar"
      },
      {
        dayTitle: "Day 8: Full-Day Maasai Mara Safari",
        description: [
          "After breakfast, set out for a full day of wildlife exploration in Maasai Mara National Reserve. Enjoy extensive game drives across the rolling grasslands, riverine forests, and open savannah, accompanied by your experienced driver-guide.",
          "Search for lions, elephants, buffaloes, leopards, and other wildlife, while observing the reserve's rich diversity of herbivores and bird species. Depending on the season, you may also witness the spectacular wildebeest migration, including dramatic river crossings when conditions permit.",
          "A picnic lunch may be enjoyed in the reserve, subject to the safari arrangements, allowing you to maximize your wildlife-viewing experience before continuing with the afternoon game drive.",
          "Return to camp in the evening."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or similar"
      },
      {
        dayTitle: "Day 9: Explore Maasai Mara National Reserve",
        description: [
          "Enjoy another day dedicated to discovering the remarkable wildlife and natural beauty of Maasai Mara National Reserve, with morning and afternoon game drives.",
          "Explore different sections of the reserve in search of wildlife encounters and photographic opportunities. Observe the behavior of predators and grazing animals while enjoying the changing scenery of this iconic African wilderness.",
          "The day also offers further opportunities to appreciate the Mara's rich birdlife and, depending on the season and wildlife movements, the dramatic scenes associated with the Great Migration.",
          "Return to camp after the day's activities for dinner and relaxation."
        ],
        mealPlan: "Full Board",
        accommodation: "Ashnil Mara Camp or similar"
      },
      {
        dayTitle: "Day 10: Maasai Mara – Nairobi Departure",
        description: [
          "After breakfast, check out and depart Maasai Mara for Nairobi. Enjoy the scenic drive through the Loita Plains and across the Great Rift Valley, with opportunities for en-route wildlife viewing where conditions and the route permit.",
          "Arrive in Nairobi in the early afternoon. Lunch will be at your own expense. You will then be transferred to Jomo Kenyatta International Airport for your onward evening flight, marking the end of your Kenyan safari adventure."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Airport transfers upon arrival and departure.",
      "Bed and Breakfast accommodation at the city hotel.",
      "Full-board accommodation while on safari, including breakfast, lunch, and dinner.",
      "Private transportation throughout the safari in a customised 4x4 safari Land Cruiser.",
      "All scheduled game drives as outlined in the itinerary.",
      "Park and conservancy entrance fees as specified in the itinerary.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes and levies."
    ],
    exclusions: [
      "International flights to and from Kenya.",
      "Additional sightseeing excursions and activities not specified in the itinerary.",
      "Personal expenses, including laundry, souvenirs, and other personal purchases.",
      "Tips and gratuities for the driver-guide, hotel staff, and other service providers.",
      "Drinks and beverages, including soft drinks, alcoholic beverages, and other drinks not included in the meal plan."
    ]
  },
  {
    id: "ke-12",
    country: "Kenya",
    title: "4 Days Malindi Coastal Escape",
    duration: "4 Days / 3 Nights",
    route: "Nairobi • SGR Train • Mambrui Sand Dunes • Marafa Hell’s Kitchen • Yacht Party",
    image: IMAGES.malindi,
    summary: "An action-packed coastal getaway featuring SGR rail travel, Mambrui quad biking, Marafa Hell's Kitchen canyon sunset, and an Indian Ocean yacht party.",
    days: [
      {
        dayTitle: "DAY 1: NAIROBI TO MALINDI – SGR JOURNEY",
        description: [
          "1:30 PM – 2:00 PM: Arrival at Nairobi SGR Terminus — Arrive at the Nairobi Terminus in good time for ticket verification, security checks and boarding. Have your ticket and identification ready.",
          "3:00 PM – 8:30 PM: SGR Journey to Mombasa — Board the afternoon SGR train and enjoy the journey from Nairobi to Mombasa. The expected arrival time is approximately 8:30 PM, subject to the confirmed timetable.",
          "8:30 PM – 11:30 PM: Private Transfer to Karibuni Villa — Upon arrival at Mombasa Terminus, meet your driver and transfer by road to Karibuni Villa in Mambrui, near Malindi. Allow approximately 2–3 hours for the drive, depending on traffic and road conditions.",
          "11:30 PM onwards: Check-in and Rest — Check in, settle into your accommodation and rest after the journey."
        ],
        accommodation: "Karibuni Villa, Mambrui"
      },
      {
        dayTitle: "DAY 2: QUAD BIKING AT MAMBRUI SAND DUNES & MARAFA HELL’S KITCHEN",
        description: [
          "7:30 AM – 8:30 AM: Breakfast and Preparation — Enjoy breakfast, apply sunscreen and prepare for the day’s outdoor adventures.",
          "8:30 AM – 9:00 AM: Transfer to Mambrui Sand Dunes — Travel to the nearby sand dunes, where you will receive instructions from the activity operator.",
          "9:00 AM – 11:00 AM: Quad Biking Adventure — Experience quad biking across the Mambrui landscape. Enjoy the sandy terrain, scenic views and photo opportunities. The actual riding duration and permitted route will depend on the operator and the package booked.",
          "11:00 AM – 12:00 PM: Photos and Leisure — Enjoy time for photographs and take in the coastal scenery before returning towards the villa.",
          "12:00 PM – 1:00 PM: Lunch — Take a lunch break. Lunch arrangements should be confirmed in advance or made independently.",
          "1:00 PM – 2:00 PM: Transfer to Marafa Hell’s Kitchen — Depart for Marafa, a striking landscape known for its eroded sandstone formations and colourful rock layers.",
          "2:00 PM – 5:30 PM: Explore Marafa Hell’s Kitchen — Walk through the viewpoint areas, admire the dramatic landscape and take photographs. Late afternoon offers attractive lighting for pictures. Your visit may extend towards sunset depending on the season, local conditions and your return-transfer arrangements.",
          "5:30 PM – 7:00 PM: Return to Karibuni Villa — Travel back to Mambrui and relax after a full day of adventure.",
          "7:00 PM onwards: Dinner and Leisure — Enjoy dinner and spend the evening at your accommodation."
        ],
        accommodation: "Karibuni Villa, Mambrui"
      },
      {
        dayTitle: "DAY 3: YACHT PARTY & COASTAL EXPERIENCE",
        description: [
          "8:00 AM – 9:00 AM: Breakfast — Enjoy breakfast at the villa and prepare for the day’s coastal experience.",
          "9:00 AM – 10:30 AM: Transfer to the Confirmed Yacht Departure Point — Travel to the designated yacht boarding location in Malindi or Watamu, depending on the yacht operator and booking.",
          "10:30 AM – 11:00 AM: Arrival and Boarding — Meet the yacht crew, complete the check-in process and receive the required safety briefing. Boarding time may change according to the operator’s schedule.",
          "11:00 AM – 3:00 PM: Yacht Party Experience — Enjoy your yacht party with music, ocean views, socialising and time on the water. Food, drinks, swimming stops, entertainment and other services depend on the specific yacht package selected; confirm these before booking.",
          "3:00 PM – 4:00 PM: Return to Shore — Disembark and meet your transfer driver.",
          "4:00 PM – 5:30 PM: Return to Karibuni Villa — Travel back to Mambrui and relax at the accommodation.",
          "5:30 PM onwards: Free Time and Dinner — Enjoy the evening at your own pace, with time to relax, take photographs or enjoy the villa facilities."
        ],
        accommodation: "Karibuni Villa, Mambrui"
      },
      {
        dayTitle: "DAY 4: MALINDI TO NAIROBI – RETURN SGR",
        description: [
          "7:00 AM – 8:00 AM: Breakfast and Packing — Have breakfast, pack your belongings and prepare for checkout.",
          "8:00 AM – 8:30 AM: Check-out — Complete checkout and ensure you have all your personal belongings.",
          "8:30 AM – 11:30 AM: Private Transfer to Mombasa SGR Terminus — Depart early for Mombasa to allow sufficient time for the road journey and any traffic delays. The transfer duration may vary, so the driver should confirm the departure time in advance.",
          "11:30 AM – 2:00 PM: Arrival and Boarding Preparation — Arrive at the terminus, confirm your train details and allow time for security checks and boarding. Lunch can be arranged independently.",
          "3:00 PM – Approximately 8:18 PM: SGR Journey to Nairobi — Board the afternoon SGR service from Mombasa to Nairobi. The expected arrival time is approximately 8:18 PM, subject to the confirmed timetable.",
          "8:18 PM onwards: Arrival in Nairobi — Arrive at Nairobi Terminus, collect your belongings and conclude the trip."
        ]
      }
    ],
    inclusions: [
      "Return SGR tickets: Nairobi–Mombasa–Nairobi, subject to confirmed booking.",
      "Three nights’ accommodation at Karibuni Villa, Mambrui.",
      "Transfers within Nairobi to and from the SGR station.",
      "Private road transfers between Mombasa SGR Terminus and Karibuni Villa.",
      "Transfers to and from the listed activities.",
      "Quad biking experience at Mambrui Sand Dunes, according to the confirmed package.",
      "Visit to Marafa Hell’s Kitchen.",
      "Yacht party experience according to the selected yacht package.",
      "Applicable activity entry fees where specifically included in the confirmed quotation.",
      "Driver and vehicle costs for the agreed transfers."
    ],
    exclusions: [
      "Meals and drinks unless included in the confirmed accommodation or activity package.",
      "Personal expenses, shopping and tips.",
      "Optional activities not listed in the confirmed package.",
      "Extra yacht services not included in the selected package.",
      "Additional quad biking time or upgrades beyond the agreed package.",
      "Travel insurance and personal medical expenses.",
      "Transfers within Nairobi to and from the SGR station.",
      "Any accommodation or transport required due to missed trains, delays or changes to the itinerary.",
      "Any fees or services not expressly listed under inclusions."
    ]
  },

  // ---------------- TANZANIA PACKAGES (7) ----------------
  {
    id: "tz-1",
    country: "Tanzania",
    title: "10-Days Tanzania Wildlife & Zanzibar Beach Escape",
    duration: "10 Days / 9 Nights",
    route: "Arusha • Tarangire • Ngorongoro Crater • Serengeti • Zanzibar",
    price: "From US$4600",
    image: IMAGES.serengeti,
    summary: "The ultimate bush-and-beach combination: Tarangire baobabs, Ngorongoro Crater, Central Serengeti big cats, plus a domestic flight to Zanzibar.",
    days: [
      {
        dayTitle: "Day 1: Arrival at Kilimanjaro International Airport – Arusha",
        description: [
          "Upon arrival at Kilimanjaro International Airport, you will be warmly welcomed by a representative from the safari team and transferred to your hotel in Arusha. Upon arrival, check in and enjoy a safari briefing covering the itinerary and essential travel arrangements. The remainder of the day is at leisure."
        ],
        mealPlan: "Bed and Breakfast",
        accommodation: "Arusha Serena Hotel or similar"
      },
      {
        dayTitle: "Day 2: Arusha – Tarangire National Park",
        description: [
          "After breakfast, depart for Tarangire National Park, renowned for its magnificent baobab trees, expansive savannahs, and impressive elephant herds. Covering approximately 2,850 square kilometres, the park is home to diverse wildlife, including wildebeest, zebras, giraffes, and various predators.",
          "Tarangire is also a remarkable birding destination, with more than 550 recorded bird species. During the dry season, wildlife congregates around the Tarangire River, creating excellent game-viewing opportunities.",
          "Arrive in time for lunch, followed by an afternoon game drive through the park before proceeding to camp for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Tarangire Tortilis Camp or similar"
      },
      {
        dayTitle: "Day 3: Full-Day Tarangire National Park Safari",
        description: [
          "Spend the day exploring Tarangire National Park with morning and afternoon game drives across its diverse landscapes. Search for the park's famous elephant herds, alongside giraffes, zebras, wildebeest, buffaloes, and other wildlife.",
          "Enjoy opportunities for wildlife photography while discovering the park's distinctive vegetation, ancient baobab trees, and rich birdlife. Between game drives, return to camp for meals and relaxation, according to the day's arrangements."
        ],
        mealPlan: "Full Board",
        accommodation: "Tarangire Tortilis Camp or similar"
      },
      {
        dayTitle: "Day 4: Tarangire – Ngorongoro Conservation Area",
        description: [
          "After breakfast, depart for the Ngorongoro Conservation Area for an unforgettable wildlife excursion into the Ngorongoro Crater. Descend to the crater floor with a packed picnic lunch and explore its remarkable ecosystem during a game drive.",
          "The crater is renowned for its exceptional concentration of wildlife, offering opportunities to spot lions, elephants, buffaloes, spotted hyenas, jackals, and, with some luck, the endangered black rhinoceros. Its grasslands, wetlands, and soda lakes also support an impressive variety of birdlife.",
          "After the day's wildlife exploration, ascend from the crater and proceed to your accommodation for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Ngorongoro Tortilis Camp or similar"
      },
      {
        dayTitle: "Day 5: Ngorongoro – Serengeti National Park (Central Serengeti)",
        description: [
          "After an early breakfast, depart for Serengeti National Park, travelling through the scenic landscapes of northern Tanzania. En route, stop at Olduvai Gorge to explore this renowned archaeological site, associated with important discoveries in the study of human evolution. A visit to the museum can provide further insight into the region's prehistoric heritage, subject to opening arrangements.",
          "Continue towards Central Serengeti, particularly the Seronera area, which is known for its year-round wildlife populations and excellent opportunities for spotting big cats.",
          "Arrive in time for lunch, followed by an afternoon game drive across the park's expansive plains in search of lions, leopards, cheetahs, elephants, and other wildlife."
        ],
        mealPlan: "Full Board",
        accommodation: "Serengeti Tortilis Camp or similar"
      },
      {
        dayTitle: "Day 6: Full-Day Central Serengeti Safari",
        description: [
          "Enjoy a full day of wildlife exploration in Central Serengeti, with morning and afternoon game drives across the region's vast savannahs and riverine habitats.",
          "The Seronera area is renowned for its resident predators, including lions, leopards, and cheetahs, as well as large populations of zebras, wildebeest, gazelles, and other plains game.",
          "Depending on the season and wildlife movements, you may also encounter herds associated with the Great Wildebeest Migration, one of Africa's most spectacular natural events.",
          "Return to camp after the day's activities for dinner and relaxation."
        ],
        mealPlan: "Full Board",
        accommodation: "Serengeti Tortilis Camp or similar"
      },
      {
        dayTitle: "Day 7: Serengeti National Park – Zanzibar Island",
        description: [
          "After breakfast, transfer to Seronera Airstrip for your scheduled flight to Zanzibar, departing at approximately 11:00 AM, subject to confirmation.",
          "Upon arrival at Zanzibar Airport, you will be met by a representative and transferred to your beach resort. Check in and spend the remainder of the day relaxing, enjoying the coastal atmosphere, or taking in the resort's facilities."
        ],
        mealPlan: "Full Board",
        accommodation: "Zanzibar Melia Hotel (Melia Terrace Room) or similar"
      },
      {
        dayTitle: "Day 8: Zanzibar – Stone Town Cultural Tour",
        description: [
          "After breakfast, depart for a guided excursion to Stone Town, a historic trading centre recognised as a UNESCO World Heritage Site.",
          "Explore its fascinating streets, historic buildings, carved wooden doors, bustling markets, and architectural influences reflecting Arab, Swahili, Indian, and European heritage. Discover Zanzibar's rich cultural history and learn about the island's trading past, traditions, and distinctive way of life.",
          "After the tour, return to your beach resort for relaxation and leisure time."
        ],
        mealPlan: "Full Board",
        accommodation: "Zanzibar Melia Hotel (Melia Terrace Room) or similar"
      },
      {
        dayTitle: "Day 9: Zanzibar – Leisure and Beach Experience",
        description: [
          "Enjoy a leisurely breakfast at the resort before spending the day at your own pace. Relax on Zanzibar's beautiful beaches, enjoy the resort's facilities, or simply unwind amid the island's tropical surroundings.",
          "Optional excursions and water-based activities may be arranged at an additional cost, subject to availability and your preferences.",
          "Return to the resort for dinner and overnight."
        ],
        mealPlan: "Full Board",
        accommodation: "Zanzibar Melia Hotel (Melia Terrace Room) or similar"
      },
      {
        dayTitle: "Day 10: Zanzibar – Departure",
        description: [
          "Enjoy breakfast at the resort and spend the remaining time at leisure, depending on your flight schedule and checkout arrangements.",
          "Later, you will be transferred to Zanzibar Airport for your onward flight, marking the end of your Tanzania wildlife and Zanzibar beach holiday."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Cost Per Person Sharing Room: From US$4600",
      "Airport transfers upon arrival and departure.",
      "Bed and Breakfast accommodation at the Arusha hotel.",
      "Full-board accommodation while on safari and in Zanzibar, including breakfast, lunch, and dinner.",
      "Private transportation throughout the safari in a customised 4x4 safari Land Cruiser.",
      "Scheduled game drives as outlined in the itinerary.",
      "Domestic flight from Serengeti to Zanzibar.",
      "One guided Zanzibar tour, including the Stone Town excursion.",
      "Park and conservation area entrance fees for all included safari destinations.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes and levies."
    ],
    exclusions: [
      "International flights to and from Tanzania.",
      "Additional sightseeing excursions and activities not specified in the itinerary.",
      "Personal expenses, including laundry, souvenirs, and other personal purchases.",
      "Tips and gratuities for driver-guides, hotel staff, and other service providers.",
      "Drinks and beverages, including soft drinks, alcoholic beverages, and other drinks not included in the meal plan.",
      "Any services or expenses not specifically listed under inclusions."
    ]
  },
  {
    id: "tz-2",
    country: "Tanzania",
    title: "5-Days Serengeti Grandeur Safari",
    duration: "5 Days / 4 Nights",
    route: "Arusha Coffee Lodge • Four Seasons Safari Lodge Serengeti",
    image: IMAGES.serengeti,
    summary: "Fly-in ultra-luxury Serengeti safari staying at Four Seasons Safari Lodge with infinity pool savannah views and a wildlife waterhole.",
    days: [
      {
        dayTitle: "Day 1: Arrival at Kilimanjaro International Airport – Arusha",
        description: [
          "Upon arrival at Kilimanjaro International Airport, you will be warmly welcomed by a representative and transferred to Arusha Coffee Lodge. Upon arrival, check in and enjoy a pre-safari briefing covering your itinerary and travel arrangements. The remainder of the day is at leisure."
        ],
        mealPlan: "Bed and Breakfast",
        accommodation: "Arusha Coffee Lodge or similar"
      },
      {
        dayTitle: "Day 2: Arusha – Serengeti National Park",
        description: [
          "After breakfast at the hotel, you will be transferred to Arusha Airport for your scheduled morning flight to Serengeti National Park.",
          "Upon arrival at the airstrip, you will be met by your safari guide and transferred to Four Seasons Safari Lodge Serengeti, situated in the wildlife-rich Seronera region. Enjoy lunch at the lodge before embarking on an afternoon game drive across the seemingly endless Serengeti plains.",
          "Explore the park's diverse habitats in search of its remarkable wildlife, including elephants, lions, leopards, buffaloes, and other plains game. Return to the lodge in the evening for dinner and relaxation.",
          "Additional lodge benefits: The package includes selected beverages, well spirits, local beers, complimentary internet access, and a USD 50 laundry credit per room per night, as specified in the original package offer. Confirm these benefits with the lodge before booking."
        ],
        mealPlan: "Full Board",
        accommodation: "Four Seasons Safari Lodge Serengeti (Savannah Room)"
      },
      {
        dayTitle: "Day 3: Explore Serengeti National Park",
        description: [
          "Begin your day with a wildlife safari in Serengeti National Park, with the option of morning and afternoon game drives or an extended full-day excursion, depending on your preferences and the arrangements made with your guide.",
          "The Serengeti is celebrated for its extraordinary wildlife diversity, including the Big Five, Masai giraffes, spotted hyenas, cheetahs, hippos, and numerous antelope species. Bird enthusiasts may also spot vultures, marabou storks, and other bird species, while more elusive wildlife, such as the serval cat, may occasionally be seen.",
          "Return to the lodge to enjoy its exceptional facilities and the tranquillity of the African wilderness.",
          "Optional experience: Enhance your safari with an early-morning hot-air balloon excursion, offering panoramic views of the Serengeti plains and the opportunity to observe wildlife from above. This activity is available at an additional cost and is subject to availability and weather conditions."
        ],
        mealPlan: "Full Board",
        accommodation: "Four Seasons Safari Lodge Serengeti (Savannah Room)"
      },
      {
        dayTitle: "Day 4: Full-Day Serengeti Safari & Luxury Lodge Experience",
        description: [
          "Spend another day discovering the magnificent landscapes and abundant wildlife of Serengeti National Park. Enjoy morning and afternoon game drives, exploring different areas of the park in search of memorable wildlife encounters and photographic opportunities.",
          "Depending on the season and wildlife movements, you may witness large herds of wildebeest and zebras associated with the Great Migration, alongside the park's resident predators and other fascinating species.",
          "Between activities, enjoy the luxury of Four Seasons Safari Lodge Serengeti. The lodge features an infinity pool overlooking the savannah and a wildlife waterhole that attracts animals throughout the day, providing excellent opportunities for wildlife observation from the lodge.",
          "Return to your room for relaxation before dinner."
        ],
        mealPlan: "Full Board",
        accommodation: "Four Seasons Safari Lodge Serengeti (Savannah Room)"
      },
      {
        dayTitle: "Day 5: Serengeti National Park – Arusha – Departure",
        description: [
          "After breakfast at the lodge, check out and enjoy en-route game viewing as you transfer to Seronera Airstrip for your scheduled morning flight to Arusha.",
          "Upon arrival, you will be met by a representative and transferred for lunch, followed by a transfer to Kilimanjaro International Airport for your onward evening or night flight.",
          "Your Serengeti Savannah Explorer Deluxe Safari concludes with unforgettable memories of Tanzania's spectacular wildlife and luxurious wilderness experience."
        ],
        mealPlan: "Breakfast and lunch"
      }
    ],
    inclusions: [
      "Airport transfers upon arrival and departure.",
      "Bed and Breakfast accommodation in Arusha.",
      "Full-board accommodation while on safari, including breakfast, lunch, and dinner.",
      "Scheduled domestic flights between Arusha and Serengeti, as outlined in the itinerary.",
      "Private safari transportation and game drives in a customised 4x4 Land Cruiser, where applicable.",
      "Park entrance fees for the included national parks and reserves.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes and levies.",
      "Selected lodge benefits as specified in the confirmed package, including eligible beverages, complimentary internet, and the stated laundry credit."
    ],
    exclusions: [
      "International flights to and from Tanzania.",
      "Optional hot-air balloon safari.",
      "Additional sightseeing excursions or deviations from the itinerary.",
      "Personal expenses, including laundry beyond the included allowance, telephone calls, and other personal purchases.",
      "Tips and gratuities for driver-guides, porters, and other service providers.",
      "Drinks and beverages not covered by the confirmed lodge package.",
      "Any services or expenses not specifically listed under inclusions."
    ]
  },
  {
    id: "tz-3",
    country: "Tanzania",
    title: "Tanzania Wildlife Discovery Safari – 4 Days / 3 Nights",
    duration: "4 Days / 3 Nights",
    route: "Arusha • Ngorongoro Crater • Serengeti • Lake Manyara",
    image: IMAGES.ngorongoro,
    summary: "Experience Tanzania's northern circuit icons in four action-packed days: Ngorongoro Crater floor, Serengeti savannah, and Lake Manyara's tree-climbing lions.",
    days: [
      {
        dayTitle: "Day 1: Arusha – Ngorongoro Conservation Area",
        description: [
          "After meeting and greeting at your hotel in Arusha, depart for the Ngorongoro Conservation Area. Enjoy the scenic journey through Tanzania’s beautiful landscapes as you head towards this remarkable wildlife destination.",
          "Upon arrival, check in at Ngorongoro Serena Lodge or a similar property. Enjoy dinner and settle in for an overnight stay."
        ],
        mealPlan: "Dinner",
        accommodation: "Ngorongoro Serena Lodge or similar"
      },
      {
        dayTitle: "Day 2: Ngorongoro Crater – Serengeti National Park",
        description: [
          "After an early breakfast, check out and descend into the spectacular Ngorongoro Crater for a half-day game drive. Explore this wildlife-rich natural wonder, home to a variety of animals, including elephants, lions, buffaloes and other iconic African wildlife.",
          "Enjoy your packed lunch before proceeding to Serengeti National Park, renowned for its expansive savannahs and exceptional wildlife viewing opportunities.",
          "Upon arrival, check in at your lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, packed lunch and dinner",
        accommodation: "Lodge in Serengeti National Park"
      },
      {
        dayTitle: "Day 3: Serengeti National Park – Lake Manyara National Park",
        description: [
          "After breakfast, depart for Lake Manyara National Park, travelling through the scenic Ngorongoro Highlands. Enjoy the changing landscapes along the way as you journey towards one of Tanzania’s distinctive wildlife destinations.",
          "Lake Manyara is known for its diverse ecosystems, birdlife and tree-climbing lions. Upon arrival, proceed to your lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Lodge near Lake Manyara National Park"
      },
      {
        dayTitle: "Day 4: Lake Manyara – Arusha – Departure",
        description: [
          "After breakfast, drive back to Arusha, enjoying the scenery along the way. An optional lunch can be arranged in Arusha at your own expense.",
          "Depending on your onward travel arrangements, you will be transferred to Kilimanjaro International Airport for your departure flight or to the Namanga border."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary.",
      "Full-board accommodation while on safari, including breakfast, lunch and dinner.",
      "Bed and breakfast at the city hotel, where applicable.",
      "Private safari transportation.",
      "Game drives in a customised safari Land Cruiser.",
      "Park and conservation area entrance fees for the quoted destinations.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes."
    ],
    exclusions: [
      "International flights.",
      "Additional sightseeing or deviations from the itinerary.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for the driver-guide and porters.",
      "Drinks and beverages during meals."
    ]
  },
  {
    id: "tz-4",
    country: "Tanzania",
    title: "3-Days Tanzania Crater & Savannah Escape",
    duration: "3 Days / 2 Nights",
    route: "Arusha • Tarangire • Lake Manyara • Ngorongoro Crater",
    image: IMAGES.tarangire,
    summary: "A compact Northern Tanzania safari exploring Tarangire's ancient baobabs, Lake Manyara's groundwater forests, and the Ngorongoro caldera.",
    days: [
      {
        dayTitle: "Day 1: Arusha – Tarangire National Park",
        description: [
          "After breakfast, depart for Tarangire National Park, renowned for its majestic baobab trees, scenic landscapes and large elephant herds. Enjoy a scenic drive into the park, where you may encounter elephants, wildebeests, zebras, giraffes and a variety of colourful bird species.",
          "Arrive at your lodge in time for lunch and some relaxation. Later in the afternoon, head out for a game drive to explore the park’s diverse wildlife and beautiful savannah scenery before returning to your lodge at sunset."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Tarangire Sopa Lodge or similar"
      },
      {
        dayTitle: "Day 2: Tarangire National Park – Lake Manyara National Park – Ngorongoro Highlands",
        description: [
          "After breakfast, depart for Lake Manyara National Park, a beautiful wildlife destination featuring groundwater forests, open floodplains and acacia woodlands.",
          "Enjoy a game drive through the park, with opportunities to spot buffaloes, zebras, giraffes, wildebeests and elephants. Keep an eye out for the park’s famous tree-climbing lions and its rich variety of birdlife.",
          "After your visit, continue towards the Ngorongoro Highlands, enjoying the scenic landscapes along the way. Arrive at your lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Tloma Lodge or similar"
      },
      {
        dayTitle: "Day 3: Ngorongoro Crater – Arusha",
        description: [
          "After breakfast, depart for the spectacular Ngorongoro Crater for an unforgettable game drive. Descend into this ancient volcanic caldera, renowned for its remarkable scenery and high concentration of wildlife.",
          "Explore its diverse habitats, including grasslands, swamps, forests and lakes, which support a wide range of animals. Look out for lions, elephants, buffaloes, zebras, wildebeests, gazelles and, with some luck, the endangered black rhino, alongside numerous bird species.",
          "After your game drive, ascend to the crater rim and proceed to Arusha, where you will be dropped off at your hotel.",
          "End of Tanzania Crater & Savannah Escape"
        ],
        mealPlan: "Breakfast and lunch"
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary.",
      "Full-board accommodation during the safari, including breakfast, lunch and dinner.",
      "Bed and breakfast accommodation at a city hotel, where applicable.",
      "Private safari transportation.",
      "Game drives in a customised safari Land Cruiser.",
      "Park entrance fees for all game reserves and national parks included in the itinerary.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes."
    ],
    exclusions: [
      "International flights.",
      "Additional sightseeing or deviations from the agreed itinerary.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for the driver-guide and porters.",
      "Drinks and beverages during meals."
    ]
  },
  {
    id: "tz-5",
    country: "Tanzania",
    title: "3-Day Lake Eyasi Cultural Discovery",
    duration: "3 Days / 2 Nights",
    route: "Arusha • Mto wa Mbu • Lake Eyasi (Hadzabe & Datoga Communities)",
    image: IMAGES.eyasi,
    summary: "An authentic cultural immersion featuring a Mto wa Mbu tuk-tuk village tour and hunting/foraging experiences with the Hadzabe and Datoga people.",
    days: [
      {
        dayTitle: "Day 1: Arusha – Mto wa Mbu – Lake Eyasi",
        description: [
          "Begin your journey early in the morning, around 7:30–8:00 AM, with a pick-up by your professional safari driver-guide. Travel towards Lake Eyasi, a destination renowned for its rich cultural heritage and traditional communities.",
          "Along the way, stop at Mto wa Mbu village for an authentic local experience. Enjoy a traditional tuk-tuk ride through the village and savour a local lunch while discovering the area’s vibrant culture and everyday life.",
          "Afterwards, continue to Lake Eyasi, where you will check in at your accommodation, enjoy dinner and relax overnight.",
          "Included Experience: Traditional tuk-tuk ride and local lunch in Mto wa Mbu."
        ],
        mealPlan: "Breakfast, packed lunch and dinner",
        accommodation: "Lodge or camp at Lake Eyasi"
      },
      {
        dayTitle: "Day 2: Lake Eyasi – Hadzabe and Datoga Cultural Experience",
        description: [
          "Rise early for a unique cultural encounter with the Hadzabe community, one of East Africa’s remaining hunter-gatherer communities. Accompanied by a knowledgeable local guide, venture into the surrounding bush to learn about their traditional lifestyle and close relationship with nature.",
          "Discover traditional hunting and tracking techniques, fire-making skills and honey gathering practices. You may also learn about the Hadzabe’s distinctive click-based language and their seasonal movements in search of food and wildlife.",
          "Later, visit the Datoga community to gain insight into their cultural traditions, craftsmanship and way of life. This immersive experience offers an opportunity to appreciate the diverse heritage of the communities around Lake Eyasi.",
          "Return to your accommodation after the day’s activities.",
          "Included Experience: Cultural visits to the Hadzabe and Datoga communities."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Lodge or camp at Lake Eyasi"
      },
      {
        dayTitle: "Day 3: Lake Eyasi – Arusha – Departure",
        description: [
          "Enjoy breakfast at your accommodation before checking out and beginning the return journey to Arusha.",
          "Along the way, you may stop to browse and purchase traditional Makonde wood carvings, renowned for their intricate craftsmanship. Depending on your interests and available time, you may also visit Meserani Snake Park for an opportunity to learn about various snake species and other wildlife.",
          "Upon arrival in Arusha, you will be transferred to Arusha Airport (ARK), Kilimanjaro International Airport (JRO), or your hotel, depending on your onward travel arrangements.",
          "End of Lake Eyasi Cultural Immersion"
        ],
        mealPlan: "Breakfast and packed lunch"
      }
    ],
    inclusions: [
      "Accommodation and meals as specified in the itinerary.",
      "Hotel pick-up and drop-off within Arusha and the surrounding areas, as agreed.",
      "Applicable entrance fees for Lake Eyasi.",
      "Guided cultural visits to the Hadzabe and Datoga communities.",
      "Traditional tuk-tuk ride and local lunch in Mto wa Mbu.",
      "Safari briefing and debriefing.",
      "Complimentary drinking water in the safari vehicle during the tour.",
      "Applicable government taxes and levies.",
      "24/7 assistance from the local support team throughout the safari."
    ],
    exclusions: [
      "International flights and associated departure taxes.",
      "Domestic flights.",
      "Travel and medical insurance.",
      "Personal expenses, including souvenirs and additional drinks.",
      "Drinks and beverages unless specifically included.",
      "Laundry services.",
      "Professional photography services, unless specified in the package.",
      "Tips and gratuities."
    ]
  },
  {
    id: "tz-6",
    country: "Tanzania",
    title: "Tanzania Luxury Safari – 7 Days / 6 Nights",
    duration: "7 Days / 6 Nights",
    route: "Elewana Arusha Coffee Lodge • The Manor at Ngorongoro • Four Seasons Serengeti",
    image: IMAGES.ngorongoro,
    summary: "Stay in Tanzania's finest luxury properties including Elewana Arusha Coffee Lodge, The Manor at Ngorongoro, and Four Seasons Safari Lodge Serengeti.",
    days: [
      {
        dayTitle: "Day 1: Arrival at Kilimanjaro International Airport – Arusha",
        description: [
          "Arrive at Kilimanjaro International Airport on your scheduled afternoon flight, where you will be met by your representative for a warm welcome and private transfer to your hotel in Arusha.",
          "Settle into your accommodation and enjoy a relaxing evening after your journey."
        ],
        accommodation: "Elewana Arusha Coffee Lodge or similar"
      },
      {
        dayTitle: "Day 2: Arusha – Ngorongoro Conservation Area",
        description: [
          "After breakfast, depart Arusha and travel to the magnificent Ngorongoro Conservation Area, with an approximate driving time of three hours. Enjoy the scenic journey through Tanzania’s beautiful landscapes.",
          "Upon arrival, enjoy lunch at your lodge, followed by a leisurely afternoon. If you wish, you may arrange an optional horse-riding experience, subject to availability.",
          "Enjoy dinner and an overnight stay in the Ngorongoro Highlands."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "The Manor at Ngorongoro – Manor Luxury Cottage"
      },
      {
        dayTitle: "Day 3: Ngorongoro Crater – Wildlife Safari",
        description: [
          "After breakfast, depart with packed picnic lunches for an exciting game drive in the spectacular Ngorongoro Crater. Descend into this ancient volcanic caldera, renowned for its breathtaking scenery and exceptional concentration of wildlife.",
          "Explore its diverse habitats in search of lions, elephants, buffaloes, zebras, wildebeests and, with luck, the endangered black rhino. Enjoy your picnic lunch during the excursion before ascending to the crater rim and returning to your lodge.",
          "Spend the evening relaxing before dinner."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "The Manor at Ngorongoro – Manor Luxury Cottage"
      },
      {
        dayTitle: "Day 4: Ngorongoro – Serengeti National Park",
        description: [
          "After an early breakfast, transfer to Manyara Airstrip for your scheduled flight to Serengeti National Park. Upon arrival, meet your safari team and continue to your lodge.",
          "Enjoy lunch before heading out for an afternoon game drive across the Serengeti’s vast savannah plains. The park is celebrated for its abundant wildlife, spectacular landscapes and the annual Great Migration.",
          "Return to your lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Four Seasons Safari Lodge Serengeti – Savannah View Room"
      },
      {
        dayTitle: "Day 5: Full-Day Safari in Serengeti National Park",
        description: [
          "Spend the day discovering the remarkable wildlife of Serengeti National Park. Set out on game drives to explore different areas of the park, searching for lions, leopards, cheetahs, elephants, giraffes and other wildlife.",
          "Between excursions, enjoy the comfort and facilities of your luxury lodge, taking time to relax and appreciate the surrounding wilderness.",
          "Return to the lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Four Seasons Safari Lodge Serengeti – Savannah View Room"
      },
      {
        dayTitle: "Day 6: Serengeti National Park – Wildlife and Relaxation",
        description: [
          "Enjoy another memorable day in the Serengeti, with opportunities for further game drives and wildlife photography. Your safari guide will help you explore the park’s diverse habitats and look for wildlife encounters based on local conditions.",
          "You may also spend time relaxing at the lodge and enjoying its facilities between activities.",
          "Conclude the day with dinner and a final overnight stay in the Serengeti."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Four Seasons Safari Lodge Serengeti – Savannah View Room"
      },
      {
        dayTitle: "Day 7: Serengeti – Arusha – Departure",
        description: [
          "After breakfast, depart for Seronera Airstrip, enjoying an en-route game drive along the way, subject to your flight schedule. Board your scheduled flight to Arusha.",
          "Upon arrival, enjoy lunch in Arusha before your transfer to Kilimanjaro International Airport for your onward flight.",
          "End of Tanzania Luxury Safari"
        ],
        mealPlan: "Breakfast and lunch"
      }
    ],
    inclusions: [
      "One-way scheduled flight from Manyara Airstrip to Serengeti National Park.",
      "Scheduled flight from Seronera Airstrip to Arusha.",
      "Airport and airstrip transfers as specified in the itinerary.",
      "Accommodation as outlined in the itinerary.",
      "Full-board accommodation during the safari, including breakfast, lunch and dinner.",
      "Bed and breakfast at the city hotel, where applicable.",
      "Private safari transportation.",
      "Game drives in a customised safari Land Cruiser.",
      "Park and conservation area entrance fees for the destinations included in the itinerary.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Applicable government taxes."
    ],
    exclusions: [
      "International flights.",
      "Additional sightseeing or deviations from the agreed itinerary.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for driver-guides and porters.",
      "Drinks and beverages during meals, unless specified as included."
    ]
  },
  {
    id: "tz-7",
    country: "Tanzania",
    title: "3-Days Lake Natron Cultural Escape",
    duration: "3 Days / 2 Nights",
    route: "Arusha • Lake Natron • Ngare Sero Waterfalls • Ol Doinyo Lengai Views",
    image: IMAGES.natron,
    summary: "Explore Lake Natron's flamingo breeding grounds, hike the Ngare Sero River gorge waterfalls, and view Ol Doinyo Lengai, the Mountain of God.",
    days: [
      {
        dayTitle: "Day 1: Arusha – Mto wa Mbu – Lake Natron",
        description: [
          "Begin your adventure early in the morning, around 7:30–8:00 AM, with a pick-up by your professional safari driver-guide. Travel towards Lake Natron via Mto wa Mbu, entering the dramatic Great Rift Valley and passing through the Engaruka Basin into a rugged, semi-arid landscape.",
          "Along the way, admire the distinctive volcanic scenery, including Mount Kitumbene and Mount Gelai, with the impressive Ol Doinyo Lengai, also known as the “Mountain of God,” rising in the distance.",
          "Around midday, arrive at your campsite near the Engare Sero River. Take time to settle in and enjoy the natural surroundings. Depending on conditions and available time, you can also embark on a hike to the beautiful waterfalls tucked into the western escarpment of the Rift Valley.",
          "Return to camp to relax, enjoy dinner and spend the night beneath the African sky."
        ],
        mealPlan: "Breakfast, packed lunch and dinner",
        accommodation: "Campsite near Lake Natron"
      },
      {
        dayTitle: "Day 2: Lake Natron – Flamingo Viewing & Ngare Sero Waterfall Hike",
        description: [
          "After breakfast, explore Lake Natron, one of the world’s most alkaline lakes and an important breeding ground for lesser flamingos. Discover its striking landscapes, mineral-rich waters and remarkable birdlife, which create a unique contrast against the surrounding dry, volcanic terrain.",
          "In the afternoon, embark on a guided walk along the Ngare Sero River. Follow the stream through a scenic gorge towards its cascading waterfalls, where you can enjoy the refreshing atmosphere and, where conditions permit, take a dip in the natural pools.",
          "Keep an eye out for baboons and other wildlife that may inhabit the gorge. After the hike, return to camp for dinner and an overnight stay, enjoying the peaceful wilderness setting.",
          "Optional Activity: Climb Mount Ol Doinyo Lengai at an additional cost of US$108 per person when travelling with at least two participants, or US$145 for a solo climber, as quoted.",
          "What to bring: Lake Natron can be extremely hot, so carry sunscreen, a hat, protective clothing and plenty of drinking water. For the river hike, bring water shoes or footwear suitable for getting wet."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Campsite near Lake Natron"
      },
      {
        dayTitle: "Day 3: Lake Natron – Arusha – Departure",
        description: [
          "Enjoy breakfast at camp before checking out and beginning your return journey to Arusha.",
          "Along the way, you may stop to browse and purchase traditional Makonde wood carvings, celebrated for their detailed craftsmanship. If time permits and you are interested, you may also visit Meserani Snake Park to learn about snakes and other wildlife.",
          "Upon arrival in Arusha, you will be transferred to Arusha Airport or Kilimanjaro International Airport, or dropped off at your hotel, depending on your onward travel arrangements.",
          "End of Lake Natron Wilderness & Waterfall Adventure"
        ],
        mealPlan: "Breakfast and packed lunch"
      }
    ],
    inclusions: [
      "Accommodation and meals as specified in the itinerary.",
      "Hotel pick-up and drop-off within Arusha or nearby areas, as agreed.",
      "Applicable entrance and activity fees at Lake Natron.",
      "Guided walk to Lake Natron and hike to the Ngare Sero waterfalls, as specified.",
      "Applicable Lake Natron gate fees.",
      "Safari briefing and debriefing.",
      "Complimentary drinking water in the safari vehicle during the tour.",
      "Applicable government taxes and levies.",
      "24/7 assistance from the local support team throughout the safari."
    ],
    exclusions: [
      "International flights and associated departure taxes.",
      "Domestic flights.",
      "Travel and medical insurance.",
      "Personal expenses, including souvenirs and additional drinks.",
      "Drinks and beverages unless specifically included.",
      "Laundry services.",
      "Professional photography services, unless specified.",
      "Tips and gratuities.",
      "Mount Ol Doinyo Lengai climbing excursion, unless booked and paid for separately."
    ]
  },

  // ---------------- ZANZIBAR PACKAGES (2) ----------------
  {
    id: "znz-1",
    country: "Zanzibar",
    title: "7 Days Zanzibar Spice Island Escape",
    duration: "7 Days / 6 Nights",
    route: "Stone Town • Spice Farm • Prison Island • Nungwi / Kendwa Beach",
    image: IMAGES.zanzibar,
    overview: "Discover the enchanting island of Zanzibar with a perfect blend of history, culture, spice experiences and tropical beach relaxation. Explore the historic streets of Stone Town, discover Zanzibar’s famous spice farms, visit Prison Island and unwind along the island’s beautiful white-sand beaches.",
    summary: "Explore Stone Town, aromatic spice plantations, giant Aldabra tortoises on Prison Island, and four nights on Zanzibar's northern white-sand beaches.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Zanzibar – Stone Town",
        description: [
          "Upon arrival at Zanzibar International Airport, you will be warmly welcomed by your representative and transferred to your hotel in Stone Town.",
          "Check in at Tembo House Hotel & Apartments or Spice Tree by Turaco, subject to availability, and settle into your comfortable double room with a king-size bed.",
          "Spend the rest of the day relaxing or exploring the historic town at your own pace. In the evening, you may opt to visit the famous Forodhani Night Food Market, where you can discover Zanzibar’s vibrant street-food scene and sample local delicacies at your own expense."
        ],
        mealPlan: "Bed and Breakfast",
        accommodation: "Tembo House Hotel & Apartments or Spice Tree by Turaco"
      },
      {
        dayTitle: "Day 2: Spice Farm Tour & Prison Island Excursion",
        description: [
          "After breakfast, depart for a guided spice farm tour and discover why Zanzibar is famously known as the Spice Island. Explore the island’s aromatic plantations, where you can see, smell and sample a variety of spices, tropical fruits and other useful plants while learning about their traditional uses.",
          "Depending on the tour arrangement, visit historical sites such as Kidichi Persian Baths and the former Sultan’s palace at Kibweni.",
          "Later in the afternoon, transfer to the departure point and take a boat trip to Prison Island. Discover the island’s history, encounter its famous giant Aldabra tortoises and enjoy the scenic views of the Indian Ocean.",
          "Return to Stone Town in the evening, with an opportunity to explore the Forodhani area and enjoy local cuisine at your own expense before returning to your hotel."
        ],
        mealPlan: "Breakfast and lunch",
        accommodation: "Tembo House Hotel & Apartments or Spice Tree by Turaco"
      },
      {
        dayTitle: "Day 3: Stone Town – Nungwi or Kendwa Beach Resort",
        description: [
          "After breakfast, check out of your Stone Town hotel and transfer to the northern coast of Zanzibar.",
          "Arrive at your selected beach resort, Nungwi Dreams by Mantis or Kendwa Rocks Beach Resort & Spa, subject to availability. Check in and enjoy the rest of the day at leisure, soaking up the tropical atmosphere and relaxing along the beautiful white-sand beaches.",
          "In the evening, enjoy dinner at the resort."
        ],
        mealPlan: "Breakfast and dinner",
        accommodation: "Nungwi Dreams by Mantis or Kendwa Rocks Beach Resort & Spa"
      },
      {
        dayTitle: "Days 4–6: Tropical Beach Relaxation – Nungwi or Kendwa",
        description: [
          "Enjoy three relaxing days along Zanzibar’s stunning northern coastline. Spend your time swimming, sunbathing, enjoying the ocean views or unwinding at your beach resort.",
          "For travellers seeking adventure, optional activities can be arranged at an additional cost. These may include: Snorkelling and marine excursions; Safari Blue experience; Dolphin-watching excursions; Swahili cultural experiences; Other available water sports and island activities.",
          "Return to your resort after your chosen activities and enjoy dinner before another peaceful overnight stay."
        ],
        mealPlan: "Breakfast and dinner daily",
        accommodation: "Nungwi Dreams by Mantis or Kendwa Rocks Beach Resort & Spa"
      },
      {
        dayTitle: "Day 7: Zanzibar – Departure",
        description: [
          "After breakfast, check out of your beach resort and transfer to Stone Town for some final shopping, subject to your flight schedule.",
          "Browse local boutiques and souvenir shops around Gizenga Street for Zanzibar-inspired crafts, textiles, spices and other keepsakes.",
          "Afterwards, transfer to Zanzibar International Airport in time for your scheduled departure flight.",
          "End of Zanzibar Spice Island Escape"
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Six nights of accommodation: Stone Town hotel and beach resort.",
      "Bed and breakfast in Stone Town.",
      "Half-board accommodation at the beach resort, including breakfast and dinner.",
      "Airport pick-up and drop-off.",
      "All ground transfers specified in the itinerary.",
      "Guided spice farm tour.",
      "Prison Island boat excursion and visit.",
      "Lunch on Day 2, as specified.",
      "Applicable entrance fees for the included excursions, subject to confirmation."
    ],
    exclusions: [
      "International and domestic flights.",
      "Optional activities during the beach stay.",
      "Meals and drinks not specified in the itinerary.",
      "Personal expenses, including souvenirs and shopping.",
      "Travel insurance.",
      "Tips and gratuities.",
      "Any additional services not expressly listed under package inclusions"
    ]
  },
  {
    id: "znz-2",
    country: "Zanzibar",
    title: "8 Days Zanzibar Spice Island Honeymoon Escape",
    duration: "8 Days / 7 Nights",
    route: "Stone Town • Romantic Spice Tour • Sunset Dhow Cruise • Bluebay Beach Resort",
    image: IMAGES.zanzibarHoneymoon,
    overview: "Celebrate your love with a romantic Zanzibar getaway combining the charm of historic Stone Town, an immersive spice farm experience, a sunset dhow cruise and relaxing days on the island’s beautiful white-sand beaches. This honeymoon escape offers the perfect balance of cultural discovery, ocean views and quality time together.",
    summary: "Designed for couples: historic Stone Town, romantic spice tour, traditional sunset dhow cruise with music, and five nights at Bluebay Beach Resort & Spa.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Zanzibar – Stone Town",
        description: [
          "Upon arrival at Zanzibar International Airport, you will be welcomed by your representative and transferred to your hotel in Stone Town.",
          "Check in at Tembo House Hotel & Apartments or Dhow Palace Hotel & Spa, subject to availability. Settle into your room and enjoy some time to refresh after your journey.",
          "In the evening, you may opt to enjoy a romantic seafood dinner at a local restaurant. You can also visit the lively Forodhani Night Food Market to experience Zanzibar’s famous street-food culture."
        ],
        mealPlan: "Bed and breakfast",
        accommodation: "Tembo House Hotel & Apartments or Dhow Palace Hotel & Spa"
      },
      {
        dayTitle: "Day 2: Romantic Spice Farm Tour & Sunset Dhow Cruise",
        description: [
          "After breakfast, depart for a guided spice farm tour and discover why Zanzibar is celebrated as the Spice Island. Explore aromatic plantations featuring cloves, cinnamon, nutmeg, tropical fruits and other fascinating plants. Learn about their traditional uses while enjoying the sights, scents and flavours of Zanzibar’s agricultural heritage.",
          "Depending on the tour arrangements, you may also visit the historic Kidichi Persian Baths and the former Sultan’s palace at Kibweni.",
          "Return to your hotel to relax and freshen up before heading out in the late afternoon for a romantic sunset dhow cruise. Sail along the coast as the sun sets over the Indian Ocean, accompanied by traditional music and onboard snacks.",
          "After the cruise, you may enjoy the vibrant atmosphere around Forodhani Gardens before returning to your hotel."
        ],
        mealPlan: "Breakfast and dinner arrangements to be confirmed",
        accommodation: "Tembo House Hotel & Apartments or Dhow Palace Hotel & Spa"
      },
      {
        dayTitle: "Day 3: Stone Town – Beach Resort",
        description: [
          "After breakfast, check out of your Stone Town hotel and transfer to Bluebay Beach Resort & Spa, subject to availability.",
          "Upon arrival, check in and enjoy the beautiful coastal surroundings. Spend the afternoon relaxing by the beach, taking in the ocean views or enjoying the resort facilities.",
          "In the evening, savour dinner at the resort and settle in for a peaceful night by the sea."
        ],
        mealPlan: "Breakfast and dinner",
        accommodation: "Bluebay Beach Resort & Spa"
      },
      {
        dayTitle: "Days 4–7: Romantic Beach Escape – Zanzibar",
        description: [
          "Enjoy four days of relaxation at your beach resort, surrounded by Zanzibar’s beautiful white-sand beaches and turquoise waters.",
          "Spend your days swimming, sunbathing, enjoying leisurely walks along the shoreline or simply unwinding together in the tropical atmosphere.",
          "For couples seeking adventure, optional excursions and activities can be arranged at an additional cost, including: Snorkelling and marine excursions; Safari Blue experience; Dolphin-watching excursions; Swahili cultural tours; Other available water sports and island experiences.",
          "Return to your resort each evening for dinner and a relaxing overnight stay."
        ],
        mealPlan: "Breakfast and dinner daily",
        accommodation: "Bluebay Beach Resort & Spa"
      },
      {
        dayTitle: "Day 8: Zanzibar – Departure",
        description: [
          "After breakfast, check out of your beach resort and transfer to Stone Town for some final shopping, subject to your flight schedule.",
          "Explore the charming streets and browse the local shops around Gizenga Street for souvenirs, batik fabrics, spices and locally crafted keepsakes.",
          "After your shopping experience, transfer to Zanzibar International Airport in time for your scheduled departure flight.",
          "End of Zanzibar Spice Island Honeymoon Escape"
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Seven nights of accommodation: two nights in Stone Town and five nights at a beach resort.",
      "Bed and breakfast in Stone Town.",
      "Half-board accommodation at the beach resort, including breakfast and dinner.",
      "Airport pick-up and drop-off.",
      "All ground transfers specified in the itinerary.",
      "Guided spice farm tour.",
      "Sunset dhow cruise with traditional music and snacks, as described.",
      "Applicable entrance fees for included excursions, subject to confirmation."
    ],
    exclusions: [
      "International and domestic flights.",
      "Optional activities during the beach stay.",
      "Meals and drinks not specified in the package.",
      "Personal expenses, including souvenirs and shopping.",
      "Travel insurance.",
      "Tips and gratuities.",
      "Any services not expressly listed under package inclusions."
    ]
  },

  // ---------------- UGANDA PACKAGES (4) ----------------
  {
    id: "ug-1",
    country: "Uganda",
    title: "5-Days Murchison Falls Sport Fishing Adventure",
    duration: "5 Days / 4 Nights",
    route: "Entebbe • Lake Victoria • Victoria Nile • Murchison Falls National Park",
    image: IMAGES.murchison,
    summary: "Target prized Nile perch and Goliath tigerfish along the Victoria Nile, paired with game drives and sundowners at the top of Murchison Falls.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Entebbe – Lake Victoria",
        description: [
          "Arrive at Entebbe International Airport (EBB), where you will be met and transferred to Lake Victoria Serena Golf Resort & Spa.",
          "If you arrive on a morning flight and time permits, enjoy an optional sunset cruise on Lake Victoria, accompanied by a cheese platter and a soft drink. The remainder of the day is reserved for relaxation at the resort."
        ],
        mealPlan: "Breakfast, lunch and dinner, as specified",
        accommodation: "Lake Victoria Serena Golf Resort & Spa"
      },
      {
        dayTitle: "Day 2: Entebbe – Murchison Falls National Park",
        description: [
          "After breakfast, transfer by road to Entebbe International Airport for your scheduled domestic flight to Pakuba Airstrip in Murchison Falls National Park. The road transfer from the resort takes approximately 30 minutes, subject to traffic conditions.",
          "Your flight is scheduled to depart at 1:00 PM and arrive at 2:00 PM. Upon arrival, meet your professional safari guide and transfer to Paraa Safari Lodge.",
          "Enjoy lunch and spend the remainder of the afternoon relaxing at the lodge, preparing for the fishing and wildlife experiences ahead."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Paraa Safari Lodge"
      },
      {
        dayTitle: "Day 3: Full-Day Sport Fishing on the Victoria Nile",
        description: [
          "After an early breakfast, transfer to the nearby docking area, approximately five minutes away by road, to begin your full-day sport-fishing adventure.",
          "Board your boat at approximately 9:00 AM and spend the day fishing along the Victoria Nile, with the opportunity to target prized species such as Nile perch, Goliath tigerfish and tilapia, depending on local conditions and fishing success.",
          "Enjoy a picnic lunch accompanied by hot and cold drinks during your excursion. Fishing continues until approximately 5:00 PM, after which you will return to the lodge for a relaxing evening, dinner and overnight stay."
        ],
        mealPlan: "Breakfast, picnic lunch and dinner",
        accommodation: "Paraa Safari Lodge"
      },
      {
        dayTitle: "Day 4: Half-Day Sport Fishing, Game Drive & Murchison Falls Excursion",
        description: [
          "Begin the day with an early breakfast before heading out for a half-day sport-fishing excursion on the Victoria Nile. Continue exploring different fishing spots in search of species you may not have encountered during the previous day.",
          "Return to the lodge for lunch and some time to refresh before your afternoon wildlife adventure.",
          "Later, embark on a guided game drive through Murchison Falls National Park. Look out for elephants, buffaloes, lions, antelopes and a variety of bird species. Leopards may also be spotted, although sightings are less predictable.",
          "Depending on the final arrangements, enjoy a boat excursion along the Victoria Nile to observe wildlife around the riverbanks. Continue to the top of Murchison Falls for a memorable sundowner experience, accompanied by selected drinks and snacks.",
          "Return to the lodge for dinner and your final overnight stay in the park."
        ],
        mealPlan: "Breakfast, lunch and dinner",
        accommodation: "Paraa Safari Lodge"
      },
      {
        dayTitle: "Day 5: Morning Game Drive – Departure",
        description: [
          "Rise early for a final game drive through Murchison Falls National Park, offering another opportunity to observe wildlife during the cooler morning hours.",
          "Return to the lodge at approximately 9:30 AM for breakfast, then check out and prepare for your departure. Enjoy lunch before transferring to Pakuba Airstrip for your scheduled flight, departing at approximately 2:15 PM and arriving at Entebbe International Airport at around 5:15 PM, subject to the flight routing and any additional airstrip stops.",
          "Upon arrival in Entebbe, connect with your onward flight to your next destination, allowing sufficient time between flights."
        ],
        mealPlan: "Breakfast and lunch",
        accommodation: "No accommodation on this day"
      }
    ],
    inclusions: [
      "Park entrance fees for the destinations specified in the itinerary.",
      "Return domestic flights between Entebbe and Murchison Falls National Park.",
      "Four nights of accommodation, with full-board meals as specified.",
      "Meals according to the daily itinerary.",
      "Transportation in a 4×4 safari Land Cruiser.",
      "Services of a professional safari driver-guide.",
      "Services of an experienced fishing guide and skipper.",
      "Fishing tackle for Nile perch trolling.",
      "Sport-fishing permits for the specified full-day and half-day fishing excursions.",
      "Picnic lunch during the full-day fishing excursion.",
      "Guided game drives in Murchison Falls National Park.",
      "Excursion to the top of Murchison Falls, including a sundowner with selected drinks and snacks."
    ],
    exclusions: [
      "International flights.",
      "Uganda visa fees.",
      "Laundry services.",
      "Alcoholic and premium drinks, unless specifically included.",
      "Costs arising from damage to fishing equipment or other property attributable to the client.",
      "Travel and medical insurance.",
      "Any services or expenses not expressly listed under the inclusions."
    ]
  },
  {
    id: "ug-2",
    country: "Uganda",
    title: "4-Days Bwindi Gorilla Trekking Adventure",
    duration: "4 Days / 3 Nights",
    route: "Entebbe • Kihihi • Bwindi Impenetrable Forest (Buhoma)",
    image: IMAGES.gorilla,
    summary: "Fly directly from Entebbe to Bwindi Impenetrable Forest for an unforgettable encounter with endangered mountain gorillas and Batwa cultural heritage.",
    days: [
      {
        dayTitle: "Day 1: Entebbe – Kihihi – Bwindi Impenetrable Forest",
        description: [
          "Upon arrival at Entebbe International Airport, an Aerolink representative will assist you with check-in for your domestic flight to Kihihi Airstrip. Available flight options include a 7:45 AM departure, arriving at 9:30 AM, or a 12:30 PM departure, arriving at 1:45 PM. Please arrive at least one hour before departure.",
          "Upon arrival at Kihihi, meet your professional safari guide and transfer to Bwindi Lodge in Buhoma, approximately two hours away. After check-in, relax and enjoy the lodge's natural surroundings, explore the nearby village, or visit the Bwindi Bar, a community-based project offering refreshments and a glimpse into local life."
        ],
        mealPlan: "Lunch and Dinner",
        accommodation: "Bwindi Lodge or similar"
      },
      {
        dayTitle: "Day 2: Gorilla Trekking in Bwindi Impenetrable National Park",
        description: [
          "After an early breakfast, proceed to the park headquarters for a briefing before beginning your gorilla trekking adventure. Accompanied by experienced park guides and trackers, trek through the dense rainforest and steep hills in search of the endangered mountain gorillas.",
          "The trek can be physically demanding and may take several hours, depending on the gorillas' location. Once the gorillas are found, enjoy a rare opportunity to observe them in their natural habitat, following park regulations and your guides' instructions.",
          "Return to the lodge after the trek to relax and reflect on this remarkable wildlife encounter."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Bwindi Lodge or similar"
      },
      {
        dayTitle: "Day 3: Choose Your Bwindi Experience – Nature, Culture or Gorilla Trekking",
        description: [
          "After breakfast, choose from a range of enriching experiences to explore Bwindi and its surrounding communities:",
          "• Second Gorilla Trek: Embark on another gorilla trekking experience with an additional permit, subject to availability and payment.",
          "• Guided Forest Walk: Explore the rainforest with a knowledgeable guide and discover its birdlife, butterflies, indigenous plants and remarkable biodiversity.",
          "• Community and Village Walk: Learn about daily life in the local community and visit Bwindi Community Hospital to understand its role in providing essential healthcare and educational services.",
          "• Tea Experience: Discover local tea-growing and processing methods, followed by a tasting of locally grown tea.",
          "• Batwa Cultural Experience: Learn about the traditions, heritage and forest knowledge of the Batwa Indigenous community through a guided cultural visit.",
          "Return to the lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Bwindi Lodge or similar"
      },
      {
        dayTitle: "Day 4: Bwindi – Kihihi – Entebbe – Departure",
        description: [
          "After breakfast, transfer from Bwindi Lodge to Kihihi Airstrip, approximately two hours away. Board your return domestic flight to Entebbe. Available options include a 9:45 AM departure, arriving at 11:25 AM, or a 2:05 PM departure, arriving at 3:55 PM.",
          "Upon arrival at Entebbe, connect to your onward international flight, ensuring sufficient time between flights."
        ],
        mealPlan: "Breakfast",
        accommodation: "None"
      }
    ],
    inclusions: [
      "Airport transfers to and from Entebbe, as specified.",
      "Return domestic flights between Entebbe and Kihihi.",
      "Three nights' accommodation at Bwindi Lodge or a similar property.",
      "Meals as indicated in the itinerary.",
      "One gorilla trekking permit per person.",
      "Services of a professional safari guide.",
      "Guided village walk and Batwa cultural experience, subject to confirmation.",
      "Applicable park entry fees and permits for the included activities.",
      "Drinking water during transfers and treks."
    ],
    exclusions: [
      "International flights to and from Uganda.",
      "Visa fees for entry into Uganda.",
      "Optional activities and personal expenses such as laundry, souvenirs, and tips.",
      "Travel insurance (highly recommended).",
      "Alcoholic beverages and soft drinks.",
      "Additional permits or activities not mentioned in the itinerary."
    ],
    notes: [
      "Gorilla trekking requires a valid permit, which should be secured in advance.",
      "A second gorilla trek on Day 3 requires an additional permit and is subject to availability.",
      "Nature walks, community visits, tea experiences and Batwa cultural activities should be confirmed according to availability and the selected package.",
      "Flight schedules and luggage restrictions should be reconfirmed before travel.",
      "International flights, travel insurance, personal expenses and items not specified under inclusions are excluded unless otherwise agreed."
    ]
  },
  {
    id: "ug-3",
    country: "Uganda",
    title: "8 Days Uganda’s Ultimate Primate & Wildlife Safari: Chimpanzees, Queen Elizabeth & Gorillas",
    duration: "8 Days / 7 Nights",
    route: "Entebbe • Kampala • Kibale Forest • Queen Elizabeth NP • Ishasha • Bwindi",
    image: IMAGES.chimps,
    summary: "Track wild chimpanzees in Kibale, cruise the hippo-filled Kazinga Channel, spot tree-climbing lions in Ishasha, and trek mountain gorillas in Bwindi.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Entebbe – Transfer to Kampala",
        description: [
          "Upon arrival at Entebbe International Airport, you will be warmly welcomed by your safari representative and transferred to Serena Kampala Hotel or a similar property. Settle in and enjoy the remainder of the day at leisure.",
          "Dinner and overnight at the hotel."
        ],
        mealPlan: "Dinner",
        accommodation: "Serena Kampala Hotel or similar"
      },
      {
        dayTitle: "Day 2: Kampala – Kibale National Park",
        description: [
          "After breakfast, depart Kampala for Kibale National Park, enjoying a scenic drive through Uganda's countryside, with views of lush vegetation, wetlands, traditional settlements and the beautiful landscapes surrounding the Rwenzori Mountains.",
          "Upon arrival, explore the crater lakes region on a guided walk, taking in its striking scenery and learning about the area's local culture and communities.",
          "Dinner and overnight at Kyaninga Lodge or a similar property."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Kyaninga Lodge or similar"
      },
      {
        dayTitle: "Day 3: Chimpanzee Trekking in Kibale National Park",
        description: [
          "After an early breakfast, head to Kibale National Park for a guided chimpanzee trekking experience. Accompanied by experienced park guides, venture into the tropical rainforest in search of chimpanzees and observe them in their natural habitat, while discovering the forest's rich biodiversity.",
          "The trek offers opportunities to encounter other primates, birds and fascinating plant life. After the experience, return to the lodge to relax and enjoy the surrounding scenery.",
          "Dinner and overnight at your lodge."
        ],
        mealPlan: "Breakfast, Lunch and Dinner"
      },
      {
        dayTitle: "Day 4: Kibale National Park – Queen Elizabeth National Park",
        description: [
          "After breakfast, visit the scenic Nyakasura Falls near Fort Portal before continuing south to Queen Elizabeth National Park.",
          "Enjoy the changing landscapes along the way, with opportunities for wildlife sightings as you enter the park. Upon arrival, proceed to your lodge and relax, or enjoy the surrounding natural environment.",
          "Dinner and overnight at Mweya Safari Lodge, Jacana Safari Lodge or a similar property."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Mweya Safari Lodge, Jacana Safari Lodge or similar"
      },
      {
        dayTitle: "Day 5: Wildlife Safari and Kazinga Channel Boat Cruise",
        description: [
          "Begin the day with a morning game drive in Queen Elizabeth National Park, one of Uganda's renowned wildlife destinations. Look out for elephants, Uganda kob, buffalo, warthogs and other wildlife, with the possibility of spotting predators and less commonly seen species.",
          "After lunch, enjoy a boat cruise along the Kazinga Channel, which connects Lakes Edward and George. The channel is famous for its concentration of hippos, buffalo and diverse birdlife along its banks.",
          "Return to the lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, Lunch and Dinner"
      },
      {
        dayTitle: "Day 6: Queen Elizabeth National Park – Ishasha – Bwindi Impenetrable National Park",
        description: [
          "After breakfast, depart for Bwindi Impenetrable National Park, travelling through some of southwestern Uganda's most beautiful landscapes.",
          "Depending on the route and time available, visit the Bat Cave near Maramagambo Forest or enjoy views of Kyambura Gorge. Continue through the Ishasha sector of Queen Elizabeth National Park, renowned for its tree-climbing lions, with a game drive offering an opportunity to search for these remarkable predators.",
          "Proceed towards Bwindi through scenic countryside and tea plantations. Upon arrival, settle into your lodge before enjoying a guided walk around the neighbouring community, subject to arrival time and availability.",
          "Dinner and overnight at Buhoma Lodge, Mahogany Springs or a similar property."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Buhoma Lodge, Mahogany Springs or similar"
      },
      {
        dayTitle: "Day 7: Mountain Gorilla Trekking in Bwindi Impenetrable National Park",
        description: [
          "After breakfast, proceed to the park headquarters for an early morning briefing by Uganda Wildlife Authority staff. Your gorilla trekking adventure will then begin, led by experienced guides and trackers who will take you into the dense rainforest in search of a habituated mountain gorilla family.",
          "The trek can take several hours, depending on the gorillas' location and the terrain. Once the gorillas are found, enjoy a rare and memorable opportunity to observe these endangered primates in their natural habitat, following all park guidelines.",
          "Carry suitable hiking boots, a rain jacket, drinking water, snacks and your packed lunch. A reasonable level of physical fitness is recommended, as the terrain can be steep and challenging.",
          "After the trek, return to the lodge to relax and reflect on this exceptional wildlife experience.",
          "Dinner and overnight at Buhoma Lodge, Mahogany Springs or a similar property."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Buhoma Lodge, Mahogany Springs or similar"
      },
      {
        dayTitle: "Day 8: Bwindi – Kihihi Airstrip – Entebbe – Departure",
        description: [
          "After breakfast, transfer to Kihihi Airstrip for your scheduled domestic flight to Entebbe. Upon arrival, enjoy lunch, subject to your flight schedule, before connecting to your onward international flight. Alternatively, you may be transferred to your hotel if you are staying overnight in Entebbe.",
          "This marks the end of your Uganda wildlife and gorilla trekking safari."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Airport transfers to and from Entebbe, as specified in the itinerary.",
      "Private safari transportation in a customized 4x4 safari Land Cruiser.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Seven nights' accommodation at the listed properties or similar alternatives.",
      "Meals as specified in the itinerary.",
      "One mountain gorilla trekking permit per person.",
      "Chimpanzee trekking experience and applicable permit, subject to confirmation.",
      "Game drives in Queen Elizabeth National Park, including the Ishasha sector.",
      "Boat cruise on the Kazinga Channel.",
      "Guided crater lakes walk and community walk, as specified.",
      "Applicable park entry fees and government taxes.",
      "Domestic flight from Kihihi to Entebbe on Day 8, subject to confirmation."
    ],
    exclusions: [
      "International flights to and from Uganda.",
      "Additional sightseeing or deviations from the agreed itinerary.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for the driver-guide, trekking guides and porters.",
      "Drinks and beverages during meals unless specified.",
      "Travel insurance and other personal travel expenses.",
      "Any service or activity not expressly listed under the inclusions."
    ]
  },
  {
    id: "ug-4",
    country: "Uganda",
    title: "4 Days Uganda Gorilla Trekking Safari by Air",
    duration: "4 Days / 3 Nights",
    route: "Entebbe • Lake Victoria Serena • Bwindi Impenetrable Forest • Buhoma Village",
    image: IMAGES.gorilla,
    summary: "Seamless fly-in Uganda gorilla trekking safari with return domestic flights, Buhoma lodge stays, mountain gorilla permit, and Buhoma Village Walk.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Entebbe – Welcome to Uganda",
        description: [
          "Upon arrival at Entebbe International Airport, you will be warmly welcomed by our tour representative and transferred to Lake Victoria Serena Hotel or a similar property.",
          "Settle in and relax after your journey before enjoying dinner at the hotel."
        ],
        mealPlan: "Dinner",
        accommodation: "Lake Victoria Serena Hotel or similar"
      },
      {
        dayTitle: "Day 2: Entebbe – Bwindi Impenetrable National Park",
        description: [
          "After breakfast, transfer to Entebbe International Airport for your scheduled domestic flight to Bwindi, arriving at either Kihihi or Kisoro Airstrip, depending on the selected flight and lodge location.",
          "Enjoy spectacular aerial views of Uganda's changing landscapes, from lush countryside to the mountainous terrain of southwestern Uganda.",
          "Upon arrival, meet your safari driver-guide and transfer to your lodge. Spend the remainder of the day settling in and enjoying the peaceful surroundings of the forest.",
          "Dinner and overnight at Buhoma Lodge, Mahogany Springs or a similar property."
        ],
        mealPlan: "Lunch and Dinner",
        accommodation: "Buhoma Lodge, Mahogany Springs or similar"
      },
      {
        dayTitle: "Day 3: Mountain Gorilla Trekking and Buhoma Community Walk",
        description: [
          "After an early breakfast, proceed to the park headquarters for an 8:00 AM briefing by Uganda Wildlife Authority staff. You will then begin your guided gorilla trekking adventure through the dense rainforest in search of a habituated mountain gorilla family.",
          "Accompanied by experienced guides and trackers, navigate the forest trails in search of these remarkable primates. The trek may take several hours, depending on the gorillas' location and the terrain. Once the gorillas are found, enjoy a memorable opportunity to observe them in their natural habitat, following all park regulations.",
          "Carry suitable hiking boots, a rain jacket, drinking water and snacks. A packed lunch will be provided by the lodge.",
          "In the afternoon, enjoy a guided Buhoma Village Walk. Accompanied by a local guide, discover the daily lives, traditions and livelihoods of communities living around Bwindi Impenetrable National Park. The experience also offers an opportunity to support local community initiatives and gain a deeper appreciation of the relationship between the forest and its neighbouring communities.",
          "Return to the lodge for dinner and an overnight stay."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Buhoma Lodge, Mahogany Springs or similar"
      },
      {
        dayTitle: "Day 4: Bwindi – Kihihi Airstrip – Entebbe – Departure",
        description: [
          "After breakfast, transfer to Kihihi Airstrip for your scheduled domestic flight to Entebbe. Flight timings will depend on the operating schedule, availability and your onward travel arrangements.",
          "Upon arrival at Entebbe, you will be transferred to the airport for your onward flight or to your hotel, depending on your plans.",
          "This marks the end of your Uganda Mountain Gorilla Trekking Experience."
        ],
        mealPlan: "Breakfast"
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary.",
      "Private ground transportation during the safari.",
      "Return domestic flights between Entebbe and the selected Bwindi airstrip, subject to confirmation.",
      "Three nights' accommodation: one night in Entebbe and two nights in the Bwindi area.",
      "Meals as indicated in the itinerary.",
      "One mountain gorilla trekking permit per person.",
      "Services of a professional, English-speaking safari driver-guide.",
      "Guided Buhoma Village Walk.",
      "Applicable government taxes and park fees associated with the included activities."
    ],
    exclusions: [
      "International flights to and from Uganda.",
      "Travel insurance and visa fees.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for guides, porters and lodge staff.",
      "Drinks and beverages not specified in the inclusions.",
      "Optional activities and additional services not mentioned in the itinerary."
    ]
  },

  // ---------------- RWANDA PACKAGE (1) ----------------
  {
    id: "rw-1",
    country: "Rwanda",
    title: "5-Day Rwanda Primate Safari",
    duration: "5 Days / 4 Nights",
    route: "Kigali • Volcanoes National Park (Golden Monkeys & Two Gorilla Treks) • Twin Lakes",
    image: IMAGES.gorilla,
    summary: "Includes golden monkey trekking, two mountain gorilla trekking permits in Volcanoes National Park, Twin Lakes Ruhondo & Burera, and a Kigali city tour.",
    days: [
      {
        dayTitle: "Day 1: Arrival in Kigali – Transfer to Volcanoes National Park",
        description: [
          "Upon arrival at Kigali International Airport, you will be welcomed by our safari manager and professional driver-guide. After a brief introduction, depart for Ruhengeri, the gateway to Volcanoes National Park.",
          "Enjoy the scenic drive through Rwanda's rolling hills and picturesque countryside. Upon arrival at Virunga Lodge, receive a safari briefing and settle in before dinner."
        ],
        mealPlan: "Dinner",
        accommodation: "Virunga Lodge"
      },
      {
        dayTitle: "Day 2: Golden Monkey Trekking and Cultural Excursion",
        description: [
          "After an early breakfast or a packed breakfast arranged by the lodge, transfer to the Volcanoes National Park headquarters, arriving by 7:00 AM for registration and a briefing by the park guides.",
          "Set off into the forest for a golden monkey trekking experience. Accompanied by experienced trackers, explore the bamboo forest in search of these lively and endangered primates. Observe their behavior in their natural habitat while enjoying the unique biodiversity of the Virunga region.",
          "After the trek, proceed to Mountain Gorillas Nest for lunch.",
          "In the afternoon, visit a nearby sacred forest associated with Rwanda's traditional royal heritage, where ancient kings are said to have conducted rituals. Learn about the cultural significance of the site before returning to the lodge."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Virunga Lodge"
      },
      {
        dayTitle: "Day 3: Mountain Gorilla Trekking and Twin Lakes Excursion",
        description: [
          "After an early breakfast, transfer to the Volcanoes National Park headquarters, arriving by 7:00 AM for your gorilla trekking briefing. Park officials will allocate a habituated gorilla family for your trek.",
          "Accompanied by experienced guides and trackers, venture into the forest in search of mountain gorillas. The trek can take several hours, depending on the gorillas' location and the terrain. Once the gorillas are found, you will be allowed to spend one hour observing them in their natural habitat, following park regulations.",
          "After this remarkable wildlife encounter, enjoy lunch at Mountain Gorillas Nest.",
          "In the afternoon, embark on a scenic excursion to the beautiful twin lakes of Ruhondo and Burera. Enjoy panoramic views of the lakes, surrounding hills and rural landscapes before returning to Virunga Lodge."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Virunga Lodge"
      },
      {
        dayTitle: "Day 4: Second Gorilla Trekking Experience – Transfer to Kigali",
        description: [
          "After breakfast, return to Volcanoes National Park for a second mountain gorilla trekking experience. This offers another opportunity to explore the forest and observe a different gorilla family, subject to park allocation and permit availability.",
          "Following the trek, enjoy lunch at Mountain Gorillas Nest before departing for Kigali.",
          "Upon arrival in the capital, enjoy dinner at a local restaurant before checking in at Kigali Serena Hotel."
        ],
        mealPlan: "Breakfast, Lunch and Dinner",
        accommodation: "Kigali Serena Hotel"
      },
      {
        dayTitle: "Day 5: Kigali City Tour – Departure",
        description: [
          "After breakfast, enjoy a guided tour of Kigali, Rwanda's vibrant capital. Visit the Kigali Genocide Memorial to learn about the country's history and its journey towards reconciliation and recovery.",
          "Continue to selected handicraft centres to discover locally made art, crafts and souvenirs, offering an opportunity to appreciate Rwanda's creative heritage.",
          "After the city tour, transfer to Kigali International Airport for your onward flight."
        ],
        mealPlan: "Breakfast",
        accommodation: "None"
      }
    ],
    inclusions: [
      "Airport transfers as specified in the itinerary.",
      "Private safari transportation with a professional, English-speaking driver-guide.",
      "Four nights' accommodation at Virunga Lodge and Kigali Serena Hotel.",
      "Meals as indicated in the itinerary.",
      "One golden monkey trekking permit per person.",
      "Two mountain gorilla trekking permits per person, subject to availability and confirmation.",
      "Guided excursion to the twin lakes of Ruhondo and Burera.",
      "Cultural excursion to a sacred forest, subject to confirmation.",
      "Kigali city tour, including the Kigali Genocide Memorial and handicraft centres.",
      "Applicable park entrance fees and government taxes for the included activities."
    ],
    exclusions: [
      "International flights to and from Rwanda.",
      "Visa fees and travel insurance.",
      "Additional sightseeing or itinerary deviations.",
      "Personal expenses, including laundry and telephone calls.",
      "Tips and gratuities for the driver-guide, trekking guides and porters.",
      "Drinks and beverages during meals unless specified.",
      "Any service or activity not expressly listed under the inclusions."
    ]
  }
];

// =========================================================================
// ALL 13 NAIROBI DAY TOURS & EXCURSIONS (COMPLETE FROM WEBSITE CONTENT.docx)
// =========================================================================
const NAIROBI_EXCURSIONS = [
  {
    num: "01",
    title: "Guided Matatu Culture Experience",
    cost: "From US$60",
    minPax: "Minimum: 2 pax",
    inclusions: "Accompanying guide + fare",
    description: "Discover Nairobi’s vibrant matatu culture through an exciting journey into colorful graffiti, customized vehicle designs, powerful sound systems and urban music. Learn how matatus have become moving expressions of Kenyan identity, creativity and youth culture. Explore selected matatu hotspots, capture memorable photographs and hear stories about the artists and trends shaping this unique transport scene. This experience offers visitors an authentic glimpse into Nairobi’s streets, combining local culture, music, art and the everyday energy of the city."
  },
  {
    num: "02",
    title: "Guided Nairobi Street Food Safari",
    cost: "From US$70",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Embark on a delicious exploration of Nairobi’s street food scene, discovering the flavours that make Kenyan cuisine special. Visit selected local food spots to sample popular favorites such as mutura, smokies, samosas, roasted maize and other locally available treats. Learn about the origins of different dishes, observe local food preparation and experience the lively atmosphere of Nairobi’s food vendors. This culinary adventure offers an opportunity to interact with local vendors, discover everyday Kenyan eating habits and enjoy the city through its authentic flavors."
  },
  {
    num: "03",
    title: "Guided Nairobi Streets Through a Local’s Eyes",
    cost: "From US$40",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Experience Nairobi beyond its famous attractions through a guided walking tour led by someone familiar with the city. Explore selected streets, bustling shopping areas, local businesses and public spaces while discovering the stories behind every day urban life. Learn how residents work, travel, shop and socialize, gaining insights into Nairobi’s changing identity. Along the way, discover interesting landmarks, local customs and unexpected corners that visitors might otherwise overlook. This experience offers an engaging introduction to the city’s people, rhythm, culture and contemporary lifestyle."
  },
  {
    num: "04",
    title: "Guided Nairobi Street Art & Graffiti Trail",
    cost: "From US$35",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Explore Nairobi’s creative side through a journey into its colorful street art and graffiti culture. Visit selected locations featuring murals, artistic expressions and visual stories created by local artists. Discover how public art communicates identity, social commentary, community pride and contemporary Kenyan culture. Learn about the artists, inspirations and techniques behind selected works while enjoying opportunities for photography and conversations about urban creativity. This experience provides a fresh perspective on Nairobi, revealing how streets and public spaces become platforms for storytelling, artistic expression and cultural connection."
  },
  {
    num: "05",
    title: "Guided African Craft & Souvenir Hunt in Nairobi",
    cost: "From US$35",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Discover Kenya’s craftsmanship through a guided exploration of selected artisan markets and craft shops around Nairobi. Browse handmade jewelry, beadwork, carvings, textiles, baskets and other locally produced items while learning about their cultural significance and production techniques. Meet artisans where possible, discover the stories behind their creations and find meaningful souvenirs to take home. Your guide can help you navigate the markets, understand local bargaining customs and identify distinctive products. This experience combines shopping, cultural discovery and opportunities to support local creative businesses."
  },
  {
    num: "06",
    title: "From Kenyan Coffee Farm to Cup",
    cost: "From US$70",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel, activity fee & guide fees",
    description: "Explore Kenya’s celebrated coffee culture through a visit to a participating coffee farm, roastery or coffee experience centre. Discover how coffee is grown, harvested, processed, roasted and prepared before reaching your cup. Learn about the characteristics that distinguish Kenyan coffee and participate in a guided tasting where available. Depending on the venue, you may observe roasting demonstrations or learn practical brewing techniques. This experience is ideal for coffee enthusiasts and curious travelers seeking to understand one of Kenya’s important agricultural products while enjoying its distinctive aromas and flavours."
  },
  {
    num: "07",
    title: "Cook Like a Kenyan (Lunch or dinner)",
    cost: "From US$80",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel, cooking with locals at their home, meals & guide fees",
    description: "Step into Kenyan culinary traditions through an interactive cooking experience with a local host or chef. Learn how to prepare selected Kenyan dishes using familiar ingredients, traditional techniques and locally inspired recipes. Depending on the session, you may prepare foods such as chapati, ugali, sukuma wiki or other regional specialties. Discover the cultural stories behind the dishes while participating in food preparation and learning practical cooking tips. Enjoy the opportunity to connect with Kenyan cuisine in a welcoming setting and appreciate how food brings families and communities together."
  },
  {
    num: "08",
    title: "Guided Kibera Community & Creativity Tour",
    cost: "From US$40",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Discover the creativity, entrepreneurship and community spirit of Kibera through a respectful, locally guided experience. Visit selected community initiatives, creative spaces or social enterprises that welcome visitors, learning about the work being done in areas such as education, arts and youth development. Meet local residents and entrepreneurs where arrangements permit, hear their stories and gain a deeper understanding of everyday life in the neighborhood. The experience focuses on dignity, local perspectives and meaningful interaction rather than stereotypes, helping visitors appreciate the diversity, resilience and creativity within Nairobi’s communities."
  },
  {
    num: "09",
    title: "Guided Nairobi Railway & Colonial History Trail",
    cost: "From US$50",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel, entry fees & guide fees",
    description: "Travel through Nairobi’s history by exploring selected railway heritage sites, historic buildings and significant city landmarks. Discover the role of the railway in Nairobi’s development, its connection to regional trade and transport, and the historical events that shaped the city. Your guide can explain the architectural and cultural significance of selected locations while presenting different perspectives on Kenya’s past. Depending on the itinerary, the experience may include a visit to the Nairobi Railway Museum, subject to opening arrangements. This tour combines heritage exploration, storytelling and an introduction to Nairobi’s historical transformation."
  },
  {
    num: "10",
    title: "Guided Nairobi Skyline & Hidden City Stories",
    cost: "From US$55",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Discover Nairobi from a different perspective through a guided exploration of selected viewpoints, architectural landmarks and historic city locations. Enjoy opportunities to photograph the skyline while learning about the buildings, neighborhoods and developments that have shaped the capital. Your guide can share lesser-known stories about Nairobi’s growth, urban culture and changing identity. Depending on access arrangements, the itinerary may include an authorized rooftop or elevated viewpoint. This experience combines city sightseeing, photography and storytelling, making it suitable for visitors interested in architecture, urban development and discovering Nairobi beyond its familiar tourist attractions."
  },
  {
    num: "11",
    title: "Guided Nairobi Urban Photography Walk",
    cost: "From US$65",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel, photography & guide fees",
    description: "Capture Nairobi’s character through a guided photography walk focused on its streets, architecture, markets, public spaces and vibrant transport culture. Discover interesting compositions, changing light and visual details that reveal the city’s personality. Whether using a professional camera or a smartphone, participants can learn practical tips for framing, perspective and storytelling through images. Depending on the route, you may photograph colorful matatus, historic buildings and lively urban scenes. The walk encourages creative exploration while respecting privacy and seeking permission before photographing individuals, making it a rewarding experience for photography enthusiasts and curious travelers alike."
  },
  {
    num: "12",
    title: "Nairobi Market-to-Table Experience",
    cost: "From US$80",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel, home experience with the locals, meals & guide fees",
    description: "Explore Nairobi’s food culture by visiting a selected local market to discover fresh produce, spices, grains, fruits and ingredients commonly used in Kenyan kitchens. Learn how vendors source and sell their products while gaining insights into seasonal foods and local shopping traditions. Your guide can explain the uses of unfamiliar ingredients and introduce you to the stories behind selected foods. Depending on the arrangement, the experience may continue with a food tasting or cooking demonstration. This tour offers an engaging way to understand everyday Kenyan life through its markets, agricultural products and culinary traditions."
  },
  {
    num: "13",
    title: "Hands-on African Art & Craft Workshop",
    cost: "From US$55",
    minPax: "Minimum: 2 pax",
    inclusions: "Transport to & from hotel & guide fees",
    description: "Unleash your creativity through a practical workshop led by a local artist or craft instructor in Nairobi. Choose from available activities such as beadwork, pottery, painting, textile decoration or other locally inspired art forms. Learn about the materials, techniques and cultural influences behind your chosen craft while creating your own piece to take home, subject to the workshop arrangement. The experience offers an opportunity to interact with local creatives, develop a new skill and appreciate the time and artistry involved in handmade products. It is suitable for individuals, couples, families and small groups."
  }
];

// =========================================================================
// ALL 20 SERVICES FROM WEBSITE CONTENT.docx
// =========================================================================
const OUR_SERVICES = [
  "Safari Packages",
  "Customized Tours",
  "Hotel Reservations",
  "Airport Transfers",
  "Road Transfers",
  "Car Hire and Transport",
  "Group Safaris",
  "Beach Holidays",
  "Adventure Experiences",
  "Cultural Experiences",
  "Corporate Travel",
  "Day Trips and Excursions",
  "Honeymoon Packages",
  "Family Holidays",
  "Educational Tours",
  "Team-Building Experiences",
  "Wildlife and Nature Tours",
  "Boat Trips and Water Activities",
  "Camping Experiences",
  "International Tour Packages"
];
