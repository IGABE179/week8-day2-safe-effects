import { useEffect, useState } from "react"

// Fix for snippet D: productName is in the dependency array
function ProductPage({ productName }) {
  useEffect(() => {
    document.title = `Product: ${productName}`
  }, [productName])

  return <p className="big">{productName}</p>
}

const PRODUCTS = ["Laptop", "Phone", "Headphones"]

export function ProductTitle() {
  const [productName, setProductName] = useState(PRODUCTS[0])

  return (
    <section className="widget">
      <h2>Snippet D. Tab title follows the product</h2>
      <div className="choices">
        {PRODUCTS.map((name) => (
          <button
            key={name}
            className={name === productName ? "chip selected" : "chip"}
            onClick={() => setProductName(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <ProductPage productName={productName} />
      <p className="muted">Look at the browser tab: it says “Product: {productName}”.</p>
    </section>
  )
}