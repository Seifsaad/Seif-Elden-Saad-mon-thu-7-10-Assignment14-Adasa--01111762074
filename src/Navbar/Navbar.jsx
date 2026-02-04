import React from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark-90 ">
      <div className="container ">
        <a className="navbar-brand text-white" href="#">
          <h3 className="logo mb-0">عدسة</h3>
          <p className="mb-0 fs-6">عالم التصوير الفوتوغرافي</p>
        </a>
        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/home">
                الرئيسية
              </NavLink>
            </li>
            <li className="nav-item ">
              <NavLink className="nav-link text-white" to="/Community">
                المدونة
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/About">
                من نحن
              </NavLink>
            </li>
          </ul>
            <button className="btn text-white rounded-5" type="submit">
             <Link className="text-white text-decoration-none" to="/Community"> ابدا القراءة</Link>
            </button>
        </div>
      </div>
    </nav>

  );
}