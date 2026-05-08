import { Link } from "react-router"
import Home from "../Home"

const Header =() =>{
    return(
        <header>
            <h1>Book Store</h1>
            <nav>
                <Link to="/"><Home /></Link>
                <Link to="/books"><Books /></Link>
                <Link to="/cart"><Cart /></Link>
            </nav>
        </header>
    )
}
export default Header