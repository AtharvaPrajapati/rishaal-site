"use client";
import { useState } from "react";
import Brand from "./Brand";
import { links } from "../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="mast">
      <div className="shell bar">
        <Brand />
        <button
          className="toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav
          id="main-nav"
          className={open ? "navlinks open" : "navlinks"}
          aria-label="Main navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              e.currentTarget.previousElementSibling.focus();
            }
          }}
        >
          {[...links, ["Trade enquiry", "/#enquiry"]].map(([label, url]) => (
            <a key={label} href={url} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
