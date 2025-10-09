import React, { useState } from "react";
import "./Users.css";

const Users = () => {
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

  // Popup state
  const [showPopup, setShowPopup] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [closeData, setCloseData] = useState({
    closeDateTime: "",
    remark: "",
  });

  // Card Stats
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

  // Handle popup open
  const openClosePopup = (ticket) => {
    setSelectedTicket(ticket);
    setShowPopup(true);
  };

  // Handle form field change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCloseData({ ...closeData, [name]: value });
  };

  // Handle closing ticket after popup submit
  const handleCloseTicket = () => {
    if (!closeData.closeDateTime || !closeData.remark) {
      alert("Please fill in Date/Time and Remark before closing the ticket!");
      return;
    }

    setTickets(
      tickets.map((t) =>
        t.id === selectedTicket.id
          ? {
              ...t,
              status: "Closed",
              closedAt: closeData.closeDateTime,
              remark: closeData.remark,
            }
          : t
      )
    );

    // Reset and close popup
    setCloseData({ closeDateTime: "", remark: "" });
    setShowPopup(false);
    setSelectedTicket(null);
  };

  return (
    <div className="users-container">
      {/* Cards Section */}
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
                      onClick={() => openClosePopup(ticket)}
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

      {/* === Popup Modal === */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Close Ticket - {selectedTicket.id}</h3>
            <p><strong>Department:</strong> {selectedTicket.department}</p>
            <p><strong>Loss Type:</strong> {selectedTicket.lossType}</p>

            <div className="popup-form">
              <label>Close Date & Time:</label>
              <input
                type="datetime-local"
                name="closeDateTime"
                value={closeData.closeDateTime}
                onChange={handleInputChange}
              />

              <label>Remark:</label>
              <textarea
                name="remark"
                rows="3"
                placeholder="Enter remark..."
                value={closeData.remark}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <div className="popup-buttons">
              <button className="confirm-btn" onClick={handleCloseTicket}>
                Confirm Close
              </button>
              <button className="cancel-btn" onClick={() => setShowPopup(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
