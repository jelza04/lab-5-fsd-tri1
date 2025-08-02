import { useState } from "react";
import Modal from "../components/Modal";
import pouch from "../assets/pouch.jpeg";
import Bangles from "../assets/bangles.jpeg";
import Painting from "../assets/mudpainting.jpeg";
import Runner from "../assets/runner.jpeg";
import Wall from "../assets/walldecor.jpeg";




export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

   const products = [
  {
    id: 1,
    name: "Table Runner",
    price: "$25",
    desc: "Beautiful handmade table runner",
    image: Runner,
  },
  {
    id: 2,
    name: "Bangles",
    price: "$15",
    desc: "Elegant and colorful",
    image: Bangles,
  },
  {
    id: 3,
    name: "Mud Painting",
    price: "$30",
    desc: "Perfect for gifts and wall decor",
    image: Painting,
  },
];

  return (
   
    <div className="p-6 grid gap-6 grid-cols-1 sm:grid-cols-3">
     {products.map((p) => (
  <div key={p.id} className="bg-emerald-950 p-4 rounded-xl shadow hover:shadow-lg">
    <img src={p.image} alt={p.name} className="w-full h-48 object-cover rounded mb-4" />
    <h3 className="text-lg text-white font-bold">{p.name}</h3>
    <p className="text-white">{p.price}</p>
    <button
      className="mt-2 bg-emerald-500 text-white px-3 py-1 rounded"
      onClick={() => setSelectedProduct(p)}
    >
      View Details
    </button>
  </div>

))}

     

      <Modal show={!!selectedProduct} onClose={() => setSelectedProduct(null)}>
        {selectedProduct && (
          <>
            <h3 className="text-xl font-bold">{selectedProduct.name}</h3>
            <p>{selectedProduct.price}</p>
            <p>{selectedProduct.desc}</p>
          </>
        )}
      </Modal>
    </div>
  );
}
// This Products component displays a list of handmade products with a button to view details in a modal.