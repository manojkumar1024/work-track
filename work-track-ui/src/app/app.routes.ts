import { Routes } from '@angular/router';
import { LoginRoutingModule } from './login/login-routing/login-routing-module';
import { EmployeeRoutingModule } from './employee/employee-routing/employee-routing-module';
import { TlRoutingModule } from './tl/tl-routing/tl-routing-module';
import { ManagerRoutingModule } from './manager/manager-routing/manager-routing-module';
import { HrRoutingModule } from './hr/hr-routing/hr-routing-module';
import { AdminRoutingModule } from './admin/admin-routing/admin-routing-module';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => LoginRoutingModule
    },
    {
        path: 'employee',
        loadChildren: () => EmployeeRoutingModule
    },
    {
        path: 'tl',
        loadChildren: () => TlRoutingModule
    },
    {
        path: 'manager',
        loadChildren: () => ManagerRoutingModule
    },
    {
        path: 'hr',
        loadChildren: () => HrRoutingModule
    },
    {
        path: 'admin',
        loadChildren: () => AdminRoutingModule
    },
];
