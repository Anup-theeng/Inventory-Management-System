function Orders() {
  return (
    <div className="client-orders">

      <div className="client-page-header">
        <div>
          <h1>My Orders</h1>
          <p>View and track your orders.</p>
        </div>
      </div>

      <div className="empty-orders">

        <div className="empty-icon">
          🛒
        </div>

        <h2>No orders yet</h2>

        <p>
          Your orders will appear here after
          you purchase a product.
        </p>

      </div>

    </div>
  );
}

export default Orders;