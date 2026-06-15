let posts = [];
let nextId = 1;

function getAllPosts() {
  return [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getPostById(id) {
  return posts.find((post) => post.id === id);
}

function createPost({ author, title, content }) {
  const post = {
    id: nextId++,
    author: author.trim(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date(),
    updatedAt: null,
  };
  posts.push(post);
  return post;
}

function updatePost(id, { author, title, content }) {
  const post = getPostById(id);
  if (!post) return null;

  post.author = author.trim();
  post.title = title.trim();
  post.content = content.trim();
  post.updatedAt = new Date();
  return post;
}

function deletePost(id) {
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
