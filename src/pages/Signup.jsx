// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = (e) => {
//     e.preventDefault();

//     if (!username || !email || !password) {
//       setMsg("Saare fields required hain");
//       return;
//     }

//     const user = {
//       name: username,
//       email,
//       // password ko normally store nahi karte, ye sirf demo ke liye hata sakte ho
//       // password,
//     };

//     // Signup ke time hi user ko save + logged-in mark kar rahe hain
//     localStorage.setItem("user", JSON.stringify(user));
//     localStorage.setItem("isLoggedIn", "true");

//     setMsg("Signup successful! Redirecting...");

//     setTimeout(() => {
//       // direct home pe jao
//       navigate("/");
//     }, 800);
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="p-4 bg-white shadow rounded" style={{ width: "350px" }}>
//         <h2 className="text-center mb-3 text-primary">Signup</h2>

//         <form onSubmit={handleSignup}>
//           <input
//             type="text"
//             placeholder="Enter Name"
//             className="form-control mb-3"
//             required
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           <input
//             type="email"
//             placeholder="Enter Email"
//             className="form-control mb-3"
//             required
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Enter Password"
//             className="form-control mb-3"
//             required
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit" className="btn btn-primary w-100">
//             Signup
//           </button>
//         </form>

//         {msg && (
//           <p
//             className="text-center mt-3"
//             style={{ color: msg.includes("successful") ? "green" : "red" }}
//           >
//             {msg}
//           </p>
//         )}

//         <p className="text-center mt-3">
//           Already have an account?{" "}
//           <span
//             style={{ color: "blue", cursor: "pointer" }}
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
  e.preventDefault();

  if (!username || !email || !password) {
    setMsg("Saare fields required hain");
    return;
  }

  const user = {
    name: username,
    email,
    password: password // Store password (in production, hash this first!)
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("isLoggedIn", "true");

  setMsg("Signup successful! Redirecting...");
  setTimeout(() => navigate("/"), 800);
};

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="p-4 bg-white shadow rounded" style={{ width: "350px" }}>
        <h2 className="text-center mb-3 text-primary">Signup</h2>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Enter Name"
            className="form-control mb-3"
            required
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="form-control mb-3"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="form-control mb-3"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="btn btn-primary w-100">
            Signup
          </button>
        </form>

        {msg && (
          <p
            className="text-center mt-3"
            style={{ color: msg.includes("successful") ? "green" : "red" }}
          >
            {msg}
          </p>
        )}

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}