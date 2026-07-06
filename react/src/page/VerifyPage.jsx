import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AuthBanner from "../Components/AuthBanner";

const VerifyEmail = () => {

  const [params] = useSearchParams();

  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying your email...");

  const [success, setSuccess] = useState(false);

  useEffect(() => {

    const token = params.get("token");

    if (!token) {
      setMessage("Invalid verification link.");
      return;
    }

    const verify = async () => {

      try {

        const res = await axios.get(
          `http://localhost:8080/auth/verify-email?token=${token}`
        );

        setSuccess(true);

        setMessage(res.data);

        setTimeout(() => {

          navigate("/login");

        }, 2500);

      } catch (err) {

        setSuccess(false);

        setMessage(
          err.response?.data ||
          "Verification link is invalid or expired."
        );
      }

    };

    verify();

  }, []);

  return (

    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="fixed top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl w-full">

        <div className="flex flex-col lg:flex-row gap-6">

          <AuthBanner />

          <div className="flex-1 flex">

            <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-10 flex flex-col justify-center">

              <div className="text-center">

                <div className="text-6xl mb-5">

                  {success ? "✅" : "📧"}

                </div>

                <h2 className="text-3xl font-bold text-slate-900">

                  Email Verification

                </h2>

                <p
                  className={`mt-5 text-lg ${
                    success
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {message}
                </p>

                {success && (

                  <p className="mt-3 text-slate-500">

                    Redirecting to Login...

                  </p>

                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};

export default VerifyEmail;