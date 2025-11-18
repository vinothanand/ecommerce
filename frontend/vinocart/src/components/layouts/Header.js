import { Link, useNavigate } from "react-router-dom";
import Search from "./Search";
import { useDispatch, useSelector } from "react-redux";
import {DropdownButton, Dropdown, Image} from "react-bootstrap"
import { logout } from "../../actions/userActions";

export default function Header() {
const {isAuthenticated, user} = useSelector((state) => state.authState);
const dispatch = useDispatch();
const navigate = useNavigate();

const logoutHandler = () => {
  dispatch(logout);
};

  return (
    <nav className="navbar row">
      <div className="col-12 col-md-3">
        <div className="navbar-brand">
          <Link to="/">
          <img width="30px" src="/images/logo.png" alt="VinoCart" />
          </Link>
        </div>
      </div>

      <div className="col-12 col-md-6 mt-2 mt-md-0">
       <Search/>
      </div>

      <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
        {
          isAuthenticated? (
            <Dropdown className="d-inline">

              <Dropdown.Toggle variant="default text-white pr-5" id="dropdown-basic">
                <figure className="avatar avatar-nav">
                <Image src={user?.avatar ?? "./images/default_avatar.png"} height="50px" width="50px" />
                </figure>
                <span className="pl-2">{user?.name}</span>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                 <Dropdown.Item onClick={()=>navigate("/myprofile")} className="text-dark">My Profile</Dropdown.Item>
                <Dropdown.Item onClick={logoutHandler} className="text-danger">Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

          ):
        
        (<Link to="/login" className="btn" id="login_btn" >
          <text className="font-weight-bold text-white">Login</text>
        </Link>)
        }

        <span id="cart" className="ml-3">
          Cart
        </span>
        <span className="ml-1" id="cart_count">
          2
        </span>
      </div>
    </nav>
  )
}
