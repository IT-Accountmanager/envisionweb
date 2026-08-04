


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EngineeringServices = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [hoverCategory, setHoverCategory] = useState(null);
  const navigate = useNavigate();

  const categories = {
    it: {
      title: "IT Engineer",
      subcategories: [
        { name: "AI /ML Model development", path: "aimlmodel" },
        { name: "NLP Solutions", path: "nlp" },
        { name: "data engineering and analytics ", path: "dataengineering" },
        { name: "Web Development", path: "webdev" },
        { name: "Mobile Automation Solutions", path: "mobile-automation" },
        { name: "ERP Platform Solutions", path: "erp" },
        { name: "Custom AI Solutions", path: "customai" },
      ],
      image:
        "https://via.placeholder.com/400x300/3498db/ffffff?text=IT+Engineering",
    },
    mech: {
      title: "Mech Engineer",
      subcategories: [
        { name: "Engineering Design Solutions", path: "engneeringdesignsolution" },
        { name: "Industrial Automation", path: "industrialautomate" },
        { name: "Digital Factory", path: "digitalfactory" },
      ],
      image:
        "https://via.placeholder.com/400x300/e74c3c/ffffff?text=Mech+Engineering",
    },
    digital: {
      title: "Digital Marketing",
      subcategories: [
        { name: "Digital Marketing Solution", path: "dmspage" },
        { name: "Graphics Design Solution", path: "gdspage" },
        { name: "Multimedia Solutions", path: "multimedia" },
      ],
      image:
        "https://via.placeholder.com/400x300/2ecc71/ffffff?text=Digital+Marketing",
    },
  };

  const styles = {
    container: {
      display: "flex",
      width: "800px",
      height: "450px",
      margin: "20px auto",
      background: "white",
      boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px",
      overflow: "hidden",
    },
    mainCategories: {
      width: "30%",
      background: "#2c3e50",
      color: "white",
      padding: "30px 0",
      height: "100%",
      overflowY: "auto",
    },
    mainCategory: {
      padding: "15px 30px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      fontSize: "18px",
      fontWeight: "bold",
      borderLeft: "4px solid transparent",
    },
    mainCategoryActive: {
      background: "#34495e",
      borderLeft: "4px solid #3498db",
    },
    mainCategoryHover: {
      background: "#34495e",
      borderLeft: "4px solid #3498db",
    },
    contentArea: {
      display: "flex",
      width: "70%",
      height: "100%",
    },
    subcategories: {
      width: "50%",
      padding: "30px",
      background: "#ecf0f1",
      height: "100%",
      overflowY: "auto",
    },
    subcategory: {
      padding: "12px 0",
      cursor: "pointer",
      transition: "all 0.2s ease",
      fontSize: "16px",
      color: "#2c3e50",
      borderBottom: "1px solid #ddd",
    },
    imagePreview: {
      width: "50%",
      background: "#f9f9f9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      height: "100%",
    },
    image: {
      maxWidth: "100%",
      maxHeight: "100%",
      objectFit: "contain",
      borderRadius: "4px",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
    },
    defaultMessage: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      textAlign: "center",
      color: "#7f8c8d",
      fontSize: "18px",
    },
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleSubcategoryClick = (path) => {
    setActiveSubcategory(path);
    if (!activeCategory && !hoverCategory) return;

    const currentCategory = activeCategory || hoverCategory;
    navigate(`${path}`, {
      state: {
        categoryData: categories[currentCategory],
        subcategory: path,
      },
    });
  };

  const displayCategory = activeCategory || hoverCategory;

  return (
    <div style={styles.container}>
      <div style={styles.mainCategories}>
        {Object.keys(categories).map((key) => (
          <div
            key={key}
            style={{
              ...styles.mainCategory,
              ...(activeCategory === key ? styles.mainCategoryActive : {}),
              ...(hoverCategory === key ? styles.mainCategoryHover : {}),
            }}
            onClick={() => handleCategoryClick(key)}
            onMouseEnter={() => setHoverCategory(key)}
            onMouseLeave={() => setHoverCategory(null)}
          >
            {categories[key].title}
          </div>
        ))}
      </div>

      <div style={styles.contentArea}>
        {!displayCategory ? (
          <div style={styles.defaultMessage}>
            <p>Hover over a category to view subcategories</p>
          </div>
        ) : (
          <>
            <div style={styles.subcategories}>
              {categories[displayCategory].subcategories.map((subcat) => (
                <div
                  key={subcat.path}
                  style={{
                    ...styles.subcategory,
                    ...(activeSubcategory === subcat.path
                      ? { fontWeight: "bold", color: "#3498db" }
                      : {}),
                  }}
                  onClick={() => handleSubcategoryClick(subcat.path)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#3498db";
                    e.currentTarget.style.paddingLeft = "10px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#2c3e50";
                    e.currentTarget.style.paddingLeft = "0";
                  }}
                >
                  {subcat.name}
                </div>
              ))}
            </div>
            <div style={styles.imagePreview}>
              <img
                src={categories[displayCategory].image}
                alt={categories[displayCategory].title}
                style={styles.image}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EngineeringServices;