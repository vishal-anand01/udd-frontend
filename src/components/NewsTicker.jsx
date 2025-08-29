import { useState, useEffect } from "react";

function NewsTicker() {
  const newsItems = [
    {
      title: "New website, new possibilities—Explore!",
      link: "https://example.com/announcement"
    },
    {
      title: "Advertisement of State NAMASTE Coordinator",
      link: "https://example.com/namaste"
    },
    {
      title: "Urban Development Scheme Applications Now Open for 2024",
      link: "https://example.com/urban-scheme"
    },
    {
      title: "New Smart City Project Launched in Dehradun",
      link: "https://example.com/smart-city"
    },
    {
      title: "PMAY Housing Registration Portal Updated",
      link: "https://example.com/pmay-update"
    },
    {
      title: "Infrastructure Development Guidelines Released",
      link: "https://example.com/infrastructure"
    },
    {
      title: "Workshop on GIS-Based Property Mapping and Survey",
      link: "https://example.com/gis-workshop"
    },
    {
      title: "City Livelihood Center for self-employment of women",
      link: "https://example.com/livelihood-center"
    }
  ];

  return (
    <div className="news-ticker-container">
      <div className="container-fluid">
        <div className="news-ticker">
          <span className="news-label">LATEST NEWS</span>
          <div className="news-content">
            <div className="news-scroll">
              {newsItems.map((news, index) => (
                <a
                  key={index}
                  href={news.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-item clickable"
                >
                  {news.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsTicker;
