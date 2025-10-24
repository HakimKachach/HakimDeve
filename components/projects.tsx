"use client"

import ProjectCard from "./project-card"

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
  },
  {
    id: 2,
    title: "Site Vitrine - TechStudio",
    description: "Creative agency portfolio website.",
    example: "Showcases design work, services, and team members. Includes case studies and client testimonials.",
    image: "/creative-agency-portfolio.jpg",
    pages: ["Home", "Portfolio", "Services", "Team", "Contact"],
    tech: ["React", "TailwindCSS", "Gsap"],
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
  },
  {
    id: 6,
    title: "E-commerce - HomeDecor",
    description: "Interior design and home decor marketplace.",
    example: "Product showcase with 3D previews, wishlist functionality, and personalized recommendations.",
    image: "/home-decor-marketplace.jpg",
    pages: ["Home", "Shop", "Collections", "Cart", "Checkout"],
    tech: ["Next.js", "Three.js", "Stripe"],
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
  },
  {
    id: 10,
    title: "Landing Page - TaskFlow",
    description: "SaaS productivity tool landing page.",
    example: "Conversion-focused design with clear CTAs, feature highlights, pricing plans, and testimonials.",
    image: "/saas-landing-page.jpg",
    pages: ["Hero", "Features", "Pricing", "Testimonials", "CTA"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion"],
  },
  {
    id: 11,
    title: "Landing Page - CloudSync",
    description: "Cloud storage service landing page.",
    example: "Emphasizes security and ease of use. Includes feature comparison, pricing tiers, and FAQ section.",
    image: "/cloud-storage-landing-page.jpg",
    pages: ["Hero", "Features", "Security", "Pricing", "FAQ"],
    tech: ["React", "TailwindCSS", "Stripe"],
  },
  {
    id: 12,
    title: "Landing Page - FitPro",
    description: "Fitness app marketing landing page.",
    example: "Engaging design with workout previews, trainer profiles, success stories, and app download links.",
    image: "/fitness-app-landing-page.jpg",
    pages: ["Hero", "Features", "Trainers", "Success Stories", "Download"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion"],
  },
  {
    id: 13,
    title: "Dashboard - Analytics Pro",
    description: "Business analytics and reporting dashboard.",
    example: "Real-time data visualization, customizable charts, export functionality, and user management.",
    image: "/analytics-dashboard.png",
    pages: ["Overview", "Reports", "Analytics", "Settings", "Users"],
    tech: ["React", "Chart.js", "TailwindCSS"],
  },
  {
    id: 14,
    title: "Dashboard - ProjectHub",
    description: "Project management and collaboration dashboard.",
    example: "Task tracking, team collaboration, timeline views, and progress monitoring with real-time updates.",
    image: "/project-management-dashboard.jpg",
    pages: ["Projects", "Tasks", "Team", "Timeline", "Reports"],
    tech: ["React", "Redux", "TailwindCSS"],
  },
  {
    id: 15,
    title: "Dashboard - InventoryMax",
    description: "Inventory management system dashboard.",
    example: "Stock tracking, supplier management, order processing, and inventory forecasting with alerts.",
    image: "/inventory-management-dashboard.jpg",
    pages: ["Inventory", "Orders", "Suppliers", "Reports", "Settings"],
    tech: ["Next.js", "PostgreSQL", "TailwindCSS"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">My Projects</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore 15 projects across 5 categories showcasing my expertise in web development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectCategories.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
