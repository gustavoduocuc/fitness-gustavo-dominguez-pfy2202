import { createBrowserRouter } from 'react-router';
import { HomePage } from '../home/HomePage/HomePage';
import { MyPlanPage } from '../plan/MyPlanPage/MyPlanPage';
import { AppShell } from '../shell/AppShell/AppShell';
import { WorkoutDetailPage } from '../workouts/WorkoutDetailPage/WorkoutDetailPage';
import { WorkoutsPage } from '../workouts/WorkoutsPage/WorkoutsPage';
import { NotFoundPage } from './NotFoundPage/NotFoundPage';
import { getRouterBasename } from './routerBasename';

function ShellHydrateFallback() {
  return null;
}

export const routes = [
  {
    path: '/',
    Component: AppShell,
    HydrateFallback: ShellHydrateFallback,
    children: [
      { index: true, Component: HomePage },
      { path: 'entrenamientos', Component: WorkoutsPage },
      { path: 'entrenamientos/:slug', Component: WorkoutDetailPage },
      { path: 'mi-plan', Component: MyPlanPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];

export const appRouter = createBrowserRouter(routes, {
  basename: getRouterBasename(process.env.PUBLIC_URL),
});
