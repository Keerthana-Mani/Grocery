function Categories() {
  const categoriesData = [
    { img: 'vegetables.png', name: 'vegitables', discount: 'upto 45% off' },
    { img: 'fruits.png', name: 'fresh fruits', discount: 'upto 45% off' },
    { img: 'dairy.png', name: 'dairy products', discount: 'upto 45% off' },
    { img: 'chicken.png', name: 'fresh meat', discount: 'upto 45% off' },
    { img: 'seafood.png', name: 'see food', discount: 'upto 45% off' },
    { img: 'fastfood.png', name: 'Fast Food', discount: 'upto 45% off' },
  ];

  return (
    <section className="categories" id="categories">
      <h1 className="heading">product <span>categories</span></h1>
      <div className="box-container">
        {categoriesData.map(({ img, name, discount }, idx) => (
          <div className="box" key={idx}>
            <img src={`/src/assets/images/${img}`} alt={name} />
            <h3>{name}</h3>
            <p>{discount}</p>
            <a href="#" className="btn">shop now</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
