import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import RegisterVendor from "./pages/auth/RegisterVendor.jsx";

import SuperAdminDashboard from "./pages/admin/Dashboard.jsx";
import AllVendors from "./pages/admin/AllVendors.jsx";

import VendorDashboard from "./pages/vendor/Dashboard.jsx";
import ManageStaff from "./pages/vendor/ManageStaff.jsx";

import CustomerDashboard from "./pages/customer/Dashboard.jsx";
// import StaffDashboard from "./pages/staff/Dashboard.jsx";
import StaffDashboard from "./pages/staff/Dashboard.jsx";
import MyCustomers from "./pages/staff/MyCustomers.jsx";
import CustomerDetailstaff from "./pages/staff/CustomerDetailstaff.jsx";

import CreateTicket from "./pages/ticket/CreateTicket.jsx";
import TicketDetail from "./pages/ticket/TicketDetail.jsx";
import AllTickets from "./pages/ticket/AllTickets.jsx";
import AllStaff from "./pages/admin/AllStaff.jsx";
import Meetings from "./pages/chat/Chat.jsx";
import MeetingsPage from "./pages/chat/MeetingsPage.jsx";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Show from './pages/Show';
import GetStartedPage from "./components/GetStartedPage";
import VendorDetail from "./pages/admin/VendorDetail.jsx";
import Features from "./pages/Features";
import AllCustomers from "./pages/admin/AllCustomers.jsx";
import CustomerDetail from "./pages/admin/CustomerDetail.jsx";
import Profile from "./pages/profile/Profile.jsx";
import TicketFlowChatbot from "./components/TicketFlowChatbot.jsx";
import StaffDetail from "./pages/admin/StaffDetail.jsx";
import StaffDetailvendor from "./pages/vendor/StaffDetailvendor.jsx";

// / ─────────────────────────────────────────────
// Layout wrapper — Navbar + page
// ─────────────────────────────────────────────
function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}
const App = () => {
  return (
    <>
    <Routes>

      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register-vendor" element={<RegisterVendor />} />

      {/* ── PUBLIC ── */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      {/* Superadmin routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute roles={["superadmin"]}>
          <SuperAdminDashboard />
        </ProtectedRoute>
      } />
      {/* // Routes mein add karo */}
      <Route path="/admin/staff" element={
        <ProtectedRoute roles={["superadmin"]}>
          <AllStaff />
        </ProtectedRoute>
      } />
      <Route path="/admin/vendors" element={
        <ProtectedRoute roles={["superadmin"]}>
          <AllVendors />
        </ProtectedRoute>
      } />
      <Route path="/admin/customers" element={
        <ProtectedRoute roles={["superadmin"]}>
          <AllCustomers />
        </ProtectedRoute>
      } />

      <Route path="/admin/customers/:id" element={
        <ProtectedRoute roles={["superadmin"]}>
          <CustomerDetail />
        </ProtectedRoute>
      } />
      {/* Vendor routes */}
      <Route path="/vendor/dashboard" element={
        <ProtectedRoute roles={["vendor"]}>
          <VendorDashboard />
        </ProtectedRoute>
      } />
      <Route path="/vendor/staff" element={
        <ProtectedRoute roles={["vendor"]}>
          <ManageStaff />
        </ProtectedRoute>
      } />

      <Route path="/meetings" element={
        <ProtectedRoute roles={["staff", "customer", "vendor"]}>
          <Meetings />
        </ProtectedRoute>
      } />



<Route path="/admin/meetings"  element={<ProtectedRoute roles={["superadmin"]}><MeetingsPage /></ProtectedRoute>} />

<Route path="/vendor/meetings" element={<ProtectedRoute roles={["vendor"]}><MeetingsPage /></ProtectedRoute>} />
<Route path="/staff/meetings"  element={<ProtectedRoute roles={["staff"]}><MeetingsPage /></ProtectedRoute>} />
      {/* Customer routes */}
      <Route path="/customer/dashboard" element={
        <ProtectedRoute roles={["customer"]}>
          <CustomerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/staff/dashboard" element={
  <ProtectedRoute roles={["staff"]}>
    <StaffDashboard />
  </ProtectedRoute>
}/>

<Route path="/staff/customers" element={
  <ProtectedRoute allowedRoles={['staff']}>
    <MyCustomers />
  </ProtectedRoute>
} />

<Route
  path="/vendor/staff/:staffId"
  element={
    <ProtectedRoute allowedRoles={["vendor"]}>
        <StaffDetailvendor />
    </ProtectedRoute>
  }
/>

<Route path="/staff/customers/:customerId" element={
  <ProtectedRoute allowedRoles={['staff']}>
    <CustomerDetailstaff />
  </ProtectedRoute>
} />
      <Route path="/profile" element={
        <ProtectedRoute roles={["superadmin", "vendor", "staff", "customer"]}>
          <Profile />
        </ProtectedRoute>
      } />
      {/* Shared ticket routes */}
      <Route path="/tickets" element={
        <ProtectedRoute roles={["superadmin", "vendor", "staff", "customer"]}>
          <AllTickets />
        </ProtectedRoute>
      } />
      <Route path="/tickets/create" element={
        <ProtectedRoute roles={["customer"]}>
          <CreateTicket />
        </ProtectedRoute>
      } />
      <Route path="/tickets/:id" element={
        <ProtectedRoute roles={["superadmin", "vendor", "staff", "customer"]}>
          <TicketDetail />
        </ProtectedRoute>
      } />

<Route path="/admin/vendors/:id" element={
  <ProtectedRoute roles={["superadmin"]}>
    <VendorDetail />
  </ProtectedRoute>
}/>

<Route path="/admin/staff/:id" element={
  <ProtectedRoute roles={["superadmin"]}>
    <StaffDetail />
  </ProtectedRoute>
}/>
      <Route path="/services" element={<Services />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/features" element={<Features />} />
      <Route path="/show" element={<Show />} />

<Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/unauthorized" element={
        <div className="min-h-screen flex items-center justify-center text-red-500 text-2xl font-bold">
          403 — Permission nahi hai!
        </div>
      } />

    </Routes>
    <TicketFlowChatbot/></>

  );
};

export default App;