// Every URL in the app, grouped by layout.
// Phase 4 wraps the role groups with <RoleRoute> so only the right role can open them.
import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import HomePage from "../pages/public/HomePage";
import EventsPage from "../pages/public/EventsPage";
import EventDetailsPage from "../pages/public/EventDetailsPage";
import LoginPage from "../pages/public/LoginPage";
import RegisterPage from "../pages/public/RegisterPage";
import NotFoundPage from "../pages/public/NotFoundPage";

import MyTicketsPage from "../pages/student/MyTicketsPage";
import TicketDetailsPage from "../pages/student/TicketDetailsPage";
import ProfilePage from "../pages/student/ProfilePage";

import OrganizerOverviewPage from "../pages/organizer/OrganizerOverviewPage";
import OrganizerEventsPage from "../pages/organizer/OrganizerEventsPage";
import CreateEventPage from "../pages/organizer/CreateEventPage";

import AdminOverviewPage from "../pages/admin/AdminOverviewPage";
import ApprovalsPage from "../pages/admin/ApprovalsPage";
import AdminEventsPage from "../pages/admin/AdminEventsPage";
import VenuesPage from "../pages/admin/VenuesPage";
import UsersPage from "../pages/admin/UsersPage";

import ScannerPage from "../pages/volunteer/ScannerPage";
import ScanHistoryPage from "../pages/volunteer/ScanHistoryPage";

import SystemStatusPage from "../pages/SystemStatusPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public + student pages (navbar and footer) */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="events/:eventId" element={<EventDetailsPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />

          {/* Student – protected in Phase 4 */}
          <Route path="my-tickets" element={<MyTicketsPage />} />
          <Route path="my-tickets/:ticketId" element={<TicketDetailsPage />} />
          <Route path="profile" element={<ProfilePage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Organizer */}
        <Route path="organizer" element={<DashboardLayout role="organizer" />}>
          <Route index element={<OrganizerOverviewPage />} />
          <Route path="events" element={<OrganizerEventsPage />} />
          <Route path="events/new" element={<CreateEventPage />} />
        </Route>

        {/* Administrator */}
        <Route path="admin" element={<DashboardLayout role="admin" />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="approvals" element={<ApprovalsPage />} />
          <Route path="events" element={<AdminEventsPage />} />
          <Route path="venues" element={<VenuesPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>

        {/* Gate volunteer */}
        <Route path="volunteer" element={<DashboardLayout role="volunteer" />}>
          <Route index element={<ScannerPage />} />
          <Route path="history" element={<ScanHistoryPage />} />
        </Route>

        {/* Developer check page from Phase 2 */}
        <Route path="status" element={<SystemStatusPage />} />
      </Routes>
    </BrowserRouter>
  );
}
