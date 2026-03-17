import { useNavigate } from "react-router-dom";
import { SignInPage } from "@/components/ui/sign-in";
import heroPrinting from "@/assets/hero-printing.jpg";

const testimonials = [
  {
    avatarSrc: "https://randomuser.me/api/portraits/women/57.jpg",
    name: "Priya Sharma",
    handle: "@priyacorp",
    text: "Hardikprint delivered our annual reports flawlessly. Quality is unmatched.",
  },
  {
    avatarSrc: "https://randomuser.me/api/portraits/men/64.jpg",
    name: "Rahul Mehta",
    handle: "@rahulbiz",
    text: "Fast turnaround, premium paper quality. Our brochures have never looked better.",
  },
  {
    avatarSrc: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Anil Verma",
    handle: "@anilretail",
    text: "Bulk packaging orders handled with precision. Highly recommend Hardikprint.",
  },
];

const SignIn = () => {
  const navigate = useNavigate();

  return (
    <SignInPage
      title={<>Sign in to <span className="text-brand font-extrabold">Hardikprint</span></>}
      description="Manage your print orders and account details"
      heroImageSrc={heroPrinting}
      testimonials={testimonials}
      onSignIn={(e) => {
        e.preventDefault();
        // Wire to auth provider here
      }}
      onGoogleSignIn={() => {
        // Wire Google OAuth here
      }}
      onResetPassword={() => navigate("/contact")}
      onCreateAccount={() => navigate("/contact")}
    />
  );
};

export default SignIn;
