import { Bell, Search, UserCircle, Menu, LogOut } from "lucide-react";
import { useAuth } from "../context/useAuth";

export default function Navbar({ onOpenDrawer, onSearch }) {
  // Added onSearch prop
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenDrawer}
          className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-64 border border-transparent focus-within:border-blue-400 focus-within:bg-white transition-all">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none"
            onChange={(e) => onSearch(e.target.value)} // Added this logic
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <>
            {/* Notification Bell */}
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

            {/* User Info & Avatar */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800 leading-none hidden sm:block">
                  {user.name || "Admin Staff"}
                </p>
                <p className="text-xs sm:text-[11px] text-gray-600 font-medium mt-1">
                  {user.email}
                </p>
              </div>
              <UserCircle size={36} className="text-gray-400 flex-shrink-0" />
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-full transition-colors ml-2"
              title="Logout"
            >
              <LogOut size={22} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
