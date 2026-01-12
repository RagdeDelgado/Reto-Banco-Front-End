import { Routes } from '@angular/router';
import { ClientComponent } from './components/client-component/client-component';
import { UploadComponent } from './components/upload-component/upload-component';

export const routes: Routes = [
    { path: '', redirectTo: 'upload', pathMatch: 'full' },
    { path: 'clients', component: ClientComponent },
    { path: 'upload', component: UploadComponent },
    { path: '**', redirectTo: 'upload' }
];
