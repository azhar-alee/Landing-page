'use client'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

/* Product Categories Data */
const ourProducts = [
  {
    id: "dynamics-365",
    title: "Dynamics 365",
    href: "/products/dynamics-365",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "📊",
    color: "from-blue-500 to-purple-600",
    borderColor: "border-blue-500"
  },
  {
    id: "power-platform",
    title: "Power Platform",
    href: "/products/power-platform",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "⚡",
    color: "from-emerald-500 to-teal-500",
    borderColor: "border-emerald-500",
    detailCard: {
      title: "Transform with Power",
      subtitle: "Microsoft Power Platform",
      description: "Build apps, automate workflows, and analyze data with the Power Platform suite of tools.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "azure",
    title: "Azure",
    href: "/products/azure",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "☁️",
    color: "from-sky-500 to-blue-500",
    borderColor: "border-sky-500",
    detailCard: {
      title: "Cloud Innovation",
      subtitle: "Microsoft Azure",
      description: "Build, deploy, and manage applications through Microsoft's global network of datacenters.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "business-central",
    title: "Business Central",
    href: "/products/business-central",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "💼",
    color: "from-cyan-500 to-blue-600",
    borderColor: "border-cyan-500",
    detailCard: {
      title: "Business Management",
      subtitle: "Microsoft Dynamics 365 Business Central",
      description: "All-in-one business management solution for small and medium-sized businesses.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "copilot",
    title: "Copilot",
    href: "/products/copilot",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "🤖",
    color: "from-purple-500 to-pink-500",
    borderColor: "border-purple-500",
    detailCard: {
      title: "AI-Powered Assistant",
      subtitle: "Microsoft Copilot",
      description: "Your everyday AI companion that helps you be more productive and creative across Microsoft 365.",
      image: "/api/placeholder/400/300"
    }
  }
];

const microsoftDynamics = [
  {
    id: "finance",
    title: "Finance",
    href: "/dynamics/finance",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "💎",
    iconBg: "from-purple-500 to-purple-600",
    borderColor: "border-purple-500",
    detailCard: {
      title: "Create budgets",
      subtitle: "Microsoft Dynamics 365 Finance",
      description: "Empower financial growth with real-time insights and intelligent automation through Microsoft Dynamics 365 Finance.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "supply-chain",
    title: "Supply Chain",
    href: "/dynamics/supply-chain",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "📦",
    iconBg: "from-cyan-500 to-blue-500",
    borderColor: "border-cyan-500",
    detailCard: {
      title: "Optimize Operations",
      subtitle: "Microsoft Dynamics 365 Supply Chain",
      description: "Transform your supply chain operations with intelligent insights and automation capabilities.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "sales",
    title: "Sales",
    href: "/dynamics/sales",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "📈",
    iconBg: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500",
    detailCard: {
      title: "Accelerate Sales",
      subtitle: "Microsoft Dynamics 365 Sales",
      description: "Drive revenue growth with AI-powered insights and intelligent sales automation.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "customer-service",
    title: "Customer Service",
    href: "/dynamics/customer-service",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "💝",
    iconBg: "from-pink-500 to-purple-500",
    borderColor: "border-pink-500",
    detailCard: {
      title: "Enhance Service",
      subtitle: "Microsoft Dynamics 365 Customer Service",
      description: "Deliver exceptional customer experiences with intelligent service solutions.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "field-service",
    title: "Field Service",
    href: "/dynamics/field-service",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "💎",
    iconBg: "from-orange-500 to-yellow-500",
    borderColor: "border-orange-500",
    detailCard: {
      title: "Field Excellence",
      subtitle: "Microsoft Dynamics 365 Field Service",
      description: "Optimize field operations with intelligent scheduling and IoT-powered insights.",
      image: "/api/placeholder/400/300"
    }
  },
  {
    id: "human-resource",
    title: "Human Resource",
    href: "/dynamics/hr",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "👥",
    iconBg: "from-purple-500 to-pink-500",
    borderColor: "border-purple-500",
    detailCard: {
      title: "Empower Workforce",
      subtitle: "Microsoft Dynamics 365 Human Resources",
      description: "Transform HR operations with employee-centric solutions and analytics.",
      image: "/api/placeholder/400/300"
    }
  }
];

const servicesMenu = [
  {
    title: "Consulting Services",
    href: "/services/consulting",
    description: "Expert consulting services to transform your business operations",
    icon: "💡"
  },
  {
    title: "Implementation",
    href: "/services/implementation",
    description: "End-to-end implementation support for Microsoft solutions",
    icon: "🚀"
  },
  {
    title: "Training & Support",
    href: "/services/training",
    description: "Comprehensive training programs and 24/7 support services",
    icon: "📚"
  },
  {
    title: "Cloud Migration",
    href: "/services/migration",
    description: "Seamless migration to cloud-based solutions",
    icon: "☁️"
  },
  {
    title: "Custom Development",
    href: "/services/development",
    description: "Tailored solutions to meet your unique business needs",
    icon: "⚙️"
  },
  {
    title: "Analytics & BI",
    href: "/services/analytics",
    description: "Data-driven insights with Power BI and analytics solutions",
    icon: "📊"
  }
];

/* Product List Item - WITH ARROW */
const ProductListItemWithArrow = ({ product, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onClick}
      className={cn(
        "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200",
        "hover:bg-white/5",
        isActive && "bg-white/5"
      )}
    >
      {/* Icon - 40x40 */}
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg",
        "bg-gradient-to-br border-2 transition-all duration-200",
        product.iconBg || product.color,
        isActive ? product.borderColor : "border-transparent"
      )}>
        {product.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium text-[10px] mb-0.5 leading-tight">
          {product.title}
        </div>
        <p className="text-gray-400 text-[10px] leading-tight line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* Arrow */}
      <ChevronRight className={cn(
        "flex-shrink-0 w-4 h-4 text-gray-500 transition-all duration-200",
        "group-hover:text-white group-hover:translate-x-1",
        isActive && "text-white"
      )} />
    </div>
  );
};

/* Product List Item - WITHOUT ARROW */
const ProductListItem = ({ product, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onClick}
      className={cn(
        "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200",
        "hover:bg-white/5",
        isActive && "bg-white/5"
      )}
    >
      {/* Icon - 40x40 */}
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg",
        "bg-gradient-to-br border-2 transition-all duration-200",
        product.color,
        isActive ? product.borderColor : "border-transparent"
      )}>
        {product.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium text-[10px] mb-0.5 leading-tight">
          {product.title}
        </div>
        <p className="text-gray-400 text-[10px] leading-tight line-clamp-2">
          {product.description}
        </p>
      </div>
    </div>
  );
};

/* Featured Image Card */
const FeaturedImageCard = ({ product }) => {
  if (!product || !product.detailCard) return null;

  const { title, subtitle, description } = product.detailCard;

  return (
    <div className="h-full flex flex-col">
      {/* Image - Aspect ratio 4:3 */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-200 to-blue-200">
          <div className="text-center p-4">
            <div className="text-5xl mb-2">{product.icon}</div>
            <div className="text-purple-600 text-[10px] font-medium">
              Image Here
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
          {title}
        </h3>
        
        <p className="text-white font-medium text-xs mb-1.5">
          {subtitle}
        </p>
        
        <p className="text-gray-400 text-[10px] leading-relaxed mb-4">
          {description}
        </p>

        {/* CTA Button */}
        <button className="mt-auto w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-95">
          Learn More
        </button>
      </div>
    </div>
  );
};

/* Mobile Menu Item */
const MobileMenuItem = ({ product, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer"
    >
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center text-lg",
        "bg-gradient-to-br",
        product.iconBg || product.color
      )}>
        {product.icon}
      </div>
      <div className="flex-1">
        <div className="text-white font-medium text-sm">{product.title}</div>
        <p className="text-gray-400 text-xs line-clamp-1">{product.description}</p>
      </div>
    </div>
  );
};

/* Main Navigation Component */
export function MainNavigationMenu(props) {
  const [hoveredProduct, setHoveredProduct] = useState('dynamics-365');
  const [hoveredDynamicsItem, setHoveredDynamicsItem] = useState('finance');
  const [mobileOpen, setMobileOpen] = useState(false);

  const showMiddleColumn = hoveredProduct === 'dynamics-365';
  
  const getFeaturedProduct = () => {
    if (hoveredDynamicsItem) {
      return microsoftDynamics.find(p => p.id === hoveredDynamicsItem);
    }
    
    if (hoveredProduct !== 'dynamics-365') {
      const product = ourProducts.find(p => p.id === hoveredProduct);
      if (product && product.detailCard) {
        return product;
      }
    }
    
    return null;
  };

  const featuredProduct = getFeaturedProduct();

  return (
    <>
      {/* Desktop Navigation - Hidden on mobile/tablet */}
      <NavigationMenu {...props} className="hidden lg:flex border-inf-primary rounded-full py-3 px-6 border-2">
        <NavigationMenuList className="gap-6 space-x-0">
          
          {/* About Us */}
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link 
                href="#home" 
                className="nav-link-btm-border text-white hover:bg-transparent focus:bg-transparent font-medium transition-colors hover:text-blue-400"
              >
                About Us
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          {/* Products Dropdown */}
          <NavigationMenuItem>
            <NavigationMenuTrigger 
              className="bg-transparent text-white hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-white px-0 py-0 font-medium cursor-pointer hover:text-blue-400 transition-colors"
              onMouseEnter={() => {
                setHoveredProduct('dynamics-365');
                setHoveredDynamicsItem('finance');
              }}
            >
              Products
            </NavigationMenuTrigger>
            <NavigationMenuContent className="pointer-events-auto">
              {/* Mega Menu - 774px × 420px */}
              <div 
                className="bg-[#0a0a1a]/95 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6"
                style={{ width: '774px', minHeight: '420px' }}
              >
                <div className="grid grid-cols-3 gap-4 h-full">
                  
                  {/* Column 1 - Our Products */}
                  <div className="space-y-3">
                    <div className="mb-4">
                      <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
                        [ OUR PRODUCTS ]
                      </h3>
                    </div>
                    <div className="space-y-1.5">
                      {ourProducts.map((product) => (
                        <ProductListItem
                          key={product.id}
                          product={product}
                          isActive={hoveredProduct === product.id && !hoveredDynamicsItem}
                          onClick={() => {
                            if (product.id === 'dynamics-365') {
                              setHoveredProduct('dynamics-365');
                              setHoveredDynamicsItem('finance');
                            } else {
                              setHoveredProduct(product.id);
                              setHoveredDynamicsItem(null);
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Column 2 - Microsoft Dynamics 365 */}
                  {showMiddleColumn && (
                    <div className="space-y-3">
                      <div className="mb-4">
                        <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
                          [ MICROSOFT DYNAMICS 365 ]
                        </h3>
                      </div>
                      <div className="space-y-1.5">
                        {microsoftDynamics.map((product) => (
                          <ProductListItemWithArrow
                            key={product.id}
                            product={product}
                            isActive={hoveredDynamicsItem === product.id}
                            onClick={() => setHoveredDynamicsItem(product.id)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Column 3 - Featured Card */}
                  {featuredProduct && (
                    <div>
                      <FeaturedImageCard product={featuredProduct} />
                    </div>
                  )}
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Services */}
          <NavigationMenuItem>
            <NavigationMenuTrigger className="bg-transparent text-white hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-white px-0 py-0 font-medium cursor-pointer hover:text-blue-400 transition-colors">
              Services
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="w-[600px] bg-[#0a0a1a]/95 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6">
                <div className="mb-4">
                  <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
                    [ OUR SERVICES ]
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {servicesMenu.map((service) => (
                    <div
                      key={service.title}
                      className="group flex items-start gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/5"
                    >
                      <div className="text-xl">{service.icon}</div>
                      <div className="flex-1">
                        <div className="text-white font-medium text-[10px] mb-0.5">
                          {service.title}
                        </div>
                        <p className="text-gray-400 text-[10px] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Other Links */}
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="#managed-services" className="nav-link-btm-border text-white hover:bg-transparent focus:bg-transparent font-medium transition-colors hover:text-blue-400">
                Managed Services
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="#blogs" className="nav-link-btm-border text-white hover:bg-transparent focus:bg-transparent font-medium transition-colors hover:text-blue-400">
                Blogs
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="#careers" className="nav-link-btm-border text-white hover:bg-transparent focus:bg-transparent font-medium transition-colors hover:text-blue-400">
                Careers
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {/* Mobile/Tablet Menu */}
      <div className="lg:hidden flex items-center justify-between w-full px-4 py-3">
        <div className="text-white font-bold text-lg">Logo</div>
        
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button className="text-white p-2">
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-[400px] bg-[#0a0a1a] border-blue-500/30">
            <div className="flex flex-col gap-6 mt-8">
              
              <Link href="#home" className="text-white text-lg font-medium" onClick={() => setMobileOpen(false)}>
                About Us
              </Link>

              {/* Products Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Our Products
                </h3>
                {ourProducts.map((product) => (
                  <MobileMenuItem 
                    key={product.id} 
                    product={product} 
                    onClick={() => setMobileOpen(false)}
                  />
                ))}
              </div>

              {/* Dynamics Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Microsoft Dynamics 365
                </h3>
                {microsoftDynamics.map((product) => (
                  <MobileMenuItem 
                    key={product.id} 
                    product={product} 
                    onClick={() => setMobileOpen(false)}
                  />
                ))}
              </div>

              <Link href="#services" className="text-white text-lg font-medium" onClick={() => setMobileOpen(false)}>
                Services
              </Link>

              <Link href="#managed-services" className="text-white text-lg font-medium" onClick={() => setMobileOpen(false)}>
                Managed Services
              </Link>

              <Link href="#blogs" className="text-white text-lg font-medium" onClick={() => setMobileOpen(false)}>
                Blogs
              </Link>

              <Link href="#careers" className="text-white text-lg font-medium" onClick={() => setMobileOpen(false)}>
                Careers
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

export default MainNavigationMenu;