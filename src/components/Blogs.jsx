function Blogs() {
  const blogPosts = [
    {
      img: 'fruitveg.png',
      user: 'user',
      date: '1st oct, 2021',
      title: 'fresh and organic vegitables and fruits',
      content: 'Organica Is Where Early Adopters And Innovation Sockers Find Lively, Imaginative Tech Before It Hits The Mainstream.'
    },
    // Repeat same or add more here
  ];

  return (
    <section className="blogs" id="blogs">
      <h1 className="heading">our <span>blogs</span></h1>
      <div className="box-container">
        {blogPosts.map(({ img, user, date, title, content }, idx) => (
          <div className="box" key={idx}>
            <img src={`/src/assets/images/${img}`} alt={title} />
            <div className="content">
              <div className="icons">
                <a href="#"><i className="fas fa-user"></i> by {user} </a>
                <a href="#"><i className="fas fa-calendar"></i> {date} </a>
              </div>
              <h3>{title}</h3>
              <p>{content}</p>
              <a href="#" className="btn">read more</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
