/* ============================================================
   KINETIC — CONTENT
   Services, case studies, team, packages, testimonials, process
   and quote-builder options. Fictional clients, real prices.
   Replace text and image URLs here; the pages render themselves.
   ============================================================ */

window.AGENCY = {
  // Client names for the marquee. The same names are plain text, no logos.
  clients: [
    "Nokshi", "Padma Mobility", "Lumen Health", "Chawk Bazar Coffee",
    "Arohi", "Horizon Bank", "Bela", "Mrittika", "Tariq & Sons",
    "Ogro", "Dana", "Rongdhonu"
  ],

  // `hero: true` also shows a stat in the hero; `star` appends the rating star.
  stats: [
    { value: "09", label: "Years making things move", heroLabel: "Years in the studio", hero: true },
    { value: "68", label: "Brands launched and rebuilt", heroLabel: "Brands launched", hero: true },
    { value: "14", label: "Design awards, local and global" },
    { value: "4.9", label: "Average client rating out of five", heroLabel: "Average client rating", hero: true, star: true }
  ],

  // Services drive the expandable rows, quote cards and starting prices.
  services: [
    {
      id: "branding",
      no: "01",
      name: "Branding & identity",
      summary: "Naming, strategy and identity systems that give a business a voice worth remembering.",
      deliverables: [
        "Brand strategy and positioning",
        "Naming and verbal identity",
        "Logo, type and colour system",
        "Guidelines and launch templates"
      ],
      startingPrice: 120000,
      unit: "one-off",
      image: "https://images.pexels.com/photos/26576975/pexels-photo-26576975.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Logo design sketches and brand marks on a designer's desk"
    },
    {
      id: "web",
      no: "02",
      name: "Web design & development",
      summary: "Fast, expressive websites that look like the brand and behave like a product.",
      deliverables: [
        "UX research and wireframes",
        "Responsive interface design",
        "Front-end build and CMS",
        "Performance, SEO and handover"
      ],
      startingPrice: 180000,
      unit: "one-off",
      image: "https://images.pexels.com/photos/7988114/pexels-photo-7988114.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Web developer working on a site layout on a desktop screen"
    },
    {
      id: "app",
      no: "03",
      name: "App design & build",
      summary: "Product thinking and interface craft for apps people open more than once.",
      deliverables: [
        "Product strategy and scope",
        "User flows and prototypes",
        "iOS and Android interface design",
        "QA, release and iteration"
      ],
      startingPrice: 350000,
      unit: "one-off",
      image: "https://images.pexels.com/photos/3850263/pexels-photo-3850263.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Mobile app interface screens displayed on a smartphone"
    },
    {
      id: "social",
      no: "04",
      name: "Social media & content",
      summary: "A content engine that sounds like you, not like a template with your logo on it.",
      deliverables: [
        "Content strategy and pillars",
        "Monthly calendar and scripting",
        "Design, copy and motion",
        "Community and reporting playbook"
      ],
      startingPrice: 45000,
      unit: "month",
      image: "https://images.pexels.com/photos/15635241/pexels-photo-15635241.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Social media marketing content being planned on a phone"
    },
    {
      id: "film",
      no: "05",
      name: "Video production",
      summary: "Films with a point of view — from a 15-second cutdown to a brand documentary.",
      deliverables: [
        "Concept, script and storyboard",
        "Direction, crew and shoot",
        "Edit, sound design and colour grade",
        "Platform-ready cutdowns"
      ],
      startingPrice: 90000,
      unit: "one-off",
      image: "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Film production set with a cinema camera and crew"
    },
    {
      id: "seo",
      no: "06",
      name: "SEO & growth",
      summary: "Technical fixes, useful content and measurement that connects traffic to revenue.",
      deliverables: [
        "Technical and content audit",
        "Keyword and intent map",
        "On-page and editorial plan",
        "Monthly reporting and iteration"
      ],
      startingPrice: 35000,
      unit: "month",
      image: "https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&w=1200",
      imageAlt: "Laptop displaying an analytics dashboard in a studio workspace"
    }
  ],

  // Process steps shown on the landing page.
  process: [
    {
      id: "discover",
      no: "01",
      name: "Discover",
      length: "1–2 weeks",
      text: "We interview your team, customers and competitors, then write a short, sharp brief we all sign off on."
    },
    {
      id: "design",
      no: "02",
      name: "Design",
      length: "2–3 weeks",
      text: "Direction boards, identity or interface routes. You see two or three real directions, not twenty maybes."
    },
    {
      id: "build",
      no: "03",
      name: "Build",
      length: "3–6 weeks",
      text: "Designers and developers work in the same room. You get a staging link every Friday and notes are welcome."
    },
    {
      id: "launch",
      no: "04",
      name: "Launch",
      length: "3–5 days",
      text: "QA on real devices, content loaded, analytics wired, team trained. We stay on call through the first week."
    },
    {
      id: "grow",
      no: "05",
      name: "Grow",
      length: "Ongoing",
      text: "Monthly reviews, experiments and fresh content. The launch is the starting line, not the finish."
    }
  ],

  // Case studies. `id` becomes work.html?id=...; gallery images need src, alt, caption.
  work: [
    {
      id: "nokshi",
      client: "Nokshi",
      title: "A handloom label, rebuilt for a new generation",
      category: "branding",
      categoryLabel: "Branding",
      year: 2025,
      summary: "A 30-year-old handloom label with a new identity, packaging system and launch campaign.",
      cover: "https://images.pexels.com/photos/5706015/pexels-photo-5706015.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Nokshi business cards on a warm coral surface",
      gallery: [
        {
          src: "https://images.pexels.com/photos/8490097/pexels-photo-8490097.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Business cards and stationery arranged on a dark studio desk",
          caption: "The stationery suite, printed on uncoated 350gsm stock."
        },
        {
          src: "https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Brand identity materials and packaging mockups laid out together",
          caption: "Identity in the wild: cards, tags and tissue."
        },
        {
          src: "https://images.pexels.com/photos/5706020/pexels-photo-5706020.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Stacked printed business cards from the Nokshi brand suite",
          caption: "The final card suite, ready for production."
        }
      ],
      challenge: "Nokshi had three decades of craft credibility and almost no relevance to buyers under 35. The sarees were beautiful; the brand looked like an office supply cupboard. Retail partners were ageing out and the family was split between modernising and leaving it exactly as it was.",
      solution: "We kept the archive and rebuilt the language around it. A custom wordmark drawn from jacquard loom cards, a warm coral-and-oxblood palette, and a photography direction that puts the weaver in the frame. Packaging was designed for gifting first, shipping second, and the launch film was shot in the family's own workshop in Tangail.",
      results: [
        { value: 48, prefix: "+", suffix: "%", label: "brand recall in a post-launch survey" },
        { value: 9, prefix: "", suffix: " days", label: "for the launch collection to sell out" },
        { value: 3, prefix: "", suffix: " markets", label: "Dhaka, Kolkata and Dubai stockists" }
      ],
      services: ["Branding", "Packaging", "Art direction"],
      color: "#FF5A1F",
      testimonial: {
        quote: "They understood the archive before they touched it. The new identity still feels like our grandmother's work — just louder, and finally on our terms.",
        name: "Mehjabin Karim",
        role: "Founder, Nokshi",
        photo: "https://images.pexels.com/photos/36646353/pexels-photo-36646353.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop"
      }
    },
    {
      id: "padma-mobility",
      client: "Padma Mobility",
      title: "Charging, made obvious",
      category: "web",
      categoryLabel: "Web design",
      year: 2026,
      summary: "A booking and operations platform for 140 EV charging bays across Bangladesh.",
      cover: "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Website design displayed on a computer monitor",
      gallery: [
        {
          src: "https://images.pexels.com/photos/7988114/pexels-photo-7988114.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Web development workspace with code and interface design",
          caption: "The booking flow, built as a single-page app with live bay availability."
        },
        {
          src: "https://images.pexels.com/photos/15717262/pexels-photo-15717262.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Laptop screen showing a clean website layout",
          caption: "Driver-facing site: find a bay, reserve, pay, charge."
        }
      ],
      challenge: "Padma had chargers in 11 cities and a booking experience held together by a phone number and a spreadsheet. Drivers could not tell whether a bay was free, broken or blocked by a parked truck. The operations team was fielding 200 calls a day.",
      solution: "We mapped the actual journey — driver, bay, payment, support — and built a booking site around live availability. A bold, high-contrast interface works in sunlight, the map loads in under a second on 3G, and a lightweight ops dashboard lets the team mark bays offline in two taps.",
      results: [
        { value: 212, prefix: "+", suffix: "%", label: "increase in online bookings" },
        { value: 1.2, prefix: "", suffix: "s", label: "median page load on 3G" },
        { value: 4.8, prefix: "", suffix: "/5", label: "post-launch driver rating" }
      ],
      services: ["UX strategy", "Web design", "Development", "SEO"],
      color: "#D4FF3F",
      testimonial: {
        quote: "The site paid for itself in six weeks. More importantly, our support team stopped being a call centre and started running the network.",
        name: "Fahim Rahman",
        role: "CEO, Padma Mobility",
        photo: "https://images.pexels.com/photos/8832159/pexels-photo-8832159.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop"
      }
    },
    {
      id: "lumen-health",
      client: "Lumen Health",
      title: "Care that fits in a pocket",
      category: "app",
      categoryLabel: "App design",
      year: 2026,
      summary: "A telemedicine app for first-time internet users, designed in Bangla first.",
      cover: "https://images.pexels.com/photos/36747234/pexels-photo-36747234.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Mobile app interface design displayed on a phone",
      gallery: [
        {
          src: "https://images.pexels.com/photos/3850263/pexels-photo-3850263.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Collection of mobile app screens on a smartphone",
          caption: "Three core flows: find a doctor, consult, follow up."
        },
        {
          src: "https://images.pexels.com/photos/3756879/pexels-photo-3756879.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Person holding a smartphone showing an app",
          caption: "Tested with 40 patients in Narayanganj and Sylhet."
        }
      ],
      challenge: "Most telemedicine apps assume fluent English, a fast phone and a credit card. Lumen's patients often had none of the three. The first version had a 22% drop-off before the consultation screen and a support queue full of password resets.",
      solution: "We rebuilt onboarding around a phone number and an OTP, moved Bangla to the default language, and replaced typed forms with large illustrated choices. Doctors can join a consultation from WhatsApp, and the prescription arrives as a plain image the patient can show at a pharmacy. The visual system is calm, high-contrast and readable at 200% text size.",
      results: [
        { value: 42, prefix: "", suffix: "k", label: "app downloads in the first year" },
        { value: 4.7, prefix: "", suffix: "★", label: "average App Store rating" },
        { value: 61, prefix: "", suffix: "%", label: "of patients return within 90 days" }
      ],
      services: ["Product strategy", "UX research", "App design", "Build"],
      color: "#7C5CFF",
      testimonial: {
        quote: "They tested with our actual patients, not their friends. The app is the first product we have shipped that our mothers can use without calling us.",
        name: "Dr. Ayesha Siddiqua",
        role: "Head of Product, Lumen Health",
        photo: "https://images.pexels.com/photos/7581115/pexels-photo-7581115.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop"
      }
    },
    {
      id: "chawk-coffee",
      client: "Chawk Bazar Coffee",
      title: "The 6am film",
      category: "film",
      categoryLabel: "Film",
      year: 2025,
      summary: "A brand film and 12 social cutdowns shot across one long Dhaka morning.",
      cover: "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Film crew on a production set with cinema camera",
      gallery: [
        {
          src: "https://images.pexels.com/photos/10024703/pexels-photo-10024703.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Professional video camera on a tripod set up for filming",
          caption: "One camera, one morning, no studio."
        },
        {
          src: "https://images.pexels.com/photos/6883812/pexels-photo-6883812.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Videographer filming a scene with a camera",
          caption: "The crew moving between Chawk Bazar and the roastery."
        }
      ],
      challenge: "Chawk Bazar Coffee wanted a film that felt like the city, not like a coffee advert shot in a European kitchen. The budget was modest, the window was one morning, and the founder wanted to be in it without looking like he was acting.",
      solution: "We wrote a 90-second script around the first hour of the day: the roast, the rickshaw, the first cup. A two-person crew, available light, and a sound design built from the market itself. Twelve vertical cutdowns were edited from the same footage, each with a different hook, for a month of social.",
      results: [
        { value: 1.8, prefix: "", suffix: "M", label: "views across platforms" },
        { value: 37, prefix: "+", suffix: "%", label: "weekend footfall after launch" },
        { value: 12, prefix: "", suffix: "", label: "social cutdowns from one shoot" }
      ],
      services: ["Concept", "Direction", "Film", "Social cutdowns"],
      color: "#C2410C",
      testimonial: {
        quote: "I have been in three coffee films. This is the first one where I recognised the shop.",
        name: "Imran Chowdhury",
        role: "Founder, Chawk Bazar Coffee"
      }
    },
    {
      id: "arohi",
      client: "Arohi",
      title: "A skincare brand that talks back",
      category: "social",
      categoryLabel: "Social & content",
      year: 2026,
      summary: "A founder-led content system that turned a quiet skincare launch into a community.",
      cover: "https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Smartphone screen showing social media apps",
      gallery: [
        {
          src: "https://images.pexels.com/photos/15635241/pexels-photo-15635241.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Social media marketing content planning on a phone and notebook",
          caption: "The monthly content system: six formats, one voice."
        },
        {
          src: "https://images.pexels.com/photos/15555796/pexels-photo-15555796.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Social media manager working on content at a desk",
          caption: "Community replies handled in Bangla and English."
        }
      ],
      challenge: "Arohi launched with a good serum and no audience. Paid ads were expensive, the founder hated being on camera, and the first three months of posts looked like a pharmacy catalogue. Engagement was under 1%.",
      solution: "We built a content system around the questions customers actually asked: what is niacinamide, can I use it with retinol, why does my skin sting. The founder records voice notes; we turn them into carousels, short videos and a weekly AMA. Six repeatable formats, one visual language, and a reply playbook for the community team.",
      results: [
        { value: 3.4, prefix: "", suffix: "M", label: "organic reach in six months" },
        { value: 96, prefix: "+", suffix: "%", label: "increase in engagement rate" },
        { value: 18, prefix: "", suffix: "k", label: "customer posts using the hashtag" }
      ],
      services: ["Content strategy", "Social", "Motion", "Community"],
      color: "#FF8FB1",
      testimonial: {
        quote: "They made me sound like myself on camera, which I did not think was possible. The content calendar is now the easiest part of my week.",
        name: "Tahmina Chowdhury",
        role: "Co-founder, Arohi",
        photo: "https://images.pexels.com/photos/18890524/pexels-photo-18890524.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop"
      }
    },
    {
      id: "horizon-bank",
      client: "Horizon Bank",
      title: "Found before the ads",
      category: "seo",
      categoryLabel: "SEO & growth",
      year: 2025,
      summary: "A technical rebuild and editorial engine that tripled organic traffic for a retail bank.",
      cover: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Laptop showing a live analytics dashboard",
      gallery: [
        {
          src: "https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Laptop displaying Google Analytics in a modern workspace",
          caption: "Sixteen months of search performance, tracked weekly."
        },
        {
          src: "https://images.pexels.com/photos/5831343/pexels-photo-5831343.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Data analytics charts open on a laptop screen",
          caption: "Content clusters mapped to products and branches."
        }
      ],
      challenge: "Horizon spent most of its marketing budget on ads while its own help pages, branch pages and product explainers were invisible. The site had 4,000 URLs, duplicate metadata and a page speed score of 31 on mobile.",
      solution: "We cut the site to 900 useful URLs, rebuilt templates for speed, and wrote plain-language explainers for the questions people actually search: opening an account, remittance, student savings. Each cluster links to the relevant product and branch. No keyword stuffing, no AI filler; a human editor signs off every page.",
      results: [
        { value: 318, prefix: "+", suffix: "%", label: "organic sessions year on year" },
        { value: 94, prefix: "", suffix: "", label: "keywords ranking in the top three" },
        { value: 2.1, prefix: "", suffix: "M", label: "annual sessions from search" }
      ],
      services: ["Technical SEO", "Content strategy", "Analytics"],
      color: "#2F80ED",
      testimonial: {
        quote: "We stopped buying every click and started earning the ones that matter. The reporting is the first marketing deck our board actually reads.",
        name: "Rezaul Karim",
        role: "CMO, Horizon Bank",
        photo: "https://images.pexels.com/photos/12311572/pexels-photo-12311572.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop"
      }
    },
    {
      id: "bela",
      client: "Bela",
      title: "A softer kind of home",
      category: "branding",
      categoryLabel: "Branding",
      year: 2024,
      summary: "Identity, packaging and retail system for a handmade homeware studio.",
      cover: "https://images.pexels.com/photos/7318941/pexels-photo-7318941.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Hand holding a blank kraft tag above a wooden desk",
      gallery: [
        {
          src: "https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Brand identity collateral and packaging mockups",
          caption: "The tag, the wrap and the care card."
        },
        {
          src: "https://images.pexels.com/photos/26576975/pexels-photo-26576975.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Logo design process on a designer's desk",
          caption: "A wordmark drawn from the shape of a folded palm leaf."
        }
      ],
      challenge: "Bela's ceramics were sold in plain brown boxes with a sticker. Wholesale buyers loved the product but could not describe the brand, and direct sales were almost entirely word of mouth.",
      solution: "We built a quiet identity around the idea of a slower home: a soft green and clay palette, a hand-drawn wordmark, and packaging that doubles as a care guide. A modular label system lets a six-person studio print small batches without losing consistency.",
      results: [
        { value: 64, prefix: "+", suffix: "%", label: "increase in gift-set sales" },
        { value: 5, prefix: "", suffix: " days", label: "for the first batch to sell out" },
        { value: 22, prefix: "", suffix: "", label: "new stockists signed in a season" }
      ],
      services: ["Branding", "Packaging", "Retail design"],
      color: "#E9A53B"
    }
  ],

  // Team portraits. `photoAlt` is read by screen readers.
  team: [
    {
      name: "Nusrat Jahan",
      role: "Founder & creative director",
      focus: "Strategy, identity, the last 5%",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Nusrat Jahan, founder and creative director"
    },
    {
      name: "Arif Hossain",
      role: "Design director",
      focus: "Interface, type, art direction",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Arif Hossain, design director"
    },
    {
      name: "Farhana Rahman",
      role: "Strategy lead",
      focus: "Research, positioning, naming",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Farhana Rahman, strategy lead"
    },
    {
      name: "Tanvir Ahmed",
      role: "Technical director",
      focus: "Front-end, product, performance",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Tanvir Ahmed, technical director"
    },
    {
      name: "Sadia Islam",
      role: "Motion & film lead",
      focus: "Direction, edit, sound",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Sadia Islam, motion and film lead"
    },
    {
      name: "Rafi Chowdhury",
      role: "Growth lead",
      focus: "SEO, analytics, experiments",
      photo: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=600&h=700&q=80&crop=faces",
      photoAlt: "Rafi Chowdhury, growth lead"
    }
  ],

  // Culture strip. The first photo spans two rows on desktop.
  culture: [
    {
      src: "https://images.pexels.com/photos/6322360/pexels-photo-6322360.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Creative team discussing ideas around a desk in an art studio",
      caption: "Monday critique. Everyone shows work, nobody hides."
    },
    {
      src: "https://images.pexels.com/photos/22678638/pexels-photo-22678638.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Warm creative studio workspace with desks and plants",
      caption: "The studio in Banani, where the good chairs are."
    },
    {
      src: "https://images.pexels.com/photos/5256819/pexels-photo-5256819.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Team collaborating around a table with laptops",
      caption: "A Friday build session before a launch."
    }
  ],

  // Pricing cards. `price` is one-off, `monthly` is the retainer; null means “Let’s talk”.
  packages: [
    {
      id: "starter",
      name: "Starter",
      blurb: "For a focused launch or a brand that needs to look credible on day one.",
      price: 95000,
      monthly: 55000,
      period: "one-off project",
      monthlyPeriod: "per month, 3-month minimum",
      features: [
        "Brand direction or landing page",
        "Two rounds of revision",
        "3–4 week delivery",
        "One designer and one strategist",
        "Handover files and a 60-minute walkthrough"
      ],
      featured: false
    },
    {
      id: "growth",
      name: "Growth",
      blurb: "Our most popular build: identity, site and launch support in one team.",
      price: 240000,
      monthly: 120000,
      period: "one-off project",
      monthlyPeriod: "per month, 3-month minimum",
      features: [
        "Identity system and website",
        "Three rounds of revision",
        "6–8 week delivery",
        "Dedicated four-person pod",
        "Content starter kit for launch",
        "30 days of post-launch support"
      ],
      featured: true
    },
    {
      id: "custom",
      name: "Custom",
      blurb: "Products, campaigns and retainers that do not fit a box. Tell us the shape.",
      price: null,
      monthly: null,
      period: "scoped together",
      monthlyPeriod: "scoped together",
      features: [
        "App and product builds",
        "Campaigns and film",
        "Ongoing content retainer",
        "A dedicated cross-functional team",
        "Service agreement and response times"
      ],
      featured: false
    }
  ],

  // Testimonial slider. `work` links to the case study.
  testimonials: [
    {
      quote: "They understood the archive before they touched it. The new identity still feels like our grandmother's work — just louder, and finally on our terms.",
      name: "Mehjabin Karim",
      role: "Founder",
      company: "Nokshi",
      photo: "https://images.pexels.com/photos/36646353/pexels-photo-36646353.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop",
      work: "nokshi"
    },
    {
      quote: "We stopped buying every click and started earning the ones that matter. The reporting is the first marketing deck our board actually reads.",
      name: "Rezaul Karim",
      role: "Chief Marketing Officer",
      company: "Horizon Bank",
      photo: "https://images.pexels.com/photos/12311572/pexels-photo-12311572.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop",
      work: "horizon-bank"
    },
    {
      quote: "They made me sound like myself on camera, which I did not think was possible. The content calendar is now the easiest part of my week.",
      name: "Tahmina Chowdhury",
      role: "Co-founder",
      company: "Arohi",
      photo: "https://images.pexels.com/photos/18890524/pexels-photo-18890524.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop",
      work: "arohi"
    }
  ],

  // Plain-text awards; no external award logos are used.
  awards: [
    { title: "Studio of the Year", org: "Dhaka Design Week", year: "2025" },
    { title: "Gold — Brand Identity", org: "South Asia Creative Awards", year: "2025" },
    { title: "Site of the Day", org: "CSS Design Awards", year: "2024" },
    { title: "Featured Studio", org: "Behance Branding", year: "2024" }
  ],

  // FAQ accordion on the landing page.
  faqs: [
    {
      q: "How long does a project usually take?",
      a: "A brand or landing page takes 3–4 weeks. A full identity and website takes 6–8 weeks. Apps and campaigns run 8–14 weeks depending on scope. We share a dated plan before we start, and you get a staging link every Friday."
    },
    {
      q: "Do you work with clients outside Bangladesh?",
      a: "Yes. Around a third of our work is for teams in Singapore, the UAE and the UK. We work in your timezone for calls and use a shared Notion board so nothing depends on somebody being awake."
    },
    {
      q: "How do payments work?",
      a: "Projects are split into a 40% deposit and two milestone payments. Monthly retainers are billed at the start of each month. We accept bank transfer, bKash and card, and every payment is invoiced by the studio."
    },
    {
      q: "Who owns the work?",
      a: "You do, once the final invoice is paid. That includes source files, fonts we have licensed on your behalf, and the working files for your site or app. We keep the right to show the work in our portfolio unless you ask us not to."
    },
    {
      q: "Can you work with our in-house team?",
      a: "Often. We can lead a project, join as an embedded pod, or hand over a design system your developers build against. We will tell you honestly which model fits the brief and the budget."
    },
    {
      q: "What do you need from us to start?",
      a: "A named decision-maker, access to your existing assets, and about two hours a week for reviews. We handle the rest. If content is not ready, we can write it with you — it is a line item in the quote builder, not a surprise invoice."
    }
  ],

  // Quote-builder options. Fee multipliers live here; slider limits live in config.js.
  quote: {
    projectTypes: [
      { id: "newbrand", name: "A new brand", desc: "Naming, identity and launch", multiplier: 1 },
      { id: "website", name: "A website", desc: "Marketing site, store or platform", multiplier: 1.05 },
      { id: "app", name: "A mobile app", desc: "iOS, Android or both", multiplier: 1.3 },
      { id: "campaign", name: "A campaign", desc: "Launch, film or social push", multiplier: 0.9 },
      { id: "retainer", name: "An ongoing retainer", desc: "A team on call every month", multiplier: 0.75 }
    ],
    features: [
      { id: "ecommerce", name: "Online store or booking flow", price: 45000 },
      { id: "bilingual", name: "Bangla and English content", price: 25000 },
      { id: "cms", name: "CMS, blog or editorial", price: 20000 },
      { id: "motion", name: "Motion and interaction design", price: 30000 },
      { id: "copy", name: "Copywriting and content", price: 18000 },
      { id: "photo", name: "Photography or shoot", price: 40000 },
      { id: "analytics", name: "Analytics and tracking", price: 12000 },
      { id: "naming", name: "Naming and verbal identity", price: 40000 },
      { id: "packaging", name: "Packaging and print", price: 50000 }
    ],
    timelines: [
      { id: "flexible", name: "Flexible", desc: "5–8 weeks", multiplier: 0.95 },
      { id: "standard", name: "Standard", desc: "4–6 weeks", multiplier: 1 },
      { id: "fast", name: "Fast track", desc: "2–3 weeks", multiplier: 1.2 },
      { id: "asap", name: "ASAP", desc: "Under 2 weeks", multiplier: 1.4 }
    ],
    contentReady: [
      { id: "yes", name: "Yes, ready", desc: "Copy, images and brand assets are in hand" },
      { id: "partly", name: "Partly", desc: "Some content exists, some needs writing" },
      { id: "no", name: "Not yet", desc: "We will need help creating content" }
    ]
  }
};
