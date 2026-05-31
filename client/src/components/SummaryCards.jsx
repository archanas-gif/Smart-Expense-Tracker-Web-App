function SummaryCards({
  income,
  expense,
  balance
}) {
  return (
    <div className="row mt-4">

      <div className="col-md-4">
        <div className="card bg-success-subtle">
          <div className="card-body">
            <h4>Income</h4>
            <h5>₹ {income}</h5>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-danger-subtle">
          <div className="card-body">
            <h4>Expense</h4>
            <h5>₹ {expense}</h5>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-info-subtle">
          <div className="card-body">
            <h4>Savings</h4>
            <h5>₹ {balance}</h5>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SummaryCards;