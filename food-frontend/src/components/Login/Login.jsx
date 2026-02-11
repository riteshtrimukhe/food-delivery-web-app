import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../../service/authService'
import { StoreContext } from '../../context/StoreContext';
import { toast } from 'react-toastify';
const Login = () => {
  const navigate = useNavigate()
  const {setToken,fetchCartList} = useContext(StoreContext)
  const [data, setData] = useState({
    email:'',
    password:''
  })

  const onChangeHandler = (e) =>{
    const name = e.target.name;
    const value = e.target.value;
    setData(data => ({...data, [name]: value}))
  }

  const onSubmitHandler = async (e)=>{
    e.preventDefault()
      try {
        const response = await loginUser(data)
        if (response.status === 200) {
          setToken(response.data.token)
          localStorage.setItem("token", response.data.token)

          // ✅ fetch cart only after token is set
      await fetchCartList();
      
          navigate("/")
        } else {
          toast.error("unable to login")
        }
      } catch (error) {
        toast.error("unable to login")
      }
  }

  return (
    <div className="container login-container">
    <div className="row">
      <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
        <div className="card border-0 shadow rounded-3 my-5">
          <div className="card-body p-4 p-sm-5">
            <h5 className="card-title text-center mb-5 fw-light fs-5">Login</h5>
            <form onSubmit={onSubmitHandler}>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" name='email' value={data.email} onChange={onChangeHandler}/>
                <label htmlFor="floatingInput">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" name='password' value={data.password} onChange={onChangeHandler}/>
                <label htmlFor="floatingPassword">Password</label>
              </div>

              
              <div className="d-grid">
                <button className="btn btn-outline-dark btn-login text-uppercase fw-bold" type="submit">Sign
                  in</button>
                  <button className="btn btn-outline-danger btn-login text-uppercase fw-bold mt-2" type="reset">Reset
                  </button>
              </div>
              <div className="mt-2">
                Don't have an account <Link className=' text-decoration-none' to='/register'>Sign up</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Login