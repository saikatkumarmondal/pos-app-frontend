import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Mail, Lock } from "lucide-react";
import Swal from "sweetalert2";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Call login from AuthContext
      const result = await login(email, password);
      console.log("Login successful:", result); // 👈 DEBUG

      // 2. Check localStorage
      console.log("Token in storage:", localStorage.getItem("token")); // 👈 DEBUG
      console.log("User in storage:", localStorage.getItem("user")); // 👈 DEBUG

      // 3. Navigate to the protected root route (Dashboard)
      navigate("/");
    } catch (err) {
      console.error("Login error:", err); // 👈 DEBUG
      // 4. Show Error Alert
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          typeof err === "string"
            ? err
            : err.response?.data?.message || "Invalid email or password",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100"
      >
        <div className="text-center mb-8">
          <div className="bg-black w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
            <LogIn size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Sign In</h2>
          <p className="text-gray-500 text-sm">Access your POS Dashboard</p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl font-bold mt-8 transition-all active:scale-95 shadow-lg ${
            isSubmitting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black hover:bg-gray-800 text-white shadow-gray-200"
          }`}
        >
          {isSubmitting ? "Authenticating..." : "Sign In"}
        </button>

        <p className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-bold hover:underline"
          >
            Register Staff
          </Link>
        </p>
      </form>
    </div>
  );
}
