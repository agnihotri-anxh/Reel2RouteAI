import React from 'react';

const NotFound = () => {
  return (
    <section className="py-10 bg-white font-serif h-screen flex items-center justify-center">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          <div
            className="w-full max-w-[600px] h-[400px] bg-center bg-no-repeat bg-[url('https://cdn.dribbble.com/users/12345/screenshots/67890/media/abc.png')]"
          >
            <h1 className="text-8xl font-bold">404</h1>
          </div>

          <div className="-mt-12 px-4">
            <h3 className="text-4xl font-semibold mb-2">
              Looks like you're lost
            </h3>
            <p className="text-gray-600 mb-6">
              The page you are looking for is not available!
            </p>
            <a
              href="/"
              className="inline-block px-6 py-3 bg-[#39ac31] text-white font-medium hover:bg-[#2d8a26] transition-colors"
            >
              Go to Home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
