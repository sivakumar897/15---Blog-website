const blogContainer = document.getElementById("blogContainer");

posts.forEach(post => {
  blogContainer.innerHTML += `
    <div class="blog-card">
      <img src="${post.image}">
      <div class="blog-content">
        <span class="category">${post.category}</span>
        <h3>${post.title}</h3>
        <p class="meta">By ${post.author} | ${post.date}</p>
        <p>${post.shortContent}</p>
        <a href="blog.html?id=${post.id}" class="read-btn">Read More</a>
      </div>
    </div>
  `;
});
