import { Link } from "react-router-dom";
import StopWatchCounter from "./StopWatchCounter";

function Header(){
    return (
        <div style={{margin:"30px", display:"flex", justifyContent:"space-around"}}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/counterGame">CounterGame</Link>

        <StopWatchCounter/>
        </div>
    )
}

export default Header;