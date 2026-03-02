import { useState } from "react";
import signupBg from "@/assets/newsletter-img.jpg"; // ✅ import image

const SignupSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${signupBg})`,
      }}
    >
      {/* White overlay */}
      <div className="bg">
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <p className="text-xs tracking-[0.25em] text-[#9c8b6a] mb-3">
            JOIN NOW
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
            Signup To Transform Your Space
          </h2>

          {/* Members */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`/assets/user-${i}.jpg`}
                  alt="Member"
                  className="w-8 h-8 rounded-full border border-white"
                />
              ))}
            </div>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">1,800+</span> Members
            </p>
          </div>

          {/* Form */}
          <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter mail ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:flex-1 border border-gray-300 px-4 py-3 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#8b7a57] text-white px-8 py-3 hover:bg-[#7a6a4c] transition"
            >
              Subscribe
            </button>
          </form>

          {/* Privacy */}
          <p className="text-xs text-gray-500 mt-4">
            <input type="checkbox" className="mr-2 align-middle" />
            Your email is safe with us, we don’t spam.
            <span className="underline cursor-pointer ml-1">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignupSection;
