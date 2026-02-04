import React from "react";
import { Link } from "react-router-dom";
import data from "../../posts.json";
const { posts, categories, siteInfo } = data;

export default function Card({ posts, categories }) {
  console.log(posts);
  console.log(categories);

  return posts.length >= 3 ? (
    posts
      .map((post) => (
        <div className="card mb-3 px-0" key={post.id}>
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={post.image}
                className="img-fluid  rounded-start "
                alt={post.title}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <div className="d-flex align-items-center gap-2">
                  <p className="text-white py-2 bg-lightorange  border-1 border border-orange  w-25 d-flex justify-content-center rounded-pill ">
                    {post.category}
                  </p>
                  <p className="text-secondary ">
                    <i className="fa-regular fa-clock"></i> {post.readTime}
                  </p>
                </div>

                <h3 className="card-title">{post.title}</h3>
                <p className="card-text text-secondary">
                  {post.excerpt.slice(0, 100)}
                </p>
                <p className="card-text ">
                  <small className="text-white">{post.date}</small>
                </p>
                <div className="d-flex align-items-end justify-content-between mt-5">
                  <div className="d-flex gap-3 text-white">
                    <img
                      className="rounded-circle w-25"
                      src={post.author.avatar}
                      alt={post.author.name}
                    />
                    <div className="d-flex flex-column">
                      <p className="mb-0">{post.author.name}</p>
                      <p className="mb-0 fs-6 text-secondary">{post.date}</p>
                    </div>
                  </div>
                  <div className="text-lightorange cursor-pointer d-flex align-items-center gap-2">
                    {" "}
                    اقرا المقال<i className="fa-solid fa-arrow-left"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))
      .slice(0, 3)
  ) : (
    <div>no posts</div>
  );
}

export function Hcard({ posts, filter }) {
  console.log(filter);

  return (
    <>
      {filter.map((filter) => (
        <div key={filter.id} className="col-md-4">
          <div key={filter.id} className="card">
            <img
              src={filter.image}
              className="card-img-top"
              alt={filter.title}
            />
            <div className="card-body bg-dark text-white">
              <h5 className="card-title">{filter.title}</h5>
              <p className="card-text">{filter.excerpt}</p>
              <i className="rounded-circle fs-3 position-absolute start-0 bottom-0 ms-3 mb-3 text-lightorange bg-dark fa-solid fa-arrow-left"></i>
            </div>
          </div>
          {filter.length === 0 && <p>No cards found matching the filter</p>}
        </div>
      ))}
    </>
  );
}

export function PortfolioCard({ posts }) {
  return (
    <>
      {posts.map(
        (post) => (
          console.log(post),
          (
            <div className="col-md-4 ">
              <div className="card text-white border-0 shadow-lg p-4 mx-auto cardBackground">
                <div className="card-body text-center">
                  <div className="position-relative d-inline-block mb-4 ">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="rounded-circle border border-secondary border-4"
                    />
                    <span className="position-absolute bottom-0 end-0 badgeBorder translate-middle-x bg-lightorange rounded-circle d-flex align-items-center justify-content-center">
                      <i className="fa-solid fa-check text-white"></i>
                    </span>
                  </div>

                  <h3 className="fw-bold mb-1">{post.author.name}</h3>
                  <h6 className="mb-1 text-lightorange ">{post.author.role}</h6>
                  <p className="text-warning fw-semibold mb-4">
                    {post.author.title}
                  </p>
                  <div className="d-flex text-secondary justify-content-center gap-3">
                    <a className="btn border-0 p-3 d-flex align-items-center justify-content-center iconButton">
                      <i className={`fa-brands fa-linkedin-in fs-6`}></i>
                    </a>
                    <a className="btn border-0 p-3 d-flex align-items-center justify-content-center iconButton">
                      <i className={`fa-brands fa-github fs-6`}></i>
                    </a>
                    <a className="btn border-0 p-3 d-flex align-items-center justify-content-center iconButton">
                      <i className={`fa-brands fa-twitter fs-6`}></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        ),
      )}
    </>
  );
}
