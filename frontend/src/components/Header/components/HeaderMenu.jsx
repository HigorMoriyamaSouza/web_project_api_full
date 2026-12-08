import { Link } from "react-router-dom";

export default function Header({ userEmail, handleLogout }) {
    return(
        <div className="menu">
            <h1 className="menu__user-email">{userEmail}</h1>

            <Link 
                className="menu__user-logout" 
                to="/signin" replace 
                onClick={() => handleLogout()}
            >
                Logout
            </Link>
        </div>
    );
}