function LoadingStatus({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`loading-status ${className}`} role="status">
      <span className="loading-symbol" aria-hidden="true" />{children}
    </p>
  );
}

export function CatalogueSkeleton() {
  return (
    <section className="wrap section catalogue" aria-label="Browse fruit">
      <div aria-hidden="true">
        <div className="skeleton skeleton-tabs" />
        <div className="channel-copy"><div className="skeleton skeleton-copy" /></div>
        <div className="catalogue-controls">
          <div className="skeleton skeleton-search search-field" />
          <div className="catalogue-selects">
            <div className="skeleton skeleton-filter" /><div className="skeleton skeleton-filter" />
          </div>
        </div>
      </div>
      <LoadingStatus className="result-count">Loading the catalogue…</LoadingStatus>
      <div className="product-grid skeleton-products" aria-hidden="true">
        {[1, 2, 3].map((number) => (
          <div className="product-card" key={number}>
            <div className="skeleton card-image" />
            <div className="card-copy skeleton-card-copy">
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-copy" />
              <div className="skeleton skeleton-price" />
              <div className="skeleton skeleton-button" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductSkeleton() {
  return (
    <section className="wrap section product-page">
      <LoadingStatus className="loading-back">Loading product details…</LoadingStatus>
      <div className="product-detail" aria-hidden="true">
        <div>
          <div className="skeleton detail-photo" />
          <div className="thumbnails">
            <div className="skeleton skeleton-thumbnail" /><div className="skeleton skeleton-thumbnail" />
          </div>
        </div>
        <div className="skeleton-card-copy">
          <div className="skeleton skeleton-price" />
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-copy" />
          <div className="skeleton skeleton-tabs" />
          <div className="skeleton skeleton-variant" /><div className="skeleton skeleton-variant" />
          <div className="skeleton skeleton-button" />
        </div>
      </div>
    </section>
  );
}

export function CartSkeleton() {
  return (
    <div>
      <LoadingStatus>Loading your cart…</LoadingStatus>
      <div className="cart-layout skeleton-cart" aria-hidden="true">
        <div className="cart-item">
          <div className="skeleton skeleton-thumb" />
          <div className="skeleton-card-copy"><div className="skeleton skeleton-title" /><div className="skeleton skeleton-copy" /></div>
          <div className="cart-item-actions"><div className="skeleton skeleton-counter" /><div className="skeleton skeleton-price" /></div>
        </div>
        <div className="cart-summary skeleton-card-copy">
          <div className="skeleton skeleton-title" /><div className="skeleton skeleton-copy" /><div className="skeleton skeleton-button" />
        </div>
      </div>
    </div>
  );
}
