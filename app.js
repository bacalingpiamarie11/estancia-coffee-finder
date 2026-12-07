(function () {
  // ---------- Data ----------
  // type: derived from the cafe's name. x,y: approximate place on the schematic map (null = outside town map).
  // Confirmed cafe details are stored in each listing; other listings still show "Not yet listed".
  var CAFES = [
    {
      n: "Cafe Anteiku",
      t: "Cafe",
      x: 300,
      y: 215,
      area: "Poblacion",
      address: "Poblacion Zone 2, Calumpang, Estancia, 5017 Iloilo, Philippines",
      hours: "Listed business hours: Monday\u2013Saturday 9:00 AM\u201310:00 PM; Sunday Closed",
      hoursNote: "Waze lists 8:00 AM\u20136:00 PM Monday\u2013Saturday instead. Confirm directly with the caf\u00e9 before visiting.",
      phone: "+63 920 281 9577",
      facebook: "Cafe Anteiku official Facebook page",
      price: "\u20b11\u2013\u20b1500 per person (published estimated range). Actual prices vary.",
      coverImage: "uploads/a1.jpg",
      images: [
        { src: "uploads/a1.jpg", alt: "Cafe Anteiku meal with a drink and plated food", label: "Meals" },
        { src: "uploads/a2.jpg", alt: "Cafe Anteiku pastries and baked goods", label: "Pastries" },
        { src: "uploads/a3.jpg", alt: "Cafe Anteiku cold drinks", label: "Drinks" }
      ],
      amenities: ["Air-conditioned indoor seating", "Outdoor seating", "Free Wi-Fi for up to two hours (reported by a customer)", "Charging outlets", "Dine-in", "Takeaway", "Delivery", "Credit card acceptance", "Booking/reservation option"]
    },
    {
      n: "Dak'sside Café",
      t: "Cafe",
      x: 360,
      y: 300,
      area: "Poblacion Zone II",
      address: "Sitio Calumpang, Poblacion Zone II, Estancia, Iloilo, Philippines",
      hours: "Listed daily: 9:00 AM–6:00 PM",
      hoursNote: "The online listing was updated in August 2026. Hours may change, so confirm before visiting.",
      contactNote: "+63 963 521 5882",
      price: "Exact price range is not published. Customer reviews describe the cafe as affordable and student-friendly.",
      coverImage: "uploads/b3.jpg",
      images: [
        { src: "uploads/b3.jpg", alt: "Food and drinks served at Dak'sside Café", label: "Food and drinks" },
        { src: "uploads/b1.jpg", alt: "Outdoor seating area at Dak'sside Café", label: "Outdoor seating" },
        { src: "uploads/b2.jpg", alt: "Dak'sside Café entrance and sign", label: "Cafe entrance" }
      ],
      menuItems: [["Matcha drink", "₱130"]],
      menuNote: "One customer review mentions this drink. Current menu details are unconfirmed.",
      amenities: [
        "Cozy, pleasant atmosphere",
        "Suitable for hanging out with friends",
        "Cafe-style drinks, particularly tea and matcha",
        "Friendly service is frequently praised in customer reviews",
        "Food service is mentioned in customer reviews"
      ],
      amenitiesNote: "Wi-Fi, charging outlets, air-conditioning, parking, and delivery could not be independently confirmed."
    },
    {
      n: "Pino's Café",
      t: "Cafe",
      x: 250,
      y: 330,
      area: "Estancia–Balasan Road",
      address: "Estancia–Balasan Road, Estancia, Iloilo, Philippines",
      hours: "Open daily: 8:00 AM–8:00 PM",
      email: "pinoscafe.cr@gmail.com",
      facebook: "Pino's Café Facebook page",
      contactNote: "No verified telephone or mobile number found.",
      price: "₱200–₱400 per person. Individual items may cost less or more.",
      coverImage: "uploads/c2.jpg",
      images: [
        { src: "uploads/c1.jpg", alt: "Indoor seating at Pino's Café with large windows", label: "Indoor seating" },
        { src: "uploads/c2.jpg", alt: "Pino's Café drink and food served at a table", label: "Food and drinks" },
        { src: "uploads/c3.jpg", alt: "Pino's Café sign at the entrance", label: "Cafe sign" }
      ],
      amenities: [
        "Indoor seating",
        "Outdoor seating and native huts",
        "Free Wi-Fi",
        "Parking area",
        "Restroom",
        "Pet-friendly environment",
        "Dine-in",
        "Takeaway",
        "Pick-up",
        "Delivery",
        "Reservation or booking option"
      ],
      amenitiesNote: "Described as family-friendly, with several seating options.",
      menuNote: "Combo deals are seasonal promotions; confirm current availability with the cafe.",
      menuSections: [
        {
          title: "Drinks & Add-Ons",
          items: [
            ["Mocha (Frappe)", "₱175"],
            ["Biscoff Latte (Iced, coffee-based)", "₱165"],
            ["Biscoff Milk (Iced, non-coffee)", "₱140"],
            ["Honey Lemon Soda", "₱139"],
            ["Biscoff Latte (Hot)", "₱135"],
            ["Strawberry Matcha Latte", "₱135"],
            ["English Breakfast Tea", "₱95"],
            ["Espresso Shot", "₱60"],
            ["1 Pump of Syrup (Add-on)", "₱35"]
          ]
        },
        {
          title: "Main Dishes & Rice Meals",
          items: [
            ["Fish Fillet", "₱295"],
            ["Lechon Kawali", "₱295"],
            ["Sinigang Pork Lechon", "₱295"],
            ["Chopsuey", "₱280"],
            ["Chicken Wings A La Carte (Buffalo, Garlic Parmesan, Mango Habanero, Sriracha Glaze, or Soy Garlic Glaze)", "₱275"],
            ["Liempo (with java rice, egg, and mixed veggies)", "₱209"],
            ["Burger Steak (with java rice, egg, and mixed veggies)", "₱174"],
            ["Plain Rice", "₱25"]
          ]
        },
        {
          title: "Pasta, Noodles & Soup",
          items: [
            ["Mixed Guisado", "₱225"],
            ["Sotanghon Guisado", "₱225"],
            ["Creamy Chicken Pasta", "₱179"],
            ["Mac & Cheese", "₱179"],
            ["Cream of Mushroom Soup", "₱136"]
          ]
        },
        {
          title: "Burgers, Sandwiches & Snacks",
          items: [
            ["Calamares", "₱240"],
            ["Cheesy Classic Burger (with fries)", "₱210"],
            ["Nachos (good for 2–3 pax)", "₱199"],
            ["Grilled Cheese (with fries)", "₱179"],
            ["Egg Drop Sandwich", "₱170"],
            ["Lumpiang Shanghai", "₱169"],
            ["Toasted Bread (good for 2–3 pax)", "₱69"],
            ["Hash Brown", "₱49"]
          ]
        },
        {
          title: "Dessert & Combo Deals",
          items: [
            ["Halo-Halo Glass", "₱119"],
            ["Combo 1 (Clubhouse Sandwich + 2 Iced or Hot Drinks)", "₱405 (seasonal promo)"],
            ["Combo 2 (Nachos + 2 Iced or Hot Drinks)", "₱396 (seasonal promo)"],
            ["Combo 3 (3 Sizzlers, excluding Porkchop & Liempo + 1 Pitcher of Coolers)", "₱567 (seasonal promo)"]
          ]
        }
      ]
    },
    {
      n: "Ken Cafe by Ralph Elle",
      t: "Cafe",
      x: 205,
      y: 255,
      area: "Poblacion Zone II",
      address: "2nd Floor, S&T Building, E. Reyes Avenue, Poblacion Zone II, Estancia, Iloilo, Philippines",
      coverImage: "uploads/d3.jpg",
      images: [
        { src: "uploads/d3.jpg", alt: "Croissants, pastries, and dessert slices", label: "Pastries and desserts" },
        { src: "uploads/d1.jpg", alt: "Ken Cafe drinks and plated meals arranged on a table", label: "Meals and drinks" },
        { src: "uploads/d2.jpg", alt: "Salad bowls with vegetables and dressing", label: "Salads" }
      ],
      hours: "Daily, 8:00 AM–8:00 PM",
      phone: "+63 994 971 4237",
      price: "₱200–₱400 per person",
      payment: "Cash only",
      amenities: ["Outdoor seating", "Takeaway", "Delivery", "Reservations"],
      listingRating: { value: 4, count: 4 },
      menuNote: "Confirm current menu availability with the cafe.",
      menuSections: [
        {
          title: "All-Day Breakfast & Soup",
          items: [
            ["Homemade Chicken or Pork Molo Soup", "₱75"],
            ["Homemade Pork Tocilog", "₱129"],
            ["Corncilog", "₱129"],
            ["Spamcilog", "₱129"],
            ["Boneless Danggit", "₱159"],
            ["Breakfast Feast (2 sunny-side-up eggs, Hungarian sausage, sweet ham, bacon, toast with butter, and free brewed Arabica or Robusta coffee)", "₱199"]
          ]
        },
        {
          title: "Unli-Rice & Free Drink Meals",
          items: [
            ["Pork Liempo", "₱99"],
            ["Pork Sisig", "₱120"],
            ["Chicken Sisig", "₱120"],
            ["Paa (Chicken leg)", "₱130"],
            ["Pork BBQ", "₱130"],
            ["Pechopak (Chicken breast/wing)", "₱145"]
          ]
        },
        {
          title: "Thin-Crust Pizza",
          items: [
            ["Margherita Pizza (tomato sauce, mozzarella cheese, fresh tomatoes, basil leaves)", "₱195"],
            ["Hawaiian Pizza (tomato sauce, mozzarella cheese, cheddar cheese, sweet ham, pineapple)", "₱260"],
            ["Pepperoni Overload (tomato sauce, mozzarella cheese, grilled chicken, onions, cilantro)", "₱270"]
          ]
        },
        {
          title: "Sandwiches & Salads",
          items: [
            ["Salad To-Go", "₱99"],
            ["Chicken Salad Sandwich", "₱120"],
            ["Tuna Salad Sandwich", "₱120"],
            ["Fresh Garden Salad", "₱149"],
            ["Clubhouse Sandwich Overload (triple-decker with smoked ham, scrambled egg, cheese, lettuce, tomatoes, mayo, and fries)", "₱165"],
            ["Kani Roll", "₱165"]
          ]
        },
        {
          title: "Drinks",
          items: [["Iced Coffee Float (16 oz, topped with vanilla ice cream and caramel or chocolate drizzle)", "₱120"]]
        }
      ]
    },
    {
      n: "Mhaven's Coffee House",
      t: "Coffee house",
      x: 390,
      y: 395,
      area: "Balasan Road",
      address: "F45F+H8W, Balasan Road, Estancia, Iloilo, Philippines",
      coverImage: "uploads/e2.jpg",
      images: [
        { src: "uploads/e1.jpg", alt: "Mhaven's Coffee House drinks and snacks", label: "Drinks and snacks" },
        { src: "uploads/e2.jpg", alt: "Iced drinks with Mhaven's Coffee House branding", label: "Cafe drinks" },
        { src: "uploads/e3.jpg", alt: "Coffee drinks served with savory bites", label: "Coffee and food" }
      ],
      hours: "Not published in current directory listings",
      contactNote: "No verified public phone number or official Facebook page found.",
      price: "₱60–₱200 per person.",
      amenities: ["Delivery"],
      amenitiesNote: "Dine-in, takeaway, Wi-Fi, air-conditioning, parking, and restroom are not confirmed; seating area is not documented.",
      listingRating: { value: 5, count: 2 },
      menuNote: "Meal selections may be from past or partner cafe menus; current availability is unconfirmed.",
      menuSections: [
        {
          title: "Drinks",
          items: [
            "Coffee (including iced coffee and matcha coffee latte in 16 oz sizes)",
            "Matcha latte",
            "Strawberry milk",
            "Iced blueberry (16 oz)"
          ]
        },
        {
          title: "Snacks & Bites",
          items: [
            "Beef cheese burger",
            "Homemade pork siomai",
            "Pork shanghai",
            "Ham and egg sandwich",
            "Fries"
          ]
        },
        {
          title: "Meals",
          items: [
            "Pork sisig (with or without rice/drinks)",
            "Chicken curry",
            "Pork adobo",
            "Marinated bangrus",
            "Fried chicken",
            "Afternoon chicken inasal"
          ]
        }
      ]
    },
    {
      n: "WaWa Little Baguio Café",
      t: "Cafe",
      x: 150,
      y: 175,
      area: "Estancia",
      address: "C4XX+RQQ, Estancia, Iloilo, Philippines",
      coverImage: "uploads/f1.jpg",
      images: [
        { src: "uploads/f1.jpg", alt: "Sea view from WaWa Little Baguio Cafe's outdoor seating", label: "Sea-view seating" },
        { src: "uploads/f2.jpg", alt: "Grilled meal served with rice on a banana leaf", label: "Plated meal" },
        { src: "uploads/f3.jpg", alt: "WaWa Turrones de Saba with purple yam dip", label: "Turrones de Saba" }
      ],
      hours: "Mon–Wed: 11:00 AM–7:00 PM; Thu: 11:00 AM–12:00 AM; Fri: 11:00 AM–7:00 PM; Sat: 11:00 AM–12:00 AM; Sun: 11:00 AM–7:00 PM",
      contactNote: "+63 981 270 0540.", 
      price: "₱1–₱500 per person",
      amenities: ["Scenic overlooking view", "Outdoor setting", "Dine-in", "Relaxing hangout area"],
      listingRating: { value: 3.5, count: 8 },
      menuNote: "Menu item prices aren't shown. Confirm current availability and offers directly with the cafe.",
      menuSections: [
        {
          title: "Merienda & Desserts",
          items: [
            "Halo-Halo (Creamy Ube)",
            "Halo-Halo de Leche",
            "Maiz Con Yelo",
            "Turrones De Saba",
            "Leche Con Yelo / Iskrambol (buy-one-take-one offer listed)",
            "Sweet Potato Fries",
            "Sorbetes",
            "Local Estancia Delicacies"
          ]
        },
        {
          title: "Drinks",
          items: [
            "Café Filipino",
            "Vanilla Coffee",
            "Milk Tea Sago",
            "Guyabano Juice",
            "Guyabano Calamansi",
            "Brewed Barako Coffee",
            "Blueberry Smoothie",
            "Biscoff Frappe"
          ]
        },
        {
          title: "Mains, Seafood & Noodles",
          items: [
            "Seafood Paella",
            "Buttered Seafood Mix",
            "Seafood Chicharon",
            "Kinilaw",
            "Crab",
            "Shrimp",
            "Fish Adobo",
            "Adobo Locus (Squid)",
            "Baboy sa Ginamos",
            "Crispy Chicken in Banana",
            "Seafood La Paz Batchoy",
            "Pancit / Noodles",
            "Pasta",
            "Vegetarian Dishes",
            "Bilao Sharing Platters"
          ]
        }
      ]
    },
    {
      n: "Sea-Site Café",
      t: "Cafe",
      x: 600,
      y: 215,
      area: "Barangay Tanza",
      address: "Purok 1, Barangay Tanza, Estancia, Iloilo, Philippines",
      coverImage: "uploads/g1.jpg",
      images: [
        { src: "uploads/g1.jpg", alt: "A plated Sea-Site Cafe meal with rice and seafood", label: "Plated meal" },
        { src: "uploads/g2.jpg", alt: "Sea-Site Cafe storefront and sign", label: "Cafe exterior" },
        { src: "uploads/g3.jpg", alt: "Outdoor dining area at Sea-Site Cafe", label: "Dining area" }
      ],
      hours: "Daily, 10:00 AM–12:00 AM",
      phone: "+63 968 883 9955",
      price: "Approximately ₱400–₱600 per person",
      amenities: ["Sea-view setting", "Outdoor seating", "Dine-in", "Takeaway", "Reservations"],
      listingRating: { value: 4.4, count: 5 },
      menuNote: "Item-level prices aren't displayed. Confirm current menu and featured promo availability with the cafe.",
      menuSections: [
        {
          title: "Group Trays & Sharing Platters",
          items: [
            "Bilao Mix (Sotanghon, Pancit Canton & Bihon Guisado + Free Nachos)",
            "Buttered & Buffalo Chicken Combo (21 pcs)",
            "Pork Caldereta (good for 3–5 pax)",
            "Lumpiang Shanghai (50 pcs)",
            "Special Kinilaw na Tangigue (good for 3–5 pax)",
            "Creamy Buko Pandan (good for 3–5 pax)"
          ]
        },
        {
          title: "Group Promo Bundle (Featured Post)",
          items: [
            "Pork Sisig + Buttered Chicken Platter + Rice Platter + 1 Pitcher of Red Iced Tea"
          ]
        },
        {
          title: "Mains, Café & Solo Items (individual prices not listed online)",
          items: [
            "Pork Sisig",
            "Buttered Chicken",
            "Chicken Inasal",
            "Nachos",
            "Cakes",
            "Ice Cream",
            "Brewed Coffee",
            "Red Iced Tea / Tea"
          ]
        }
      ]
    },
    {
      n: "Cuddles n' Tea",
      t: "Tea",
      x: 520,
      y: 150,
      area: "Balasan Road",
      address: "F44X+RF3, Balasan Road, Estancia, Iloilo, Philippines",
      coverImage: "uploads/h3.jpg",
      images: [
        { src: "uploads/h1.jpg", alt: "Rice meals and a pitcher drink at Cuddles n' Tea", label: "Meals" },
        { src: "uploads/h2.jpg", alt: "Milk tea drinks and cake slices at Cuddles n' Tea", label: "Drinks and desserts" },
        { src: "uploads/h3.jpg", alt: "Assorted milk tea drinks from Cuddles n' Tea", label: "Milk tea selection" }
      ],
      hours: "Daily, 9:00 AM–9:00 PM",
      contactNote: "No verified public phone number found.",
      price: "Approximately ₱1–₱500 per person",
      amenities: ["Takeaway", "Cozy, study- and work-friendly atmosphere reported by customers"],
      listingRating: { value: 4.7, count: 3 },
      menuNote: "Item prices aren't displayed. Confirm current menu availability with the cafe.",
      menuSections: [
        {
          title: "Milk Tea (M/L)",
          items: [
            "Classic Pearl",
            "Okinawa",
            "Wintermelon",
            "Taro",
            "Matcha",
            "Salted Caramel",
            "Strawberry",
            "Red Velvet"
          ]
        },
        {
          title: "Fruit Tea (M/L)",
          items: ["Green Apple", "Lemon", "Blueberry", "Lychee", "Strawberry"]
        },
        {
          title: "Coffee & Frappes",
          items: [
            "Butterscotch Iced Coffee",
            "Salted Caramel Frappe",
            "Brewed & Iced Coffee selections"
          ]
        },
        {
          title: "Snacks & Rice Meals",
          items: [
            "Cheesy Burger",
            "Hashbrown Potato (2 pcs)",
            "Lumpia (5 pcs)",
            "Clubhouse sandwich",
            "Chow mein",
            "Adobo with rice",
            "Pork siomai"
          ]
        }
      ]
    },
    {
      n: "Sugar Cafe - Estancia Iloilo",
      t: "Cafe",
      x: 455,
      y: 185,
      area: "Estancia",
      address: "Corner Cudilla and Clement Street, Estancia, Iloilo, Philippines",
      coverImage: "uploads/i1.webp",
      images: [
        { src: "uploads/i1.webp", alt: "Sugar Cafe counter and menu display", label: "Cafe counter" },
        { src: "uploads/i2.jpg", alt: "Chocolate chip cookies from Sugar Cafe", label: "Cookies" },
        { src: "uploads/i3.jpg", alt: "Assorted Sugar Cafe iced drinks", label: "Drinks" }
      ],
      hours: "Mon–Fri: 10:00 AM–6:00 PM; Sat–Sun: 11:00 AM–6:00 PM",
      phone: "+63 952 480 1044",
      price: "₱25–₱49",
      amenities: ["Takeaway", "Delivery unavailable"],
      menuNote: "Item-level prices aren't displayed. Prices vary by item and size; confirm current availability with the cafe.",
      menuSections: [
        {
          title: "Cookies",
          items: ["Chocolate Chip Cookies", "Cookies & Cream Cookies"]
        },
        {
          title: "Iced Coffee (16 oz Medium / 22 oz Large)",
          items: ["Spanish Latte", "Salted Caramel"]
        },
        {
          title: "Milk Tea (16 oz Medium / 22 oz Large)",
          items: ["Wintermelon", "Matcha", "Okinawa", "Hokkaido", "Chocolate", "Red Velvet"]
        },
        {
          title: "Fruit Yogurt Drinks (16 oz Medium / 22 oz Large)",
          items: ["Four Seasons", "Green Apple", "Strawberry", "Blue Lemonade", "Blueberry"]
        }
      ]
    },
    {
      n: "Chloe's Tea Cafè",
      t: "Tea",
      x: 410,
      y: 105,
      area: "Estancia",
      address: "V. Cudilla Avenue, Estancia, Iloilo, Philippines",
      coverImage: "uploads/j3.webp",
      images: [
        { src: "uploads/j3.webp", alt: "Pink blended drink from Chloe's Tea Cafe", label: "Signature drink" },
        { src: "uploads/j1.jpg", alt: "Rice plates and a shared drink at Chloe's Tea Cafe", label: "Meals" },
        { src: "uploads/j2.jpg", alt: "Croissants and pastries at Chloe's Tea Cafe", label: "Pastries" }
      ],
      hours: "Daily, 9:00 AM–9:00 PM",
      phone: "+63 932 746 2571",
      price: "₱85–₱169",
      payment: "Cash only",
      amenities: ["Takeaway", "Restroom", "Group-friendly seating", "Child-friendly environment"],
      listingRating: { value: 4.6, count: 8 },
      menuNote: "Item-level prices aren't displayed. Espresso, coffee, and featured food selections have no individual prices listed online; confirm current availability with the cafe.",
      menuSections: [
        {
          title: "Drinks & Coffee",
          items: ["Milk Tea", "Frappes", "Cappuccino", "Caffè Mocha", "Latte", "Brewed Coffee"]
        },
        {
          title: "Food & Snacks",
          items: ["Giant Burger (6–8 slices)", "Brunch plates", "Desserts", "Small bites"]
        }
      ]
    },
    {
      n: "Bean Lab Cafe - BLC Estancia Bistro",
      t: "Cafe and food",
      x: 520,
      y: 395,
      area: "Zone 2",
      address: "Zone 2, Golingan Street, Estancia, Iloilo 5017, Philippines",
      coverImage: "uploads/k1.jpg",
      images: [
        { src: "uploads/k1.jpg", alt: "Bean Lab Cafe drinks and snack platter", label: "Drinks and snacks" },
        { src: "uploads/k2.jpg", alt: "Rice meals served at Bean Lab Cafe", label: "Rice meals" },
        { src: "uploads/k3.jpg", alt: "Green iced drinks from Bean Lab Cafe", label: "Specialty drinks" }
      ],
      hours: "9:00 AM–8:00 PM (branch schedule published by Bean Lab Cafe)",
      phone: "+63 912 732 6128",
      price: "₱38–₱99",
      amenities: ["Cafe/bistro setting"],
      amenitiesNote: "Specific facilities not independently confirmed.",
      menuNote: "Item-level prices aren't displayed. Other featured drinks and meals have no individual prices listed online; confirm current availability with the cafe.",
      menuSections: [
        {
          title: "Dalgona Series",
          items: ["Milo Dalgona", "Brown Sugar Dalgona", "Matcha Dalgona", "Nutella Dalgona", "Biscoff Dalgona"]
        },
        {
          title: "Milo Cheesecake Series",
          items: ["Milo Classic Cheesecake", "Milo Matcha Cheesecake", "Milo Nutella Cheesecake"]
        },
        {
          title: "Cloud Series & Specialty Drinks",
          items: [
            "Nutella Matcha (with sea salt cream)",
            "Ferrero Rocher drinks",
            "Coffee",
            "Matcha",
            "Walang Label drinks"
          ]
        },
        {
          title: "Rice Meals",
          items: ["Burger Steak Rice", "Siomai Rice (2 pcs)", "Silog meals", "Ramen"]
        },
        {
          title: "Snack Bites & Pica-Pica",
          items: [
            "Chiz Burger",
            "Siomai",
            "Nachos Solo",
            "Cheesy Fries Solo",
            "Shawarma Burger Overload",
            "Shawarma Fries",
            "Shawarma Wrap",
            "Nachos Overload"
          ]
        }
      ]
    }
  ];
  var COVERS = [["#0b5560", "#f0b429"], ["#7a3b1d", "#f6d9a8"], ["#24503a", "#e8d9a0"], ["#3d2f6b", "#f0c987"], ["#8a2f3a", "#f7d6b8"], ["#1f4e7a", "#f0b429"]];
  CAFES.forEach(function (c, i) {
    c.id = i + 1;
    c.slug = c.n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    c.cover = COVERS[i % COVERS.length];
  });
  var TYPES = ["Specialty coffee", "Coffee house", "Cafe", "Cafe and food", "Tea"];

  // ---------- Helpers ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  // ---------- Links, routing and page text ----------
  // Static mode (real URLs) is on when <html data-base="/"> exists or the page is rendered with ?static=1.
  // Without it the source still works on hash routes, which is handy for local editing.
  var QS = new URLSearchParams(location.search);
  var BASE = document.documentElement.getAttribute("data-base");
  if (BASE === null && QS.get("static")) BASE = QS.get("base") || "/";
  var STATIC = BASE !== null;
  // Offline preview build: links end in index.html so pages open straight from a folder.
  // Flat build: every page is a file in one folder (cafes.html, cafe-anteiku.html), so files can be copied one by one.
  var FLAT = document.documentElement.getAttribute("data-flat") !== null || QS.get("flat") === "1";
  var SUF = document.documentElement.getAttribute("data-suffix") || QS.get("suffix") || "";
  var PAGES = { home: "", map: "map/", cafes: "cafes/", suggest: "suggest/", about: "about/" };
  function href(r) {
    if (!STATIC) return "#" + r;
    if (FLAT) return BASE + (r === "home" ? "index" : r) + ".html";
    if (Object.prototype.hasOwnProperty.call(PAGES, r)) return BASE + PAGES[r] + SUF;
    return BASE + "cafes/" + r + "/" + SUF;
  }
  function asset(p) { return STATIC && !/^(https?:)?\/\//.test(p) ? BASE + p : p; }
  var KIND = { "Specialty coffee": "specialty coffee shop", "Coffee house": "coffee house", "Cafe": "cafe", "Cafe and food": "cafe serving food", "Tea": "tea cafe" };
  function hasMenu(c) { return c.id === 1 || !!c.menuSections || !!c.menuItems; }
  function place(c) { return (c.area ? c.area + ", " : "") + "Estancia, Iloilo"; }
  function blurb(c) {
    var s = c.n + " is a " + (KIND[c.t] || "cafe") + " in " + place(c) + ".";
    if (c.address) s += " Address: " + c.address.replace(/\.$/, "") + ".";
    s += " See the " + (hasMenu(c) ? "menu, " : "") + "opening hours, contact details and reviews below.";
    return s;
  }
  function describe(c) {
    var parts = [];
    if (hasMenu(c)) parts.push("menu");
    if (c.hours) parts.push("opening hours");
    if (c.address) parts.push("address");
    if (c.phone) parts.push("contact number");
    var all = parts.length ? parts.concat(["reviews"]) : ["location", "reviews"];
    var tail = "See the " + all.slice(0, -1).join(", ") + " and " + all[all.length - 1] + ".";
    return c.n + " is a " + (KIND[c.t] || "cafe") + " in " + place(c) + ". " + tail;
  }
  function gmaps(c) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.n + " " + (c.area || "Estancia") + " Iloilo"); }
  function store(key, val) {
    try { if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null"); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; }
  }
  var memory = { reviews: {}, suggestions: [] };
  function getReviews(id) { var all = store("ecf-reviews") || memory.reviews; return all[id] || []; }
  function addReview(id, r) {
    var all = store("ecf-reviews") || memory.reviews;
    (all[id] = all[id] || []).unshift(r); memory.reviews = all; store("ecf-reviews", all);
  }
  function avg(id) { var r = getReviews(id); if (!r.length) return null; return r.reduce(function (a, b) { return a + b.stars; }, 0) / r.length; }
  function starsHtml(v) {
    var full = Math.round(v), s = "";
    for (var i = 1; i <= 5; i++) s += i <= full ? "★" : "☆";
    return '<span class="stars" aria-label="' + v.toFixed(1) + ' out of 5 stars">' + s + "</span>";
  }
  function coverSvg(c, eager) {
    if (c.coverImage) return '<img src="' + esc(asset(c.coverImage)) + '" alt="' + esc(c.n + ", coffee shop in " + place(c)) + '" width="640" height="400"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
    var bg = c.cover[0], fg = c.cover[1], ini = c.n.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(c.n) + ' cover art: cup of coffee with waves"><rect width="320" height="200" fill="' + bg + '"/>' +
      '<g fill="none" stroke="' + fg + '" stroke-opacity=".28" stroke-width="2"><path d="M0 150q40-16 80 0t80 0 80 0 80 0"/><path d="M0 170q40-16 80 0t80 0 80 0 80 0"/><path d="M0 190q40-16 80 0t80 0 80 0 80 0"/></g>' +
      '<g transform="translate(205 40)"><path d="M0 28h72v34a28 28 0 0 1-28 28H28A28 28 0 0 1 0 62z" fill="' + fg + '"/><path d="M72 36h10a16 16 0 0 1 0 32H72" fill="none" stroke="' + fg + '" stroke-width="8"/><path d="M16 18c0-8 8-8 8-16M36 18c0-8 8-8 8-16M56 18c0-8 8-8 8-16" stroke="' + fg + '" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
      '<text x="22" y="118" font-family="Bricolage Grotesque, Trebuchet MS, sans-serif" font-weight="800" font-size="64" fill="' + fg + '">' + esc(ini) + "</text></svg>";
  }

  // ---------- Map ----------
  function googleMapUrl(query) {
    return "https://maps.google.com/maps?q=" + encodeURIComponent(query) + "&z=14&output=embed";
  }
  function googleMapFrame(query, title, id) {
    return '<iframe class="map-frame" id="' + esc(id) + '" title="' + esc(title) + '" src="' + esc(googleMapUrl(query)) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>';
  }

  // ---------- Views ----------
  function card(c, level) {
    var lv = level || 3;
    var a = avg(c.id);
    return '<a class="card" href="' + href(c.slug) + '"><div class="cv">' + coverSvg(c) + '</div><div class="tx"><span class="tag">' + esc(c.t) + "</span><h" + lv + ">" + esc(c.n) + "</h" + lv + '><span class="meta">' + esc(c.area || "Estancia") + ", Iloilo</span>" +
      (a ? "<span>" + starsHtml(a) + ' <span class="meta">' + a.toFixed(1) + "</span></span>" : '<span class="meta">No reviews yet</span>') + "</div></a>";
  }

  function viewHome() {
    var featured = CAFES.slice(0, 6).map(function (c) { return card(c, 3); }).join("");
    return '<div class="hero"><div class="wrap"><div>' +
      "<h1>Coffee shops in Estancia, Iloilo</h1>" +
      "<p>Estancia Coffee Finder lists " + CAFES.length + " coffee shops and cafes in Estancia, Iloilo, with addresses, opening hours, menus and reviews where they are available.</p>" +
      '<form class="search" id="homeSearch" role="search"><label class="lbl" style="flex:1 1 220px"><span style="position:absolute;left:-9999px">Search cafes</span><input id="q-home" type="search" placeholder="Search a cafe, like Fika or Pino&#39;s Café"></label><button class="btn" type="submit">Find a cafe</button></form>' +
      '<div class="hero-stats"><div><b>' + CAFES.length + "</b>cafes listed</div><div><b>5</b>kinds of cafe</div><div><b>1</b>town: Estancia</div></div>" +
      '</div></div></div>' +
      '<section class="block"><div class="wrap"><div class="head"><div><h2>Cafes to start with</h2><p class="sub">A first look at the directory. Each cafe has its own page with details and reviews.</p></div><a class="btn ghost" href="' + href("cafes") + '">See all ' + CAFES.length + " cafes</a></div>" +
      '<div class="grid">' + featured + "</div></div></section>" +
      '<section class="block" style="padding-top:0"><div class="wrap"><h2 style="font-size:clamp(1.4rem,3vw,1.9rem)">All cafes in Estancia, Iloilo</h2><p class="sub">Every coffee shop in the directory. Open a cafe for its address, menu and reviews.</p><ul class="linklist">' +
      CAFES.map(function (c) { return '<li><a href="' + href(c.slug) + '">' + esc(c.n) + "<span>" + esc(c.t) + " · " + esc(c.area || "Estancia") + "</span></a></li>"; }).join("") + "</ul></div></section>" +
      '<section class="block" style="padding-top:0"><div class="wrap"><div class="panel"><h2>Know a cafe that is missing?</h2><p class="sub" style="margin-bottom:14px">Cafe owners and regulars can suggest a new coffee shop for the directory.</p><a class="btn" href="' + href("suggest") + '">Suggest a cafe</a></div></div></section>';
  }

  function viewMap(sel) {
    var out = CAFES.filter(function (c) { return c.x == null; });
    return '<section class="block"><div class="wrap"><div class="head"><div><h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">Map of coffee shops in Estancia, Iloilo</h1><p class="sub">Select a cafe from the list to show its location. Pan and zoom the embedded Google Map.</p></div></div>' +
      '<div class="maplayout"><div class="mapbox real-map" id="mapHost">' + googleMapFrame("Estancia, Iloilo, Philippines", "Interactive Google Map of Estancia cafes", "mapFrame") + '</div><div class="mapside"><div id="mapInfo"></div><ul class="list" id="mapList" aria-label="Cafes on the map">' +
      CAFES.map(function (c) { return '<li><button data-id="' + c.id + '"><span class="n">' + (c.x == null ? "–" : c.id) + "</span><span>" + esc(c.n) + "</span></button></li>"; }).join("") + "</ul>" +
      (out.length ? '<p class="note">' + esc(out.map(function (c) { return c.n; }).join(", ")) + " is outside the Estancia town map. Use its Google Maps link.</p>" : "") +
      "</div></div></div></section>";
  }
  function showInfo(id) {
    var c = CAFES.filter(function (x) { return x.id === id; })[0];
    var host = document.getElementById("mapInfo"); if (!host) return;
    if (!c) { host.innerHTML = '<div class="info"><h3>Pick a cafe</h3><p class="meta" style="margin:0">Select a cafe from the list to see its details and map location.</p></div>'; return; }
    var a = avg(c.id);
    var mapFrame = document.getElementById("mapFrame");
    if (mapFrame) mapFrame.src = googleMapUrl(c.n + " " + (c.address || ((c.area || "Estancia") + ", Iloilo, Philippines")));
    host.innerHTML = '<div class="info"><span class="tag">' + esc(c.t) + "</span><h3>" + esc(c.n) + '</h3><div class="meta">' + esc(c.area || "Estancia") + ", Iloilo · " + (a ? a.toFixed(1) + " / 5" : "No reviews yet") + '</div><div class="actions"><a class="btn" href="' + href(c.slug) + '">View profile</a><a class="btn ghost" target="_blank" rel="noopener" href="' + gmaps(c) + '">Open in Google Maps</a></div></div>';
    document.querySelectorAll("#mapList button").forEach(function (b) { b.classList.toggle("on", +b.dataset.id === id); });
  }
  function bindMap(sel) {
    document.querySelectorAll("#mapList button").forEach(function (b) { b.addEventListener("click", function () { showInfo(+b.dataset.id); }); });
    showInfo(sel || 0);
  }

  var filter = { q: QS.get("q") || "", type: "All" };
  function viewCafes() {
    return '<section class="block"><div class="wrap"><div class="head"><div><h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">Cafes in Estancia, Iloilo</h1><p class="sub">The full directory of coffee shops. Kinds of cafe are based on each cafe\'s name and will be refined as owners confirm details.</p></div></div>' +
      '<div class="tools"><input type="search" id="q" aria-label="Search cafes" placeholder="Search by name" value="' + esc(filter.q) + '"><div class="chips" id="chips" role="group" aria-label="Filter by kind of cafe">' +
      ["All"].concat(TYPES).map(function (t) { return '<button class="chip" data-t="' + t + '" aria-pressed="' + (filter.type === t) + '">' + t + "</button>"; }).join("") + '</div></div><p class="meta" id="count" aria-live="polite"></p><div id="results"></div></div></section>';
  }
  function renderResults() {
    var q = filter.q.trim().toLowerCase();
    var list = CAFES.filter(function (c) { return (filter.type === "All" || c.t === filter.type) && (!q || c.n.toLowerCase().indexOf(q) > -1); });
    document.getElementById("count").textContent = list.length + " of " + CAFES.length + " cafes";
    document.getElementById("results").innerHTML = list.length ? '<div class="grid">' + list.map(function (c) { return card(c, 2); }).join("") + "</div>" : '<div class="empty">No cafe matches that search. Try a shorter name or choose All.</div>';
  }
  function bindCafes() {
    document.getElementById("q").value = filter.q;
    document.getElementById("q").addEventListener("input", function (e) { filter.q = e.target.value; renderResults(); });
    document.querySelectorAll("#chips .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        filter.type = b.dataset.t;
        document.querySelectorAll("#chips .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderResults();
      });
    });
    renderResults();
  }

  function menuTable(title, rows) {
    var items = rows.map(function (row) {
      return "<li>" + esc(Array.isArray(row) ? row[0] : row) + "</li>";
    }).join("");
    return '<details open><summary>' + esc(title) + '</summary><ul class="menu-simple">' + items + "</ul></details>";
  }

  function anteikuMenuHtml() {
    var sections = [
      menuTable("Coffee", [
        ["Espresso", "\u20b160"], ["Caf\u00e9 Cubano", "\u20b175"], ["Affogato", "\u20b185"],
        ["Caf\u00e9 Americano", "\u20b190\u2013\u20b1110"], ["Cappuccino", "\u20b1110\u2013\u20b1120"],
        ["Caf\u00e9 Latte", "\u20b1110\u2013\u20b1120"], ["Vietnamese Coffee", "\u20b1130\u2013\u20b1145"],
        ["Caf\u00e9 Mocha", "\u20b1120\u2013\u20b1135"], ["Spanish Latte", "\u20b1120\u2013\u20b1145"],
        ["Caramel Macchiato", "\u20b1120\u2013\u20b1145"], ["Dirty Matcha Latte", "\u20b1125\u2013\u20b1140"]
      ]),
      menuTable("Non-Coffee Drinks", [
        ["Milky Choco", "\u20b1110\u2013\u20b1120"], ["Milky White Mocha", "\u20b1110\u2013\u20b1120"],
        ["Matcha Latte", "\u20b1130\u2013\u20b1140"], ["Strawberry Matcha", "\u20b1140\u2013\u20b1150"],
        ["Pink Drink", "\u20b1140\u2013\u20b1150"], ["Ginger Lemon Tea", "\u20b180"],
        ["Cocoa Crush", "\u20b1130\u2013\u20b1145"], ["Cream Cheese Milktea", "\u20b1120"]
      ]),
      menuTable("Frappe and Smoothies", [
        ["Cookies & Cream Frappe", "\u20b1115\u2013\u20b1125"], ["Chocolate Frappe", "\u20b1115\u2013\u20b1125"],
        ["Salted Caramel Frappe", "\u20b1115\u2013\u20b1125"], ["Biscoff Frappuccino", "\u20b1180"],
        ["Matcha Frappe", "\u20b1120\u2013\u20b1135"], ["Coffee Frappe", "\u20b1135\u2013\u20b1145"],
        ["Oreo Smoothie", "\u20b1150"], ["Chocolate Smoothie", "\u20b1150"], ["Mango Sticky Rice Smoothie", "\u20b1170"]
      ]),
      menuTable("Cakes and Pastries", [
        ["Biscoff Cake (slice)", "\u20b1170"], ["Blueberry Cake (slice)", "\u20b1150"],
        ["Ube Lecheflan Cake (slice)", "\u20b1150"], ["Carrot Cake (slice)", "\u20b1130"],
        ["Red Velvet Cake (slice)", "\u20b185"], ["Tiramisu (slice)", "\u20b1150"],
        ["Burnt Cheesecake", "\u20b1190"], ["Mango Sticky Rice", "\u20b1150"],
        ["Banana Loaf", "\u20b1150"], ["Banana Muffins", "\u20b155"],
        ["Cinnamon Roll Korean", "\u20b175"], ["Garlic Bun", "\u20b175"],
        ["Ensaymada", "\u20b175"], ["Cheese Roll", "\u20b145"], ["Cookies", "\u20b150"]
      ]),
      menuTable("Appetizers and Main Dishes", [
        ["Lumpia", "\u20b1130"], ["Fish Fillet", "\u20b1150"], ["Scallop Fillet", "\u20b1150"],
        ["Anteiku Fries", "\u20b1150"], ["Chicken Fries", "\u20b1150"], ["Nachos", "\u20b1250"],
        ["Siomai", "\u20b1135"], ["Chicken Pastil", "\u20b1130"], ["Anteiku Ramen", "\u20b1150"], ["Pork Adobo", "\u20b1170"]
      ]),
      menuTable("Sandwiches and Pasta", [
        ["Tuna Sandwich", "\u20b1130"], ["Chicken Sandwich", "\u20b1130"], ["Clubhouse", "\u20b1185"],
        ["Ham & Cheese with Fries", "\u20b1210"], ["Lasagna", "\u20b1140"], ["Mac & Cheese", "\u20b1120"], ["Chicken Pesto", "\u20b1130"]
      ])
    ];
    return '<div class="menu-details">' + sections.join("") + '<p class="meta" style="margin:4px 0 0">Menu selections and availability may change; confirm directly with the cafe.</p></div>';
  }

  function viewProfile(c) {
    var a = avg(c.id), todo = '<span class="todo">Not yet listed</span>';
    var revs = getReviews(c.id);
    var listingRating = c.listingRating ? ' · Listing rating: ' + c.listingRating.value.toFixed(1) + ' / 5 (' + c.listingRating.count + ' ratings)' : "";
    var address = c.address ? esc(c.address) : todo;
    if (c.address) address += ' · <a target="_blank" rel="noopener" href="' + gmaps(c) + '">Find on Google Maps</a>';
    else address += ' · <a target="_blank" rel="noopener" href="' + gmaps(c) + '">Find on Google Maps</a>';
    var hours = c.hours ? esc(c.hours) : todo;
    if (c.hoursNote) hours += '<span class="hours-note">' + esc(c.hoursNote) + '</span>';
    var contact = c.phone || c.email || c.facebook || c.contactNote ? [
      c.phone ? '<div><strong>Phone:</strong> <a href="tel:' + esc(c.phone.replace(/[^0-9+]/g, "")) + '">' + esc(c.phone) + '</a></div>' : "",
      c.email ? '<div><strong>Email:</strong> <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></div>' : "",
      c.facebook ? '<div><strong>Facebook:</strong> ' + esc(c.facebook) + '</div>' : "",
      c.contactNote ? '<div>' + esc(c.contactNote) + '</div>' : ""
    ].join("") : todo;
    var price = c.price ? esc(c.price) : todo;
    var payment = c.payment ? '<div><dt>Payment</dt><dd>' + esc(c.payment) + '</dd></div>' : "";
    var amenities = c.amenities || c.amenitiesNote ? (c.amenities && c.amenities.length ? '<ul class="menu-simple">' + c.amenities.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>" : "") + (c.amenitiesNote ? '<span class="hours-note">' + esc(c.amenitiesNote) + '</span>' : "") : todo;
    var menu = c.id === 1 ? anteikuMenuHtml() : c.menuSections ? '<div class="menu-details">' + c.menuSections.map(function (section) { return menuTable(section.title, section.items); }).join("") + '<p class="meta" style="margin:4px 0 0">' + esc(c.menuNote || "Menu selections may change; confirm availability with the cafe.") + '</p></div>' : c.menuItems ? '<div class="menu-details">' + menuTable("Drinks", c.menuItems) + '<p class="meta" style="margin:4px 0 0">' + esc(c.menuNote) + '</p></div>' : todo;
    var gallery = c.images ? '<div class="photo-gallery" aria-label="' + esc(c.n) + ' menu photos">' + c.images.map(function (image) { return '<figure><img src="' + esc(asset(image.src)) + '" alt="' + esc(image.alt) + '" width="400" height="300" loading="lazy" decoding="async"><figcaption>' + esc(image.label) + '</figcaption></figure>'; }).join("") + '</div>' : "";
    return '<div class="wrap"><p class="crumb"><a href="' + href("home") + '">Home</a> › <a href="' + href("cafes") + '">Cafes</a> › ' + esc(c.n) + '</p><div class="profile"><div>' +
      '<div class="cv">' + coverSvg(c, true) + '</div>' +
      gallery +
      '<div style="margin-top:20px"><span class="tag">' + esc(c.t) + '</span><h1 style="font-size:clamp(1.8rem,4vw,2.6rem);overflow-wrap:anywhere">' + esc(c.n) + '</h1><p class="meta" style="margin:6px 0 0">Coffee shop in ' + esc(c.area || "Estancia") + ", Iloilo" + (a ? " · " + starsHtml(a) + " " + a.toFixed(1) + " (" + revs.length + ")" : "") + listingRating + '</p><p style="margin:12px 0 0;max-width:62ch">' + esc(blurb(c)) + "</p></div>" +
      '<dl class="facts"><div><dt>Address</dt><dd>' + address + '</dd></div>' +
      "<div><dt>Opening hours</dt><dd>" + hours + "</dd></div><div><dt>Contact</dt><dd>" + contact + "</dd></div><div><dt>Price range</dt><dd>" + price + "</dd></div>" + payment + "<div><dt>Amenities</dt><dd>" + amenities + "</dd></div><div><dt>Menu</dt><dd>" + menu + "</dd></div></dl>" +
      '<p class="note">Do you run or visit ' + esc(c.n) + '? <a href="' + href("suggest") + (STATIC ? "?cafe=" + encodeURIComponent(c.n) : "") + '" id="updLink">Send the missing details</a> and the page can be completed.</p></div>' +
      '<div><div class="panel"><h2>Reviews</h2><div id="revList">' + revHtml(revs) + '</div></div>' +
      '<div class="panel" style="margin-top:18px"><h2>Write a review</h2><form id="revForm"><div class="lbl"><span id="rl">Your rating</span><div class="rate" role="radiogroup" aria-labelledby="rl">' +
      [5, 4, 3, 2, 1].map(function (n) { return '<input type="radio" name="stars" id="s' + n + '" value="' + n + '"' + (n === 5 ? " required" : "") + '><label for="s' + n + '" title="' + n + ' star' + (n > 1 ? "s" : "") + '"><span class="sr" style="position:absolute;left:-9999px">' + n + " stars</span>★</label>"; }).join("") + '</div></div>' +
      '<label for="rname">Your name<input type="text" id="rname" maxlength="40" required></label><label for="rtext">Your review<textarea id="rtext" maxlength="500" required></textarea></label><button class="btn" type="submit">Post review</button><div id="revMsg" aria-live="polite"></div></form>' +
      '<p class="meta" style="margin:12px 0 0">Reviews are stored in this browser on this device.</p></div></div></div>' + related(c) + '</div>';
  }
  function related(c) {
    var others = [1, 2, 3].map(function (k) { return CAFES[(c.id - 1 + k) % CAFES.length]; });
    return '<section class="related"><h2>More cafes in Estancia</h2><div class="grid">' + others.map(function (o) { return card(o, 3); }).join("") + "</div></section>";
  }
  function revHtml(revs) {
    if (!revs.length) return '<p class="meta" style="margin:0">No reviews yet. Be the first to rate this cafe.</p>';
    return revs.map(function (r) { return '<div class="review"><strong>' + esc(r.name) + "</strong> " + starsHtml(r.stars) + '<div class="meta">' + esc(r.date) + "</div><p>" + esc(r.text) + "</p></div>"; }).join("");
  }
  function bindProfile(c) {
    var f = document.getElementById("revForm");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var s = f.querySelector('input[name="stars"]:checked');
      if (!s) { document.getElementById("revMsg").textContent = "Choose a star rating first."; return; }
      addReview(c.id, { stars: +s.value, name: f.rname.value.trim(), text: f.rtext.value.trim(), date: new Date().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" }) });
      route();
    });
    if (!STATIC) document.getElementById("updLink").addEventListener("click", function () { prefill = c.n; });
    document.getElementById("revList").innerHTML = revHtml(getReviews(c.id));
  }

  var prefill = QS.get("cafe") || "";
  function viewSuggest() {
    return '<section class="block"><div class="wrap" style="max-width:720px"><h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">Suggest a coffee shop in Estancia</h1><p class="sub" style="margin:8px 0 22px">Cafe owners and visitors can propose a new coffee shop, or send the missing details for one that is already listed.</p>' +
      '<div class="panel"><form id="sugForm"><div class="two"><label for="sname">Cafe name<input type="text" id="sname" required value="' + esc(prefill) + '"></label><label for="sarea">Barangay or area<input type="text" id="sarea" placeholder="For example, Poblacion"></label></div>' +
      '<label for="saddr">Street address or landmark<input type="text" id="saddr" required></label><div class="two"><label for="shours">Opening hours<input type="text" id="shours" placeholder="For example, 8 AM to 9 PM daily"></label><label for="sphone">Contact number<input type="tel" id="sphone"></label></div>' +
      '<label for="snotes">Other details (price range, WiFi, quiet space, menu)<textarea id="snotes"></textarea></label><label for="srole">You are<select id="srole"><option>A visitor</option><option>The cafe owner</option><option>A staff member</option></select></label><button class="btn" type="submit" style="justify-self:start">Send suggestion</button></form><div id="sugOut"></div></div></div></section>';
  }
  // Suggestions are emailed through Web3Forms to the address the access key was created with.
  // Paste the access key between the quotes. While it is empty, suggestions stay on the device.
  var WEB3FORMS_KEY = "24d0740c-67ea-48e6-9e47-2b9687b31fd4";
  function bindSuggest() {
    var f = document.getElementById("sugForm");
    if (QS.get("cafe")) f.sname.value = QS.get("cafe");
    var out = document.getElementById("sugOut");
    function saveLocal(txt) { var list = store("ecf-suggestions") || memory.suggestions; list.push(txt); memory.suggestions = list; store("ecf-suggestions", list); }
    function showCopy(txt, why) {
      out.innerHTML = '<div class="ok" style="margin-top:18px"><strong>' + why + '</strong><p class="meta" style="margin:4px 0 0">Copy the text below and pass it on to the Estancia Coffee Finder team.</p><pre id="sugTxt"></pre><button class="btn ghost" type="button" id="copyBtn">Copy suggestion</button> <span id="copyMsg" aria-live="polite"></span></div>';
      document.getElementById("sugTxt").textContent = txt;
      document.getElementById("copyBtn").addEventListener("click", function () {
        var m = document.getElementById("copyMsg");
        function sel() { var r = document.createRange(); r.selectNodeContents(document.getElementById("sugTxt")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); m.textContent = "Press copy on your device to finish."; }
        try { navigator.clipboard.writeText(txt).then(function () { m.textContent = "Copied."; }, sel); } catch (err) { sel(); }
      });
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var txt = ["Cafe: " + f.sname.value, "Area: " + (f.sarea.value || "n/a"), "Address: " + f.saddr.value, "Hours: " + (f.shours.value || "n/a"), "Contact: " + (f.sphone.value || "n/a"), "Notes: " + (f.snotes.value || "n/a"), "From: " + f.srole.value].join("\n");
      saveLocal(txt);
      if (!WEB3FORMS_KEY || WEB3FORMS_KEY === "YOUR_ACCESS_KEY_HERE" || !window.fetch) { showCopy(txt, "Suggestion saved on this device."); prefill = ""; return; }
      var btn = f.querySelector("button[type=submit]"); var label = btn.textContent; btn.disabled = true; btn.textContent = "Sending...";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: "Cafe suggestion: " + f.sname.value, from_name: "Estancia Coffee Finder", name: f.srole.value, message: txt, cafe: f.sname.value, area: f.sarea.value, address: f.saddr.value, hours: f.shours.value, contact: f.sphone.value, notes: f.snotes.value, role: f.srole.value, botcheck: "" })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.success) throw new Error(j.message || "failed");
        out.innerHTML = '<div class="ok" style="margin-top:18px"><strong>Thank you. Your suggestion was sent.</strong><p class="meta" style="margin:4px 0 0">The Estancia Coffee Finder team will review it.</p></div>';
        f.reset(); prefill = "";
      }).catch(function () {
        showCopy(txt, "We could not send your suggestion.");
      }).then(function () { btn.disabled = false; btn.textContent = label; });
    });
  }

  function viewAbout() {
    return '<section class="block"><div class="wrap" style="max-width:760px"><h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">About Estancia Coffee Finder</h1>' +
      '<p style="font-size:1.1rem;margin:16px 0">Estancia Coffee Finder is a local directory of coffee shops in Estancia, Iloilo. It helps residents, students, travelers and coffee lovers find a cafe in town, see what each one offers, and support small local businesses.</p>' +
      '<div class="panel" style="margin-bottom:18px"><h2>What you can do here</h2><ul style="margin:0;padding-left:20px;display:grid;gap:6px"><li>See every listed cafe on the map and open its details.</li><li>Browse the directory and filter by kind of cafe.</li><li>Open a cafe profile for its address, hours, contact and reviews.</li><li>Rate a cafe and write a review.</li><li>Suggest a new cafe or send missing details.</li></ul></div>' +
      '<p style="margin-top:22px"><a class="btn" href="' + href("map") + '">Open the map</a></p></div></section>';
  }

  // ---------- Router ----------
  var app = document.getElementById("app");
  var metaDesc = document.querySelector('meta[name="description"]');
  // In static mode the build writes each page's title and description, so the script leaves them alone.
  function setMeta(title, desc) { if (STATIC) return; document.title = title; if (metaDesc) metaDesc.setAttribute("content", desc); }
  var hydrated = !!app && app.getAttribute("data-prerendered") === "1";
  function render(html) { if (hydrated) { hydrated = false; return; } app.innerHTML = html; }
  function currentRoute() {
    var r = document.body.getAttribute("data-route") || QS.get("route");
    return r || (location.hash || "#home").slice(1) || "home";
  }
  function route() {
    var h = currentRoute();
    var c = CAFES.filter(function (x) { return x.slug === h; })[0];
    var active = c ? "cafes" : h;
    document.querySelectorAll("nav a").forEach(function (a) { a.getAttribute("data-r") === active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    if (c) {
      if (getReviews(c.id).length) hydrated = false;
      render(viewProfile(c)); bindProfile(c);
      setMeta(c.n + " | Coffee Shops in Estancia, Iloilo", c.n + " is a coffee shop in " + (c.area || "Estancia") + ", Iloilo. See location, details and reviews.");
    } else if (h === "map") {
      render(viewMap(0)); bindMap(0);
      setMeta("Map of Coffee Shops in Estancia, Iloilo", "Interactive map of cafes in Estancia, Iloilo. Find where to get coffee in Estancia.");
    } else if (h === "cafes") {
      render(viewCafes()); bindCafes();
      setMeta("Cafes in Estancia, Iloilo | Directory", "Directory of coffee shops and cafes in Estancia, Iloilo. Search and filter by kind of cafe.");
    } else if (h === "suggest") {
      render(viewSuggest()); bindSuggest();
      setMeta("Suggest a Cafe in Estancia, Iloilo", "Suggest a new coffee shop for the Estancia, Iloilo directory or send missing details.");
    } else if (h === "about") {
      render(viewAbout());
      setMeta("About Estancia Coffee Finder", "Estancia Coffee Finder is a local directory that promotes coffee shops in Estancia, Iloilo.");
    } else {
      render(viewHome());
      document.getElementById("homeSearch").addEventListener("submit", function (e) {
        e.preventDefault(); var q0 = document.getElementById("q-home").value;
        if (STATIC) { location.href = href("cafes") + (q0 ? "?q=" + encodeURIComponent(q0) : ""); } else { filter.q = q0; filter.type = "All"; location.hash = "#cafes"; }
      });
      setMeta("Estancia Coffee Finder | Coffee Shops in Estancia, Iloilo", "Where to find coffee in Estancia, Iloilo. Browse cafes on the map, read reviews and suggest a new cafe.");
    }
    window.scrollTo(0, 0);
  }
  // Old hash links such as #cafe-1-cafe-anteiku go to the matching real page.
  if (STATIC && location.hash.length > 1 && !QS.get("route")) {
    var legacy = location.hash.slice(1).replace(/^cafe-\d+-/, "");
    var known = Object.prototype.hasOwnProperty.call(PAGES, legacy) || CAFES.some(function (x) { return x.slug === legacy; });
    if (known) { location.replace(href(legacy)); return; }
  }
  window.ECF = { cafes: CAFES, blurb: blurb, metaDesc: describe, hasMenu: hasMenu, place: place };
  if (!STATIC) window.addEventListener("hashchange", route);
  route();
})();
