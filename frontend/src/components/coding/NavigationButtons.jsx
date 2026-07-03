import React from "react";
import { Link } from "react-router-dom";

export default function NavigationButtons({
  id,
  totalQuestions,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "30px",
      }}
    >
      {id > 1 ? (
        <Link
          to={`/coding/${id - 1}`}
          style={{
            color: "#22c55e",
            textDecoration: "none",
          }}
        >
          ⬅ Previous
        </Link>
      ) : (
        <div />
      )}

      {id < totalQuestions ? (
        <Link
          to={`/coding/${id + 1}`}
          style={{
            color: "#22c55e",
            textDecoration: "none",
          }}
        >
          Next ➜
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}