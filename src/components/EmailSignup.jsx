import { useState } from "react";

function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input
  type="email"
  placeholder="Enter your email"
  required
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="email-input"
/>

<button className="gold-btn">
  Notify Me
</button>

        </form>
      ) : (
        <p>✨ You’re on the royal list!</p>
      )}
    </>
  );
}

export default EmailSignup;
