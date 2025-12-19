import { useState } from "react";
import "./App.css";

const MOCK_DATA = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    price: 15000,
    category: "Pain Relief",
    isPrescription: false,
  },
  {
    id: 2,
    name: "Amoxicillin 500mg",
    price: 45000,
    category: "Antibiotic",
    isPrescription: true,
  },
  {
    id: 3,
    name: "Vitamin C 1000mg",
    price: 30000,
    category: "Supplement",
    isPrescription: false,
  },
  {
    id: 4,
    name: "Cetirizine 10mg",
    price: 20000,
    category: "Allergy",
    isPrescription: false,
  },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  category: string;
  isPrescription: boolean;
  quantity: number;
}

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategoy] = useState("");

  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingIndex = cart.findIndex(
      (cartItem: CartItem) => cartItem.id === item.id
    );
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    setCart(cart);
  };

  const filteredData = MOCK_DATA.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCategory === "" || item.category === selectedCategory)
    );
  });

  return (
    <div className="flex w-screen">
      <div className="grow flex flex-col gap-4 p-12">
        <h1 className="text-2xl font-bold">Medicine List</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-md p-2 w-full col-span-1 md:col-span-2"
            placeholder="Search for a medicine"
          />
          <select
            name=""
            id=""
            onChange={(e) => setSelectedCategoy(e.target.value)}
            className="border border-gray-300 rounded-md p-2 w-full col-span-1"
          >
            <option value="">All Categories</option>
            {MOCK_DATA.map((category) => (
              <option key={category.id} value={category.category}>
                {category.category}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredData.map((item) => (
            <div
              key={item.id}
              className="border border-gray-300 rounded-md p-4 flex flex-col gap-2"
            >
              <h2 className="text-lg font-bold">{item.name}</h2>
              <p className="">{item.price}</p>
              <p>{item.category}</p>
              {item.isPrescription && (
                <div className=" text-neutral-400 bg-neutral-200 rounded-full px-4 py-1 font-semibold text-xs w-fit">
                  Rx
                </div>
              )}
              <button
                onClick={() =>
                  addToCart({
                    ...item,
                    quantity: 1,
                  })
                }
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          ))}
          {filteredData.length === 0 && (
            <div className="col-span-full text-center">
              <p>No medicines found</p>
            </div>
          )}
        </div>
      </div>
      <div className="w-[400px] bg-neutral-100 h-screen p-12">
        <h2 className="text-2xl font-bold">Cart</h2>
        <div className="flex flex-col gap-2">
          {cart.map((item) => (
            <div key={item.id} className="border-b border-gray-300 pb-2">
              <div>{item.name}</div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div>{item.price}</div>
                  <div>x{item.quantity}</div>
                </div>
                <div>{item.price * item.quantity}</div>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center">
            <div>Total</div>
            <div>
              {cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
