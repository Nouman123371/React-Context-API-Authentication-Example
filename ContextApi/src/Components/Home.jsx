// Components/Home.jsx
import { useContext } from "react";
import { userContext } from "../Context/userContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user ,setUser} = useContext(userContext);
  const navigatee= useNavigate();

  if(!(user.Email&&user.Password)){
    return(
        <div className="h-screen bg-black flex flex-col justify-center items-center">
            <p className="my-6 text-amber-300 font-bold text-3xl text-center">User Not logged Inn!!</p>

        </div>
    )
  }

  return (

    
    <div className="h-screen bg-black flex flex-col justify-center items-center">
       <p className="my-6 text-amber-300 font-bold text-3xl text-center">{"<-----Login Successful----->"}</p> 
      <p className="text-white font-bold text-4xl my-6">
        Welcome {user.firstName} {user.lastName}!
      </p>
      <p className="text-white font-bold text-4xl my-6">
        Email: {user.Email}
      </p>
      <button
      onClick={() => {
        setUser({
          firstName: "",
          lastName: "",
          Email: "",
          Password: "",
        });
        navigatee("/");
      }}
      className="bg-red-500 text-white text-xl px-4 py-2 rounded-full mt-20 cursor-pointer hover:bg-red-800 duration-100"
    >
      Logout
    </button>
  </div>
  );
};

export default Home;
