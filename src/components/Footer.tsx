import { portfolioContent } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-[#121212] text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Simran Sharma
            </h2>
            <p className="text-gray-400 max-w-md text-lg">
              {portfolioContent.hero.title} based in {portfolioContent.about.location}.
              Creating meaningful communication with purpose.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-6 text-white uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#about" className="hover:text-[#d92027] transition-colors">About</a></li>
              <li><a href="#portfolio" className="hover:text-[#d92027] transition-colors">Portfolio</a></li>
              <li><a href="#experience" className="hover:text-[#d92027] transition-colors">Experience</a></li>
              <li><a href="#documents" className="hover:text-[#d92027] transition-colors">Resume</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-6 text-white uppercase tracking-wider">Connect</h3>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a 
                  href={`mailto:${portfolioContent.contact.email1}`} 
                  className="hover:text-[#d92027] transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a 
                  href={portfolioContent.contact.instagramLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#d92027] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <span className="cursor-default">
                  LinkedIn <span className="text-xs ml-1 px-2 py-0.5 bg-gray-800 rounded-full">Coming Soon</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {year} Simran Sharma. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed thoughtfully.</p>
        </div>
      </div>
    </footer>
  );
}
