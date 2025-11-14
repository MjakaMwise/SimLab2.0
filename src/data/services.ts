import { Service } from "../types";

export const services: Service[] = [
  {
    id: "individual-membership",
    title: "Individual Membership",
    icon: "User",
    shortDescription: "Personal STEM journey",
    startingPrice: "Negotiable",
    targetAudience: ["Students", "Self-learners", "STEM Enthusiasts"],
    overview: {
      description: [
        "Unlock your full potential with SimLab Individual Membership - your gateway to comprehensive STEM education. Access cutting-edge virtual labs, earn certifications, and gain hands-on experience in our physical facilities.",
        "Perfect for students seeking to enhance their science skills, prepare for competitions, or explore STEM subjects beyond the classroom. Our membership combines online convenience with real-world experimentation.",
        "Join a community of passionate learners and gain access to resources that will transform your understanding of science.",
      ],
      whoThisIsFor: [
        "High school students pursuing science subjects",
        "University students seeking practical lab experience",
        "Self-learners passionate about STEM fields",
        "Students preparing for science competitions",
        "Anyone looking to gain hands-on laboratory skills",
      ],
      keyBenefits: [
        "Unlimited access to virtual lab simulations",
        "Monthly physical lab sessions",
        "Industry-recognized certifications",
        "Personal progress tracking and analytics",
        "Access to STEM competition resources",
        "Community forum and peer collaboration",
      ],
      images: [
        "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg",
        "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg",
        "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "Monitor",
          title: "Virtual Lab Access",
          description:
            "24/7 access to 50+ virtual lab simulations across Physics, Chemistry, and Biology",
        },
        {
          icon: "Award",
          title: "Certificates",
          description:
            "Earn verified certificates upon completion of lab modules and assessments",
        },
        {
          icon: "Beaker",
          title: "Physical Lab Time",
          description:
            "4 hours of supervised physical lab access per month with provided equipment",
        },
        {
          icon: "BookOpen",
          title: "Learning Resources",
          description:
            "Comprehensive guides, tutorials, and reference materials for all experiments",
        },
      ],
      accessDetails: [
        "Membership valid for 30 days from activation",
        "Access to all beginner and intermediate level experiments",
        "Physical lab booking available 6 days a week",
        "Equipment and safety gear provided during lab sessions",
      ],
      equipment: [
        "Standard laboratory equipment and chemicals",
        "Safety goggles and lab coats",
        "Microscopes and measurement tools",
        "Computing devices for data analysis",
      ],
      support: [
        "Email support within 24 hours",
        "Access to lab instructors during physical sessions",
        "Online community forum",
        "Monthly live Q&A sessions",
      ],
    },
    pricing: {
      tiers: [
        {
          name: "Basic",
          price: "Negotiable",
          features: [
            "Virtual lab access",
            "2 hours physical lab/month",
            "Basic certificates",
            "Email support",
          ],
        },
        {
          name: "Standard",
          price: "Negotiable",
          recommended: true,
          features: [
            "Everything in Basic",
            "4 hours physical lab/month",
            "All certificates",
            "Priority lab booking",
            "Competition prep resources",
          ],
        },
        {
          name: "Premium",
          price: "Negotiable",
          features: [
            "Everything in Standard",
            "8 hours physical lab/month",
            "Advanced experiments access",
            "1-on-1 mentorship session/month",
            "Science fair project support",
          ],
        },
      ],
      paymentOptions: ["M-Pesa", "Bank Transfer", "Credit/Debit Card"],
      policyLink: "/refund-policy",
    },
    howToEnroll: {
      steps: [
        {
          title: "Choose Your Plan",
          description:
            "Select the membership tier that best fits your learning goals and schedule",
        },
        {
          title: "Create Account",
          description:
            "Sign up with your email and create a secure password for your SimLab account",
        },
        {
          title: "Complete Payment",
          description:
            "Pay securely using M-Pesa, bank transfer, or card payment",
        },
        {
          title: "Get Started",
          description:
            "Access your dashboard immediately and book your first physical lab session",
        },
      ],
      faqs: [
        {
          question: "Can I upgrade my plan later?",
          answer:
            "Yes! You can upgrade to a higher tier at any time. The price difference will be prorated for the remaining days of your current billing cycle.",
        },
        {
          question: "What if I miss my physical lab session?",
          answer:
            "You can reschedule up to 24 hours before your booked slot. Unused hours do not roll over to the next month.",
        },
        {
          question: "Are certificates recognized?",
          answer:
            "Yes, our certificates are industry-recognized and include verification codes that employers and institutions can validate.",
        },
        {
          question: "Can I cancel anytime?",
          answer:
            "Yes, you can cancel your membership at any time. You will retain access until the end of your current billing period.",
        },
      ],
    },
  },
  {
    id: "school-partnership",
    title: "School Partnership",
    icon: "School",
    shortDescription: "Transform your science labs",
    startingPrice: "Negotiable",
    targetAudience: [
      "Schools",
      "Educational Institutions",
      "Science Departments",
    ],
    overview: {
      description: [
        "Partner with SimLab to revolutionize science education at your institution. We provide comprehensive solutions including virtual lab platforms, physical lab equipment, teacher training, and curriculum integration support.",
        "Our school partnership program has helped over 50 institutions across Kenya enhance their STEM capabilities, improve student outcomes, and prepare learners for the future of science and technology.",
        "Whether you need to upgrade existing facilities, introduce new equipment, or implement blended learning approaches, we customize solutions to meet your specific needs and budget.",
      ],
      whoThisIsFor: [
        "Primary and secondary schools",
        "Technical and vocational institutions",
        "Colleges with science programs",
        "Schools seeking STEM accreditation",
        "Institutions with limited lab resources",
      ],
      keyBenefits: [
        "Bulk access to virtual lab platform for all students",
        "Equipment supply and maintenance support",
        "Teacher training and professional development",
        "Curriculum integration assistance",
        "Technical support and regular updates",
        "Performance analytics and reporting",
        "Co-branded certificates for students",
      ],
      images: [
        "https://images.pexels.com/photos/8500326/pexels-photo-8500326.jpeg",
        "https://images.pexels.com/photos/5427868/pexels-photo-5427868.jpeg",
        "https://images.pexels.com/photos/8466648/pexels-photo-8466648.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "Users",
          title: "Multi-User Platform",
          description:
            "Unlimited student accounts with admin dashboard for monitoring and management",
        },
        {
          icon: "GraduationCap",
          title: "Teacher Training",
          description:
            "Comprehensive onboarding and ongoing professional development for science teachers",
        },
        {
          icon: "Package",
          title: "Equipment Supply",
          description:
            "Curated lab equipment packages tailored to your curriculum needs",
        },
        {
          icon: "LineChart",
          title: "Analytics Dashboard",
          description:
            "Track student progress, engagement, and learning outcomes with detailed reports",
        },
        {
          icon: "Headphones",
          title: "Dedicated Support",
          description:
            "Priority technical support with dedicated account manager",
        },
        {
          icon: "RefreshCw",
          title: "Regular Updates",
          description:
            "Continuous platform improvements and new experiment additions at no extra cost",
        },
      ],
      accessDetails: [
        "Annual partnership with quarterly reviews",
        "Unlimited student accounts (up to agreed capacity)",
        "Access to all virtual lab content and future releases",
        "On-site training sessions as needed",
        "Equipment warranty and replacement support",
      ],
      equipment: [
        "Complete lab setup consultation",
        "Safety equipment and compliance support",
        "Quality-assured equipment from trusted suppliers",
        "Maintenance and calibration services",
      ],
      support: [
        "Dedicated account manager",
        "Priority technical support (4-hour response time)",
        "On-site support visits (quarterly)",
        "Teacher helpdesk and training portal",
        "Curriculum planning assistance",
      ],
    },
    pricing: {
      singlePrice: {
        amount: "Negotiable",
        breakdown: [
          "Pricing based on number of students",
          "Equipment package selection",
          "Training requirements",
          "Support level needed",
          "Contract duration (discounts for multi-year)",
        ],
      },
      paymentOptions: [
        "Invoice Payment",
        "Bank Transfer",
        "Government Education Funding",
      ],
      policyLink: "/partnership-terms",
    },
    howToEnroll: {
      steps: [
        {
          title: "Initial Consultation",
          description:
            "Schedule a meeting with our partnerships team to discuss your institution's needs and goals",
        },
        {
          title: "Needs Assessment",
          description:
            "We conduct a comprehensive assessment of your current facilities and learning objectives",
        },
        {
          title: "Custom Proposal",
          description:
            "Receive a detailed proposal with solutions, timeline, and investment breakdown",
        },
        {
          title: "Agreement & Onboarding",
          description:
            "Sign partnership agreement and begin implementation with our support team",
        },
      ],
      faqs: [
        {
          question: "What is the minimum contract period?",
          answer:
            "Our standard partnership is for one academic year (12 months). We offer discounts for multi-year commitments.",
        },
        {
          question: "Do you provide teacher training?",
          answer:
            "Yes! Comprehensive teacher training is included, with initial onboarding and ongoing professional development sessions.",
        },
        {
          question: "Can we customize the virtual lab content?",
          answer:
            "Absolutely. We can work with you to align content with your specific curriculum and add custom experiments as needed.",
        },
        {
          question: "What about equipment maintenance?",
          answer:
            "Equipment packages include warranty coverage and we provide maintenance support throughout the partnership.",
        },
        {
          question: "How do we get started?",
          answer:
            "Contact us to schedule a free consultation. We'll visit your institution to better understand your needs.",
        },
      ],
    },
  },
  {
    id: "homeschool-support",
    title: "Homeschool Support",
    icon: "Home",
    shortDescription: "Complete home lab solution",
    startingPrice: "Negotiable",
    targetAudience: ["Homeschooling Families", "Parents", "Home Educators"],
    overview: {
      description: [
        "Bring professional-grade science education to your homeschool with SimLab's comprehensive support program. We understand the unique challenges of teaching science at home and provide everything you need to deliver quality STEM education.",
        "Our homeschool support combines flexible virtual labs, regular physical lab access, parent guidance, and a supportive community of homeschooling families. No science background required - we guide you every step of the way.",
        "From experiment kits delivered to your door to live virtual classes and certification programs, we make homeschool science education engaging, effective, and stress-free.",
      ],
      whoThisIsFor: [
        "Homeschooling families with children of all ages",
        "Parents without formal science teaching background",
        "Families seeking accredited science programs",
        "Remote learners needing hands-on experience",
        "Parents wanting to supplement their science curriculum",
      ],
      keyBenefits: [
        "Age-appropriate virtual lab simulations",
        "Monthly experiment kits delivered to your home",
        "Regular physical lab access for advanced experiments",
        "Parent teaching guides and lesson plans",
        "Live virtual classes and demonstrations",
        "Progress tracking and official transcripts",
        "Homeschool community events and science clubs",
      ],
      images: [
        "https://images.pexels.com/photos/8471891/pexels-photo-8471891.jpeg",
        "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg",
        "https://images.pexels.com/photos/8612990/pexels-photo-8612990.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "Box",
          title: "Monthly Experiment Kits",
          description:
            "Curated hands-on experiments delivered monthly with all materials and instructions",
        },
        {
          icon: "Video",
          title: "Live Virtual Classes",
          description:
            "Weekly live sessions covering key concepts with Q&A and demonstrations",
        },
        {
          icon: "FileText",
          title: "Parent Resources",
          description:
            "Detailed lesson plans, teaching guides, and assessment tools for parents",
        },
        {
          icon: "Calendar",
          title: "Physical Lab Access",
          description:
            "2 supervised lab sessions per month at our facility for complex experiments",
        },
        {
          icon: "Users",
          title: "Community Access",
          description:
            "Join homeschool meetups, science clubs, and family learning events",
        },
        {
          icon: "Award",
          title: "Transcripts & Certificates",
          description:
            "Official records and certificates for college applications and portfolios",
        },
      ],
      accessDetails: [
        "Flexible monthly subscription with no long-term commitment",
        "Access for up to 3 children per family",
        "Kits designed for ages 8-18 (age-appropriate variations)",
        "Schedule physical lab visits at your convenience",
        "Virtual classes recorded for later viewing",
      ],
      equipment: [
        "Monthly experiment kits include all materials",
        "Safety equipment provided for home use",
        "Access to advanced equipment during physical lab sessions",
        "Optional equipment purchase for home lab setup",
      ],
      support: [
        "Parent support hotline and email",
        "Dedicated homeschool coordinator",
        "Online parent community and forums",
        "Curriculum planning consultations",
        "College prep and transcript assistance",
      ],
    },
    pricing: {
      tiers: [
        {
          name: "Essential",
          price: "Negotiable",
          features: [
            "Virtual lab access",
            "1 experiment kit/month",
            "Recorded class access",
            "1 physical lab session/month",
            "Email support",
          ],
        },
        {
          name: "Complete",
          price: "Negotiable",
          recommended: true,
          features: [
            "Everything in Essential",
            "2 experiment kits/month",
            "Live virtual classes",
            "2 physical lab sessions/month",
            "Parent teaching guides",
            "Community events access",
          ],
        },
        {
          name: "Premium",
          price: "Negotiable",
          features: [
            "Everything in Complete",
            "3 experiment kits/month",
            "4 physical lab sessions/month",
            "One-on-one tutoring (2hrs/month)",
            "Official transcripts",
            "Science fair support",
            "College prep assistance",
          ],
        },
      ],
      paymentOptions: ["M-Pesa", "Bank Transfer", "Credit/Debit Card"],
      policyLink: "/refund-policy",
    },
    howToEnroll: {
      steps: [
        {
          title: "Select Your Plan",
          description:
            "Choose the support level that matches your family's needs and learning goals",
        },
        {
          title: "Complete Family Profile",
          description:
            "Provide information about your children's ages, interests, and learning levels",
        },
        {
          title: "Make Payment",
          description: "Secure payment through M-Pesa, bank transfer, or card",
        },
        {
          title: "Receive Welcome Kit",
          description:
            "Get your first experiment kit within 5 business days and immediate digital access",
        },
      ],
      faqs: [
        {
          question: "Do I need science teaching experience?",
          answer:
            "Not at all! Our parent guides are designed for those without science backgrounds. We provide step-by-step instructions and video tutorials.",
        },
        {
          question: "What ages are the programs suitable for?",
          answer:
            "We cater to ages 8-18, with age-appropriate content and experiment kits. Each kit is customized based on your children's ages.",
        },
        {
          question: "Can multiple children use one subscription?",
          answer:
            "Yes! Each family subscription covers up to 3 children. Additional children can be added for Negotiable each.",
        },
        {
          question: "Are the certificates recognized?",
          answer:
            "Yes, our certificates and transcripts are accepted by colleges and meet homeschool documentation requirements in Kenya.",
        },
        {
          question: "What if an experiment doesn't work?",
          answer:
            "We provide full support! Contact us and we'll troubleshoot or send replacement materials at no charge.",
        },
      ],
    },
  },
  {
    id: "virtual-lab-access",
    title: "Virtual Lab Access",
    icon: "Monitor",
    shortDescription: "Online simulations 24/7",
    startingPrice: "Negotiable",
    targetAudience: [
      "Students",
      "Remote Learners",
      "Budget-Conscious Families",
    ],
    overview: {
      description: [
        "Experience the power of cutting-edge virtual laboratory simulations from anywhere, anytime. Our Virtual Lab Access provides an affordable entry point into quality STEM education without the need for physical lab facilities.",
        "Perfect for students in remote areas, those with budget constraints, or anyone wanting to supplement their science education. Our simulations are built on the latest technology and replicate real laboratory conditions with stunning accuracy.",
        "Each simulation includes detailed instructions, real-time feedback, data collection tools, and comprehensive assessments to ensure deep understanding of scientific concepts.",
      ],
      whoThisIsFor: [
        "Students in areas without lab facilities",
        "Budget-conscious learners and families",
        "Students supplementing school science classes",
        "Distance learners and online students",
        "Anyone wanting to explore science at their own pace",
      ],
      keyBenefits: [
        "Access 50+ lab simulations across all science subjects",
        "24/7 availability - learn on your schedule",
        "Safe experimentation without physical hazards",
        "Instant feedback and detailed explanations",
        "Repeat experiments unlimited times",
        "Track your progress and earn digital badges",
        "Works on computer, tablet, or smartphone",
      ],
      images: [
        "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
        "https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg",
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "Laptop",
          title: "50+ Simulations",
          description:
            "Comprehensive library of Physics, Chemistry, and Biology virtual experiments",
        },
        {
          icon: "Clock",
          title: "24/7 Access",
          description:
            "Learn anytime, anywhere on any device with internet connection",
        },
        {
          icon: "BarChart",
          title: "Progress Tracking",
          description:
            "Monitor your learning journey with detailed analytics and achievement badges",
        },
        {
          icon: "BookOpen",
          title: "Study Materials",
          description:
            "Comprehensive guides, worksheets, and reference materials for each experiment",
        },
        {
          icon: "CheckCircle",
          title: "Assessments",
          description:
            "Quizzes and tests to verify understanding and prepare for exams",
        },
        {
          icon: "Zap",
          title: "Interactive Learning",
          description:
            "Manipulate variables, observe results, and understand cause-and-effect relationships",
        },
      ],
      accessDetails: [
        "30-day access from subscription date",
        "Works on Windows, Mac, iOS, and Android",
        "Minimum internet speed: 2 Mbps",
        "No special software installation required",
        "Automatic progress saving",
      ],
      support: [
        "Email support within 48 hours",
        "Comprehensive tutorial library",
        "User forum for peer support",
        "Regular content updates",
      ],
    },
    pricing: {
      tiers: [
        {
          name: "Monthly",
          price: "Negotiable",
          features: [
            "Full simulation library access",
            "Progress tracking",
            "Digital badges",
            "Study materials",
            "Email support",
          ],
        },
        {
          name: "Quarterly",
          price: "Negotiable",
          recommended: true,
          features: [
            "Everything in Monthly",
            "Save Negotiable",
            "Extended analytics",
            "Priority support",
          ],
        },
        {
          name: "Annual",
          price: "Negotiable",
          features: [
            "Everything in Quarterly",
            "Save Negotiable",
            "Exclusive advanced simulations",
            "Downloadable certificates",
            "First access to new content",
          ],
        },
      ],
      paymentOptions: ["M-Pesa", "Bank Transfer", "Credit/Debit Card"],
      policyLink: "/refund-policy",
    },
    howToEnroll: {
      steps: [
        {
          title: "Choose Subscription",
          description:
            "Select monthly, quarterly, or annual access based on your needs",
        },
        {
          title: "Create Account",
          description:
            "Quick sign-up with email and password - takes less than 2 minutes",
        },
        {
          title: "Complete Payment",
          description:
            "Pay securely via M-Pesa or other convenient payment methods",
        },
        {
          title: "Start Learning",
          description:
            "Instant access to all simulations - begin experimenting immediately",
        },
      ],
      faqs: [
        {
          question: "Do I need special equipment?",
          answer:
            "No! Just a device with internet access (computer, tablet, or smartphone) and a web browser.",
        },
        {
          question: "Can I access offline?",
          answer:
            "Currently our simulations require internet connection. We're working on an offline mode for future release.",
        },
        {
          question: "How realistic are the simulations?",
          answer:
            "Our simulations use physics engines and chemistry models that accurately replicate real-world laboratory conditions and results.",
        },
        {
          question: "Can teachers use this for their classes?",
          answer:
            "Absolutely! We offer special educator accounts with class management features. Contact us for school pricing.",
        },
        {
          question: "What if I'm not satisfied?",
          answer:
            "We offer a 7-day money-back guarantee. If you're not satisfied, contact us for a full refund within the first week.",
        },
      ],
    },
  },
  {
    id: "science-fair-support",
    title: "Science Fair Support",
    icon: "Trophy",
    shortDescription: "Win competitions",
    startingPrice: "Negotiable",
    targetAudience: [
      "Competition Students",
      "Science Fair Participants",
      "Young Scientists",
    ],
    overview: {
      description: [
        "Transform your science fair project from idea to award-winning presentation with expert guidance from SimLab. Our Science Fair Support program has helped students win at regional, national, and international competitions.",
        "We provide end-to-end support including project ideation, experimental design, data analysis, presentation coaching, and everything in between. Our mentors are experienced scientists and educators who have judged and won science competitions.",
        "Whether you're competing in your first school science fair or aiming for international recognition, we have the expertise and resources to help you succeed.",
      ],
      whoThisIsFor: [
        "Students participating in science fairs and competitions",
        "Young scientists developing research projects",
        "Students seeking competition medals and recognition",
        "Learners needing guidance on scientific methodology",
        "Students applying to STEM programs and scholarships",
      ],
      keyBenefits: [
        "One-on-one mentorship from experienced scientists",
        "Help with topic selection and research questions",
        "Experimental design and methodology guidance",
        "Access to lab facilities and equipment",
        "Data analysis and statistical support",
        "Presentation and poster design coaching",
        "Mock judging sessions with feedback",
        "Competition strategy and preparation",
      ],
      images: [
        "https://images.pexels.com/photos/8500428/pexels-photo-8500428.jpeg",
        "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg",
        "https://images.pexels.com/photos/8861001/pexels-photo-8861001.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "UserCheck",
          title: "Personal Mentor",
          description:
            "Dedicated scientist mentor matched to your project area with weekly one-on-one sessions",
        },
        {
          icon: "Lightbulb",
          title: "Project Development",
          description:
            "Comprehensive support from idea generation through final presentation",
        },
        {
          icon: "Beaker",
          title: "Lab Access",
          description:
            "Use our facilities and equipment to conduct your experiments safely",
        },
        {
          icon: "PieChart",
          title: "Data Analysis",
          description:
            "Statistical analysis support and help interpreting your results",
        },
        {
          icon: "Presentation",
          title: "Presentation Coaching",
          description:
            "Polish your presentation skills with mock judging and feedback sessions",
        },
        {
          icon: "Award",
          title: "Competition Prep",
          description:
            "Learn what judges look for and how to stand out at your competition",
        },
      ],
      accessDetails: [
        "Support duration: 8-12 weeks depending on package",
        "Weekly mentorship sessions (1 hour each)",
        "Flexible lab booking as needed for experiments",
        "Email support between sessions",
        "Access to research databases and journals",
      ],
      equipment: [
        "All standard lab equipment and materials",
        "Specialized equipment based on project needs",
        "Data collection and analysis software",
        "Poster printing and presentation materials",
      ],
      support: [
        "Dedicated project mentor",
        "Access to subject matter experts",
        "Peer review from other mentors",
        "Technical support for equipment",
        "Emergency support before competitions",
      ],
    },
    pricing: {
      tiers: [
        {
          name: "Basic",
          price: "Negotiable",
          features: [
            "4 mentorship sessions",
            "Project topic selection",
            "Basic experimental design",
            "Email support",
            "Resource recommendations",
          ],
        },
        {
          name: "Standard",
          price: "Negotiable",
          recommended: true,
          features: [
            "8 mentorship sessions",
            "Everything in Basic",
            "Lab facility access (10 hours)",
            "Data analysis support",
            "Presentation review",
            "1 mock judging session",
          ],
        },
        {
          name: "Premium",
          price: "Negotiable",
          features: [
            "12 mentorship sessions",
            "Everything in Standard",
            "Unlimited lab access",
            "Advanced statistical analysis",
            "3 mock judging sessions",
            "Poster design and printing",
            "Competition day support",
            "Project documentation",
          ],
        },
      ],
      paymentOptions: [
        "M-Pesa",
        "Bank Transfer",
        "Split Payment Plans Available",
      ],
      policyLink: "/refund-policy",
    },
    howToEnroll: {
      steps: [
        {
          title: "Book Consultation",
          description:
            "Free 30-minute consultation to discuss your project goals and timeline",
        },
        {
          title: "Choose Package",
          description:
            "Select the support level based on your competition level and needs",
        },
        {
          title: "Mentor Matching",
          description:
            "We pair you with a mentor who specializes in your project area",
        },
        {
          title: "Begin Your Journey",
          description:
            "Start working on your project with expert guidance every step of the way",
        },
      ],
      faqs: [
        {
          question: "When should I start?",
          answer:
            "We recommend starting at least 8-12 weeks before your competition. Earlier is better for complex projects.",
        },
        {
          question: "What if I already have a project idea?",
          answer:
            "Perfect! We can start from wherever you are - whether it's just an idea or already in progress.",
        },
        {
          question: "Do you guarantee I will win?",
          answer:
            "While we can't guarantee wins, our students have a 85% success rate at regional competitions and many have advanced to nationals and internationals.",
        },
        {
          question: "What competitions do you support?",
          answer:
            "We support all science fairs including KSEF, school fairs, and international competitions like ISEF and Google Science Fair.",
        },
        {
          question: "Can I get a refund if I withdraw?",
          answer:
            "Yes, unused sessions can be refunded up to 50% of the package cost. See our refund policy for details.",
        },
      ],
    },
  },
  {
    id: "stem-shop",
    title: "STEM Shop",
    icon: "ShoppingCart",
    shortDescription: "Equipment & kits",
    startingPrice: "Negotiable",
    targetAudience: ["DIY Learners", "Schools", "Parents", "Educators"],
    overview: {
      description: [
        "Browse and purchase quality laboratory equipment, experiment kits, safety gear, and educational materials from SimLab's curated STEM Shop. We source from trusted suppliers and test every product to ensure it meets educational standards.",
        "Whether you're setting up a home lab, equipping a school, or just looking for a specific piece of equipment, our shop offers competitive prices and expert recommendations. Every purchase comes with instructions and safety guidelines.",
        "From beginner experiment kits for young learners to professional-grade equipment for advanced projects, we have everything you need to bring science to life.",
      ],
      whoThisIsFor: [
        "Parents setting up home science spaces",
        "Schools and institutions purchasing equipment",
        "DIY science enthusiasts and makers",
        "Teachers looking for classroom materials",
        "Students needing supplies for projects",
      ],
      keyBenefits: [
        "Quality-assured equipment from trusted brands",
        "Competitive pricing with bulk discounts",
        "Expert product recommendations",
        "Fast delivery across Kenya",
        "Free experiment guides with kits",
        "Safety compliance certifications",
        "Equipment rental options available",
        "Warranty and return support",
      ],
      images: [
        "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg",
        "https://images.pexels.com/photos/8326621/pexels-photo-8326621.jpeg",
        "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "Package",
          title: "Wide Product Range",
          description:
            "500+ products including equipment, kits, chemicals, safety gear, and books",
        },
        {
          icon: "Truck",
          title: "Delivery Service",
          description:
            "Fast and reliable delivery to your location with tracking",
        },
        {
          icon: "Shield",
          title: "Quality Guarantee",
          description:
            "All products tested and certified with warranty coverage",
        },
        {
          icon: "FileText",
          title: "Instructions Included",
          description:
            "Detailed manuals, safety guides, and experiment ideas with every kit",
        },
        {
          icon: "Tag",
          title: "Bulk Discounts",
          description: "Special pricing for schools and bulk orders",
        },
        {
          icon: "RefreshCcw",
          title: "Easy Returns",
          description:
            "30-day return policy on unused items in original packaging",
        },
      ],
      accessDetails: [
        "Online shopping available 24/7",
        "Walk-in showroom open Monday-Saturday",
        "Product demonstrations by appointment",
        "Custom equipment sourcing available",
        "Rental options for expensive equipment",
      ],
      equipment: [
        "Beginner experiment kits (ages 8+)",
        "Chemistry equipment and glassware",
        "Physics demonstration tools",
        "Biology and microscopy supplies",
        "Safety equipment and protective gear",
        "Electronics and robotics kits",
        "Books and reference materials",
        "Lab furniture and storage solutions",
      ],
      support: [
        "Product selection advice",
        "Email and phone support",
        "Setup and usage guidance",
        "Bulk order consultation",
        "After-sales technical support",
      ],
    },
    pricing: {
      singlePrice: {
        amount: "Negotiable",
        breakdown: [
          "Experiment kits: Negotiable",
          "Safety equipment: Negotiable",
          "Lab equipment: Negotiable",
          "Chemicals and consumables: Negotiable",
          "Books and materials: Negotiable",
          "Bulk discounts: 10-30% off based on quantity",
        ],
      },
      paymentOptions: [
        "M-Pesa",
        "Bank Transfer",
        "Credit/Debit Card",
        "Cash on Delivery",
      ],
      policyLink: "/shop-terms",
    },
    howToEnroll: {
      steps: [
        {
          title: "Browse Catalog",
          description:
            "Explore our online catalog or visit our showroom to see products",
        },
        {
          title: "Add to Cart",
          description:
            "Select items, choose quantities, and add to your shopping cart",
        },
        {
          title: "Checkout",
          description: "Enter delivery details and choose payment method",
        },
        {
          title: "Receive & Enjoy",
          description:
            "Get your items delivered with all instructions and start experimenting",
        },
      ],
      faqs: [
        {
          question: "Do you offer delivery?",
          answer:
            "Yes! We deliver across Kenya. Nairobi orders arrive within 2-3 business days. Other areas take 5-7 days.",
        },
        {
          question: "Can I return items?",
          answer:
            "Unused items in original packaging can be returned within 30 days for refund or exchange. See our return policy for details.",
        },
        {
          question: "Do you offer discounts for schools?",
          answer:
            "Yes! Schools and educational institutions get 10-30% bulk discounts. Contact us for a custom quote.",
        },
        {
          question: "Are chemicals available?",
          answer:
            "We stock common educational-grade chemicals. Restricted chemicals require institutional purchase with proper documentation.",
        },
        {
          question: "Can you source specific equipment?",
          answer:
            "Yes! If we don't stock something, we can source it for you. Contact us with your requirements.",
        },
        {
          question: "Do you rent equipment?",
          answer:
            "Yes, expensive equipment like microscopes, spectrophotometers, and advanced tools are available for rent. Contact us for rates.",
        },
      ],
    },
  },
  {
    id: "tutoring",
    title: "Science Tutoring",
    icon: "GraduationCap",
    shortDescription: "One-on-one teaching",
    startingPrice: "Negotiable",
    targetAudience: [
      "Students Needing Extra Help",
      "Exam Preparation",
      "Concept Mastery",
    ],
    overview: {
      description: [
        "Get personalized, one-on-one science tutoring from qualified educators who specialize in making complex concepts clear and understandable. Our tutors are passionate about science and experienced in helping students of all levels achieve their academic goals.",
        "Whether you're struggling with specific topics, preparing for important exams, or simply want to deepen your understanding, our tutoring service provides focused attention and customized lesson plans tailored to your learning style.",
        "Sessions combine theoretical instruction with hands-on demonstrations, practice problems, and real-world applications to ensure deep understanding and lasting retention.",
      ],
      whoThisIsFor: [
        "Students struggling with science subjects",
        "Learners preparing for KCSE, IGCSE, or A-Levels",
        "Anyone wanting to improve grades",
        "Students seeking concept clarity and mastery",
        "Learners needing flexible, personalized instruction",
      ],
      keyBenefits: [
        "Personalized one-on-one attention",
        "Flexible scheduling to fit your timetable",
        "Qualified tutors with proven track records",
        "Customized lesson plans for your needs",
        "Focus on your specific weak areas",
        "Exam preparation and study strategies",
        "Regular progress assessments",
        "Option for in-person or online sessions",
      ],
      images: [
        "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg",
        "https://images.pexels.com/photos/5212653/pexels-photo-5212653.jpeg",
        "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg",
      ],
    },
    whatsIncluded: {
      features: [
        {
          icon: "User",
          title: "Qualified Tutors",
          description:
            "Degree-qualified educators with teaching experience and subject specialization",
        },
        {
          icon: "Target",
          title: "Personalized Plans",
          description:
            "Custom learning plans based on assessment of your current level and goals",
        },
        {
          icon: "BookOpen",
          title: "Comprehensive Materials",
          description:
            "Access to practice problems, worksheets, past papers, and study resources",
        },
        {
          icon: "Calendar",
          title: "Flexible Scheduling",
          description:
            "Book sessions at times that work for you, including evenings and weekends",
        },
        {
          icon: "Video",
          title: "In-Person or Online",
          description:
            "Choose between face-to-face sessions at our center or online via video call",
        },
        {
          icon: "ClipboardCheck",
          title: "Progress Tracking",
          description:
            "Regular assessments and detailed progress reports for students and parents",
        },
      ],
      accessDetails: [
        "Sessions available 7 days a week",
        "Minimum booking: 1 hour session",
        "Book single sessions or packages",
        "Online sessions via Zoom or Google Meet",
        "In-person sessions at SimLab center",
        "24-hour cancellation policy",
      ],
      support: [
        "Tutor matching based on needs",
        "Free initial assessment",
        "Unlimited messaging with tutor",
        "Parent progress reports",
        "Study plan consultations",
      ],
    },
    pricing: {
      tiers: [
        {
          name: "Pay As You Go",
          price: "Negotiable",
          features: [
            "Single session booking",
            "Qualified tutor",
            "Custom lesson plan",
            "Study materials",
            "Online or in-person",
          ],
        },
        {
          name: "Package of 10",
          price: "Negotiable",
          recommended: true,
          features: [
            "Save Negotiable",
            "Everything in Pay As You Go",
            "Priority scheduling",
            "Progress reports",
            "Valid for 3 months",
          ],
        },
        {
          name: "Package of 20",
          price: "Negotiable",
          features: [
            "Save Negotiable",
            "Everything in Package of 10",
            "Dedicated tutor",
            "Weekly progress calls",
            "Exam strategy coaching",
            "Valid for 6 months",
          ],
        },
      ],
      paymentOptions: [
        "M-Pesa",
        "Bank Transfer",
        "Credit/Debit Card",
        "Pay per session or package",
      ],
      policyLink: "/tutoring-terms",
    },
    howToEnroll: {
      steps: [
        {
          title: "Book Assessment",
          description:
            "Free 30-minute assessment to understand your needs and match you with the right tutor",
        },
        {
          title: "Choose Package",
          description: "Select pay-as-you-go or save with a session package",
        },
        {
          title: "Schedule Sessions",
          description:
            "Book your sessions at times that work with your schedule",
        },
        {
          title: "Start Learning",
          description:
            "Begin your personalized tutoring journey with your matched educator",
        },
      ],
      faqs: [
        {
          question: "What subjects do you tutor?",
          answer:
            "We tutor Biology, Chemistry, Physics, and Mathematics from primary through A-Level/IB curriculum.",
        },
        {
          question: "How long are sessions?",
          answer:
            "Sessions are typically 1-2 hours. Duration is flexible based on student needs and attention span.",
        },
        {
          question: "Can I request a specific tutor?",
          answer:
            "Yes! If you have a tutor preference, let us know. We also carefully match tutors based on your needs and learning style.",
        },
        {
          question: "What if I need to cancel?",
          answer:
            "Cancel up to 24 hours before your session for full credit. Later cancellations forfeit the session fee.",
        },
        {
          question: "Do packages expire?",
          answer:
            "Package of 10 is valid for 3 months, Package of 20 for 6 months. Extensions available in special circumstances.",
        },
        {
          question: "Is online tutoring as effective?",
          answer:
            "Yes! Our online sessions use interactive tools, screen sharing, and virtual whiteboards for highly effective learning.",
        },
      ],
    },
  },
];
