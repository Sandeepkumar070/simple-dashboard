import React, { useState, useEffect } from "react";
import "./Reports.css"; // Import CSS file

// Dummy data
const dummyData = [
  { id: 1, datetime: "2025-10-01 10:00", status: "OK", productNo: "P001", machine: "M1", line: "L1" },
  { id: 2, datetime: "2025-10-02 12:30", status: "NG", productNo: "P002", machine: "M2", line: "L2" },
  { id: 3, datetime: "2025-10-03 09:15", status: "OK", productNo: "P003", machine: "M1", line: "L1" },
  { id: 4, datetime: "2025-10-04 14:45", status: "NG", productNo: "P004", machine: "M3", line: "L3" },
  { id: 5, datetime: "2025-10-05 11:20", status: "OK", productNo: "P005", machine: "M2", line: "L2" },
];

const Reports = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filteredData, setFilteredData] = useState(dummyData); // Show all data by default

  // Filter data when Show Data is clicked
  const handleShowData = () => {
    if (!startDate || !endDate) {
      alert("Please select both dates");
      return;
    }

    const filtered = dummyData.filter(item => {
      const itemDate = new Date(item.datetime);
      return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
    });

    setFilteredData(filtered);
  };

  // Export filtered data to CSV
  const handleExportCSV = () => {
    if (filteredData.length === 0) {
      alert("No data to export");
      return;
    }

    const csvRows = [
      ["Product ID", "Date Time", "Product Status", "Product No", "Machine Name", "Line No"],
      ...filteredData.map(item => [
        item.id, item.datetime, item.status, item.productNo, item.machine, item.line
      ])
    ];

    const csvContent = csvRows.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", "report.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="reports-container">
      <h2>Reports</h2>

      <div className="controls">
        <input 
          type="date" 
          value={startDate} 
          onChange={(e) => setStartDate(e.target.value)} 
        />
        <input 
          type="date" 
          value={endDate} 
          onChange={(e) => setEndDate(e.target.value)} 
        />
        <button onClick={handleShowData}>Show Data</button>
        <button onClick={handleExportCSV}>Export CSV</button>
      </div>

      <table className="reports-table">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Date Time</th>
            <th>Product Status</th>
            <th>Product No</th>
            <th>Machine Name</th>
            <th>Line No</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.datetime}</td>
                <td>{item.status}</td>
                <td>{item.productNo}</td>
                <td>{item.machine}</td>
                <td>{item.line}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-data">No data to display</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;
