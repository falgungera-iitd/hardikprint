import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-[70vh] flex items-center justify-center bg-white">
    <div className="container mx-auto px-4 max-w-md text-center space-y-6 py-20">
      <div className="text-8xl font-extrabold text-brand/15">404</div>
      <div className="w-12 h-1 bg-brand mx-auto" />
      <h2 className="text-ink">Page Not Found</h2>
      <p className="text-ink/50 leading-relaxed">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/">
        <LiquidButton color="red" size="default" textClass="text-white font-bold">Back to Home</LiquidButton>
      </Link>
    </div>
  </div>
);

export default NotFound;
