export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md">

      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-700">
        Michael for Congress
      </h1>

      {/* Navigation Links */}
      <div className="space-x-8 font-medium">
        <a href="/" className="hover:text-blue-600">Home</a>
        <a href="#about" className="hover:text-blue-600">About</a>
        <a href="#issues" className="hover:text-blue-600">Issues</a>
        <a href="#volunteer" className="hover:text-blue-600">Volunteer</a>
        <a href="#donate" className="bg-red-500 text-white px-4 py-2 rounded">
          Donate
        </a>
      </div>

    </nav>
  );
}