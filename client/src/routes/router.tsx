import { createBrowserRouter } from 'react-router'
import { DoctorLayout } from '@/layouts/DoctorLayout'
import { KioskLayout } from '@/layouts/KioskLayout'
import { paths } from '@/routes/paths'
import RouteErrorPage from '@/pages/system/RouteErrorPage'
import { EnglishRoute } from './EnglishRoute'
import { lazyPage } from './lazyPage'
import { RequireDoctor } from './RequireDoctor'
import { RequirePatient } from './RequirePatient'
import { RouteFallback } from './RouteFallback'

/** Every screen in the app. Pages load on demand; guards redirect when there is no session. */
export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorPage />,
    HydrateFallback: RouteFallback,
    children: [
      { path: paths.welcome, lazy: lazyPage(() => import('@/pages/kiosk/LandingPage')) },
      {
        Component: KioskLayout,
        children: [
          { path: paths.language, lazy: lazyPage(() => import('@/pages/kiosk/WelcomePage')) },
          { path: paths.console, lazy: lazyPage(() => import('@/pages/kiosk/ConsoleSelectPage')) },
          { path: paths.name, lazy: lazyPage(() => import('@/pages/kiosk/NamePage')) },
          {
            Component: RequirePatient,
            children: [
              { path: paths.consent, lazy: lazyPage(() => import('@/pages/kiosk/ConsentPage')) },
              { path: '/visit/:visitId/mode', lazy: lazyPage(() => import('@/pages/kiosk/ModePage')) },
              { path: '/visit/:visitId/talk', lazy: lazyPage(() => import('@/pages/kiosk/ChatPage')) },
              { path: '/visit/:visitId/questions', lazy: lazyPage(() => import('@/pages/kiosk/IntakePage')) },
              { path: '/visit/:visitId/review', lazy: lazyPage(() => import('@/pages/kiosk/ReviewPage')) },
              { path: '/visit/:visitId/done', lazy: lazyPage(() => import('@/pages/kiosk/DonePage')) },
            ],
          },
          { path: '*', lazy: lazyPage(() => import('@/pages/system/NotFoundPage')) },
        ],
      },
      {
        Component: EnglishRoute,
        children: [
          {
            Component: KioskLayout,
            children: [
              { path: paths.doctorEntry, lazy: lazyPage(() => import('@/pages/doctor/DoctorSignInPage')) },
              { path: paths.doctorSignUp, lazy: lazyPage(() => import('@/pages/doctor/DoctorSignUpPage')) },
            ],
          },
          {
            Component: RequireDoctor,
            children: [
              {
                Component: DoctorLayout,
                children: [
                  { path: '/doctor/queue', lazy: lazyPage(() => import('@/pages/doctor/QueuePage')) },
                  { path: '/doctor/visits/:visitId', lazy: lazyPage(() => import('@/pages/doctor/VisitPage')) },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
])
