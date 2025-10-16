import React from "react";

const App = () => {
  const drinks = [
    { name: "Coffee", price: "1000 rwf", img: "https://vinut.com.vn/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2023/07/the-most-popular-coffee-drinks-a-guide-to-the-world-of-coffee-beverages-64b651220ddd2.jpg.webp" },
    { name: "Cappuccino", price: "1.500 rwf", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cappuccino_at_Sightglass_Coffee.jpg/960px-Cappuccino_at_Sightglass_Coffee.jpg" },
    { name: "African Tea", price: "1.000 rwf", img: "https://ikororesort.com/wp-content/uploads/2024/12/african-tea.jpg" },
    { name: "Hot Milk", price: "1.000 rwf", img: "https://www.cardiosmart.org/images/default-source/news-article-images/70545718.jpg?sfvrsn=b5c370e0_2" },
    { name: "Black Tea", price: "5.00 rwf", img: "https://media.istockphoto.com/id/91645081/photo/cup-of-black-tea.jpg?s=612x612&w=0&k=20&c=Q8g8NEvqPkIoKgCJXeVKqXGRdsnuCuFt2Rmh99FJ7GE=" },
    { name: "Ginger", price: "5.00 rwf", img: "https://img.freepik.com/premium-photo/ginger-cup-tea-isolated-white_185193-22024.jpg" },
    { name: "Pepsi", price: "1.000 rwf", img: "https://www.qibahstore.com/cdn/shop/files/332818_main.webp?v=1721580460" },
    { name: "Cola", price: "1.000 rwf", img: "https://www.cokesolutions.com/content/cokesolutions/site/us/en/products/brands/coca-cola/coca-cola.main-image.290-417.png" },
    { name: "7Up", price: "1.000 rwf", img: "https://images.albertsons-media.com/is/image/ABS/960108186-C1N1?$ng-ecom-pdp-desktop$&defaultImage=Not_Available" },
    { name: "Mirinda", price: "1.000 rwf", img: "https://static.tossdown.com/images/9348a8c80d556c363ad84df7807ccb5d.jpeg" },
    { name: "Fanta", price: "1.000 rwf", img: "https://content.jdmagicbox.com/quickquotes/images_main/fanta-soft-drinks-17-12-2020-067-219924179-78j1v.jpg?impolicy=queryparam&im=Resize=(360,360),aspect=fit" },
    { name: "Water", price: "5.00 rwf", img: "https://5.imimg.com/data5/SELLER/Default/2022/9/GI/HS/KL/33701335/whatsapp-image-2022-09-24-at-11-57-59-am-1--250x250.jpeg" },
  ];

  const food = [
    { name: "Fool", price: "2.000 rwf", img: "https://i.pinimg.com/736x/7d/63/07/7d6307b01cfd3cf8ae9f96ffd122c64c.jpg" },
    { name: "Omelette", price: "1.000 rwf", img: "https://www.wholesomeyum.com/wp-content/uploads/2023/08/wholesomeyum-Omelette-Recipe-7-500x375.jpg" },
    { name: "Falafel", price: "1.000 rwf", img: "https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2023/10/Falafel-main-2.jpg" },
    { name: "Liver", price: "3.000 rwf", img: "https://gimmerecipe.com/wp-content/uploads/elementor/thumbs/fried-chicken-liver-with-onions-herbs-qm0sio2ycgkd2prw88pz2syvt5tcgprm7ri6v7ajks.jpg" },
    { name: "Shayaa Jamur", price: "3.000 rwf", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLxBeQR9aEj_k1OFeJZpH-tAB4VGPVo6uf1h7QnNk8Xd-QPmjESf7kLD5XexotFVspZ1w&usqp=CAU" },
    { name: "Shayaa Saj", price: "2.500 rwf", img: "https://i.pinimg.com/736x/cf/02/3a/cf023aa2bfc439527dd426a7fb66e232.jpg" },
    { name: "Potatoes", price: "5.00 rwf", img: "https://www.wellplated.com/wp-content/uploads/2023/09/Best-Oven-Roasted-Potatoes-Recipe.jpg" },
    { name: "Pilaw", price: "1.000 rwf", img: "https://i.pinimg.com/474x/b3/79/90/b37990560a8457752cb8a5a3092954da.jpg" },
    { name: "Beans", price: "5.00 rwf", img: "https://realgreekrecipes.com/wp-content/uploads/2023/11/Borlotti-Bean-Stew-Recipe.jpg" },
    { name: "Addas", price: "2.000 rwf", img: "https://farm8.staticflickr.com/7479/16251987106_7b106ae360.jpg" },
    { name: "Gurassa with Tagalya", price: "3.000 rwf", img: "https://cdn.prod.website-files.com/64856fe1e99be77562669a9c/648887696767342ea442c99c_red-stew-e1676826512915.webp" },
    { name: "Kisra with Okra", price: "3.000 rwf", img: "https://pbs.twimg.com/media/FV_PxRSUAAEcTrM?format=jpg&name=large" },
  ];

  const juices = [
    { name: "Apple Juice", price: "2.000 rwf", img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/apple-juice-recipe.jpg" },
    { name: "Pineapple Juice", price: "2.000 rwf", img: "https://domesticfits.com/wp-content/uploads/2024/02/pineapple-juice-benefits-scaled.jpeg" },
    { name: "Mango Juice", price: "2.000 rwf", img: "https://media.istockphoto.com/id/1226221195/photo/summer-mango-and-pineapple-smoothie-fresh-fruit-yellow-smoothie.jpg?s=612x612&w=0&k=20&c=d31gxWeIpCCjVWsVsM4BSGQmS59T_gU3x5eN4FXGeSc=" },
    { name: "Strawberry Juice", price: "2.000 rwf", img: "https://images.pexels.com/photos/5817603/pexels-photo-5817603.jpeg" },
    { name: "Orange Juice", price: "2.000 rwf", img: "https://www.alphafoodie.com/wp-content/uploads/2020/11/Orange-Ginger-Juice-1-of-1.jpeg" },
    { name: "Cocktail Juice", price: "3.000 rwf", img: "https://khairatlebanon.com/storage/538/conversions/01J71BXB1X7MCJA6VT8GQMN3V8-HD.png" },
  ];

  const sideItems = [
    {
      name: "Sambusa",
      price: "200 rwf",
      img: "https://arbuz.com/wp-content/uploads/2009/07/Somsa-Samosa-Sambusa.jpg"
    },
    {
      name: "Chapati",
      price: "200 rwf",
      img: "https://instapilau.com/media/products/2025/5/20/original_74768eb35d8f49168f43bde75afb12f9.jpg"
    },
    {
      name: "Cake",
      price: "200 rwf",
      img: "https://assets.epicurious.com/photos/663ab116a88854f31cf7895f/1:1/w_3333,h_3333,c_limit/texas-sheet-cake_RECIPE_V1_050624_5437_VOG_final.jpg"
    }
  ];

  const renderMenuSection = (title, items, icon = "") => (
    <>
      <h4 className="text-2xl font-semibold mb-6 mt-12">{icon} {title}</h4>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-140 object-cover rounded"
            />
            <h5 className="text-xl font-semibold mt-4">{item.name}</h5>
            <p className="text-brown-600 font-bold mt-1">{item.price}</p>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="font-sans bg-stone-100 text-gray-800 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-brown-800">7Corners</h1>
        <ul className="flex space-x-6">
          <li className="hover:text-brown-600 cursor-pointer">Home</li>
          <li className="hover:text-brown-600 cursor-pointer">Menu</li>
          <li className="hover:text-brown-600 cursor-pointer">About</li>
          <li className="hover:text-brown-600 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')] bg-cover bg-center h-[50vh] flex items-center justify-center text-white text-center">
        <div className="bg-black bg-opacity-60 p-10 rounded-md">
          <h2 className="text-4xl font-bold mb-4">Welcome to 7Corners</h2>
          <p className="text-lg mb-6">Coffee, Comfort & Community in Nyamirambo.</p>
          <button className="bg-brown-700 hover:bg-brown-600 px-6 py-2 rounded-full text-white font-semibold">
            View Menu
          </button>
        </div>
      </header>

      {/* Menu Section */}
      <section className="py-12 px-6 md:px-20 bg-stone-100">
        <h3 className="text-3xl font-bold text-center mb-10">Our Menu</h3>

        {renderMenuSection("Drinks", drinks, "🥤")}
        {renderMenuSection("Food", food, "🍽️")}
        {renderMenuSection("Juices", juices, "🍹")}
        {renderMenuSection("Side Items", sideItems, "🥟")}
      </section>

      {/* About Section */}
      <section className="py-12 px-6 md:px-20 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg text-gray-700">
            Located in the heart of Mahengo, Nyamirambo, <strong>7Corners</strong> is a cozy and welcoming coffee shop founded by <strong>Amir Saeed</strong>. We bring together East African and Middle Eastern tastes in a warm atmosphere, offering everything from rich coffee and African tea to flavorful dishes like falafel and shayaa. Whether you're catching up with friends or grabbing a quiet cup alone, there's always a seat for you at 7Corners.
          </p>
          <div className="mt-10 flex flex-col items-center">
            <img
              src="https://forbesme-prestaging-media.s3.us-east-2.amazonaws.com/events-v2/uploads/2025/03/01180806/Amir-El-Masry-3-1-jpg.webp"
              alt="Amir Sied"
              className="w-60 h-60 rounded-full object-cover shadow-lg mb-4"
            />
            <p className="text-md text-gray-600">Founder – Amir Saeed</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-6 md:px-20 bg-stone-100">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
          <p className="mb-4">📍 Nyamirambo – Majengo, Kigali, Rwanda</p>
          <p className="mb-2">📞 0796713805</p>
          <p className="mb-2">📧 hello7corners@gmail.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-6 text-gray-600 border-t">
        &copy; {new Date().getFullYear()} 7Corners. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
