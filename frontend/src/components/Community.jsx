import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CommunityForum = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: '',
    author: 'CurrentUser', // Replace with actual user from authentication
  });

  const [newComment, setNewComment] = useState({});

  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    setCategories([
      { id: 1, name: 'Interview Tips' },
      { id: 2, name: 'Resume Building' },
      { id: 3, name: 'Technical Skills' },
      { id: 4, name: 'Career Advice' },
      { id: 5, name: 'Work-Life Balance' },
      { id: 6, name: 'Company Culture' },
      { id: 7, name: 'Networking' },
      { id: 8, name: 'Project Showcase' },
    ]);
  }, []);

  // Fetch posts from the backend
  useEffect(() => {
    axios.get('http://localhost:5005/posts')
      .then(response => {
        setPosts(response.data);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
      });
  }, []);

  const handleLogout = () => {
    alert('Logged out successfully!');
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5005/posts', newPost)
      .then(response => {
        setPosts([response.data, ...posts]);
        setShowNewPostForm(false);
        setNewPost({ title: '', content: '', category: '', author: 'CurrentUser' });
      })
      .catch(error => {
        console.error('Error submitting post:', error);
      });
  };

  const handleLikePost = (id) => {
    axios.put(`http://localhost:5005/posts/like/${id}`)
      .then(() => {
        setPosts(posts.map(post => 
          post.id === id ? { ...post, likes: post.likes + 1 } : post
        ));
      })
      .catch(error => {
        console.error('Error liking post:', error);
      });
  };

  const handleAddComment = (id, comment) => {
    const commentData = {
      postId: id,
      comment: comment,
      author: 'CurrentUser', // Replace with actual logged-in user
    };

    axios.put(`http://localhost:5005/posts/comment/${id}`, commentData)
      .then(() => {
        setPosts(posts.map(post => 
          post.id === id ? { ...post, comments: [...post.comments, commentData] } : post
        ));
        setNewComment({ ...newComment, [id]: '' }); // Clear the comment input after submission
      })
      .catch(error => {
        console.error('Error adding comment:', error);
      });
  };

  const handleChangeComment = (e, postId) => {
    setNewComment({
      ...newComment,
      [postId]: e.target.value,
    });
  };

  const filteredPosts = posts.filter(post => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-500 text-white fixed top-0 w-full z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Community Forum</h1>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate("/announcements")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Announcement Center
              </button>
              <button
                onClick={() => navigate("/downloadableResources")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Downloadable Resources
              </button>
              <button
                onClick={() => navigate("/community-forum")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Community Forum
              </button>
              <button
                onClick={() => navigate("/intern-details")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Intern Details Wall
              </button>
              <button
                onClick={() => navigate("/login")}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"

              >
            Log Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex pt-16">
        {/* Sidebar */}
              <div className="w-64 bg-blue-600 text-white fixed h-full overflow-y-auto border-r-2 border-black">
        <div className="p-6">
          <button
            onClick={() => setShowNewPostForm(true)}
            className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition duration-300 mb-6"
          >
            Create New Post
          </button>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Categories</h2>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2 bg-white text-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Search</h2>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search posts..."
              className="w-full p-2 bg-white text-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>


        {/* Content Area */}
        <div className="flex-1 ml-64 p-6">
          {showNewPostForm ? (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Create New Post</h2>
              <form onSubmit={handleSubmitPost}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Category
                  </label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Content
                  </label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    className="w-full p-2 border rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowNewPostForm(false)}
                    className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
                  >
                    Post
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">{post.title}</h3>
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
                      {post.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{post.content}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>By {post.author}</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      
                    </div>
                  </div>

                  {/* Add comment input */}
                  <div className="mt-4">
                    <textarea
                      placeholder="Add a comment"
                      value={newComment[post.id] || ''}
                      onChange={(e) => handleChangeComment(e, post.id)}
                      className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityForum;
