import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Factory,
    ClipboardList,
    CalendarCheck,
    Settings
} from 'lucide-react';

const menuItems = [
    {
        title: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Equipment',
        path: '/equipment',
        icon: Factory,
    },
    {
        title: 'Work Orders',
        path: '/work-orders',
        icon: ClipboardList,
    },
    {
        title: 'Preventive Maintenance',
        path: '/maintenance',
        icon: CalendarCheck,
    },
];

function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">

            <div className="h-16 flex items-center px-6 border-b border-slate-700">
                <Factory size={26} className="text-blue-400 mr-3" />
                <h1 className="text-xl font-bold">PlantOps</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">

                <p className="text-xs uppercase text-slate-400 font-semibold mb-4">
                    Main Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-slate-300 hover:bg-slate-800'
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.title}</span>
                        </NavLink>
                    );
                })}

            </nav>

            <div className="p-4 border-t border-slate-700">
                <div className="flex items-center gap-3 text-slate-300">
                    <Settings size={20} />
                    <span>Settings</span>
                </div>
            </div>

        </aside>
    );
}

export default Sidebar;
