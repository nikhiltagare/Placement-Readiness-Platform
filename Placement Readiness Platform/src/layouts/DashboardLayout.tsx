import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code, ClipboardCheck, BookOpen, User, Menu, Sparkles, History } from 'lucide-react';

const DashboardLayout: React.FC = () => {
    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar Navigation */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <span className="text-xl font-bold font-serif text-primary">Placement Prep</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    <NavItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" end />
                    <NavItem to="/dashboard/analyze" icon={<Sparkles size={20} />} label="New Analysis" />
                    <NavItem to="/dashboard/history" icon={<History size={20} />} label="History" />
                    <NavItem to="/dashboard/practice" icon={<Code size={20} />} label="Practice" />
                    <NavItem to="/dashboard/assessments" icon={<ClipboardCheck size={20} />} label="Assessments" />
                    <NavItem to="/dashboard/resources" icon={<BookOpen size={20} />} label="Resources" />
                    <NavItem to="/dashboard/profile" icon={<User size={20} />} label="Profile" />
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                            <User size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-700">Student User</p>
                            <p className="text-xs text-gray-500">student@example.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:hidden">
                    <span className="text-lg font-bold font-serif text-primary">Placement Prep</span>
                    <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
                        <Menu size={24} />
                    </button>
                </header>

                {/* Dynamic Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

interface NavItemProps {
    to: string;
    icon: React.ReactNode;
    label: string;
    end?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, end }) => {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                    ? 'bg-indigo-50 text-primary'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
            }
        >
            {icon}
            {label}
        </NavLink>
    );
};

export default DashboardLayout;
