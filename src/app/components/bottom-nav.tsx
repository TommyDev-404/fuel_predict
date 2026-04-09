import { Home, History, Fuel, TrendingDown, Lightbulb, Settings } from "lucide-react";
import { Link, useLocation } from "react-router";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/history", icon: History, label: "History" },
  { path: "/stations", icon: Fuel, label: "Stations" },
  { path: "/compare", icon: TrendingDown, label: "Compare" },
  { path: "/tips", icon: Lightbulb, label: "Tips" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg max-w-md mx-auto z-50">
      <div className="grid grid-cols-6 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive 
                  ? "text-blue-600 bg-blue-50" 
                  : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
              }`}
            >
              <Icon className={`size-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className={`text-xs ${isActive ? "font-semibold" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
