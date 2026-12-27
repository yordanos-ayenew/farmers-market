export default function AuthPromo({ register = false }: { register?: boolean }) {
  return (
    <aside className="auth-promo" aria-label="Local farmers market highlight">
      <div className="auth-promo-image-frame">
        <div
          className="auth-promo-image"
          role="img"
          aria-label="Fresh tomatoes, onions, carrots, and greens in woven baskets"
        />
      </div>
      <div className="auth-promo-copy">
        <p className="auth-promo-kicker">From farm to table</p>
        <h2>{register ? "Shop with local farmers." : "Good food, grown nearby."}</h2>
        <p>Order here. Pick up directly from the people who grow your food.</p>
      </div>
    </aside>
  );
}
