// CheckoutForm.js
import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import axios from "axios";

const CheckoutForm = () => {
  // Stripe hooks
  const stripe = useStripe();
  const elements = useElements();

  // State for success + error
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [paymentError, setPaymentError] = useState(null);

  // Form submit handler
  const handleSubmit = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const cardElement = elements.getElement(CardElement);

    try {
      // Create Stripe token
      const { token, error } = await stripe.createToken(cardElement);

      if (error) {
        setPaymentError(error.message);
        setPaymentSuccess(null);
        return;
      }

      // Send token to server
      await handlePayment(token.id);
    } catch (err) {
      console.error(err);
      setPaymentError("Payment failed.");
      setPaymentSuccess(null);
    }
  };

  // Send token to backend
  const handlePayment = async (tokenId) => {
    try {
      const response = await axios.post("your_server_endpoint", {
        token: tokenId,
      });

      if (response.data.success) {
        setPaymentSuccess("Payment successful!");
        setPaymentError(null);
      } else {
        setPaymentError("Payment failed. Try again.");
        setPaymentSuccess(null);
      }
    } catch (err) {
      console.error(err);
      setPaymentError("Server error while processing payment.");
      setPaymentSuccess(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <CardElement options={styles.cardElement} />

      <button
        type="submit"
        style={
          stripe
            ? styles.submitButton
            : { ...styles.submitButton, ...styles.disabledButton }
        }
        disabled={!stripe}
      >
        Pay
      </button>

      {/* Error message */}
      {paymentError && <div style={styles.error}>{paymentError}</div>}

      {/* Success message */}
      {paymentSuccess && <div style={styles.success}>{paymentSuccess}</div>}
    </form>
  );
};

export default CheckoutForm;

// Inline CSS styles
const styles = {
  form: {
    width: "400px",
    margin: "auto",
  },
  cardElement: {
    fontSize: "16px",
    color: "#32325d",
  },
  submitButton: {
    marginTop: "16px",
    padding: "10px 15px",
    backgroundColor: "#5cb85c",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  disabledButton: {
    backgroundColor: "#b3b3b3",
    cursor: "not-allowed",
  },
  error: {
    color: "red",
    marginTop: "8px",
  },
  success: {
    color: "green",
    marginTop: "8px",
  },
};
