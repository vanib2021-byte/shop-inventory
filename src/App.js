import React from "react";
import "./App.css";

export default function AIInventoryProject() {
  const [products, setProducts] = React.useState([
    {
      id: 1,
      name: "Rice (5kg bag)",
      quantity: 12,
      price: 280,
    },
    {
      id: 2,
      name: "Cooking Oil (1L)",
      quantity: 3,
      price: 150,
    },
    {
      id: 3,
      name: "Sugar (1kg)",
      quantity: 7,
      price: 45,
    },
  ]);

  const [question, setQuestion] = React.useState("");
  const [answer, setAnswer] = React.useState("");
  const [notifications, setNotifications] = React.useState([]);

  const [newProduct, setNewProduct] = React.useState({
  name: "",
  quantity: "",
  price: ""
});

  // =========================
  // Automated Reorder Agent
  // =========================
  React.useEffect(() => {
    const lowStockItems = products.filter((p) => p.quantity < 5);

    if (lowStockItems.length > 0) {
      const alerts = lowStockItems.map(
        (item) => `${item.name} is low on stock.`
      );

      setNotifications(alerts);
    } else {
      setNotifications([]);
    }
  }, [products]);

  // =========================
  // Quantity Controls
  // =========================
  const increaseQty = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id && product.quantity > 0
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );
  };

  // =========================
  // Delete Product
  // =========================
  const deleteProduct = (id) => {
  setProducts((prev) => prev.filter((product) => product.id !== id));
};

// =========================
// Add Product
// =========================

const addProduct = () => {

  if (
    !newProduct.name ||
    !newProduct.quantity ||
    !newProduct.price
  ) {
    alert("Please fill all fields");
    return;
  }

  const product = {
    id: Date.now(),

    name: newProduct.name,

    quantity: Number(newProduct.quantity),

    price: Number(newProduct.price)
  };

  setProducts([...products, product]);

  setNewProduct({
    name: "",
    quantity: "",
    price: ""
  });
};

  // =========================
  // Profit Agent
  // =========================
  const calculateInventoryValue = () => {
    return products.reduce(
      (total, product) => total + product.quantity * product.price,
      0
    );
  };

  // =========================
  // Reorder Agent
  // =========================
  const reorderAgent = () => {
    const lowStockItems = products.filter((p) => p.quantity < 5);

    if (lowStockItems.length === 0) {
      return "All products are sufficiently stocked.";
    }

    return `You should reorder: ${lowStockItems
      .map((item) => item.name)
      .join(", ")}`;
  };

  // =========================
  // Highest Value Agent
  // =========================
  const highestValueProduct = () => {
    const highest = [...products].sort(
      (a, b) => b.price * b.quantity - a.price * a.quantity
    )[0];

    return `${highest.name} has the highest inventory value.`;
  };

  // =========================
  // Smart AI Router
  // =========================
  const askAI = () => {
    const q = question.toLowerCase();

    if (q.includes("reorder") || q.includes("low stock")) {
      setAnswer(reorderAgent());
      return;
    }

    if (q.includes("total") || q.includes("inventory value")) {
      setAnswer(
        `Total inventory value is ₹${calculateInventoryValue()}`
      );
      return;
    }

    if (q.includes("highest") || q.includes("expensive")) {
      setAnswer(highestValueProduct());
      return;
    }

    setAnswer(
      "Try asking: What should I reorder? or What is the total inventory value?"
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h1 className="text-3xl font-bold mb-2">
            AI Inventory Management System
          </h1>

          <p className="text-gray-600">
            React + Automated AI Agents
          </p>
        </div>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="bg-red-100 border border-red-300 rounded-2xl p-4">
            <h2 className="font-bold text-red-700 mb-2">
              Low Stock Alerts
            </h2>

            {notifications.map((note, index) => (
              <div key={index} className="text-red-600">
                ⚠ {note}
              </div>
            ))}
          </div>
        )}

{/* Add Product Form */}

<div className="bg-white rounded-3xl shadow-lg p-6">

  <h2 className="text-2xl font-bold mb-4">
    Add Product
  </h2>

  <div className="grid md:grid-cols-4 gap-4">

    <input
      type="text"
      placeholder="Product Name"
      value={newProduct.name}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          name: e.target.value
        })
      }
      className="border rounded-xl px-4 py-3"
    />

    <input
      type="number"
      placeholder="Quantity"
      value={newProduct.quantity}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          quantity: e.target.value
        })
      }
      className="border rounded-xl px-4 py-3"
    />

    <input
      type="number"
      placeholder="Price"
      value={newProduct.price}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          price: e.target.value
        })
      }
      className="border rounded-xl px-4 py-3"
    />

    <button
      onClick={addProduct}
      className="bg-green-600 text-white rounded-xl px-4 py-3"
    >
      Add Product
    </button>

  </div>
</div>
        {/* Product Table */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">
            Products
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-3">Name</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Value</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className={`border-b ${
                      product.quantity < 5
                        ? "bg-red-50"
                        : ""
                    }`}
                  >
                    <td className="p-3">
                      {product.name}
                    </td>

                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQty(product.id)}
                          className="bg-gray-200 w-8 h-8 rounded-lg"
                        >
                          -
                        </button>

                        <span className={`font-bold ${
                          product.quantity < 5
                            ? "text-red-500"
                            : ""
                        }`}>
                          {product.quantity}
                        </span>

                        <button
                          onClick={() => increaseQty(product.id)}
                          className="bg-gray-200 w-8 h-8 rounded-lg"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="p-3">
                      ₹{product.price}
                    </td>

                    <td className="p-3">
                      ₹{product.price * product.quantity}
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Agent Dashboard */}
        <div className="grid md:grid-cols-3 gap-4">

          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-lg mb-2">
              Reorder Agent
            </h3>

            <p className="text-gray-600 text-sm">
              Detects low stock items automatically.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-lg mb-2">
              Profit Agent
            </h3>

            <p className="text-gray-600 text-sm">
              Calculates inventory value.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-lg mb-2">
              Analytics Agent
            </h3>

            <p className="text-gray-600 text-sm">
              Finds highest-value products.
            </p>
          </div>
        </div>

        {/* Ask AI */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">
            Ask AI About Inventory
          </h2>

          <div className="flex gap-3">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask something like: What should I reorder?"
              className="flex-1 border rounded-xl px-4 py-3"
            />

            <button
              onClick={askAI}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl"
            >
              Ask
            </button>
          </div>

          {answer && (
            <div className="mt-5 bg-gray-100 rounded-2xl p-4">
              {answer}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">
            Inventory Summary
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-100 rounded-2xl p-5">
              <h3 className="font-semibold mb-2">
                Total Inventory Value
              </h3>

              <p className="text-3xl font-bold">
                ₹{calculateInventoryValue()}
              </p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-5">
              <h3 className="font-semibold mb-2">
                Total Products
              </h3>

              <p className="text-3xl font-bold">
                {products.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
