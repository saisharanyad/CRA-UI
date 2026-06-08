import { NavLink,Link } from "react-router-dom";
import './Header.css'


export default function Header(){
    return (
        
        <header className="main-header">
            <div>
                <Link to="/">CRA</Link>
            </div>
            <nav>
                <ul>
                    <li>
                        <Link to="/home">Home</Link>
                    </li>
                    <li>
                        <Link to="/managereservations">ManageReservations</Link>
                    </li>
                    <li>
                        <Link to="/myprofile">MyProfile</Link>
                    </li>
                     <li>
                        <Link to="/login">Login</Link>
                    </li>
                </ul>
            </nav>

        </header>
    );
}