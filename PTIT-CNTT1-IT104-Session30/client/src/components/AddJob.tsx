import { useState } from "react";

const AddJob = ({ onAdd }: { onAdd: (name: string) => void }) => {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim() === "") return;
    onAdd(value); 
    setValue("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        width: "350px",
        height: "90px",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "5px",
      }}
    >
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: "310px",
          height: "25px",
          marginBottom: "10px",
          borderRadius: "5px",
          border: "1px solid black",
        }}
      />
      <button
        onClick={handleAdd}
        style={{
          width: "320px",
          height: "30px",
          backgroundColor: "blue",
          color: "white",
          border: "0",
          borderRadius: "5px",
        }}
      >
        Thêm công việc
      </button>
    </div>
  );
};

export default AddJob;
