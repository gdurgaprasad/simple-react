import { Outlet } from "react-router-dom";

export function PublicLayout() {
return (
    <div className="public-template" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Public Top Navbar */}
      <header style={{ padding: '0.5rem', background: '#f8f9fa', borderBottom: '1px solid #e9ecef', display: 'flex', alignItems: 'center' }}>
        {/* Placeholder Logo */}
        <div style={{ marginRight: '1rem', fontSize: '1.5rem' }}>🚀</div> 
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#333' }}>
          My Awesome App
        </div>
      </header>

      {/* Main Content Body */}
      <main style={{ flex: 1, padding: '2rem' }}>
        {/* Children routes (Login, Register) render right here */}
        <Outlet />
      </main>
    </div>
  );
}