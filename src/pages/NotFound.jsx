import { Link } from "react-router-dom";
import Momo from '../assets/momochar1.png'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-orange-50 to-orange-100 text-center p-6">
      
      <img className="w-32" loading='lazy' src={Momo} alt="the momo lab best momo shop in bangalore"/>

      {/* Heading */}
      <h1 className="text-4xl csm-ft-primary font-bold text-orange-700 mb-4">
        Oops! Lost in the Steam...
      </h1>

      {/* Subtext */}
      <p className="text-lg text-gray-600 csm-ft-secondary max-w-md mb-8">
        Looks like this momo rolled off the plate and we couldn’t find the page
        you’re craving. Don’t worry, the kitchen’s still hot — let’s get you
        back to something tasty.
      </p>

      {/* CTA Button */}
      <Link
        to="/menu"
        className="inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-2xl border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-102 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50"
      >
        Take me back to the Menu 🍴
      </Link>

      {/* Fun tip */}
      <p className="text-sm text-gray-500 mt-6 italic">
        Pro tip: When in doubt, always follow the aroma of freshly steamed momos.
      </p>
    </div>
  );
}
