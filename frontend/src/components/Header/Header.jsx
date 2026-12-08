import logo from '../../images/logo.svg'
import HeaderMenu from './components/HeaderMenu'

export default function Header({ userEmail, isLoggedIn, handleLogout }) {
    return(
        <header className="header page__section">
            <img
                alt="Logo Around The U.S."
                className="logo header__logo"
                src={logo}
            />
            {
                (isLoggedIn) && <HeaderMenu userEmail={userEmail} handleLogout={handleLogout} />
            }
            
        </header>
    );
}