import { SiX, SiInstagram, SiFacebook, SiYoutube } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h2 className="text-4xl font-display font-bold tracking-widest text-white mb-6">BMW</h2>
            <p className="text-gray-400 font-light max-w-xs">
              The Ultimate Driving Machine. Engineered for performance, designed for passion.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Experience</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">Build Your Own</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">Find a Dealer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">Test Drive</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">BMW ConnectedDrive</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Models</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">X Models</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">M Models</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">BMW i (Electric)</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-sm tracking-wide">Sedans</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Follow Us</h4>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="social-facebook">
                <SiFacebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="social-x">
                <SiX className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="social-instagram">
                <SiInstagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="social-youtube">
                <SiYoutube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm font-light">
            &copy; {currentYear} BMW of North America, LLC. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-600 font-light">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
