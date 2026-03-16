function App() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const url =
      "https://script.google.com/macros/s/AKfycbzOlcffiD60i-e5c4Eb-k4V3ZSu9qfJs_eBPq5xlZB02446XPwrWBNd1a2e8V53OTTTZQ/exec";

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `Date=${e.target.date.value}&Name=${e.target.name.value}&Amount=${e.target.amount.value}&Category=${e.target.category.value}`,
    })
      .then((res) => res.text())
      .then((data) => {
        alert(data);
        e.target.reset(); // optional: clears the form after submission
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Wassup Ian!</h1>
          <h2 className="text-2xl font-semibold text-gray-700">
            Budget Tracker
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Never forget to track your expenses
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Date */}
          <div>
            <label className="text-sm text-gray-600">Date</label>
            <input
              type="date"
              name="date"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <select
              name="category"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select an expense
              </option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Clothes">Clothes</option>
              <option value="Motor">Motor</option>
              <option value="Gadgets">Gadgets</option>
            </select>
          </div>

          {/* Shop/Expense Name */}
          <div>
            <label className="text-sm text-gray-600">Shop / Expense Name</label>
            <input
              type="text"
              name="name"
              placeholder="Shopee, Lazada, Grocery"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-sm text-gray-600">Amount</label>
            <input
              type="number"
              name="amount"
              placeholder="₱0.00"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              step="0.01"
              min="0"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition"
          >
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
