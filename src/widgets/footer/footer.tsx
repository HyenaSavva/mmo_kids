export const Footer = () => {
  return (
    <footer className="flex items-center justify-center h-16 border-t-1 border-gray-300">
      <p className="text-gray-600 text-sm">
        © {new Date().getFullYear()} BESIDER. All rights reserved.
      </p>
    </footer>
  );
};
