import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import AppLayout from '../layouts/AppLayout';

import Dashboard from '../pages/Dashboard';
import EquipmentList from '../pages/Equipment/EquipmentList';
import WorkOrderList from '../pages/WorkOrders/WorkOrderList';
import MaintenanceList from '../pages/Maintenance/MaintenanceList';

function AppRoutes() {
    return (
        <BrowserRouter>

            <Routes>

                {/* Common Application Layout */}
                <Route element={<AppLayout />}>

                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/equipment"
                        element={<EquipmentList />}
                    />

                    <Route
                        path="/work-orders"
                        element={<WorkOrderList />}
                    />

                    <Route
                        path="/maintenance"
                        element={<MaintenanceList />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}

export default AppRoutes;
