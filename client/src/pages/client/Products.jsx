import { useEffect, useState } from "react";
import api from "../../services/api";
import "./Products.css";

function ClientProducts() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const [ordering, setOrdering] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [orderError, setOrderError] = useState("");


  // ========================================
  // FETCH PRODUCTS
  // ========================================

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products");

      const data = response.data;


      // ========================================
      // HANDLE DIFFERENT API RESPONSE FORMATS
      // ========================================

      if (Array.isArray(data)) {

        setProducts(data);

      } else if (
        data &&
        Array.isArray(data.products)
      ) {

        setProducts(data.products);

      } else {

        console.error(
          "Unexpected products response:",
          data
        );

        setProducts([]);

        setError(
          "Unable to load products."
        );
      }

    } catch (error) {

      console.error(
        "Products error:",
        error
      );

      setProducts([]);

      setError(
        error.response?.data?.message ||
          "Unable to load products."
      );

    } finally {

      setLoading(false);

    }
  };


  // ========================================
  // LOAD PRODUCTS WHEN PAGE OPENS
  // ========================================

  useEffect(() => {
    async function load() {
      await fetchProducts();
    }
    load();
  }, []);


  // ========================================
  // OPEN ORDER MODAL
  // ========================================

  const handleOrderClick = (product) => {

    if (Number(product.quantity) <= 0) {
      return;
    }

    setSelectedProduct(product);

    setQuantity(1);

    setOrderMessage("");

    setOrderError("");
  };


  // ========================================
  // CLOSE ORDER MODAL
  // ========================================

  const closeOrder = () => {

    if (ordering) {
      return;
    }

    setSelectedProduct(null);

    setQuantity(1);

    setOrderMessage("");

    setOrderError("");
  };


  // ========================================
  // CHANGE QUANTITY
  // ========================================

  const handleQuantityChange = (e) => {

    let value = Number(e.target.value);

    if (!Number.isFinite(value)) {
      value = 1;
    }

    value = Math.floor(value);

    if (value < 1) {
      value = 1;
    }

    if (
      selectedProduct &&
      value > Number(selectedProduct.quantity)
    ) {
      value = Number(selectedProduct.quantity);
    }

    setQuantity(value);

    setOrderError("");
  };


  // ========================================
  // PLACE ORDER
  // ========================================

  const handlePlaceOrder = async () => {

    if (!selectedProduct) {
      return;
    }


    const orderQuantity = Number(quantity);

    const availableQuantity =
      Number(selectedProduct.quantity);


    // Validate quantity

    if (
      !Number.isInteger(orderQuantity) ||
      orderQuantity < 1
    ) {

      setOrderError(
        "Please enter a valid quantity."
      );

      return;
    }


    if (orderQuantity > availableQuantity) {

      setOrderError(
        `Only ${availableQuantity} units are available.`
      );

      return;
    }


    try {

      setOrdering(true);

      setOrderError("");

      setOrderMessage("");


      // ========================================
      // SEND ORDER TO BACKEND
      // ========================================

      const response = await api.post(
        "/orders",
        {
          productId: selectedProduct.id,
          quantity: orderQuantity,
        }
      );


      console.log(
        "Order response:",
        response.data
      );


      // ========================================
      // SUCCESS
      // ========================================

      setOrderMessage(
        response.data?.message ||
          "Order placed successfully!"
      );


      // Refresh products
      await fetchProducts();


    } catch (error) {

      console.error(
        "Order error:",
        error
      );


      setOrderError(
        error.response?.data?.message ||
          "Unable to place order."
      );

    } finally {

      setOrdering(false);

    }
  };


  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (
      <div className="client-products">

        <div className="client-page-header">

          <h1>
            Products
          </h1>

          <p>
            Loading products...
          </p>

        </div>

      </div>
    );
  }


  // ========================================
  // PAGE
  // ========================================

  return (

    <div className="client-products">


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <div className="client-page-header">

        <div>

          <h1>
            Products
          </h1>

          <p>
            Browse available products
            and place your order.
          </p>

        </div>

      </div>


      {/* ================================= */}
      {/* ERROR */}
      {/* ================================= */}

      {error && (

        <div className="error-message">

          {error}

          <button
            onClick={fetchProducts}
            style={{
              marginLeft: "10px",
            }}
          >
            Try Again
          </button>

        </div>

      )}


      {/* ================================= */}
      {/* NO PRODUCTS */}
      {/* ================================= */}

      {!error &&
        products.length === 0 && (

          <div className="empty-products">

            <div className="empty-icon">
              📦
            </div>

            <h2>
              No products available
            </h2>

            <p>
              There are currently
              no products available.
            </p>

          </div>

        )}


      {/* ================================= */}
      {/* PRODUCT GRID */}
      {/* ================================= */}

      {products.length > 0 && (

        <div className="product-grid">

          {products.map((product) => {

            const price =
              Number(product.price) || 0;

            const stock =
              Number(product.quantity) || 0;


            return (

              <div
                className="product-card"
                key={product.id}
              >


                {/* PRODUCT IMAGE */}

                <div className="product-image">

                  {product.image ? (

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                  ) : (

                    <span>
                      📦
                    </span>

                  )}

                </div>


                {/* PRODUCT INFORMATION */}

                <div className="product-info">

                  <h2>
                    {product.name}
                  </h2>


                  <p className="product-description">

                    {product.description ||
                      "No description available."}

                  </p>


                  <div className="product-price">

                    Rs.{" "}
                    {price.toLocaleString()}

                  </div>


                  <div className="product-stock">

                    {stock > 0 ? (

                      <span className="in-stock">

                        {stock} available

                      </span>

                    ) : (

                      <span className="out-of-stock">

                        Out of stock

                      </span>

                    )}

                  </div>


                  {/* ORDER BUTTON */}

                  <button
                    className="order-button"
                    disabled={stock <= 0}
                    onClick={() =>
                      handleOrderClick(product)
                    }
                  >

                    {stock > 0
                      ? "Order Now"
                      : "Out of Stock"}

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      )}


      {/* ================================= */}
      {/* ORDER MODAL */}
      {/* ================================= */}

      {selectedProduct && (

        <div className="order-overlay">


          <div className="order-modal">


            {/* MODAL HEADER */}

            <div className="order-modal-header">

              <h2>
                Order Product
              </h2>

              <button
                className="close-button"
                onClick={closeOrder}
                disabled={ordering}
              >
                ×
              </button>

            </div>


            {/* PRODUCT */}

            <div className="order-product">

              <div className="order-product-icon">

                📦

              </div>


              <div>

                <h3>
                  {selectedProduct.name}
                </h3>

                <p>

                  Rs.{" "}
                  {Number(
                    selectedProduct.price
                  ).toLocaleString()}

                  {" "}per unit

                </p>

              </div>

            </div>


            {/* QUANTITY */}

            <div className="quantity-section">

              <label htmlFor="order-quantity">

                Quantity

              </label>


              <input
                id="order-quantity"
                type="number"
                min="1"
                max={selectedProduct.quantity}
                value={quantity}
                onChange={
                  handleQuantityChange
                }
                disabled={ordering}
              />


              <small>

                {selectedProduct.quantity}
                {" "}units available

              </small>

            </div>


            {/* TOTAL */}

            <div className="order-total">

              <span>
                Total
              </span>

              <strong>

                Rs.{" "}

                {(
                  Number(
                    selectedProduct.price
                  ) *
                  Number(quantity || 0)
                ).toLocaleString()}

              </strong>

            </div>


            {/* ERROR */}

            {orderError && (

              <div className="order-error">

                {orderError}

              </div>

            )}


            {/* SUCCESS */}

            {orderMessage && (

              <div className="order-success">

                {orderMessage}

              </div>

            )}


            {/* ACTION BUTTONS */}

            {!orderMessage ? (

              <div className="order-actions">


                <button
                  className="cancel-order"
                  onClick={closeOrder}
                  disabled={ordering}
                >

                  Cancel

                </button>


                <button
                  className="confirm-order"
                  onClick={handlePlaceOrder}
                  disabled={ordering}
                >

                  {ordering
                    ? "Placing Order..."
                    : "Confirm Order"}

                </button>

              </div>

            ) : (

              <button
                className="confirm-order"
                onClick={closeOrder}
              >

                Done

              </button>

            )}

          </div>

        </div>

      )}

    </div>

  );
}

export default ClientProducts;