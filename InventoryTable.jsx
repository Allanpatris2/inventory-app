import React from "react";
import { formatCurrency } from "../utils";

export default function InventoryTable({ items, onEdit, onDelete }) {
  return (
    <table className="inventory-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.length > 0 ? (
          items.map((item, index) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{formatCurrency(item.price)}</td>
              <td>{formatCurrency((Number(item.qty) || 0) * (Number(item.price) || 0))}</td>
              <td>
                <button className="btn edit" onClick={() => onEdit(index)}>Edit</button>
                <button className="btn delete" onClick={() => onDelete(index)}>Delete</button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>No items found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}


