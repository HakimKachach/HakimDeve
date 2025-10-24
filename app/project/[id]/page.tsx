"use client"
import Link from "next/link"
import Image from "next/image"

const projectCategories = [
  {
    id: 1,
    title: "Site Vitrine - ImmoLux",
    description: "Elegant and professional real estate showcase website.",
    example:
      "Modern UI with property listings, agent profiles, and contact forms. Features smooth animations and responsive design.",
    image: "/luxury-real-estate-website.jpg",
    pages: ["Home", "Properties", "About", "Contact", "Blog"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion"],
    fullDescription:
      "ImmoLux is a premium real estate website designed to showcase luxury properties with an elegant and professional interface. The platform features advanced property search, virtual tours, agent profiles, and a seamless contact system.",
    features: [
      "Advanced property search and filtering",
      "Virtual property tours with 360° views",
      "Agent profiles and contact management",
      "Responsive design for all devices",
      "Smooth animations and transitions",
      "Blog section for real estate insights",
    ],
    liveUrl: `/demo/site-vitrine-1`,
  },
  {
    id: 2,
    title: "Site Vitrine - TechStudio",
    description: "Creative agency portfolio website.",
    example: "Showcases design work, services, and team members. Includes case studies and client testimonials.",
    image: "/creative-agency-portfolio.jpg",
    pages: ["Home", "Portfolio", "Services", "Team", "Contact"],
    tech: ["React", "TailwindCSS", "Gsap"],
    fullDescription:
      "TechStudio is a creative agency portfolio that showcases innovative design work and digital solutions. The site features interactive case studies, team profiles, and client testimonials.",
    features: [
      "Interactive portfolio gallery",
      "Detailed case studies",
      "Team member profiles",
      "Client testimonials section",
      "Service offerings showcase",
      "Contact and inquiry forms",
    ],
    liveUrl: `/demo/site-vitrine-2`,
  },
  {
    id: 3,
    title: "Site Vitrine - RestaurantHub",
    description: "Fine dining restaurant website.",
    example:
      "Menu showcase, reservation system, chef profiles, and gallery. Elegant dark theme with smooth interactions.",
    image: "/fine-dining-restaurant-website.jpg",
    pages: ["Home", "Menu", "Reservations", "Gallery", "Contact"],
    tech: ["Next.js", "TailwindCSS", "React Hook Form"],
    fullDescription:
      "RestaurantHub is an elegant fine dining restaurant website featuring an interactive menu, online reservation system, and chef profiles. The dark theme creates a sophisticated dining experience.",
    features: [
      "Interactive menu with descriptions",
      "Online reservation system",
      "Chef profiles and specialties",
      "Photo gallery of dishes",
      "Wine pairing recommendations",
      "Contact and location information",
    ],
    liveUrl: `/demo/site-vitrine-3`,
  },
  {
    id: 4,
    title: "E-commerce - UrbanWear",
    description: "Modern fashion e-commerce store.",
    example:
      "Product catalog, shopping cart, checkout with Stripe integration. Features product filters and customer reviews.",
    image: "/fashion-ecommerce-store.jpg",
    pages: ["Home", "Shop", "Product Details", "Cart", "Checkout"],
    tech: ["Next.js", "Stripe", "TailwindCSS"],
    fullDescription:
      "UrbanWear is a modern fashion e-commerce platform offering trendy clothing and accessories. The store features advanced product filtering, customer reviews, and secure Stripe payment integration.",
    features: [
      "Product catalog with advanced filtering",
      "Customer reviews and ratings",
      "Shopping cart and wishlist",
      "Secure Stripe checkout",
      "Order tracking",
      "Customer account management",
    ],
    liveUrl: `/demo/ecommerce-1`,
  },
  {
    id: 5,
    title: "E-commerce - TechGear",
    description: "Electronics and gadgets online store.",
    example:
      "Advanced product filtering, inventory management, and order tracking. Integrated payment gateway and customer dashboard.",
    image: "/electronics-gadgets-store.jpg",
    pages: ["Home", "Products", "Categories", "Cart", "Account"],
    tech: ["React", "Node.js", "MongoDB"],
    fullDescription:
      "TechGear is a comprehensive electronics and gadgets online store with advanced inventory management and real-time order tracking. Features a customer dashboard for order history and preferences.",
    features: [
      "Advanced product filtering by specs",
      "Real-time inventory tracking",
      "Customer dashboard",
      "Order history and tracking",
      "Product comparison tools",
      "Technical specifications database",
    ],
    liveUrl: `/demo/ecommerce-2`,
  },
  {
    id: 6,
    title: "E-commerce - HomeDecor",
    description: "Interior design and home decor marketplace.",
    example: "Product showcase with 3D previews, wishlist functionality, and personalized recommendations.",
    image: "/home-decor-marketplace.jpg",
    pages: ["Home", "Shop", "Collections", "Cart", "Checkout"],
    tech: ["Next.js", "Three.js", "Stripe"],
    fullDescription:
      "HomeDecor is an innovative marketplace for interior design and home decor products featuring 3D product previews and personalized recommendations based on user preferences.",
    features: [
      "3D product previews",
      "Interior design collections",
      "Personalized recommendations",
      "Wishlist functionality",
      "Design inspiration gallery",
      "Expert designer consultations",
    ],
    liveUrl: `/demo/ecommerce-3`,
  },
  {
    id: 7,
    title: "Blog - DevInsights",
    description: "Technology and development blog platform.",
    example:
      "Articles on web development, tutorials, and industry news. Features search, categories, and reader comments.",
    image: "/tech-blog-platform.jpg",
    pages: ["Home", "Articles", "Categories", "Author Profile", "Contact"],
    tech: ["Next.js", "Contentful", "TailwindCSS"],
    fullDescription:
      "DevInsights is a comprehensive technology blog platform featuring in-depth articles, tutorials, and industry news. The platform includes advanced search, categorization, and community engagement features.",
    features: [
      "In-depth technical articles",
      "Tutorial series",
      "Industry news coverage",
      "Advanced search functionality",
      "Category and tag filtering",
      "Reader comments and discussions",
    ],
    liveUrl: `/demo/blog-1`,
  },
  {
    id: 8,
    title: "Blog - DesignDaily",
    description: "Design inspiration and trends blog.",
    example:
      "Curated design articles, inspiration galleries, and designer interviews. Includes newsletter subscription.",
    image: "/design-blog-inspiration.jpg",
    pages: ["Home", "Blog", "Galleries", "Interviews", "Newsletter"],
    tech: ["React", "Strapi", "TailwindCSS"],
    fullDescription:
      "DesignDaily is a curated design inspiration platform featuring articles, galleries, and interviews with renowned designers. The site includes a newsletter subscription for design trends.",
    features: [
      "Curated design articles",
      "Inspiration galleries",
      "Designer interviews",
      "Newsletter subscription",
      "Design trend analysis",
      "Community submissions",
    ],
    liveUrl: `/demo/blog-2`,
  },
  {
    id: 9,
    title: "Blog - LifeStyle",
    description: "Lifestyle and wellness blog.",
    example:
      "Articles on health, wellness, travel, and lifestyle. Features author profiles, related posts, and social sharing.",
    image: "/lifestyle-wellness-blog.jpg",
    pages: ["Home", "Articles", "Categories", "Authors", "Contact"],
    tech: ["Next.js", "Markdown", "TailwindCSS"],
    fullDescription:
      "LifeStyle is a comprehensive wellness and lifestyle blog covering health, travel, and personal development. Features author profiles, related content recommendations, and social sharing.",
    features: [
      "Health and wellness articles",
      "Travel guides and tips",
      "Author profiles",
      "Related content recommendations",
      "Social sharing integration",
      "Email subscription",
    ],
    liveUrl: `/demo/blog-3`,
  },
  {
    id: 10,
    title: "Landing Page - TaskFlow",
    description: "SaaS productivity tool landing page.",
    example: "Conversion-focused design with clear CTAs, feature highlights, pricing plans, and testimonials.",
    image: "/saas-landing-page.jpg",
    pages: ["Hero", "Features", "Pricing", "Testimonials", "CTA"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion"],
    fullDescription:
      "TaskFlow is a conversion-optimized landing page for a SaaS productivity tool. Features clear value proposition, feature highlights, pricing tiers, and customer testimonials.",
    features: [
      "Hero section with clear CTA",
      "Feature highlights",
      "Pricing comparison table",
      "Customer testimonials",
      "FAQ section",
      "Free trial signup",
    ],
    liveUrl: `/demo/landing-1`,
  },
  {
    id: 11,
    title: "Landing Page - CloudSync",
    description: "Cloud storage service landing page.",
    example: "Emphasizes security and ease of use. Includes feature comparison, pricing tiers, and FAQ section.",
    image: "/cloud-storage-landing-page.jpg",
    pages: ["Hero", "Features", "Security", "Pricing", "FAQ"],
    tech: ["React", "TailwindCSS", "Stripe"],
    fullDescription:
      "CloudSync is a security-focused landing page for a cloud storage service. Emphasizes data protection, ease of use, and competitive pricing with detailed feature comparisons.",
    features: [
      "Security-focused messaging",
      "Feature comparison",
      "Pricing tiers",
      "FAQ section",
      "Security certifications",
      "Customer support info",
    ],
    liveUrl: `/demo/landing-2`,
  },
  {
    id: 12,
    title: "Landing Page - FitPro",
    description: "Fitness app marketing landing page.",
    example: "Engaging design with workout previews, trainer profiles, success stories, and app download links.",
    image: "/fitness-app-landing-page.jpg",
    pages: ["Hero", "Features", "Trainers", "Success Stories", "Download"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion"],
    fullDescription:
      "FitPro is an engaging landing page for a fitness app featuring workout previews, trainer profiles, and inspiring success stories to drive app downloads.",
    features: [
      "Workout preview videos",
      "Trainer profiles",
      "Success stories",
      "App download links",
      "Free trial offer",
      "Community testimonials",
    ],
    liveUrl: `/demo/landing-3`,
  },
  {
    id: 13,
    title: "Dashboard - Analytics Pro",
    description: "Business analytics and reporting dashboard.",
    example: "Real-time data visualization, customizable charts, export functionality, and user management.",
    image: "/analytics-dashboard.png",
    pages: ["Overview", "Reports", "Analytics", "Settings", "Users"],
    tech: ["React", "Chart.js", "TailwindCSS"],
    fullDescription:
      "Analytics Pro is a comprehensive business analytics dashboard featuring real-time data visualization, customizable reports, and advanced user management capabilities.",
    features: [
      "Real-time data visualization",
      "Customizable charts and graphs",
      "Report generation and export",
      "User management",
      "Data filtering and drill-down",
      "Performance metrics tracking",
    ],
    liveUrl: `/demo/dashboard-1`,
  },
  {
    id: 14,
    title: "Dashboard - ProjectHub",
    description: "Project management and collaboration dashboard.",
    example: "Task tracking, team collaboration, timeline views, and progress monitoring with real-time updates.",
    image: "/project-management-dashboard.jpg",
    pages: ["Projects", "Tasks", "Team", "Timeline", "Reports"],
    tech: ["React", "Redux", "TailwindCSS"],
    fullDescription:
      "ProjectHub is a collaborative project management dashboard with task tracking, team communication, timeline views, and real-time progress monitoring.",
    features: [
      "Task tracking and management",
      "Team collaboration tools",
      "Timeline and Gantt views",
      "Progress monitoring",
      "File sharing",
      "Real-time notifications",
    ],
    liveUrl: `/demo/dashboard-2`,
  },
  {
    id: 15,
    title: "Dashboard - InventoryMax",
    description: "Inventory management system dashboard.",
    example: "Stock tracking, supplier management, order processing, and inventory forecasting with alerts.",
    image: "/inventory-management-dashboard.jpg",
    pages: ["Inventory", "Orders", "Suppliers", "Reports", "Settings"],
    tech: ["Next.js", "PostgreSQL", "TailwindCSS"],
    fullDescription:
      "InventoryMax is a comprehensive inventory management system with stock tracking, supplier management, order processing, and predictive forecasting.",
    features: [
      "Real-time stock tracking",
      "Supplier management",
      "Order processing",
      "Inventory forecasting",
      "Low stock alerts",
      "Analytics and reporting",
    ],
    liveUrl: `/demo/dashboard-3`,
  },
]

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const projectId = Number.parseInt(params.id)
  const project = projectCategories.find((p) => p.id === projectId)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Project Not Found</h1>
          <p className="text-foreground/60">The project you're looking for doesn't exist.</p>
          <Link href="/#projects" className="inline-block text-primary font-semibold hover:underline">
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">{project.title}</h1>
          <p className="text-lg text-foreground/60">{project.fullDescription}</p>
        </div>
      </div>

      {/* Project Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative h-96 rounded-lg overflow-hidden border border-border">
          <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
        </div>
      </div>

      {/* Project Details */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Pages */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Pages</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.pages.map((page, index) => (
                  <div
                    key={index}
                    className="bg-secondary/50 border border-border rounded-lg p-3 text-center text-foreground/80 hover:bg-secondary transition-colors"
                  >
                    {page}
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Key Features</h2>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Technologies */}
            <div className="bg-secondary/30 border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, index) => (
                  <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Info */}
            <div className="bg-secondary/30 border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Project Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-foreground/60">Pages</p>
                  <p className="text-foreground font-semibold">{project.pages.length}</p>
                </div>
                <div>
                  <p className="text-foreground/60">Technologies</p>
                  <p className="text-foreground font-semibold">{project.tech.length}</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              href={project.liveUrl}
              className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors text-center block"
            >
              View Live Project
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
