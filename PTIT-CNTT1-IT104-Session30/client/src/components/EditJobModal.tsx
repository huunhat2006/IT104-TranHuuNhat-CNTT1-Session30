import React, { useState, useEffect } from "react";
import type { Job } from "./JobForm";

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999,
};

const contentStyle: React.CSSProperties = {
  background: "white",
  padding: "20px",
  width: "350px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column",
};

const inputStyle: React.CSSProperties = {
  padding: "8px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const actionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  marginTop: "15px",
  gap: "10px",
};

const cancelBtn: React.CSSProperties = {
  background: "#aaa",
  color: "white",
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const saveBtn: React.CSSProperties = {
  background: "blue",
  color: "white",
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const EditJobModal = ({
  job,
  onClose,
  onSave,
}: {
  job: Job | null;
  onClose: () => void;
  onSave: (id: number, newName: string) => void;
}) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (job) setValue(job.job);
  }, [job]);

  if (!job) return null;

  const handleSave = () => {
    if (value.trim() === "") return;
    onSave(job.id, value);
    onClose();
  };

  return (
    <div style={overlayStyle}>
      <div style={contentStyle}>
        <h3>Sửa công việc</h3>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={inputStyle}
        />
        <div style={actionsStyle}>
          <button style={cancelBtn} onClick={onClose}>
            Hủy
          </button>
          <button style={saveBtn} onClick={handleSave}>
            Cập nhật
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditJobModal;
