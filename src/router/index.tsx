/**
 * Router configuration for VYON FIT CLUB
 */

import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom'
import { ScrollToTop } from '../components/ScrollToTop'
import { RouteLoadingFallback } from '../components/RouteLoadingFallback'
import { RouteSeo } from '../seo/RouteSeo'
import Landing from '../pages/Landing'
import { AuthService } from '../services/auth'
import { USER_ROLES } from '../auth/roles'

const MembershipEnquiryOnly = lazy(() => import('../pages/Public/MembershipEnquiryOnly'))
const MembershipsMarketing = lazy(() => import('../pages/Public/MembershipsMarketing'))
const Login = lazy(() => import('../pages/Login'))
const Admin = lazy(() => import('../pages/Admin'))
const AdminEnquiries = lazy(() => import('../pages/Admin/Enquiries'))
const AdminAttendance = lazy(() => import('../pages/Admin/Attendance'))
const AdminMembers = lazy(() => import('../pages/Admin/Members'))
const AdminMembershipPlans = lazy(() => import('../pages/Admin/MembershipPlans'))
const MembershipPayment = lazy(() => import('../pages/Admin/MembershipPayment'))
const AdminPayments = lazy(() => import('../pages/Admin/Payments'))
const AdminReports = lazy(() => import('../pages/Admin/Reports'))
const AdminSettings = lazy(() => import('../pages/Admin/Settings'))
const AdminTrainers = lazy(() => import('../pages/Admin/Trainers'))
const AdminProfile = lazy(() => import('../pages/Admin/Profile'))
const AdminUsers = lazy(() => import('../pages/Admin/Admins'))
const AdminMemberDetails = lazy(() => import('../pages/Admin/MemberDetails'))
const AdminBodyAssessmentNew = lazy(() => import('../pages/Admin/AdminBodyAssessmentNew'))
const AdminBodyAssessmentDetail = lazy(() => import('../pages/Admin/AdminBodyAssessmentDetail'))
const AdminBodyProgress = lazy(() => import('../pages/Admin/AdminBodyProgress'))
const AdminTrainerDetails = lazy(() => import('../pages/Admin/TrainerDetails'))
const Trainer = lazy(() => import('../pages/Trainer'))
const Member = lazy(() => import('../pages/Member'))
const MemberBodyAssessments = lazy(() => import('../pages/Member/BodyAssessments'))
const MemberBodyAssessmentDetail = lazy(() => import('../pages/Member/BodyAssessmentDetail'))
const GymMembers = lazy(() => import('../pages/Gym/Members'))
const GymMemberBodyAnalysis = lazy(() => import('../pages/Gym/MemberBodyAnalysis'))
const GymNewAssessment = lazy(() => import('../pages/Gym/NewAssessment'))
const GymProgress = lazy(() => import('../pages/Gym/Progress'))
const GymAssessmentDetail = lazy(() => import('../pages/Gym/AssessmentDetail'))
const LocationSushantLok = lazy(() => import('../pages/Location/SushantLok'))
const PrivacyPolicy = lazy(() => import('../pages/Legal/Privacy'))
const TermsOfService = lazy(() => import('../pages/Legal/Terms'))

const router = createBrowserRouter([
  {
    element: <ScrollToTopLayout />,
    children: [
      {
        path: '/',
        element: <Landing />,
      },
      {
        path: '/location/sushant-lok',
        element: <LocationSushantLok />,
      },
      {
        path: '/privacy',
        element: (
          <Suspense fallback={<RouteLoadingFallback />}>
            <PrivacyPolicy />
          </Suspense>
        ),
      },
      {
        path: '/terms',
        element: (
          <Suspense fallback={<RouteLoadingFallback />}>
            <TermsOfService />
          </Suspense>
        ),
      },
      {
        path: '/register',
        element: (
          <Suspense fallback={<RouteLoadingFallback />}>
            <MembershipEnquiryOnly />
          </Suspense>
        ),
      },
      {
        path: '/memberships',
        element: (
          <Suspense fallback={<RouteLoadingFallback />}>
            <MembershipsMarketing />
          </Suspense>
        ),
      },
      {
        path: '/payment',
        element: (
          <Suspense fallback={<RouteLoadingFallback />}>
            <MembershipEnquiryOnly />
          </Suspense>
        ),
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/admin',
        element: <RequireAdminAccess />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: 'dashboard', element: <Admin /> },
          { path: 'enquiries', element: <AdminEnquiries /> },
          { path: 'members', element: <AdminMembers /> },
          { path: 'members/:memberId', element: <AdminMemberDetails /> },
          { path: 'members/:memberId/body-assessments/new', element: <AdminBodyAssessmentNew /> },
          { path: 'members/:memberId/body-assessments/:assessmentId', element: <AdminBodyAssessmentDetail /> },
          { path: 'members/:memberId/body-analysis/progress', element: <AdminBodyProgress /> },
          { path: 'membership-plans', element: <AdminMembershipPlans /> },
          { path: 'subscriptions/:subscriptionId/payment', element: <MembershipPayment /> },
          { path: 'trainers', element: <AdminTrainers /> },
          { path: 'trainers/:trainerId', element: <AdminTrainerDetails /> },
          { path: 'payments', element: <AdminPayments /> },
          { path: 'attendance', element: <AdminAttendance /> },
          { path: 'reports', element: <AdminReports /> },
          { path: 'admins', element: <RequireSuperAdminAccess><AdminUsers /></RequireSuperAdminAccess> },
          { path: 'settings', element: <RequireSuperAdminAccess><AdminSettings /></RequireSuperAdminAccess> },
          { path: 'profile', element: <AdminProfile /> },
          { path: 'change-password', element: <Navigate to="/admin/dashboard" replace /> },
        ],
      },
      {
        path: '/gym',
        element: <RequireGymTabletAccess />,
        children: [
          { index: true, element: <Navigate to="members" replace /> },
          { path: 'members', element: <GymMembers /> },
          { path: 'members/:memberId', element: <GymMemberBodyAnalysis /> },
          { path: 'members/:memberId/assessments/new', element: <GymNewAssessment /> },
          { path: 'members/:memberId/assessments/:assessmentId', element: <GymAssessmentDetail /> },
          { path: 'members/:memberId/progress', element: <GymProgress /> },
        ],
      },
      {
        path: '/trainer',
        element: <Trainer />,
      },
      {
        path: '/trainer/dashboard',
        element: <Trainer />,
      },
      {
        path: '/member',
        element: <RequireMemberAccess />,
        children: [
          { index: true, element: <Member /> },
          { path: 'dashboard', element: <Member /> },
          { path: 'body-assessments', element: <MemberBodyAssessments /> },
          { path: 'body-assessments/:assessmentId', element: <MemberBodyAssessmentDetail /> },
        ],
      },
    ],
  },
])

function ScrollToTopLayout() {
  return (
    <>
      <ScrollToTop />
      <RouteSeo />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </Suspense>
    </>
  )
}

function RequireAdminAccess() {
  if (!AuthService.isAuthenticated() || !AuthService.canAccessAdmin()) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function RequireGymTabletAccess() {
  if (!AuthService.isAuthenticated() || !AuthService.canAccessGymTablet()) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function RequireMemberAccess() {
  if (!AuthService.isAuthenticated() || AuthService.getUserRole() !== USER_ROLES.MEMBER) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function RequireSuperAdminAccess({ children }: { children: JSX.Element }) {
  if (!AuthService.isAuthenticated() || AuthService.getUserRole() !== USER_ROLES.SUPER_ADMIN) {
    return <Navigate to="/admin/dashboard" replace />
  }

  return children
}

export function AppRouter() {
  return <RouterProvider router={router} />
}