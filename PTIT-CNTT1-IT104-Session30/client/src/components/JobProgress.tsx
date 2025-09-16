const JobProgress = ({
  filter,
  setFilter,
}: {
  filter: "all" | "done" | "doing";
  setFilter: (f: "all" | "done" | "doing") => void;
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        backgroundColor: "white",
        width: "350px",
        height: "70px",
        alignItems: "center",
        justifyContent: "space-evenly",
        borderRadius: "5px",
        marginTop: "15px",
      }}
    >
      <button
        style={{
          height: "30px",
          backgroundColor: filter === "all" ? "blue" : "white",
          color: filter === "all" ? "white" : "black",
          border: filter === "all" ? "0" : "1px solid black",
          borderRadius: "5px",
        }}
        onClick={() => setFilter("all")}
      >
        Tất cả
      </button>

      <button
        style={{
          height: "30px",
          backgroundColor: filter === "done" ? "blue" : "white",
          color: filter === "done" ? "white" : "black",
          border: filter === "done" ? "0" : "1px solid black",
          borderRadius: "5px",
        }}
        onClick={() => setFilter("done")}
      >
        Hoàn thành
      </button>

      <button
        style={{
          height: "30px",
          backgroundColor: filter === "doing" ? "blue" : "white",
          color: filter === "doing" ? "white" : "black",
          border: filter === "doing" ? "0" : "1px solid black",
          borderRadius: "5px",
        }}
        onClick={() => setFilter("doing")}
      >
        Đang thực hiện
      </button>
    </div>
  );
};

export default JobProgress;
