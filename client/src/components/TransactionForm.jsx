import { useState } from "react";

function TransactionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd(formData);

    setFormData({
      title: "",
      amount: "",
      type: "expense",
      category: ""
    });
  };

  return (
    <div className="card mt-4">
      <div className="card-body">

        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-3">
              <select
                className="form-control"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="expense">
                  Expense
                </option>

                <option value="income">
                  Income
                </option>
              </select>
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                type="number"
                name="amount"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                type="text"
                name="title"
                placeholder="Description"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

          </div>

          <button
            className="btn btn-primary mt-3"
            type="submit"
          >
            Add Transaction
          </button>

        </form>

      </div>
    </div>
  );
}

export default TransactionForm;