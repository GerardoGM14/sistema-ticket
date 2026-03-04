import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Ticket as TicketIcon, Settings, LogOut, User } from 'lucide-react';

export default function MainLayout() {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/emission', label: 'Emisión', icon: <TicketIcon size={20} /> },
        { path: '/settings', label: 'Configuraciones', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-secondary-100 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-2xl font-bold text-primary-600 tracking-tight">Ticketera CRM</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded text-sm font-medium transition-colors ${location.pathname.startsWith(item.path)
                                    ? 'bg-primary-50 text-primary-600'
                                    : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-200">
                    <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded text-sm font-medium text-danger-600 hover:bg-danger-50 transition-colors">
                        <LogOut size={20} />
                        Cerrar Sesión
                    </Link>
                </div>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
                    <h2 className="text-lg font-medium text-secondary-900 capitalize">
                        {location.pathname.split('/')[1] || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-xs text-secondary-500 font-medium">Turno Actual</span>
                            <span className="text-sm px-3 py-1 bg-primary-100 text-primary-700 rounded font-bold">MAÑANA</span>
                        </div>
                        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-secondary-900">Admin User</p>
                                <p className="text-xs text-secondary-500">Administrador</p>
                            </div>
                            <div className="w-10 h-10 bg-secondary-100 text-secondary-600 rounded flex items-center justify-center">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-secondary-50 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
