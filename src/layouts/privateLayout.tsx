import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { authUtil } from "../utils/auth";
import {ROUTES} from "../utils/const";
import './privateLayout.css';
import Button from "../components/common/button";

export interface MenuItem {
  name: string
  navTo: string
  icon?:string
}

const menuItems: MenuItem[] = [
  { name: "Inquire files Received", navTo: ROUTES.INQUIRE_FILES_RECEIVED },
  { name: "Inquire Security Profile", navTo: ROUTES.INQUIRE_SECURITY_PROFILE },
  { name: "Inquire Compliance Tracking", navTo: ROUTES.INQUIRE_COMPLIANCE_TRACKING,},
  { name: "Inquire Client API", navTo: ROUTES.INQUIRE_CLIENT_API },
  { name: "Inquire Compliance Reject Code",navTo: ROUTES.INQUIRE_COMPLIANCE_REJECT_CODE,},
  { name: "Early Warning Change Request",navTo: ROUTES.EARLY_WARNING_CHANGE_REQUEST,},
];
export function PrivateLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    authUtil.logout();
    navigate('/public/login');
  };

  return (
    <div className="private-layout-container">
      <header>
        <div className="logo">🚀My Awesome App</div>
        <Button buttonText="Logout" type="warn" onClick={handleLogout} disabled={false} title="Logout" />
      </header>

      <div className="main-workspace">
        <aside>
          <ul>
            {menuItems.map((menuItem, index) => {
              return (
                <li className="menu-item" key={index}>
                  <NavLink className="nav-link" to={menuItem.navTo}>
                    {menuItem.name}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}