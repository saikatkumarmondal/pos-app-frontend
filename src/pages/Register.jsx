import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, Mail, Lock, UserCheck, ShieldCheck } from "lucide-react";
import Swal from "sweetalert2"; // 1. Import SweetAlert2

export default function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "STAFF",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await register(formData);

      // 2. Success SweetAlert
      await Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: "You can now log in to your account.",
        confirmButtonColor: "#2563eb", // Matches your blue-600
      });

      navigate("/login");
    } catch (err) {
      // 3. Extract NestJS validation messages
      const message = err.response?.data?.message;
      const errorText = Array.isArray(message)
        ? message.join(", ")
        : message || "Something went wrong";

      // 4. Error SweetAlert
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: errorText,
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
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-200">
            <UserPlus size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            Staff Registration
          </h2>
          <p className="text-gray-500 text-sm">
            Create your POS access account
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <ShieldCheck
              className="absolute left-3 top-3 text-gray-400"
              size={20}
            />
            <select
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 appearance-none cursor-pointer"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="STAFF">STAFF Role</option>
              <option value="ADMIN">ADMIN Role</option>
            </select>
          </div>
        </div>

        <button
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl font-bold mt-8 transition-all active:scale-95 shadow-lg ${
            isSubmitting
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200"
          }`}
        >
          {isSubmitting ? "Creating Account..." : "Register Now"}
        </button>

        <p className="text-center mt-6 text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
}
