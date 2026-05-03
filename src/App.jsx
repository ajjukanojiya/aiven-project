import React, { Suspense, lazy } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ScrollToTop from "react-scroll-to-top";
import Spinner from "./components/common/Spinner.jsx";

import Home from "./pages/main/Home.jsx";
import AboutUs from "./pages/main/AboutUs.jsx";
import CoursePrograme from "./pages/main/CoursePrograme.jsx";
import Contact from "./pages/main/Contact.jsx";

const Layout = lazy(() => import("./components/layout/Layout.jsx"));
const Login = lazy(() => import("./pages/auth/Login.jsx"));
const DashboardLayout = lazy(() => import("./components/layout/DashboardLayout.jsx"));

// Role Dashboards
const StemDashboard = lazy(() => import("./pages/dashboards/StemDashboard.jsx"));
const DpsDashboard = lazy(() => import("./pages/dashboards/DpsDashboard.jsx"));
const TeacherDashboard = lazy(() => import("./pages/teacheradmin/TeacherAdmin.jsx"));
const StudentDashboard = lazy(() => import("./pages/studentadmin/AdminLayout.jsx"));

// Role configs
const ROLE_MENUS = {
  stem: [
    { title: "Overview", path: "/stem", icon: "speed" },
    { title: "Manage Schools", path: "/stem/schools", icon: "school" },
    { title: "Reports", path: "/stem/reports", icon: "bar_chart" },
  ],
  dps: [
    { title: "School Stats", path: "/dps", icon: "analytics" },
    { title: "Manage Teachers", path: "/dps/teachers", icon: "groups" },
  ],
  teacher: [
    { title: "Dashboard", path: "/teacher", icon: "speed" },
    { title: "Students", path: "/teacher/students", icon: "person" },
    { title: "Classes", path: "/teacher/classes", icon: "class" },
  ],
  student: [
    { title: "My Profile", path: "/student", icon: "account_circle" },
    { title: "Courses", path: "/student/courses", icon: "book" },
    { title: "Exams", path: "/student/exams", icon: "quiz" },
  ]
};

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { isAuthenticated, role } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to={`/${role}`} replace />;

  return children;
};



const App = () => {
  const { fontSize } = useSelector((state) => state.ui);

  return (
    <div className="ACL_App" style={{ fontSize: `${fontSize}px` }}>
      <ScrollToTop smooth viewBox="0 0 24 24" svgPath="M7.41 15.41L12 10.83L16.59 15.41L18 14L12 8L6 14L7.41 15.41Z" />
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Main Layout Routes with Outlet */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="home" element={<Home />} />
            <Route path="aboutus" element={<AboutUs />} />
            <Route path="courses" element={<CoursePrograme />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Stem Routes */}
          <Route path="/stem" element={
            <ProtectedRoute allowedRoles={["stem"]}>
              <DashboardLayout menuConfig={ROLE_MENUS.stem} />
            </ProtectedRoute>
          }>
            <Route index element={<StemDashboard />} />
            <Route path="schools" element={<div>Manage Schools Config</div>} />
            <Route path="reports" element={<div>Reports Config</div>} />
          </Route>

          {/* DPS Routes */}
          <Route path="/dps" element={
            <ProtectedRoute allowedRoles={["dps"]}>
              <DashboardLayout menuConfig={ROLE_MENUS.dps} />
            </ProtectedRoute>
          }>
            <Route index element={<DpsDashboard />} />
            <Route path="teachers" element={<div>Manage Teachers</div>} />
          </Route>

          {/* Teacher Routes */}
          <Route path="/teacher/*" element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/*" element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          } />

        </Routes>
      </Suspense>
    </div>
  );
};

export default App;