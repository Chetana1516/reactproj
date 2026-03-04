import {Link} from 'react-router-dom'
const Navbar=()=>{
    return(
        <div className="nav">
            <ul>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/aboutus">Aboutus</Link></li>
            </ul>
            </div>
        )
    }
export default Navbar;