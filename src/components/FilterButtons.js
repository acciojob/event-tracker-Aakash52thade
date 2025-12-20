import React from "react";

const FilterButtons = ({ filter, setFilter }) => (
  <div style={{ marginBottom: 20 }}>
    {["all", "past", "upcoming"].map((v) => (
      <button
        key={v}
        className="btn"
        onClick={() => setFilter(v)}
        style={{
          marginRight: 10,
          padding: "10px 20px",
          backgroundColor: filter === v ? "#007bff" : "#6c757d",
          color: "white",
          border: "none",
          borderRadius: 5,
        }}
      >
        {v.toUpperCase()}
      </button>
    ))}
  </div>
);

export default FilterButtons;
