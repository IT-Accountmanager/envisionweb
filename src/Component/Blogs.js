 
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const navigate = useNavigate();

  // Blog Data with separate paths
  const blogData = [
    {
      id: 1,
      title: "Beyond the Benchmarks: Unlocking Consistent Performance and Value from Generative AI Applications.",
      category: "Web Applications",
      description: "While benchmarks showcase raw performance, real-world value from Generative AI depends on consistency, scalability, and business alignment. This article explores how organizations can move beyond standard evaluations to build reliable AI systems that deliver measurable outcomes in everyday applications.",
      image: "/image/modren-react.webp",
      path: "/reactblog",
    },
    {
      id: 3,
      title: "Progressive Web Apps (PWA) Future",
      category: "Web Applications",
      description: "PWAs combine web and mobile capabilities to deliver seamless user experiences across platforms.",
      image: "/image/Progressive-Web-Apps.jpg",
      path: "/blogpwa",
    },
    {
      id: 4,
      title: "Automation in Business Processes",
      category: "Automation",
      description: "RPA and AI-driven automation improve efficiency, reduce costs, and eliminate repetitive tasks.",
      image: "/image/Artificial-Intelligence-in-Industrial-Automation-2.jpg",
      path: "/blogautomation",
    },
    {
      id: 5,
      title: "Intelligent Industrial Automation",
      category: "Automation",
      description: "How smart automation reshapes manufacturing and logistics industries with IoT and robotics.",
      image: "/image/1686751866426.jpg",
      path: "/blogintel",
    },
    {
      id: 6,
      title: "The Future of Cloud Computing",
      category: "Cloud",
      description: "Cloud computing is transforming businesses with scalability, flexibility, and AI-powered services.",
      image: "/image/What-is-Cloud-Computing.webp",
      path: "/blogcloud",
    },
    {
      id: 7,
      title: "Securing Applications on Cloud",
      category: "Cloud",
      description: "Learn best practices for cloud security, data protection, and compliance in modern enterprises.",
      image: "/image/businessman-hand-showing.jpg",
      path: "/blogwebsecure",
    },
    {
      id: 9,
      title: "AI in Digital Marketing",
      category: "Digital Marketing",
      description: "Explore how AI and analytics are transforming digital marketing campaigns for personalization.",
      image: "/image/AI.png",
      path: "/blogdigital",
    },
  ];

  const [blogs, setBlogs] = useState(blogData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Filter blogs
  useEffect(() => {
    let filtered = blogData.filter((blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase())
    );
    if (filter !== "All") {
      filtered = filtered.filter((blog) => blog.category === filter);
    }
    setBlogs(filtered);
  }, [search, filter]);

  return (
    <div className="blogs-container">
      <div className="blogs-header">
        <h2 className="page-title"><span style={{ color: '#025261' }}>All </span> <span style={{ color: 'gold' }}>Blogs</span></h2>

        <div className="controls-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18">
              <path fill="currentColor" d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </div>
          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Web Applications">Web Applications</option>
            <option value="Automation">Automation</option>
            <option value="Cloud">Cloud</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>
        </div>
      </div>
      
      <div className="blogs-grid">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="blog-card"
            onClick={() => navigate(blog.path)}
          >
            <div className="blog-image-container">
              <img src={blog.image} alt={blog.title} className="blog-image" />
              <div className="blog-category">{blog.category}</div>
            </div>
            <div className="blog-content">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-desc">{blog.description}</p>
              {/* <div className="blog-read-more">Read More</div> */}
            </div>
          </div>
        ))}
      </div>
      
      {blogs.length === 0 && (
        <div className="no-results">
          <h3>No blogs found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
      
      <style jsx>{`
        .blogs-container {
          padding: 40px 5%;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .blogs-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 15px; 
          
        }
        
        .page-title {
          font-size: 40px;
          font-weight: 700;
          color: #2d3748;
          margin: 0;
          color:white;
          letter-spacing:0px;
        }
        
        .controls-container {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }
        
        .search-bar {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .search-bar input {
          padding: 10px 15px 10px 40px;
          width: 250px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          transition: all 0.3s;
          background: #f8fafc;
        }
        
        .search-bar input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
          background: white;
        }
        
        .search-icon {
          position: absolute;
          left: 12px;
          color: #a0aec0;
        }
        
        .filter-select {
          padding: 10px 15px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          font-size: 14px;
          background: #f8fafc;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .filter-select:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
          background: white;
        }
        
        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 25px;
        }
        
        .blog-card {
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        
        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        
        .blog-image-container {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
        }
        
        .blog-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        
        .blog-card:hover .blog-image {
          transform: scale(1.05);
        }
        
        .blog-category {
          position: absolute;
          top: 15px;
          left: 15px;
          background: rgba(102, 126, 234, 0.85);
          color: white;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .blog-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align:justify;
        }
        
        .blog-title {
          font-size: 18px;
          font-weight: 700;
          color: black;
          margin: 0 0 12px 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .blog-desc {
          font-size: 14px;
          color: black;
          line-height: 1.6;
          margin-bottom: 20px;
          flex-grow: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
           text-align:justify;
        }
        
        .blog-read-more {
          color: #667eea;
          font-weight: 600;
          font-size: 14px;
          margin-top: auto;
        }
        
        .no-results {
          text-align: center;
          padding: 60px 20px;
          color: #a0aec0;
        }
        
        .no-results h3 {
          font-size: 22px;
          margin-bottom: 10px;
          color: #4a5568;
        }
        
        @media (max-width: 768px) {
          .blogs-header {
            flex-direction: column;
            align-items: stretch;
          }
          
          .controls-container {
            justify-content: space-between;
          }
          
          .search-bar input {
            width: 100%;
          }
        }
        
        @media (max-width: 480px) {
          .blogs-container {
            padding: 20px 15px;
          }
          
          .controls-container {
            flex-direction: column;
            width: 100%;
          }
          
          .search-bar, .filter-select {
            width: 100%;
          }
          
          .blogs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Blogs;