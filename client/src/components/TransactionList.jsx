function TransactionList({
  transactions,
  onDelete
}) {
  return (
    <div className="card mt-4">
      <div className="card-body">

        <h4 className="mb-3">
          Transactions
        </h4>

        <table className="table table-bordered">

          <thead>
            <tr>
              <th>Type</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {transactions.map((item) => (
              <tr key={item._id}>

                <td>{item.type}</td>

                <td>{item.category}</td>

                <td>₹ {item.amount}</td>

                <td>{item.title}</td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      onDelete(item._id)
                    }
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
  );
}

export default TransactionList;