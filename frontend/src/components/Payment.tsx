import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, type Stripe } from "@stripe/stripe-js";

import CheckoutForm from "./CheckoutForm";

// Create a Stripe promise using your publishable key
const stripePromise: Promise<Stripe | null> = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "your_key_here"
);

const PaymentComponent: React.FC = () => {
  return (
    <div>
      <h1>Stripe Payment Example</h1>

      {/* Provide Stripe context to the form */}
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default PaymentComponent;
