
const products = [
  {
    name: "Carrots Group Salad",
    category: "Fresh Vegetable",
    price: "32.00",
    oldPrice: "38.00",
    image: "photo-1445282768818-728615cc910a",
    discount: "20%"
  },
  {
    name: "Red Hot Tomato",
    category: "Organic Tomato",
    price: "25.00",
    oldPrice: "30.00",
    image: "photo-1546094096-0df4bcaaa337",
    discount: "15%"
  },
  {
    name: "Broccoli Sliced Mix",
    category: "Fresh Vegetable",
    price: "32.00",
    oldPrice: "40.00",
    image: "photo-1459411621453-7b03977f4bfc",
    discount: "20%"
  },
  {
    name: "Orange Sliced Mix",
    category: "Fresh Fruits",
    price: "32.00",
    oldPrice: "40.00",
    image: "photo-1547514701-42782101795e",
    discount: "20%"
  },
  {
    name: "Sliced Red Apple",
    category: "Fresh Fruits",
    price: "32.00",
    oldPrice: "38.00",
    image: "photo-1560806887-1e4cd0b6cbd6",
    discount: "20%"
  },
  {
    name: "Fresh Green Olive",
    category: "Organic Food",
    price: "32.00",
    oldPrice: "38.00",
    image: "photo-1474979266404-7eaacbcd87c5",
    discount: "20%"
  },
  {
    name: "Yellow Orange Mix",
    category: "Fresh Fruits",
    price: "32.00",
    oldPrice: "40.00",
    image: "photo-1540054934852-9f7c8e3b9c4b",
    discount: "20%"
  },
  {
    name: "Fresh Juice Pack",
    category: "Healthy Drinks",
    price: "32.00",
    oldPrice: "40.00",
    image: "photo-1610970881699-44a5587cabec",
    discount: "20%"
  }
]

const offers = [
  {
    subtitle: "HOT SALE",
    title: "Big Sale",
    description: "Mango & Juice",
    color: "bg-orange-500",
    emoji: "🥭"
  },
  {
    subtitle: "HOT SALE",
    title: "Save 20%",
    description: "Every Order",
    color: "bg-green-950",
    emoji: "🥬"
  },
  {
    subtitle: "HEALTHY FOODS",
    title: "Up To 20%",
    description: "Every Package",
    color: "bg-lime-600",
    emoji: "🌿"
  }
]

function App() {
  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-extrabold text-gray-800">
            🌿 FreshMart
          </h1>

          <div className="hidden md:flex items-center gap-7 text-sm font-semibold">
            <a href="#" className="text-lime-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-lime-600">About</a>
            <a href="#" className="text-gray-700 hover:text-lime-600">Shop</a>
            <a href="#" className="text-gray-700 hover:text-lime-600">Pages</a>
            <a href="#" className="text-gray-700 hover:text-lime-600">Blog</a>
            <a href="#" className="text-gray-700 hover:text-lime-600">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-lg">♡</button>
            <button className="text-lg">🛒</button>
            <button className="bg-lime-600 hover:bg-lime-700 text-white px-5 py-3 text-xs font-bold rounded">
              GET A QUOTE
            </button>
          </div>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="bg-[#f7f6eb] relative overflow-hidden">

        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-10">

          <div>
            <p className="text-sm text-gray-600 mb-4">
              🌿 100% Genuine Products
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
              Tasty & Healthy
              <br />
              Organic Food
            </h1>

            <p className="text-gray-500 mt-5 max-w-md">
              Discover fresh, natural and healthy organic products
              for your everyday life.
            </p>

            <button className="mt-7 bg-lime-600 hover:bg-lime-700 text-white px-7 py-3 text-sm rounded">
              Explore Products →
            </button>
          </div>

         <div className="flex justify-end">
  <img
    src="public/Cabbage-Organic-Food-figma-Template (1)/header/slider.png"
    alt="Fresh organic vegetables"
    className="w-full max-w-177.75 aspect-[711/513] object-contain"
  />
</div>

        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="max-w-5xl mx-auto px-5 -mt-9 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {offers.map((offer, index) => (
            <div
              key={index}
              className={`${offer.color} text-white p-5 min-h-32 flex justify-between items-center shadow-md`}
            >
              <div>
                <p className="text-[10px] mb-2">{offer.subtitle}</p>
                <h2 className="text-2xl font-bold">{offer.title}</h2>
                <p className="text-xs mt-1">{offer.description}</p>
                <button className="text-xs mt-3 underline">
                  Buy Now →
                </button>
              </div>

              <span className="text-5xl">{offer.emoji}</span>
            </div>
          ))}

        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-5xl mx-auto px-5 py-16">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Featured Products
          </h2>

          <p className="text-gray-400 text-xs mt-3">
            A highly efficient shop for today's daily requirements.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {products.map((product, index) => (
            <div
              key={index}
              className="border border-gray-100 rounded-lg p-2 shadow-sm hover:shadow-lg transition duration-300 group"
            >

              <div className="relative overflow-hidden bg-gray-100 rounded">

                <img
                  src={`https://images.unsplash.com/${product.image}?w=400&h=350&fit=crop`}
                  alt={product.name}
                  className="w-full h-36 object-cover group-hover:scale-110 transition duration-500"
                />

                <span className="absolute top-2 right-2 bg-lime-600 text-white text-[10px] px-2 py-1 rounded-full">
                  {product.discount} OFF
                </span>

              </div>

              <div className="py-3">

                <p className="text-[10px] text-gray-400">
                  ⭐⭐⭐⭐⭐
                </p>

                <h3 className="text-sm font-bold text-gray-800 mt-2">
                  {product.name}
                </h3>

                <p className="text-[10px] text-gray-400 mt-1">
                  {product.category}
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-sm font-bold text-green-700">
                    ${product.price}
                  </span>

                  <span className="text-xs text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                </div>

                <button className="w-full mt-3 bg-lime-600 hover:bg-lime-700 text-white text-xs py-2 rounded">
                  Add To Cart +
                </button>

              </div>

            </div>
          ))}

        </div>
      </section>

      
    </div>
  )
}

export default App
