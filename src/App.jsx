import "./App.css";

function App() {

  const handlePayment = async () => {

    // Create order from backend
    const response = await fetch("https://payment-backend-abr6.onrender.com/create-order", {
      method: "POST",
    });

    const order = await response.json();

    const options = {
      key: "rzp_test_TBazxS6MOsuPic",
      amount: order.amount,
      currency: order.currency,
      name: "Ankit Store",
      description: "Wireless Headphones",
      order_id: order.id,

      handler: function (response) {
        alert("Payment Successful!");
        console.log(response);
      },

      prefill: {
        name: "Ankit Kumar Singh",
        email: "ankit@example.com",
        contact: "9999999999",
      },

      theme: {
        color: "#3399cc",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };


  return (
    <div className="container">
      <div className="card">

        <h1>Payment</h1>

        <h2>Wireless Headphones</h2>

        <p>Price: ₹499</p>

        <button onClick={handlePayment}>
          Pay Now
        </button>

      </div>
    </div>
  );
}

export default App;