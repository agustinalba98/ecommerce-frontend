import { NavLink, Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faBasketShopping, faRightToBracket, faUserCircle, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/images/Logo-benditoarte.png';

function Header() {
    const { count, openCart } = useOrder();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    function handleLogout() { logout(); navigate('/'); }
    return <header className="header-content">
        <Link to="/"><img src={logo} alt="logo bendito arte" className="logo" /></Link>
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        <label htmlFor="menu-toggle" className="hamburger" aria-label="Abrir menú"><FontAwesomeIcon icon={faBars} /></label>
        <nav className="nav-bar">
            <ul className="nav-links">
                <li><NavLink to="/">Principal</NavLink></li><li><NavLink to="/products">Productos</NavLink></li>
                <li><NavLink to="/register">Registro</NavLink></li><li><NavLink to="/contact">Contacto</NavLink></li><li><NavLink to="/about">Acerca de</NavLink></li>
                {user?.role === 'admin' && <><li><NavLink to="/admin/products">Admin productos</NavLink></li><li><NavLink to="/admin/users">Admin usuarios</NavLink></li></>}
            </ul>
            <div className="user-actions">
                {!user ? <Link className="login-btn" to="/login"><FontAwesomeIcon icon={faRightToBracket} /> Login</Link> : <>
                    <span className="user-label"><FontAwesomeIcon icon={faUserCircle} /> {user.name || user.email}</span>
                    <button type="button" className="login-btn" onClick={handleLogout}><FontAwesomeIcon icon={faRightFromBracket} /> Logout</button>
                </>}
                <button type="button" onClick={openCart} aria-label="Carrito" className="cart-link">
                    <FontAwesomeIcon icon={faBasketShopping} size="lg" /><span>Mi Canasta</span>
                    {count > 0 && <span className="cart-badge">{count}</span>}
                </button>
            </div>
        </nav>
    </header>;
}

export default Header;
