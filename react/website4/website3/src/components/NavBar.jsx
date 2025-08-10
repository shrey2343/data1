import {Link} from "react-router-dom"

function NavBar(){
    return(
        <>
        <h1>Welcome to our website</h1>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>

        </>
    )
}

export default NavBar;
