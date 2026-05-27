const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8 text-center transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Gujjula Sai Harshitha. All rights reserved.
        </p>
        <div className="mt-4 md:mt-0">
          <p className="text-sm text-gray-400">
            Built with React, Tailwind CSS, & Node.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
