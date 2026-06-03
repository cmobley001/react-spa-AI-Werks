export default function Navbar() {
  return (
    <nav className='fixed top-0 w-full z-50 transistion-all duration-300 bg-slate-950/20 backdrop-blur-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-14 sm:16 lg:20'>
          {/* logo */}
          <div className='flex items-center space-x-1 group cursor-pointer'>
            <div>
              <img
                src='/logo.png'
                alt='Logo'
                className='w-6 h-6 sm:w-8 sm:h-8'
              />
            </div>
            <span className='text-lg sm:text-xl md:text-2xl font-medium'>
              <span className='text-white'>AI</span>
              <span className='text-blue-400 italic'>Werks</span>
            </span>
          </div>
          {/* nav links */}
        </div>
      </div>
    </nav>
  );
}
