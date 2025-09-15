// Components/Login.jsx
import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { userContext } from "../Context/userContext";

const Login = () => {
  const { user } = useContext(userContext);
  const navigate = useNavigate();

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === user.Email && password === user.Password) {
      navigate("/home");
    } else {
      alert("Invalid credentials!!");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit}>
        <div className="p-4 bg-slate-700 rounded-2xl border border-black flex flex-col justify-center">
          <p className="text-center font-bold text-amber-100 text-3xl mb-4">Log In</p>
          <input
            type="email"
            placeholder="Email"
            className="bg-amber-100 my-2 px-8 py-2 rounded-full"
            onChange={(e) => setemail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-amber-100 my-2 px-8 py-2 rounded-full"
            onChange={(e) => setpassword(e.target.value)}
            required
          />
          <div className="flex justify-center">
            <button
              className="text-amber-100 py-2 px-4 cursor-pointer bg-black rounded-xl my-2"
              type="submit"
            >
              Login
            </button>
          </div>
          <div className="flex justify-center">
          <Link
            to="/"
            className="bg-black text-white py-2 px-4 rounded-xl ml-4"
          >
            Back to Signup
          </Link>
          </div>
        </div>
      </form>
      
    </div>
  );
};

export default Login;
