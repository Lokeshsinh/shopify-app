import { useState } from "react";
import "./Home.css";

const API_URL = "http://localhost:4000";

export default function Home() {
  const [shop, setShop] = useState("");
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const fetchMessage = async () => {
    if (!shop) return;

    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/get-message?shop=${shop}`);
      const data = await res.json();
      setMessage(data.message || "");
    } catch (error) {
      console.error("Failed to fetch message:", error);
    } finally {
      setFetching(false);
    }
  };

  const saveMessage = async () => {
    if (!shop) return;

    setLoading(true);
    try {
      await fetch(`${API_URL}/save-message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shop, message }),
      });

      await fetchMessage();

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save message:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="decorative-circle top-right" />
      <div className="decorative-circle bottom-left" />

      <div className="card">
        <div className="card-header">
          <div className="icon-wrapper">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="title">Post-Purchase Message</h2>
            <p className="subtitle">Configure the message shown to customers after checkout</p>
          </div>
        </div>

        {saved && (
          <div className="success-alert">
            <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Message saved successfully!</span>
          </div>
        )}

        <div className="form-group">
          <label className="label" htmlFor="shop">
            <svg className="label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Shop Name
          </label>
          <div className="input-wrapper">
            <input
              id="shop"
              type="text"
              className="input"
              placeholder="example.myshopify.com"
              value={shop}
              onChange={(e) => setShop(e.target.value)}
              onBlur={fetchMessage}
            />
            {fetching && <div className="spinner" />}
          </div>
        </div>

        <div className="form-group">
          <label className="label" htmlFor="message">
            <svg className="label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Thank You Message
          </label>
          <textarea
            id="message"
            className="textarea"
            rows="4"
            placeholder="Example: You'll receive a discount on your next purchase 🎁"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <p className="hint">This message will be displayed on the order confirmation page</p>
        </div>

        <button
          className={`button ${loading ? 'loading' : ''}`}
          onClick={saveMessage}
          disabled={!shop || loading}
        >
          {loading ? (
            <>
              <div className="button-spinner" />
              Saving...
            </>
          ) : (
            <>
              <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Save Message
            </>
          )}
        </button>
      </div>
    </div>
  );
}
