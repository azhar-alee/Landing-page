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
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

/* Product Categories Data - WITH SVG ICONS */
const ourProducts = [
  {
    id: "dynamics-365",
    title: "Dynamics 365",
    href: "/products/dynamics-365",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/dynamics-365-icon.svg", // ← SVG path
    color: "from-blue-500 to-purple-600",
    borderColor: "border-blue-500"
  },
  {
    id: "power-platform",
    title: "Power Platform",
    href: "/products/power-platform",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/power-platform.svg", // ← SVG path
    color: "from-emerald-500 to-teal-500",
    borderColor: "border-emerald-500",
    detailCard: {
      title: "Transform with Power",
      subtitle: "Microsoft Power Platform",
      description: "Build apps, automate workflows, and analyze data with the Power Platform suite of tools.",
      image: "/images/icons/power-platform-icon.svg"
    }
  },
  {
    id: "azure",
    title: "Azure",
    href: "/products/azure",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/azure.svg", // ← SVG path
    color: "from-sky-500 to-blue-500",
    borderColor: "border-sky-500",
    detailCard: {
      title: "Cloud Innovation",
      subtitle: "Microsoft Azure",
      description: "Build, deploy, and manage applications through Microsoft's global network of datacenters.",
      image: "/images/icons/azure-icon.svg"
    }
  },
  {
    id: "business-central",
    title: "Business Central",
    href: "/products/business-central",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/business-central-icon.svg", // ← SVG path
    color: "from-cyan-500 to-blue-600",
    borderColor: "border-cyan-500",
    detailCard: {
      title: "Business Management",
      subtitle: "Microsoft Dynamics 365 Business Central",
      description: "All-in-one business management solution for small and medium-sized businesses.",
      image: "/images/icons/business-central-icon.svg"
    }
  },
  {
    id: "copilot",
    title: "Copilot",
    href: "/products/copilot",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/copilat.svg", // ← SVG path
    color: "from-purple-500 to-pink-500",
    borderColor: "customer-purple-500",
    detailCard: {
      title: "AI-Powered Assistant",
      subtitle: "Microsoft Copilot",
      description: "Your everyday AI companion that helps you be more productive and creative across Microsoft 365.",
      image: "/images/icons/copilot-icon.svg"
    }
  }
];

const microsoftDynamics = [
  {
    id: "finance",
    title: "Finance",
    href: "/dynamics/finance",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/finance.svg", // ← SVG path
    iconBg: "from-purple-500 to-purple-600",
    borderColor: "border-purple-500",
    detailCard: {
      title: "Create budgets",
      subtitle: "Microsoft Dynamics 365 Finance",
      description: "Empower financial growth with real-time insights and intelligent automation through Microsoft Dynamics 365 Finance.",
      image: "/images/icons/finance-icon.svg"
    }
  },
  {
    id: "supply-chain",
    title: "Supply Chain",
    href: "/dynamics/supply-chain",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/supply-chain.svg", // ← SVG path
    iconBg: "from-cyan-500 to-blue-500",
    borderColor: "border-cyan-500",
    detailCard: {
      title: "Optimize Operations",
      subtitle: "Microsoft Dynamics 365 Supply Chain",
      description: "Transform your supply chain operations with intelligent insights and automation capabilities.",
      image: "/images/icons/supply-chain-icon.svg"
    }
  },
  {
    id: "sales",
    title: "Sales",
    href: "/dynamics/sales",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/sales.svg", // ← SVG path
    iconBg: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500",
    detailCard: {
      title: "Accelerate Sales",
      subtitle: "Microsoft Dynamics 365 Sales",
      description: "Drive revenue growth with AI-powered insights and intelligent sales automation.",
      image: "/images/icons/sales-icon.svg"
    }
  },
  {
    id: "customer-service",
    title: "Customer Service",
    href: "/dynamics/customer-service",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/customer-services.svg", // ← SVG path
    iconBg: "from-pink-500 to-purple-500",
    borderColor: "border-pink-500",
    detailCard: {
      title: "Enhance Service",
      subtitle: "Microsoft Dynamics 365 Customer Service",
      description: "Deliver exceptional customer experiences with intelligent service solutions.",
      image: "/images/icons/customer-service-icon.svg"
    }
  },
  {
    id: "field-service",
    title: "Field Service",
    href: "/dynamics/field-service",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/field-services.svg", // ← SVG path
    iconBg: "from-orange-500 to-yellow-500",
    borderColor: "border-orange-500",
    detailCard: {
      title: "Field Excellence",
      subtitle: "Microsoft Dynamics 365 Field Service",
      description: "Optimize field operations with intelligent scheduling and IoT-powered insights.",
      image: "/images/icons/field-service-icon.svg"
    }
  },
  {
    id: "human-resource",
    title: "Human Resource",
    href: "/dynamics/hr",
    description: "Inferfin is a top-tier Microsoft Dynamics Solution Partner.",
    icon: "/images/icons/human-resource.svg", // ← SVG path
    iconBg: "from-purple-500 to-pink-500",
    borderColor: "border-purple-500",
    detailCard: {
      title: "Empower Workforce",
      subtitle: "Microsoft Dynamics 365 Human Resources",
      description: "Transform HR operations with employee-centric solutions and analytics.",
      image: "/images/icons/hr-icon.svg"
    }
  }
];

const servicesMenu = [
  {
    title: "Consulting Services",
    href: "/services/consulting",
    description: "Expert consulting services to transform your business operations",
    icon: "/images/icons/consulting-icon.svg"
  },
  {
    title: "Implementation",
    href: "/services/implementation",
    description: "End-to-end implementation support for Microsoft solutions",
    icon: "/images/icons/implementation-icon.svg"
  },
  {
    title: "Training & Support",
    href: "/services/training",
    description: "Comprehensive training programs and 24/7 support services",
    icon: "/images/icons/training-icon.svg"
  },
  {
    title: "Cloud Migration",
    href: "/services/migration",
    description: "Seamless migration to cloud-based solutions",
    icon: "/images/icons/cloud-icon.svg"
  },
  {
    title: "Custom Development",
    href: "/services/development",
    description: "Tailored solutions to meet your unique business needs",
    icon: "/images/icons/development-icon.svg"
  },
  {
    title: "Analytics & BI",
    href: "/services/analytics",
    description: "Data-driven insights with Power BI and analytics solutions",
    icon: "/images/icons/analytics-icon.svg"
  }
];

/* Icon Component - Handles both SVG and Emoji */
const ProductIcon = ({ icon, className, size = 24 }) => {
  // Check if icon is SVG path (starts with /)
  const isSvg = icon && icon.startsWith('/');
  
  if (isSvg) {
    return (
      <div className={cn("relative flex items-center justify-center", className)}>
        <Image
          src={icon}
          alt="Product icon"
          width={size}
          height={size}
          className="object-contain"
          style={{ width: `${size}px`, height: `${size}px` }}
        />
      </div>
    );
  }
  
  // Fallback to emoji
  return <span className={cn("text-lg", className)}>{icon}</span>;
};

/* Product List Item - WITH ARROW */
const ProductListItemWithArrow = ({ product, isActive, onClick, isMobile }) => {
  return (
    <div
      onClick={onClick}
      onMouseEnter={!isMobile ? onClick : undefined}
      className={cn(
        "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200",
        "hover:bg-white/5",
        isActive && "bg-white/5"
      )}
    >
      {/* Icon with SVG support - 40x40 */}
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center p-2",
        "bg-gradient-to-br border-2 transition-all duration-200",
        product.iconBg || product.color,
        isActive ? product.borderColor : "border-transparent"
      )}>
        <ProductIcon icon={product.icon} size={24} className="w-6 h-6" />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium text-[10px] leading-tight mb-0.5">
          {product.title}
        </div>
        <p className="text-gray-400 text-[10px] leading-tight line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* Arrow - only for desktop */}
      {!isMobile && (
        <ChevronRight className={cn(
          "flex-shrink-0 w-4 h-4 text-gray-500 transition-all duration-200",
          "group-hover:text-white group-hover:translate-x-1",
          isActive && "text-white"
        )} />
      )}
    </div>
  );
};

/* Product List Item - WITHOUT ARROW */
const ProductListItem = ({ product, isActive, onClick, isMobile }) => {
  return (
    <div
      onClick={onClick}
      onMouseEnter={!isMobile ? onClick : undefined}
      className={cn(
        "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200",
        "hover:bg-white/5",
        isActive && "bg-white/5"
      )}
    >
      {/* Icon with SVG support - 40x40 */}
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center p-2",
        "bg-gradient-to-br border-2 transition-all duration-200",
        product.color,
        isActive ? product.borderColor : "border-transparent"
      )}>
        <ProductIcon icon={product.icon} size={24} className="w-6 h-6" />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium text-[10px] leading-tight mb-0.5">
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

  const { title, subtitle, description, image } = product.detailCard;

  return (
    <div className="h-full flex flex-col">
      {/* Image with SVG support */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
        {image && image.startsWith('/') ? (
          <div className="relative w-full h-full p-12">
            <Image
              src={image}
              alt={title}
              fill
              className="object-contain"
            />
          </div>
        ) : (
          <div className="text-center p-4">
            <ProductIcon icon={product.icon} size={80} className="text-5xl mb-2 mx-auto" />
            <div className="text-purple-600 text-[10px] font-medium">
              Image Here
            </div>
          </div>
        )}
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

/* Main Navigation Component */
export function MainNavigationMenu({ orientation = "horizontal", className, ...props }) {
  const [hoveredProduct, setHoveredProduct] = useState('dynamics-365');
  const [hoveredDynamicsItem, setHoveredDynamicsItem] = useState('finance');
  
  const isMobile = orientation === "vertical";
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

  // Mobile/Vertical Layout
  if (isMobile) {
    return (
      <div className={cn("flex flex-col gap-6", className)}>
        <Link href="#home" className="text-white text-lg font-medium hover:text-blue-400 transition-colors">
          About Us
        </Link>

        {/* Products Section */}
        <div className="space-y-3">
          <h3 className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
            Our Products
          </h3>
          {ourProducts.map((product) => (
            <ProductListItem 
              key={product.id} 
              product={product}
              isMobile={true}
              onClick={() => {}}
            />
          ))}
        </div>

        {/* Dynamics Section */}
        <div className="space-y-3">
          <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
            Microsoft Dynamics 365
          </h3>
          {microsoftDynamics.map((product) => (
            <ProductListItem 
              key={product.id} 
              product={product}
              isMobile={true}
              onClick={() => {}}
            />
          ))}
        </div>

        {/* Services */}
        <div className="space-y-3">
          <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
            Our Services
          </h3>
          {servicesMenu.map((service) => (
            <div key={service.title} className="flex items-start gap-2 p-2 rounded-lg hover:bg-white/5">
              <div className="w-6 h-6 flex-shrink-0">
                <ProductIcon icon={service.icon} size={20} className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white text-[10px] font-medium">{service.title}</div>
                <p className="text-gray-400 text-[10px]">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <Link href="#managed-services" className="text-white text-lg font-medium hover:text-blue-400 transition-colors">
          Managed Services
        </Link>

        <Link href="#blogs" className="text-white text-lg font-medium hover:text-blue-400 transition-colors">
          Blogs
        </Link>

        <Link href="#careers" className="text-white text-lg font-medium hover:text-blue-400 transition-colors">
          Careers
        </Link>
      </div>
    );
  }

  // Desktop/Horizontal Layout
  return (
    <NavigationMenu {...props} className={cn("border-inf-primary rounded-full py-3 px-6 border-2", className)}>
      <NavigationMenuList className="gap-6 space-x-0">
        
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

        <NavigationMenuItem>
          <NavigationMenuTrigger 
            className="bg-transparent text-white hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-0 py-0 font-medium cursor-pointer hover:text-blue-400 transition-colors"
            onMouseEnter={() => {
              setHoveredProduct('dynamics-365');
              setHoveredDynamicsItem('finance');
            }}
          >
            Products
          </NavigationMenuTrigger>
          <NavigationMenuContent className="pointer-events-auto">
            <div 
              className="bg-[#0a0a1a]/95 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6"
              style={{ width: '774px', minHeight: '420px' }}
            >
              <div className="grid grid-cols-3 gap-4 h-full">
                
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

                {featuredProduct && (
                  <div>
                    <FeaturedImageCard product={featuredProduct} />
                  </div>
                )}
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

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
                    <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                      <ProductIcon icon={service.icon} size={20} className="w-5 h-5" />
                    </div>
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
  );
}

export default MainNavigationMenu;