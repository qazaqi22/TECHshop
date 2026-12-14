import "../styles/CatalogFilters.css";
import { useSearchParams } from "react-router-dom";
import type { Laptop } from "../types/Laptop";
import { FILTER_PARAMS, PRICE_RANGES, brandOptions, hasActiveFilters, readCatalogFilters, sortLabel } from "../data/catalogFilters";

interface CatalogFiltersProps {
  products: Laptop[];
  sortValues: string[];
  sectionName: string;
}

export default function CatalogFilters({ products, sortValues, sectionName }: CatalogFiltersProps) {
  const [params, setParams] = useSearchParams();
  const filters = readCatalogFilters(params);
  const brands = brandOptions(products);

  const updateParam = (name: string, value: string, replace = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace });
  };

  const clearFilters = () => {
    const next = new URLSearchParams(params);
    FILTER_PARAMS.forEach((name) => next.delete(name));
    setParams(next);
  };

  return <div className="catalog-filters" aria-label={`${sectionName} filters`} role="group">
    <label className="catalog-filter catalog-filter-search">
      <span>SEARCH THIS SECTION</span>
      <input type="search" value={filters.query} onChange={(e) => updateParam("q", e.target.value, true)} placeholder="Product, brand or type..." />
    </label>
    <label className="catalog-filter">
      <span>BRAND</span>
      <select value={filters.brand} onChange={(e) => updateParam("brand", e.target.value)}>
        <option value="">All brands</option>
        {brands.map((brand) => <option key={brand.slug} value={brand.slug}>{brand.name} ({brand.count})</option>)}
      </select>
    </label>
    <label className="catalog-filter">
      <span>PRICE</span>
      <select value={filters.price} onChange={(e) => updateParam("price", e.target.value)}>
        <option value="">Any price</option>
        {PRICE_RANGES.map((range) => <option key={range.slug} value={range.slug}>{range.label}</option>)}
      </select>
    </label>
    <label className="catalog-filter">
      <span>SORT BY</span>
      <select value={sortValues.includes(filters.sort) ? filters.sort : sortValues[0]} onChange={(e) => updateParam("sort", e.target.value === sortValues[0] ? "" : e.target.value)}>
        {sortValues.map((value) => <option key={value} value={value}>{sortLabel(value)}</option>)}
      </select>
    </label>
    {hasActiveFilters(filters) && <button type="button" className="button button-small button-outline catalog-filters-clear" onClick={clearFilters}>Clear filters</button>}
  </div>;
}
