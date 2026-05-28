import { Routes } from '@angular/router';
import { FileList } from './file-list/file-list';
import { Telemetry } from './telemetry/telemetry';
import { App } from './app';

export const routes: Routes = [
    {
        path: '',
        title: 'Home',
        component: App
    },
    {
        path: 'file-list',
        title: 'Downloadable files list',
        component: FileList
    },
    {
        path: 'telemetry',
        title: 'Telemetry',
        component: Telemetry
    },
];
