import React, { useContext } from 'react';
import regpng from '../../assets/reg.png';
import AuthContext from '../../context/AuthContext/AuthContext';

function Register() {
  const { createUser } = useContext(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    //Password Validation
    if (password.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }
    //Show Password validation error
    createUser(email, password)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
      <div>
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="text-center lg:text-left">
              <p className="py-6">
                <img src={regpng} alt="Register" />
              </p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <h1 className="m-auto mt-5 text-5xl font-bold">Register now!</h1>
              <div className="card-body">
                <form onSubmit={handleRegister}>
                  <fieldset className="fieldset">
                    <label className="label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="input"
                      placeholder="Email"
                      required
                    />
                    <label className="label">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="input"
                      placeholder="Password"
                      required
                    />
                    <div>
                      <a className="link link-hover">Forgot password?</a>
                    </div>
                    <button type="submit" className="btn btn-neutral mt-4">
                      Register
                    </button>
                  </fieldset>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };


export default Register;
