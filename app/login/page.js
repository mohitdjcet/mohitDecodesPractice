import LoginPage from "@/components/LoginPage";

export const metadata = {
  title: "Sign In or Register",
  description:
    "Sign in once with Email & Password or register free to unlock all 10,200+ JavaScript, Python, Java, DSA & React coding problems, 108 project blueprints, and 52 ATS resumes.",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginRoute() {
  return <LoginPage />;
}
