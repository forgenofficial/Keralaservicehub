import { ServiceCategory, ServiceProvider, Booking, Review, Complaint, Coupon, BlogPost, LocationArea } from '../types';

export const keralaDistricts: string[] = [
  "Malappuram", // Pilot district
  "Kozhikode",
  "Thrissur",
  "Ernakulam",
  "Palakkad",
  "Kannur",
  "Kottayam",
  "Thiruvananthapuram",
  "Kollam",
  "Alappuzha",
  "Pathanamthitta",
  "Idukki",
  "Wayanad",
  "Kasaragod"
];

export const pilotLocations: LocationArea[] = [
  {
    district: "Malappuram",
    city: "Kottakkal",
    pinCode: "676503",
    popularLocalities: ["Changuvetty", "Kottakkal Town", "Indianoor", "Edarikkode", "Ponmala", "Marakkara", "Othukkungal", "Venkitta"]
  },
  {
    district: "Malappuram",
    city: "Tirur",
    pinCode: "676101",
    popularLocalities: ["Tirur Town", "Thazhepalam", "Thunchan Parambu", "BP Angadi", "Alathiyoor"]
  },
  {
    district: "Malappuram",
    city: "Edappal",
    pinCode: "679576",
    popularLocalities: ["Edappal Junction", "Naduvattam", "Ayankalam", "Polpakara"]
  },
  {
    district: "Malappuram",
    city: "Ponnani",
    pinCode: "679577",
    popularLocalities: ["Ponnani Port", "Chandappadi", "Chamravattom", "Kuttippuram Road"]
  },
  {
    district: "Malappuram",
    city: "Parappur",
    pinCode: "676503",
    popularLocalities: ["Parappur Center", "Kottakkal Road", "Palathani"]
  },
  {
    district: "Malappuram",
    city: "Malappuram Town",
    pinCode: "676505",
    popularLocalities: ["Civil Station", "Down Hill", "Up Hill", "Kottappadi", "Varangode"]
  },
  {
    district: "Malappuram",
    city: "Manjeri",
    pinCode: "676121",
    popularLocalities: ["Court Road", "Vettekkode", "Kozhikode Road", "Pandikkad Road"]
  },
  {
    district: "Malappuram",
    city: "Perinthalmanna",
    pinCode: "679322",
    popularLocalities: ["Bypass Junction", "Angadippuram", "Pattambi Road", "Ooty Road"]
  }
];

export const initialCategories: ServiceCategory[] = [
  // HOME SERVICES
  {
    id: "cat-plumbing",
    name: "Plumbing",
    nameMl: "പ്ലംബിംഗ് സർവീസുകൾ",
    slug: "plumbing",
    group: "HOME SERVICES",
    iconName: "Wrench",
    description: "Tap leakage repair, pipeline fixing, bathroom fittings, sanitary installations, water tank cleaning & motor repairs.",
    descriptionMl: "പൈപ്പ് ലീക്ക്, ബാത്ത്റൂം ഫിറ്റിംഗ്സ്, വാട്ടർ ടാങ്ക് ക്ലീനിംഗ്, മോട്ടോർ റിപ്പയറിംഗ് തുടങ്ങിയ എല്ലാ പ്ലംബിംഗ് ജോലികളും.",
    startingPrice: 350,
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-electrical",
    name: "Electrical Works",
    nameMl: "ഇലക്ട്രിക്കൽ ജോലികൾ",
    slug: "electrical-works",
    group: "HOME SERVICES",
    iconName: "Zap",
    description: "Short circuit troubleshooting, fan & light installation, switchboard repair, home rewiring, inverter setup & KSEB meter support.",
    descriptionMl: "വയറിങ്, ഫാൻ & ലൈറ്റ് ഫിറ്റിംഗ്, സ്വിച്ച് ബോർഡ് റിപ്പയർ, ഇൻവെർട്ടർ ഇൻസ്റ്റാളേഷൻ തുടങ്ങിയ മുഴുവൻ ഇലക്ട്രിക്കൽ ജോലികൾ.",
    startingPrice: 300,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-cleaning",
    name: "Home Cleaning",
    nameMl: "വീട് വൃത്തിയാക്കൽ",
    slug: "home-cleaning",
    group: "HOME SERVICES",
    iconName: "Sparkles",
    description: "Standard residential cleaning, floor scrubbing, kitchen chimney & bathroom hygienic cleaning with eco-friendly solutions.",
    descriptionMl: "വീടുകൾ, ഫ്ലാറ്റുകൾ, അടുക്കള, ബാത്ത്റൂം എന്നിവ മികച്ച രീതിയിൽ കഴുകി വൃത്തിയാക്കൽ.",
    startingPrice: 799,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-deep-cleaning",
    name: "Deep Cleaning",
    nameMl: "ഡീപ് ക്ലീനിംഗ്",
    slug: "deep-cleaning",
    group: "HOME SERVICES",
    iconName: "Flame",
    description: "Intensive deep sanitization, sofa shampooing, carpet deep vacuuming, villa deep cleaning before events or festivals.",
    descriptionMl: "വിവാഹം, വീട്കൂടൽ, ഉത്സവങ്ങൾ എന്നിവയ്ക്ക് മുന്നോടിയായുള്ള സമ്പൂർണ്ണ ആഴത്തിലുള്ള വീട് ശുചീകരണം.",
    startingPrice: 1999,
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },
  {
    id: "cat-painting",
    name: "Painting",
    nameMl: "പെയിന്റിംഗ് സർവീസുകൾ",
    slug: "painting",
    group: "HOME SERVICES",
    iconName: "Paintbrush",
    description: "Interior & exterior wall painting, waterproof wall putty, texture designs, wood polish & weather-guard Kerala monsoon coating.",
    descriptionMl: "മഴക്കാല പ്രതിരോധ കോട്ടിംഗ്, ഇന്റീരിയർ & എക്സ്റ്റീരിയർ പെയിന്റിംഗ്, വാൾ പുട്ടി, വുഡ് പോളിഷിംഗ്.",
    startingPrice: 1200,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-carpenter",
    name: "Carpenter Services",
    nameMl: "ആശാരിപ്പണി / തടി ജോലികൾ",
    slug: "carpenter-services",
    group: "HOME SERVICES",
    iconName: "Hammer",
    description: "Door & window repairs, lock replacement, modular kitchen cabinetry, teak wood furniture repair & customized woodwork.",
    descriptionMl: "വാതിൽ, ജനൽ റിപ്പയർ, ലോക്ക് മാറ്റൽ, കിച്ചൻ കബോർഡ് നിർമ്മാണം, ഫർണിച്ചർ റിപ്പയറിംഗ്.",
    startingPrice: 450,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-ac-repair",
    name: "AC Installation and Repair",
    nameMl: "എ.സി ഇൻസ്റ്റാളേഷൻ & റിപ്പയറിംഗ്",
    slug: "ac-installation-repair",
    group: "HOME SERVICES",
    iconName: "Wind",
    description: "Split & window AC installation, gas refilling, foam coil cleaning, cooling issue diagnostics & annual maintenance service.",
    descriptionMl: "എ.സി സർവീസിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, കൂളിംഗ് പ്രശ്നങ്ങൾ പരിഹരിക്കൽ, ഇൻസ്റ്റാളേഷൻ & അൺഇൻസ്റ്റാളേഷൻ.",
    startingPrice: 599,
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-appliance-repair",
    name: "Appliance Repair",
    nameMl: "ഗൃഹോപകരണ റിപ്പയർ",
    slug: "appliance-repair",
    group: "HOME SERVICES",
    iconName: "Tv",
    description: "Refrigerator, washing machine, microwave oven, mixie, water purifier & induction cooker repairs with genuine spare parts.",
    descriptionMl: "ഫ്രിഡ്ജ്, വാഷിംഗ് മെഷീൻ, മിക്സി, വാട്ടർ പ്യൂരിഫയർ എന്നിവയുടെ വേഗത്തിലുള്ള തകരാർ പരിഹാരം.",
    startingPrice: 399,
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },

  // CONSTRUCTION SERVICES
  {
    id: "cat-daily-labour",
    name: "Daily Labour",
    nameMl: "ദിവസക്കൂലി തൊഴിലാളികൾ",
    slug: "daily-labour",
    group: "CONSTRUCTION SERVICES",
    iconName: "HardHat",
    description: "Hardworking, verified daily wage workers for earth work, material unloading, garden clearing, demolition & site assistance.",
    descriptionMl: "മണ്ണ് നീക്കൽ, സാധനങ്ങൾ ഇറക്കൽ, പറമ്പ് വൃത്തിയാക്കൽ, നിർമ്മാണ സഹായം എന്നിവയ്ക്ക് വിശ്വസ്തരായ തൊഴിലാളികൾ.",
    startingPrice: 850,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-mason-workers",
    name: "Mason Workers",
    nameMl: "കൽപ്പണി വിദഗ്ദ്ധർ (മേസ്തിരി)",
    slug: "mason-workers",
    group: "CONSTRUCTION SERVICES",
    iconName: "Blocks",
    description: "Skilled masons for bricklaying, plastering, tile & granite laying, compound wall construction & structural masonry repairs.",
    descriptionMl: "ചുവർ നിർമ്മാണം, തേപ്പ്, ടൈൽസ് & ഗ്രാനൈറ്റ് വിരിക്കൽ, കോമ്പൗണ്ട് വാൾ നിർമ്മാണം.",
    startingPrice: 1100,
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-contractors",
    name: "Contractors",
    nameMl: "ബിൽഡിംഗ് കോൺട്രാക്ടർമാർ",
    slug: "contractors",
    group: "CONSTRUCTION SERVICES",
    iconName: "Briefcase",
    description: "Licensed building contractors for residential homes, roof sheet works, commercial renovations & turnkey building projects.",
    descriptionMl: "വീട് നിർമ്മാണം, റൂഫിംഗ് ഷീറ്റ് ജോലികൾ, റിനോവേഷൻ എന്നിവ ഏറ്റെടുത്ത് നടത്തുന്ന പരിചയസമ്പന്നരായ കരാറുകാർ.",
    startingPrice: 5000,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },
  {
    id: "cat-construction-assistance",
    name: "Construction Assistance",
    nameMl: "നിർമ്മാണ സഹായ സേവനങ്ങൾ",
    slug: "construction-assistance",
    group: "CONSTRUCTION SERVICES",
    iconName: "Truck",
    description: "Scaffolding rental, concrete mixer machine support, rubble clearing, foundation excavation supervision & site helpers.",
    descriptionMl: "സ്കാഫോൾഡിംഗ്, കോൺക്രീറ്റ് മിക്സർ, അവശിഷ്ടങ്ങൾ നീക്കൽ എന്നിവയ്ക്കുള്ള സഹായം.",
    startingPrice: 1500,
    image: "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },

  // VEHICLE SERVICES
  {
    id: "cat-bike-mechanics",
    name: "Bike Mechanics",
    nameMl: "ബൈക്ക് മെക്കാനിക് സർവീസ്",
    slug: "bike-mechanics",
    group: "VEHICLE SERVICES",
    iconName: "Bike",
    description: "Two-wheeler breakdown assistance, puncture repair, engine tuning, oil change, brake overhaul & door-step bike inspection.",
    descriptionMl: "വഴിയിലായ ബൈക്ക് നന്നാക്കൽ, പഞ്ചർ ഒട്ടിക്കൽ, ഓയിൽ മാറ്റൽ, ബ്രേക്ക് സർവീസ്.",
    startingPrice: 250,
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-car-mechanics",
    name: "Car Mechanics",
    nameMl: "കാർ മെക്കാനിക് സർവീസ്",
    slug: "car-mechanics",
    group: "VEHICLE SERVICES",
    iconName: "Car",
    description: "Roadside emergency breakdown, battery jump-start, engine diagnostics, suspension inspection & doorstep car care.",
    descriptionMl: "കാർ വഴിയിൽ നിൽക്കുമ്പോഴുള്ള എമർജൻസി സഹായം, ബാറ്ററി ജമ്പ് സ്റ്റാർട്ട്, എൻജിൻ റിപ്പയറിംഗ്.",
    startingPrice: 500,
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-vehicle-repair",
    name: "Vehicle Repair",
    nameMl: "ജനറൽ വെഹിക്കിൾ റിപ്പയറിംഗ്",
    slug: "vehicle-repair",
    group: "VEHICLE SERVICES",
    iconName: "Cog",
    description: "Auto electrical repair, AC cooling restoration for cars, tyre replacement, denting and minor spray painting.",
    descriptionMl: "കാർ എ.സി സർവീസ്, ഓട്ടോ ഇലക്ട്രിക്കൽ പണികൾ, ടയർ മാറ്റൽ, ഡെന്റിംഗ് ജോലികൾ.",
    startingPrice: 650,
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },

  // OTHER SERVICES
  {
    id: "cat-gardening",
    name: "Gardening",
    nameMl: "തോട്ടപ്പണി & പുൽത്തകിടി",
    slug: "gardening",
    group: "OTHER SERVICES",
    iconName: "Trees",
    description: "Coconut tree climbing & harvesting, lawn mowing, terrace garden setup, organic fertilizer application & tree trimming.",
    descriptionMl: "തെങ്ങ് കയറ്റം, പുല്ല് വെട്ടൽ, ചെടികൾ വെട്ടി ഒരുക്കൽ, മട്ടുപ്പാവ് കൃഷി സജ്ജീകരണം.",
    startingPrice: 400,
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-pest-control",
    name: "Pest Control",
    nameMl: "കീടനാശിനി പ്രയോഗം",
    slug: "pest-control",
    group: "OTHER SERVICES",
    iconName: "ShieldAlert",
    description: "Termite eradication, mosquito misting, rodent control, bedbug treatment & herbal anti-cockroach treatments with warranty.",
    descriptionMl: "ചിതൽ നിർമ്മാർജ്ജനം, കൊതുക് നശീകരണം, എലി നിയന്ത്രണം, സുരക്ഷിതമായ കീടനാശിനി സേവനങ്ങൾ.",
    startingPrice: 899,
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },
  {
    id: "cat-moving-assistance",
    name: "Moving Assistance",
    nameMl: "വീട് മാറ്റൽ & പാക്കിംഗ്",
    slug: "moving-assistance",
    group: "OTHER SERVICES",
    iconName: "Package",
    description: "House shifting, heavy furniture packing, safe loading/unloading, local pickup truck arrangements across Malappuram.",
    descriptionMl: "വീട്ടുസാധനങ്ങൾ പൊതിഞ്ഞ് സുരക്ഷിതമായി മാറ്റിസ്ഥാപിക്കൽ, ലോഡിംഗ് & അൺലോഡിംഗ്.",
    startingPrice: 1800,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  },
  {
    id: "cat-delivery-services",
    name: "Delivery Services",
    nameMl: "ലോക്കൽ ഡെലിവറി സർവീസ്",
    slug: "delivery-services",
    group: "OTHER SERVICES",
    iconName: "Truck",
    description: "Express same-day document and parcel courier, grocery delivery, medicine pickup from Kottakkal Arya Vaidya Sala pharmacies.",
    descriptionMl: "കോട്ടക്കൽ ടൗൺ പരിസരങ്ങളിലെ അതിവേഗ പാഴ്സൽ, ആര്യവൈദ്യശാല മരുന്ന് ഡെലിവറി.",
    startingPrice: 120,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: false
  },
  {
    id: "cat-general-maintenance",
    name: "General Maintenance",
    nameMl: "ജനറൽ മെയിന്റനൻസ്",
    slug: "general-maintenance",
    group: "OTHER SERVICES",
    iconName: "Tool",
    description: "Curtain rod hanging, TV wall mounting, water leakage quick-fix, silicon caulking, door closer fixing & general handyman tasks.",
    descriptionMl: "ടിവി വാൾ മൗണ്ടിംഗ്, കർട്ടൻ റോഡ് ഫിറ്റിംഗ്, ചെറിയ റിപ്പയറുകൾ ചെയ്യുന്ന ഹാൻഡിമാൻ സർവീസ്.",
    startingPrice: 299,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    active: true,
    popular: true
  }
];

export const initialProviders: ServiceProvider[] = [
  {
    id: "prov-1",
    name: "Manaf Kottakkal (K. Manaf)",
    nameMl: "കെ. മനാഫ് കോട്ടക്കൽ",
    email: "manaf.electrician@gmail.com",
    phone: "+91 94471 28910",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Changuvetty", "Edarikkode", "Indianoor", "Parappur"],
    serviceCategoryIds: ["cat-electrical", "cat-appliance-repair"],
    skills: ["Govt Wireman License B-Grade", "3-Phase Panel Board", "Inverter Installation", "LED Concealed Lighting", "Emergency Short Circuit"],
    experienceYears: 12,
    description: "Kerala Govt Certified Wireman with 12 years of hands-on experience in residential & commercial wiring in Kottakkal and nearby panchayats. Fast response for emergency short circuits and power disruptions.",
    startingRate: 350,
    rateType: "inspection_fee",
    rating: 4.9,
    reviewsCount: 142,
    completedJobsCount: 388,
    verificationStatus: "verified",
    documents: [
      { id: "doc-1", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_manaf.pdf", uploadDate: "2024-01-15" },
      { id: "doc-2", name: "Kerala Electrical Licensing Board License", type: "Trade License", fileUrl: "/docs/wireman_license_manaf.pdf", uploadDate: "2024-01-15" }
    ],
    isAvailable: true,
    featured: true,
    joinedDate: "2024-01-15"
  },
  {
    id: "prov-2",
    name: "Suresh Kumar P.",
    nameMl: "സുരേഷ് കുമാർ പി.",
    email: "suresh.plumbing.kottakkal@gmail.com",
    phone: "+91 98462 45112",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Changuvetty", "Ponmala", "Othukkungal", "Tirur"],
    serviceCategoryIds: ["cat-plumbing", "cat-general-maintenance"],
    skills: ["CPVC/PVC Piping", "Bathroom Concealed Fittings", "Pressure Pump Installation", "Water Tank Deep Cleaning", "Leakage Detection"],
    experienceYears: 15,
    description: "Senior Master Plumber specializing in modern bathroom concealed fittings, automatic water tank controller installation, and stubborn leakage troubleshooting with zero wall damage.",
    startingRate: 400,
    rateType: "inspection_fee",
    rating: 4.8,
    reviewsCount: 118,
    completedJobsCount: 295,
    verificationStatus: "verified",
    documents: [
      { id: "doc-3", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_suresh.pdf", uploadDate: "2024-02-10" },
      { id: "doc-4", name: "ITI Plumber Trade Certificate", type: "Skill Diploma", fileUrl: "/docs/iti_suresh.pdf", uploadDate: "2024-02-10" }
    ],
    isAvailable: true,
    featured: true,
    joinedDate: "2024-02-10"
  },
  {
    id: "prov-3",
    name: "Malabar Sparkle Cleaners (Nasir & Team)",
    nameMl: "മലബാർ സ്പാർക്കിൾ ക്ലീനേഴ്സ്",
    email: "nasir.cleaners@gmail.com",
    phone: "+91 97455 33201",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Edarikkode", "Marakkara", "Malappuram Town", "Tirur"],
    serviceCategoryIds: ["cat-cleaning", "cat-deep-cleaning"],
    skills: ["Industrial Vacuuming", "Sofa & Mattress Shampooing", "Kitchen Degreasing", "Bathroom Acid-Free Scrubbing", "Post-Construction Clean"],
    experienceYears: 7,
    description: "Professional cleaning squad equipped with high-pressure rotary floor scrubbers and eco-friendly chemicals. We restore shine to villas and flats across Malappuram.",
    startingRate: 850,
    rateType: "fixed",
    rating: 4.9,
    reviewsCount: 89,
    completedJobsCount: 210,
    verificationStatus: "verified",
    documents: [
      { id: "doc-5", name: "GST & Udyam Registration", type: "Trade License", fileUrl: "/docs/udyam_nasir.pdf", uploadDate: "2024-03-05" }
    ],
    isAvailable: true,
    featured: true,
    joinedDate: "2024-03-05"
  },
  {
    id: "prov-4",
    name: "Razak Kool Air Solutions",
    nameMl: "റസാഖ് കൂൾ എയർ സർവീസ്",
    email: "razak.acservices@gmail.com",
    phone: "+91 95260 78945",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Tirur", "Edappal", "Ponnani", "Changuvetty"],
    serviceCategoryIds: ["cat-ac-repair"],
    skills: ["Inverter AC Diagnostics", "R32/R410 Gas Charging", "Jet Pump Foam Wash", "Copper Piping", "Compressor Replacement"],
    experienceYears: 9,
    description: "Certified HVAC Technician. Specializes in Daikin, Voltas, LG, and Blue Star inverter split AC servicing. Fast pressure jet cleaning to prevent foul odor and power wastage.",
    startingRate: 599,
    rateType: "fixed",
    rating: 4.7,
    reviewsCount: 96,
    completedJobsCount: 240,
    verificationStatus: "verified",
    documents: [
      { id: "doc-6", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_razak.pdf", uploadDate: "2024-03-20" }
    ],
    isAvailable: true,
    featured: false,
    joinedDate: "2024-03-20"
  },
  {
    id: "prov-5",
    name: "Mohanachandran Achari (Wood Arts)",
    nameMl: "മോഹനചന്ദ്രൻ ആശാരി",
    email: "mohana.carpenter@gmail.com",
    phone: "+91 94467 11902",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Indianoor", "Venkitta", "Parappur", "Malappuram Town"],
    serviceCategoryIds: ["cat-carpenter", "cat-general-maintenance"],
    skills: ["Teak & Rosewood Restoration", "Godrej Lock Installation", "Modular Kitchen Woodwork", "Window Shutter Alignment", "Plywood Furniture"],
    experienceYears: 22,
    description: "Traditional and modern carpentry expert with over two decades of fine timber experience. Trusted for solid teak works, flawless lock fittings, and kitchen cupboard solutions.",
    startingRate: 500,
    rateType: "hourly",
    rating: 4.9,
    reviewsCount: 76,
    completedJobsCount: 180,
    verificationStatus: "verified",
    documents: [
      { id: "doc-7", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_mohana.pdf", uploadDate: "2024-04-01" }
    ],
    isAvailable: true,
    featured: true,
    joinedDate: "2024-04-01"
  },
  {
    id: "prov-6",
    name: "Al-Ameen Two Wheeler Clinic (Ashraf)",
    nameMl: "അൽ-അമീൻ ടു വീലർ ക്ലിനിക് (അഷ്റഫ്)",
    email: "ashraf.mechanic@gmail.com",
    phone: "+91 98478 55661",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Changuvetty", "Edarikkode"],
    serviceCategoryIds: ["cat-bike-mechanics", "cat-vehicle-repair"],
    skills: ["On-Spot Breakdown Assistance", "Tubeless Puncture Fix", "Royal Enfield & Scooter Specialist", "Battery Testing", "Clutch Overhaul"],
    experienceYears: 11,
    description: "Stranded on the road near Kottakkal or Changuvetty? Call Ashraf for quick on-spot bike start support, puncture repairs, and general oil servicing at your residence.",
    startingRate: 250,
    rateType: "inspection_fee",
    rating: 4.8,
    reviewsCount: 64,
    completedJobsCount: 155,
    verificationStatus: "verified",
    documents: [
      { id: "doc-8", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_ashraf.pdf", uploadDate: "2024-04-12" }
    ],
    isAvailable: true,
    featured: false,
    joinedDate: "2024-04-12"
  },
  {
    id: "prov-7",
    name: "Haneefa Master Mason Group",
    nameMl: "ഹനീഫ മേസ്തിരി & സംഘം",
    email: "haneefa.mason@gmail.com",
    phone: "+91 97441 89033",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Ponmala", "Marakkara", "Parappur", "Tirur"],
    serviceCategoryIds: ["cat-mason-workers", "cat-daily-labour", "cat-contractors"],
    skills: ["Laterite Stone Masonry", "Vitrified Tile Laying", "Compound Wall Plastering", "Waterproofing Plaster", "Concrete Structural Repairs"],
    experienceYears: 18,
    description: "Reliable team of master masons and helpers for residential additions, compound wall constructions, tile fixing, and foundation strengthening across Malappuram district.",
    startingRate: 1100,
    rateType: "hourly",
    rating: 4.7,
    reviewsCount: 52,
    completedJobsCount: 112,
    verificationStatus: "verified",
    documents: [
      { id: "doc-9", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_haneefa.pdf", uploadDate: "2024-05-02" }
    ],
    isAvailable: true,
    featured: false,
    joinedDate: "2024-05-02"
  },
  {
    id: "prov-8",
    name: "Shyam Sundar Painter",
    nameMl: "ശ്യാം സുന്ദർ പെയിന്റർ",
    email: "shyam.painting.kerala@gmail.com",
    phone: "+91 99460 34188",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Edarikkode", "Indianoor", "Malappuram Town"],
    serviceCategoryIds: ["cat-painting"],
    skills: ["Asian Paints Certified", "Monsoon Damp-Proofing", "Apex Ultima Exterior", "Royal Luxury Emulsion", "Spray Painting"],
    experienceYears: 8,
    description: "High quality wall painting with dust-free sanding machines and premium water-resistant primers tailored for Kerala's humid climate.",
    startingRate: 1200,
    rateType: "fixed",
    rating: 4.6,
    reviewsCount: 39,
    completedJobsCount: 88,
    verificationStatus: "verified",
    documents: [
      { id: "doc-10", name: "Aadhaar Card", type: "Aadhaar Card", fileUrl: "/docs/aadhaar_shyam.pdf", uploadDate: "2024-05-18" }
    ],
    isAvailable: true,
    featured: false,
    joinedDate: "2024-05-18"
  },
  // Pending Approval Provider (To test Admin verification)
  {
    id: "prov-pending-1",
    name: "Jamsheer K. (Quick Gardeners)",
    nameMl: "ജംഷീർ കെ.",
    email: "jamsheer.gardening@gmail.com",
    phone: "+91 96331 44552",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80",
    district: "Malappuram",
    city: "Kottakkal",
    serviceAreas: ["Kottakkal", "Changuvetty"],
    serviceCategoryIds: ["cat-gardening"],
    skills: ["Lawn Grass Cutting", "Coconut Tree Pruning", "Terrace Garden Landscaping"],
    experienceYears: 4,
    description: "Newly applied landscaping and coconut plucking service in Kottakkal awaiting verification review.",
    startingRate: 450,
    rateType: "hourly",
    rating: 0,
    reviewsCount: 0,
    completedJobsCount: 0,
    verificationStatus: "pending",
    documents: [
      { id: "doc-11", name: "Aadhaar Card Copy", type: "Aadhaar Card", fileUrl: "/docs/jamsheer_aadhaar.pdf", uploadDate: "2026-11-20" },
      { id: "doc-12", name: "Panchayat Trade Application", type: "Trade License", fileUrl: "/docs/panchayat_app.pdf", uploadDate: "2026-11-20" }
    ],
    isAvailable: false,
    featured: false,
    joinedDate: "2026-11-20"
  }
];

export const initialBookings: Booking[] = [
  {
    id: "KSH-BK-1001",
    customerId: "cust-1",
    customerName: "Priya Nair",
    customerPhone: "+91 94951 88200",
    customerEmail: "priya.nair@gmail.com",
    providerId: "prov-1",
    providerName: "Manaf Kottakkal (K. Manaf)",
    providerPhone: "+91 94471 28910",
    serviceId: "cat-electrical",
    serviceName: "Electrical Works",
    categoryGroup: "HOME SERVICES",
    date: "2026-11-26",
    timeSlot: "10:00 AM - 12:00 PM",
    address: {
      line1: "Near Arya Vaidya Sala Main Gate, Changuvetty",
      city: "Kottakkal",
      district: "Malappuram",
      pinCode: "676503",
      landmark: "Opposite Cooperative Bank"
    },
    notes: "Main hall chandelier light and ceiling fan switch spark issue.",
    estimatedAmount: 650,
    finalAmount: 650,
    commissionRate: 10,
    platformCommission: 65,
    providerEarnings: 585,
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    transactionId: "pay_rzp_test_8819024",
    status: "Confirmed",
    createdAt: "2026-11-23T09:30:00Z",
    updatedAt: "2026-11-23T10:15:00Z"
  },
  {
    id: "KSH-BK-1002",
    customerId: "cust-1",
    customerName: "Priya Nair",
    customerPhone: "+91 94951 88200",
    customerEmail: "priya.nair@gmail.com",
    providerId: "prov-2",
    providerName: "Suresh Kumar P.",
    providerPhone: "+91 98462 45112",
    serviceId: "cat-plumbing",
    serviceName: "Plumbing",
    categoryGroup: "HOME SERVICES",
    date: "2026-11-20",
    timeSlot: "02:00 PM - 04:00 PM",
    address: {
      line1: "Nair Villa, Changuvetty",
      city: "Kottakkal",
      district: "Malappuram",
      pinCode: "676503"
    },
    notes: "Kitchen sink drain blockage and mixer tap washer replacement.",
    estimatedAmount: 500,
    finalAmount: 500,
    commissionRate: 10,
    platformCommission: 50,
    providerEarnings: 450,
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    transactionId: "pay_rzp_test_7741029",
    status: "Completed",
    createdAt: "2026-11-19T14:20:00Z",
    updatedAt: "2026-11-20T16:30:00Z",
    reviewGiven: true
  },
  {
    id: "KSH-BK-1003",
    customerId: "cust-2",
    customerName: "Abdul Rahman",
    customerPhone: "+91 98470 12390",
    customerEmail: "rahman.kottakkal@yahoo.com",
    providerId: "prov-3",
    providerName: "Malabar Sparkle Cleaners (Nasir & Team)",
    providerPhone: "+91 97455 33201",
    serviceId: "cat-deep-cleaning",
    serviceName: "Deep Cleaning",
    categoryGroup: "HOME SERVICES",
    date: "2026-11-25",
    timeSlot: "09:00 AM - 01:00 PM",
    address: {
      line1: "Al-Huda Manzil, Near Indianoor Temple Road",
      city: "Kottakkal",
      district: "Malappuram",
      pinCode: "676503"
    },
    notes: "Full 3BHK villa deep cleaning before housewarming function.",
    estimatedAmount: 2800,
    finalAmount: 2800,
    commissionRate: 10,
    platformCommission: 280,
    providerEarnings: 2520,
    paymentStatus: "Pending",
    status: "Accepted",
    createdAt: "2026-11-22T11:00:00Z",
    updatedAt: "2026-11-22T11:45:00Z"
  },
  {
    id: "KSH-BK-1004",
    customerId: "cust-3",
    customerName: "Dr. Vinod Menon",
    customerPhone: "+91 94460 77122",
    customerEmail: "vinod.menon@avs.org",
    providerId: "prov-4",
    providerName: "Razak Kool Air Solutions",
    providerPhone: "+91 95260 78945",
    serviceId: "cat-ac-repair",
    serviceName: "AC Installation and Repair",
    categoryGroup: "HOME SERVICES",
    date: "2026-11-24",
    timeSlot: "04:00 PM - 06:00 PM",
    address: {
      line1: "Staff Quarters, Arya Vaidya Sala Hospital Campus",
      city: "Kottakkal",
      district: "Malappuram",
      pinCode: "676503"
    },
    notes: "Split AC cooling reduced and mild water dripping from indoor unit.",
    estimatedAmount: 750,
    finalAmount: 750,
    commissionRate: 10,
    platformCommission: 75,
    providerEarnings: 675,
    paymentStatus: "Paid",
    paymentMethod: "Card",
    transactionId: "pay_rzp_test_9921045",
    status: "In Progress",
    createdAt: "2026-11-23T18:00:00Z",
    updatedAt: "2026-11-24T09:00:00Z"
  }
];

export const initialReviews: Review[] = [
  {
    id: "rev-1",
    bookingId: "KSH-BK-1002",
    customerId: "cust-1",
    customerName: "Priya Nair",
    customerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    providerId: "prov-2",
    providerName: "Suresh Kumar P.",
    serviceName: "Plumbing",
    rating: 5,
    comment: "Suresh arrived exactly at 2 PM in Changuvetty. Quickly identified the sink drainage blockage and fitted the new mixer tap neatly without any extra mess. Highly recommended!",
    date: "2026-11-20",
    verifiedBooking: true,
    response: "Thank you madam for the kind words. Glad I could help!",
    status: "published"
  },
  {
    id: "rev-2",
    bookingId: "KSH-BK-998",
    customerId: "cust-4",
    customerName: "Muhammed Faizal",
    customerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    providerId: "prov-1",
    providerName: "Manaf Kottakkal (K. Manaf)",
    serviceName: "Electrical Works",
    rating: 5,
    comment: "Manaf is very genuine. Our inverter was not taking charge during power cut, other electricians suggested replacing the whole battery, but Manaf fixed a faulty fuse for just 350. Honest professional!",
    date: "2026-11-18",
    verifiedBooking: true,
    response: "Always happy to provide genuine advice! Thank you Faizal ikka.",
    status: "published"
  },
  {
    id: "rev-3",
    bookingId: "KSH-BK-995",
    customerId: "cust-5",
    customerName: "Deepa Ramesh",
    customerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    providerId: "prov-3",
    providerName: "Malabar Sparkle Cleaners (Nasir & Team)",
    serviceName: "Home Cleaning",
    rating: 5,
    comment: "Booked them for deep cleaning before our daughter's engagement in Kottakkal. The team of 4 came with modern machines and made our 10-year-old tile floor look brand new.",
    date: "2026-11-15",
    verifiedBooking: true,
    status: "published"
  }
];

export const initialComplaints: Complaint[] = [
  {
    id: "KSH-CMP-2026-1024",
    bookingId: "KSH-BK-980",
    customerId: "cust-6",
    customerName: "K. Haridasan",
    customerPhone: "+91 98461 22340",
    customerEmail: "haridasan.k@gmail.com",
    providerId: "prov-pending-1",
    providerName: "Quick Gardeners",
    category: "Provider Not Arrived",
    subject: "Provider delayed by 2 hours without call",
    description: "The gardening person was booked for 9 AM Sunday in Ponmala. Did not turn up till 11 AM and phone was initially not reachable.",
    status: "Resolved",
    createdAt: "2026-11-16T11:30:00Z",
    adminResponse: "Kerala Service Hub support spoke to the customer and issued full refund + ₹100 courtesy coupon KSHCARE. The provider has been issued a warning flag.",
    resolvedAt: "2026-11-16T15:00:00Z"
  },
  {
    id: "KSH-CMP-2026-1025",
    bookingId: "KSH-BK-1004",
    customerId: "cust-3",
    customerName: "Dr. Vinod Menon",
    customerPhone: "+91 94460 77122",
    customerEmail: "vinod.menon@avs.org",
    providerId: "prov-4",
    providerName: "Razak Kool Air Solutions",
    category: "Pricing Issues",
    subject: "Clarification on gas refill additional cost",
    description: "Wanted clarification whether inspection fee is waived if full gas refill service is completed.",
    status: "Under Review",
    createdAt: "2026-11-24T10:00:00Z",
    adminResponse: "Customer care team contacted Razak. The inspection fee is adjusted into the final invoice as per Kerala Service Hub transparent pricing guidelines."
  }
];

export const initialCoupons: Coupon[] = [
  {
    code: "KOTTAKKALFIRST",
    discountType: "fixed",
    discountValue: 100,
    minBookingValue: 400,
    description: "Flat ₹100 OFF on your first local service booking in Kottakkal pilot area.",
    validUntil: "2026-12-31",
    active: true
  },
  {
    code: "KERALA10",
    discountType: "percentage",
    discountValue: 10,
    maxDiscount: 250,
    minBookingValue: 500,
    description: "10% OFF on all home cleaning and appliance repair services across Malappuram.",
    validUntil: "2026-12-31",
    active: true
  },
  {
    code: "MONSOONSHIELD",
    discountType: "fixed",
    discountValue: 200,
    minBookingValue: 1200,
    description: "Special ₹200 savings on damp-proofing wall painting & roofing assistance.",
    validUntil: "2026-12-31",
    active: true
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "Essential Monsoon Home Maintenance Checklist for Kerala Houses",
    slug: "monsoon-home-maintenance-kerala",
    excerpt: "With heavy rains in Malappuram and coastal Kerala, prevent roof seepage, electrical tripping, and damp walls with these timely precautions.",
    content: "Kerala's monsoon is both a blessing and a challenge for homeowners. From Kottakkal to Tirur, continuous moisture can damage wall putty, clog storm water drains, and trigger electrical short circuits in external light points. Scheduling an annual pre-monsoon inspection by a certified electrician and clearing terrace gutters saves thousands of rupees in emergency repairs...",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    author: "Er. K. Radhakrishnan, Civil Consultant",
    readTime: "4 min read",
    date: "November 2026",
    category: "Home Care"
  },
  {
    id: "blog-2",
    title: "How to Choose a Reliable Plumber in Kottakkal: 5 Questions to Ask",
    slug: "how-to-choose-reliable-plumber-kottakkal",
    excerpt: "Never get overcharged for basic pipe leaks. Learn what credentials and warranties you should look for before hiring a plumbing technician.",
    content: "Finding a trustworthy plumber who arrives on time and uses standard ISI marked PVC/CPVC pipes is essential. In Kerala Service Hub, all plumbers are background-checked and agree to transparent upfront price estimates before touching a wrench...",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=600&q=80",
    author: "Kerala Service Hub Editorial Team",
    readTime: "3 min read",
    date: "November 2026",
    category: "Service Guide"
  },
  {
    id: "blog-3",
    title: "Why Inverter AC Servicing Saves up to 25% on your KSEB Electricity Bill",
    slug: "inverter-ac-servicing-kseb-bill-savings",
    excerpt: "Dust accumulation in your AC condenser forces the compressor to run at maximum wattage. Here's why regular jet foam washing pays for itself.",
    content: "In humid weather like Malappuram, AC cooling coils get choked with fine dust within 3-4 months. When airflow is blocked, the inverter compressor cannot throttle down, resulting in continuous high power draw on your KSEB meter...",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80",
    author: "HVAC Tech Insights",
    readTime: "5 min read",
    date: "November 2026",
    category: "Energy Saving"
  }
];

export const initialFaqs = [
  {
    question: "How does Kerala Service Hub verify service providers in Kottakkal?",
    answer: "Every provider must submit government-issued identification (Aadhaar Card, Kerala Electrical Licensing Board Wireman License, ITI diploma, or Trade license) and undergo address verification. Administrators physically review and approve profiles before granting the public 'Verified' badge."
  },
  {
    question: "What areas are currently covered in Malappuram?",
    answer: "Our initial pilot launch is centered in Kottakkal (Changuvetty, Town, Indianoor, Edarikkode, Ponmala, Marakkara, Parappur). We are rapidly expanding to Tirur, Edappal, Ponnani, and Malappuram Town before rolling out to all 14 districts of Kerala."
  },
  {
    question: "How does the platform commission work?",
    answer: "Kerala Service Hub operates on a transparent, commission-based marketplace model. Administrators configure the platform commission (typically 10%). For example, on a ₹1,000 service booking, platform commission is ₹100 and the service provider receives ₹900. No hidden fees or surprise charges for customers."
  },
  {
    question: "What payment options are supported?",
    answer: "Customers can pay via all major Indian digital methods including UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay/Visa/Mastercard Credit and Debit Cards, NetBanking (SBI, Federal Bank, South Indian Bank, Kerala Gramin Bank), and Cash on Service completion."
  },
  {
    question: "Can I cancel a booking if my schedule changes?",
    answer: "Yes, you can easily cancel through your Customer Dashboard. If cancelled before provider dispatch, any prepaid amount is immediately refunded to your original payment method within standard banking timelines."
  },
  {
    question: "How do I register as a Service Provider?",
    answer: "Click 'Become a Provider', fill in your personal details, select your service trade (e.g. Electrician, Plumber, Mason, Mechanic), upload your ID/license documents, and submit. Our verification desk will review and activate your verified provider dashboard within 24 hours."
  }
];
