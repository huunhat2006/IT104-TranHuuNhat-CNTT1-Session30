const DeleteJob = ({
  onDeleteAll,
  onDeleteFinished,
}: {
  onDeleteAll: () => void;
  onDeleteFinished: () => void;
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        width: "350px",
        marginTop: "15px",
        marginBottom: "20px",
      }}
    >
      <button
        onClick={onDeleteFinished}
        style={{
          height: "30px",
          backgroundColor: "red",
          color: "white",
          border: "0",
          borderRadius: "5px",
        }}
      >
        Xóa công việc hoàn thành
      </button>
      <button
        onClick={onDeleteAll}
        style={{
          height: "30px",
          backgroundColor: "red",
          color: "white",
          border: "0",
          borderRadius: "5px",
        }}
      >
        Xóa tất cả công việc
      </button>
    </div>
  );
};

export default DeleteJob;
