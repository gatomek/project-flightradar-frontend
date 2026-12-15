export interface PageConfig {
    label: string;
    path: string;
}

export const PAGES: PageConfig[] = [
    {label: 'Radar', path: '/radar'},
    {label: 'Settings', path: '/settings'},
    {label: 'Admin', path: '/admin'}
];
