import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Menubar = () => {
    const navigate = useNavigate()
    const {quantity, token, setToken} = useContext(StoreContext);
    const uniqueItemsInCart = Object.values(quantity).filter(qty => qty > 0).length;

    const [active, setActive] = useState('home');

    const logout = ()=>{
        localStorage.removeItem('token')
        setToken("")
        navigate('/')
    }
    return (
        <div className=' sticky-top'>
            <nav className="navbar navbar-expand-lg shadow-sm py-3" style={{ backgroundColor: "#fff8dc"}}>
                <div className="container-fluid">
                    <Link to='/' className="navbar-brand d-flex align-items-center gap-2 text-dark fw-bold">
                        <img src={assets.logo} alt="Logo" height={40} width={40} className='mx-4' />

                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className={active === "home" ? "nav-link text-warning fw-bold" : "nav-link fw-normal"} to='/' onClick={()=> setActive("home")}>Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={active === "explore" ? "nav-link text-warning fw-bold" : "nav-link fw-normal"} to='/explore' onClick={()=> setActive("explore")}>Explore</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={active === "contact-us" ? "nav-link text-warning fw-bold" : "nav-link fw-normal"} to='/contactus' onClick={()=> setActive("contact-us")}>Contact Us</Link>
                            </li>
                        </ul>
                        <div className="d-flex align-items-center gap-3">
                            
                            {
                                !token ? 
                                <>
                                <button className="btn btn-outline-dark" onClick={()=>navigate('/login')}>Login</button>
                            <button className="btn btn-dark" onClick={()=>navigate('/register')}>Register</button>
                                </> : 
                                <div className='dropdown text-end mx-5 gap-4 d-flex'>
                                    <a href='' className='d-block link-body-emphasis text-decoration-none dropdown-toggle' data-bs-toggle="dropdown" aria-expanded="false">
                                        <img src="" alt="" width={32} height={32} className=' rounded-circle'/>
                                    </a>
                                    <ul className='dropdown-menu text-small'>
                                        <li className='dropdown-item w-10' onClick={()=> navigate('/myorders')}>Orders</li>
                                        <li className='dropdown-item' onClick={logout}>Logout</li>
                                    </ul>

                                    <Link to='/cart'>
                            <div className="position-relative">
                                <img src={assets.cart} alt="Cart" height={32} width={32} />
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {uniqueItemsInCart}
                                </span>
                            </div>
                            </Link>
                                </div>

                            }
                            
                        </div>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default Menubar