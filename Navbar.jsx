import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-emerald-950 p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold text-white">Dori Hastkala</h1>
      <div className="space-x-4">
        <Link to="/" className="text-white hover:text-emerald-100">Home</Link>
        <Link to="/products" className="text-white hover:text-emerald-100">Products</Link>
        <Link to="/contact" className="text-white hover:text-emerald-100">Contact</Link>
      </div>
    </nav>
  );
}
