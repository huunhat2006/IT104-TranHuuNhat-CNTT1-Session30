import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Job } from "./JobForm";

const ListJob = ({
  jobs,
  onToggle,
  onDelete,
  onEdit,
}: {
  jobs: Job[];
  onToggle: (id: number, current: boolean) => void;
  onDelete: (id: number) => void;
  onEdit: (job: Job) => void;
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "350px",
        gap: "10px",
        marginTop: "15px",
      }}
    >
      {jobs.map((j) => (
        <div
          key={j.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "white",
            padding: "5px",
          }}
        >
          <input
            type="checkbox"
            checked={j.isComplete}
            onChange={() => onToggle(j.id, j.isComplete)}
          />
          <p
            style={{
              textDecoration: j.isComplete ? "line-through" : "none",
              flex: 1,
              marginLeft: "10px",
            }}
          >
            {j.job}
          </p>
          <div>
            <button
              style={{
                backgroundColor: "white",
                color: "#fab904ff",
                border: "0",
              }}
              onClick={() => onEdit(j)}
            >
              <EditOutlined />
            </button>
            <button
              style={{
                marginLeft: "10px",
                backgroundColor: "white",
                color: "red",
                border: "0",
              }}
              onClick={() => onDelete(j.id)}
            >
              <DeleteOutlined />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListJob;
