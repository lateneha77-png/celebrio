import React, { useState } from "react";

export default function PaymentSection({ booking, updateBooking }) {
  const [amountInput, setAmountInput] = useState("");
  const [agreedInput, setAgreedInput] = useState(
    booking.agreedAmount ? String(booking.agreedAmount) : ""
  );

  const totalAmount = Number(booking.agreedAmount) || 0;
  const paidAmount = Number(booking.amountPaid) || 0;
  const remaining = Math.max(0, totalAmount - paidAmount);

  const paymentHistory = booking.paymentHistory || [];

  const paymentStatus =
    totalAmount > 0 && paidAmount >= totalAmount
      ? "Paid"
      : paidAmount > 0
        ? "Partially Paid"
        : "Unpaid";

  const save = changes => {
    if (typeof updateBooking === "function") {
      updateBooking(booking.id, changes);
    }
  };

  const addPayment = (amount, type) => {
    const newPaidAmount = paidAmount + amount;

    const newPayment = {
      id: Date.now(),
      amount,
      type,
      date: new Date().toLocaleString("en-IN"),
      dateISO: new Date().toISOString()
    };

    save({
      amountPaid: newPaidAmount,
      paymentType: type,
      paymentStatus:
        newPaidAmount >= totalAmount ? "Paid" : "Partially Paid",
      paymentHistory: [...paymentHistory, newPayment]
    });
  };

  const saveAgreedAmount = () => {
    const amount = Number(agreedInput);

    if (!Number.isFinite(amount) || amount <= 0) {
      window.alert("Please enter a valid agreed amount.");
      return;
    }

    if (amount < paidAmount) {
      window.alert("Agreed amount cannot be less than the amount already received.");
      return;
    }

    save({
      agreedAmount: amount,
      paymentStatus:
        paidAmount >= amount
          ? "Paid"
          : paidAmount > 0
            ? "Partially Paid"
            : "Unpaid"
    });

    window.alert("Agreed amount saved successfully.");
  };

  const recordPayment = () => {
    const amount = Number(amountInput);

    if (totalAmount <= 0) {
      window.alert("Please save the agreed amount first.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0 || amount > remaining) {
      window.alert("Enter a valid amount up to the remaining balance.");
      return;
    }

    addPayment(amount, "Manual Payment");
    setAmountInput("");
  };

  const recordFullPayment = () => {
    if (remaining <= 0) return;

    addPayment(remaining, "Full Payment");
  };

  const recordAdvance = () => {
    if (totalAmount <= 0 || remaining <= 0) return;

    const advanceAmount = Math.ceil(totalAmount / 2);
    const amountToRecord = Math.max(0, advanceAmount - paidAmount);

    if (amountToRecord > 0) {
      addPayment(amountToRecord, "Half / Advance Payment");
    }
  };

  return (
    <section className="payment-management">

      <div className="payment-heading">
        <div>
          <p className="panel-kicker">PAYMENT TRACKING</p>
          <h4>Payment Management</h4>
        </div>

        <span className={`payment-status-pill ${paymentStatus.toLowerCase().replaceAll(" ", "-")}`}>
          {paymentStatus}
        </span>
      </div>

      <div className="payment-summary-grid">

        <div className="payment-summary-item">
          <span>Agreed Amount</span>
          <strong>
            {totalAmount > 0
              ? `₹${totalAmount.toLocaleString("en-IN")}`
              : "Not set"}
          </strong>
        </div>

        <div className="payment-summary-item">
          <span>Amount Received</span>
          <strong>
            ₹{paidAmount.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="payment-summary-item">
          <span>Remaining Balance</span>
          <strong>
            ₹{remaining.toLocaleString("en-IN")}
          </strong>
        </div>

      </div>

      <div className="payment-form-row">
        <label>
          Set Agreed Event Amount (₹)

          <input
            className="dashboard-input"
            type="number"
            min="1"
            placeholder="Enter final agreed amount"
            value={agreedInput}
            onChange={e => setAgreedInput(e.target.value)}
          />
        </label>

        <button
          className="dashboard-button"
          type="button"
          onClick={saveAgreedAmount}
        >
          Save Agreed Amount
        </button>
      </div>

      <div className="payment-actions">

        <button
          className="payment-option-button"
          type="button"
          disabled={totalAmount <= 0 || remaining <= 0}
          onClick={recordFullPayment}
        >
          <span>💳</span>
          <strong>Full Payment</strong>
          <small>Record the remaining amount as fully paid</small>
        </button>

        <button
          className="payment-option-button"
          type="button"
          disabled={totalAmount <= 0 || remaining <= 0}
          onClick={recordAdvance}
        >
          <span>🧾</span>
          <strong>Half / Advance Payment</strong>
          <small>Record payment up to 50% of the agreed amount</small>
        </button>

      </div>

      <div className="payment-form-row record-payment-row">

        <label>
          Record Another Payment Received (₹)

          <input
            className="dashboard-input"
            type="number"
            min="1"
            max={remaining}
            placeholder="Enter received amount"
            value={amountInput}
            onChange={e => setAmountInput(e.target.value)}
          />
        </label>

        <button
          className="dashboard-button"
          type="button"
          disabled={totalAmount <= 0 || remaining <= 0}
          onClick={recordPayment}
        >
          Save Received Payment
        </button>

      </div>

      <div className="payment-history">
        <h4>Payment History</h4>

        {paymentHistory.length === 0 ? (
          <p className="payment-note">
            No payments recorded yet.
          </p>
        ) : (
          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Payment Type</th>
                  <th>Amount Received</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {paymentHistory.map((payment, index) => (
                  <tr key={payment.id || index}>
                    <td>{payment.type || "Payment"}</td>
                    <td>
                      ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td>{payment.date || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="payment-note">
        Payment status is automatically updated as Unpaid,
        Partially Paid or Paid based on the recorded amount.
      </p>

    </section>
  );
}