// Components/SignUp.jsx
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../Context/userContext";

const SignUp = () => {
  const { setUser } = useContext(userContext);
  const navigate = useNavigate();

  const [Fname, setFname] = useState("");
  const [Lname, setLname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({
      firstName: Fname,
      lastName: Lname,
      Email: email,
      Password: password,
    });
    navigate("/login");
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit}>
        <div className="p-4 bg-slate-700 rounded-2xl border border-black flex flex-col justify-center">
          <p className="text-center font-bold text-amber-100 text-3xl mb-4">Sign Up</p>
          <input
            type="text"
            placeholder="First Name"
            className="bg-amber-100 my-2 px-8 py-2 rounded-full"
            onChange={(e) => setFname(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            className="bg-amber-100 my-2 px-8 py-2 rounded-full"
            onChange={(e) => setLname(e.target.value)}
            required
          />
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
              Sign Up
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
