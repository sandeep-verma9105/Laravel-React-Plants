import { Bell, UserCircle, Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
    '/dashboard': 'Dashboard',
    '/equipment': 'Equipment Management',
    '/work-orders': 'Work Order Management',
    '/maintenance': 'Preventive Maintenance',
};

function Navbar() {
    const location = useLocation();

    const pageTitle = pageTitles[location.pathname] || 'PlantOps';

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">

            {/* Left Section */}
            <div className="flex items-center gap-3">
                <button className="text-slate-500 hover:text-slate-800">
                    <Menu size={22} />
                </button>

                <h2 className="text-lg font-semibold text-slate-800">
                    {pageTitle}
                </h2>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-5">

                <button className="relative text-slate-500 hover:text-slate-800">
                    <Bell size={21} />

                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={32} className="text-slate-500" />

                    <div>
                        <p className="text-sm font-semibold text-slate-800">
                            Admin User
                        </p>

                        <p className="text-xs text-slate-500">
                            Plant Administrator
                        </p>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default Navbar;
