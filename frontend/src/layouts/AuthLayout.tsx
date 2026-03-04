import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-primary-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary-900 mb-2">Ticketera CRM</h1>
                    <p className="text-secondary-600">Gestión de turnos y emisión</p>
                </div>
                <Outlet />
            </div>
        </div>
    );
}
