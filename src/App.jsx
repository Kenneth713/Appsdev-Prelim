import ProductCard from './component/ProductCard';

function App () {

  const productData = [
    {
      id: 1,
      image: "/img/molten.jpg",
      productName: "Molten BG2000 Basketball (Size 7)",
      price: 825.00,
      description: "A heavy-duty rubber basketball ideal for outdoor use and recreational play. Designed to maintain grip and withstand rough surfaces; features molded construction and a butyl bladder."
    },
    {
      id: 2,
      image: "/img/spalding_Excel.jpg",
      productName: "Spalding Excel TF‑500",
      price: 2429,
      description: "esigned for indoor and outdoor play, built with a durable composite leather cover that balances grip and longevity"
    },
    {
      id: 3,
      image: "/public/img/molten_fiba.jpg",
      productName: "Molten B6G5000 (Size 6)",
      price: 6500,
      description: "An official FIBA leather ball, with top‑grain leather, butyl bladder, nylon wound—suitable for indoor use only."
    },
    {
      id: 4,
      image: "/img/wilson.jpg",
      productName: "Wilson Evolution Game Ball (Indoor)",
      price: 5489,
      description: "The Wilson Evolution Game Ball is widely recognized as the top indoor basketball in the U.S. and has gained strong popularity internationally, including here in the Philippines. Known for its superior grip, soft feel, and consistent performance, it is the preferred choice for serious players, high schools, and collegiate leagues."
    },
    {
      id: 5,
      image: "/img/spalding.jpg",
      productName: "Spalding EXCEL TF‑500 Composite Basketball",
      price: 1747.13,
      description: "A budget-friendly composite basketball, great for both indoor and outdoor use. (Details based on general product listing; not included in search results, but fits the category.)"
    },
    {
      id: 6,
      image: "/img/moltenBG7.jpg",
      productName: "Molten B7G4500 Basketball (Size 7)",
      price: 2900.00,
      description: "A premium composite leather ball featuring Molten’s iconic 12‑panel, 2‑tone design, butyl bladder, and nylon-wound construction. Suitable for both indoor and outdoor play and FIBA‑approved"
    },
  ];

  return (
    
   

      <div className="container">
        {productData.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            productName={product.productName}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    
  )
}

export default App;
