import type { Contact } from '../../types/index';
import { Helmet } from 'react-helmet-async';
import { useState } from "react";
const imageModules = import.meta.glob('/src/assets/gallery/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { 
  eager: true, 
  query: '?url',
  import: 'default' 
});

export default function More() {

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryItems = Object.keys(imageModules).map((path, index) => {
    const imageUrl = imageModules[path] as string; 
    return {
      id: index + 1,
      src: imageUrl,
      alt: path.split('/').pop()?.split('.')[0] || `Gallery image ${index + 1}`
    };
  });

  const nextSlide = () => {
    if (galleryItems.length <= 5) return;
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevSlide = () => {
    if (galleryItems.length <= 5) return;
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };


  const Contacts: Contact[] = [
    { 
        id: 1,
        name: "GitHub",
        description: "Explore my source code and repositories",
        social: "@jethermasidong",
        link: "https://github.com/jethermasidong",
    },
    { 
        id: 2,
        name: "LinkedIn",
        description: "Connect with me professionally",
        social: "Jether Masidong",
        link: "https://www.linkedin.com/in/jethermasidong/",
    },
    { 
        id: 3,
        name: "Email",
        description: "Direct inquiries and opportunities",
        social: "jethermasidong05@gmail.com",
        link: "mailto:jethermasidong05@gmail.com",
    },
    {
        id: 4, 
        name: "Facebook",
        description: "Connect or drop a message socially",
        social: "Jether Masidong",
        link: "https://www.facebook.com/jetherjet.masidong",
    }
  ];

  return (
    <section id="more" className="min-h-screen pt-20 animate-page-in pb-16 w-full">

      <Helmet>
        <title>Additional Info</title>
        <meta name="description" content="Check Contact and Other Additional Info of Jether" />
      </Helmet>

        <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-300 mb-1 block">Additional</span>
            <div className="border-b border-gray-300 mb-10">
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-5">
                    More<span className="text-blue-600 dark:text-blue-300">.</span>
                </h2>
            </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 md:px-8">
            <div className="mb-5">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Contacts
            </h2>
        </div>
        <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
          {Contacts.map((contact) => (
            <a
              key={contact.id}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-900/40 px-2"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors flex items-center gap-2">
                  {contact.name} 
                  <span className="text-xs font-normal text-slate-400 font-mono hidden sm:inline">&rarr;</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                  {contact.description}
                </p>
              </div>
              
              <span className="text-xs font-mono text-slate-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded-full w-fit">
                {contact.social}
              </span>
            </a>
          ))}
        </div>

        <div className="flex flex-row items-center justify-between w-full mt-10 mb-8">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Gallery
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={prevSlide}
                className="p-2 rounded-full border border-blue-600 dark:border-blue-300 transition-transform duration-500 hover:scale-110 cursor-pointer"
                aria-label="Previous slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 dark:text-white text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="p-2 rounded-full border border-blue-600 dark:border-blue-300 transition-transform duration-500 hover:scale-110 cursor-pointer"
                aria-label="Next slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 dark:text-white text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {galleryItems.length === 0 ? (
            <p className="text-slate-500 self-start">No images found in the gallery folder.</p>
          ) : (
            <div className="relative w-full overflow-hidden py-4">
              <div className="flex items-center justify-center gap-4 transition-all duration-500 ease-in-out">
                {[-2, -1, 0, 1, 2].map((offset) => {
                  const itemIndex = (currentIndex + offset + galleryItems.length) % galleryItems.length;
                  const item = galleryItems[itemIndex];
                  
                  return (
                    <div 
                      key={`${item.id}-${offset}`}
                      onClick={() => {
                        if (offset === 0) setSelectedImage(item.src);
                        else if (offset > 0) nextSlide();
                        else prevSlide();
                      }}
                      className={`relative aspect-square overflow-hidden rounded-2xl border border-slate-200 shadow-md bg-gray-100 cursor-pointer transition-all duration-500 ${
                        offset === 0 
                          ? 'w-1/3 md:w-1/4 z-20 scale-105 shadow-xl opacity-100 filter-none' 
                          : Math.abs(offset) === 1
                          ? 'w-1/4 md:w-1/5 z-10 opacity-75 blur-[1px] hover:blur-none'
                          : 'w-1/5 md:w-1/6 z-0 opacity-40 blur-[3px] hidden md:block'
                      }`}
                    >
                      <img 
                        src={item.src} 
                        alt={item.alt} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center">
            <button 
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              onClick={() => setSelectedImage(null)}
            >
              <span className="text-sm font-medium uppercase tracking-wider">Close</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <img 
              src={selectedImage} 
              alt="Preview" 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>
        </div>
      )}

    </section>
    
  );
}