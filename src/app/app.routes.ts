import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./features/cow/cow.routes').then(m => m.COW_ROUTES)
    }
];
