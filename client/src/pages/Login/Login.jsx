import { useContext, useEffect, useState } from "react";
import "./Login.css";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { backendUrl, token, setToken } = useContext(AppContext);

  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate()

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (state == "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        //state === login
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if(token){
      navigate('/')
    }
  },[token])
  return (
    <div className="login-container">
      <form onSubmit={onSubmitHandler}>
        <h2>{state === "Sign Up" ? "Create Account" : "Login"}</h2>
        <p>
          Please {state === "Sign Up" ? "sign up" : "login"} to book an
          appointment
        </p>
        {state === "Sign Up" && (
          <label htmlFor="name">
            <p>Full Name</p>
            <input
              type="text"
              id="name"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </label>
        )}
        <label htmlFor="email">
          <p>Email</p>
          <input
            type="email"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
            required
            value={email}
          />
        </label>
        <label htmlFor="password">
          <p>Password</p>
          <input
            type="password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            required
            value={password}
          />
        </label>

        <button type="submit">{state === "Sign Up" ? "Create Account" : "Login"}</button>
        {state === "Sign Up" ? (
          <p>
            Already have an account?{" "}
            <span
              style={{ color: "#3a4dfa", cursor: "pointer" }}
              onClick={() => setState("Login")}
            >
              Login here
            </span>
          </p>
        ) : (
          <p>
            Create a new account?{" "}
            <span
              style={{ color: "#5f6fff", cursor: "pointer" }}
              onClick={() => setState("Sign Up")}
            >
              Click here
            </span>
          </p>
        )}
      </form>
    </div>
  );
}
