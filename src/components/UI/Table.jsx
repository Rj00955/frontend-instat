import React from "react";

export function Table({ children, className = "" }) {
  return (
    <table className={`min-w-full text-left border border-gray-200 ${className}`}>
      {children}
    </table>
  );
}

export function TableHeader({ children }) {
  return <thead className="bg-gray-100">{children}</thead>;
}

export function TableHead({ children }) {
  return (
    <th className="px-4 py-2 font-semibold text-gray-700 border-b border-gray-200">
      {children}
    </th>
  );
}

export function TableBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }) {
  return <tr className="hover:bg-gray-50">{children}</tr>;
}

export function TableCell({ children }) {
  return <td className="px-4 py-2 border-b border-gray-100">{children}</td>;
}
