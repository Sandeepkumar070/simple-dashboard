import React, { useState } from "react";
import "./Users.css";

const Users = () => {
  // Sample tickets data
  const [tickets, setTickets] = useState([
    {
      id: "TCK-001",
      lossType: "Power Loss",
      department: "Production",
      initiateTime: "2025-10-06 08:30",
      lossTime: "15 min",
      status: "Open",
    },
    {
      id: "TCK-002",
      lossType: "Material Shortage",
      department: "Warehouse",
      initiateTime: "2025-10-06 09:00",
      lossTime: "30 min",
      status: "Open",
    },
    {
      id: "TCK-003",
      lossType: "Machine Breakdown",
      department: "Maintenance",
      initiateTime: "2025-10-06 10:15",
      lossTime: "45 min",
      status: "Closed",
    },
    {
      id: "TCK-004",
      lossType: "Power Loss",
      department: "Production",
      initiateTime: "2025-10-06 11:00",
      lossTime: "10 min",
      status: "Open",
    },
    {
      id: "TCK-005",
      lossType: "Material Shortage",
      department: "Warehouse",
      initiateTime: "2025-10-06 12:00",
      lossTime: "20 min",
      status: "Open",
    },
  ]);

  const closeTicket = (id) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status: "Closed" } : ticket
      )
    );
  };

  // Compute card stats
  const totalOpen = tickets.filter((t) => t.status === "Open").length;
  const productionOpen = tickets.filter(
    (t) => t.status === "Open" && t.department === "Production"
  ).length;
  const warehouseOpen = tickets.filter(
    (t) => t.status === "Open" && t.department === "Warehouse"
  ).length;
  const maintenanceOpen = tickets.filter(
    (t) => t.status === "Open" && t.department === "Maintenance"
  ).length;
  const powerLossOpen = tickets.filter(
    (t) => t.status === "Open" && t.lossType === "Power Loss"
  ).length;

  const cards = [
    { title: "Total Open Tickets", value: totalOpen, color: "blue" },
    { title: "Production Dept", value: productionOpen, color: "green" },
    { title: "Warehouse Dept", value: warehouseOpen, color: "orange" },
    { title: "Maintenance Dept", value: maintenanceOpen, color: "purple" },
    { title: "Power Loss Tickets", value: powerLossOpen, color: "red" },
  ];

  return (
    <div className="users-container">
    

      {/* Top Cards */}
      <div className="card-grid">
        {cards.map((card, index) => (
          <div key={index} className={`modern-card ${card.color}`}>
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="tickets-table">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Loss Type</th>
              <th>Department</th>
              <th>Ticket Initiate Time</th>
              <th>Loss Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.lossType}</td>
                <td>{ticket.department}</td>
                <td>{ticket.initiateTime}</td>
                <td>{ticket.lossTime}</td>
                <td>{ticket.status}</td>
                <td>
                  {ticket.status === "Open" && (
                    <button
                      className="close-btn"
                      onClick={() => closeTicket(ticket.id)}
                    >
                      Close Ticket
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
