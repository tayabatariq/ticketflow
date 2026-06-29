import Sidebar from "./Sidebar.jsx";

const Layout = ({ children }) => {
  return (
    // <div className="flex min-h-screen bg-gray-100 ">
    // <div className="flex flex-col md:flex-row  lg:flex-row min-h-screen bg-gray-100">
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;