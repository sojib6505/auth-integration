import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { use } from "react";


export default function Register() {
     const {createUser} = use(AuthContext);
    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

       
        createUser(email,password).then((result)=> {
            console.log(result)
        })
        .catch((error) => {
            console.log(error)
        })

        console.log(name, email, password);
    }
  return (
     <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                         <h1 className="text-3xl text-white font-bold">Registration Now!</h1>
                    <div className="card-body">
                        <form onSubmit={handleRegister} className="fieldset">
                            <label className="label">Full-Name</label>
                            <input type="text" name="name" className="input" placeholder="fullname" />
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password"  name="password" className="input" placeholder="Password" />
                            <button className="btn btn-neutral mt-4">SignUp</button>
                        </form>
                        <div>
                            <p>Already have an account? <Link to='/login' className="text-blue-500 hover:underline">Login</Link> </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}
