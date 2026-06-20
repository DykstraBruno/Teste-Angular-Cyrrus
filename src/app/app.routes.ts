import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'criancas',
    pathMatch: 'full'
  },
  {
    path: 'criancas',
    loadComponent: () =>
      import('./features/children/pages/children-list/children-list.page').then(
        (m) => m.ChildrenListPage
      )
  },
  {
    path: 'criancas/nova',
    loadComponent: () =>
      import('./features/children/pages/child-form/child-form.page').then((m) => m.ChildFormPage)
  },
  {
    path: 'criancas/:id',
    loadComponent: () =>
      import('./features/children/pages/child-dashboard/child-dashboard.page').then(
        (m) => m.ChildDashboardPage
      )
  },
  {
    path: 'criancas/:id/historico',
    loadComponent: () =>
      import('./features/vaccines/pages/vaccine-history/vaccine-history.page').then(
        (m) => m.VaccineHistoryPage
      )
  },
  {
    path: 'criancas/:id/vacina/:doseId',
    loadComponent: () =>
      import('./features/vaccines/pages/vaccine-detail/vaccine-detail.page').then(
        (m) => m.VaccineDetailPage
      )
  },
  {
    path: 'campanhas',
    loadComponent: () =>
      import('./features/campaigns/pages/campaigns-list/campaigns-list.page').then(
        (m) => m.CampaignsListPage
      )
  },
  {
    path: 'campanhas/:id',
    loadComponent: () =>
      import('./features/campaigns/pages/campaign-detail/campaign-detail.page').then(
        (m) => m.CampaignDetailPage
      )
  },
  {
    path: '**',
    redirectTo: 'criancas'
  }
];
