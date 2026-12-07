import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/category/all?search=${encodeURIComponent(query)}`);
  };
  return <form className="search-form" onSubmit={submit}>
    <label htmlFor="site-search">SEARCH PRODUCTS</label>
    <input id="site-search" value={query} onChange={(e) => setQuery(e.target.value)}
      placeholder="Search ultra-gear, RTX GPUs, mechanical switches, OLED rigs..." />
  </form>;
}