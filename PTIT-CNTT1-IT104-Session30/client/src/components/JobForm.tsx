import { useEffect, useState } from "react";
import AddJob from "./AddJob";
import DeleteJob from "./DeleteJob";
import ListJob from "./ListJob";
import JobProgress from "./JobProgress";
import EditJobModal from "./EditJobModal";

export type Job = {
  id: number;
  job: string;
  isComplete: boolean;
};

const JobForm = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState<"all" | "done" | "doing">("all");
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  const addJob = async (name: string) => {
    const newJob = { job: name, isComplete: false };
    const res = await fetch("http://localhost:3001/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    });
    const data = await res.json();
    setJobs([...jobs, data]);
  };

  const toggleComplete = async (id: number, current: boolean) => {
    const res = await fetch(`http://localhost:3001/jobs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isComplete: !current }),
    });
    const updated = await res.json();
    setJobs(jobs.map((j) => (j.id === id ? updated : j)));
  };

  const deleteJob = async (id: number) => {
    await fetch(`http://localhost:3001/jobs/${id}`, { method: "DELETE" });
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const deleteAll = async () => {
    for (let j of jobs) {
      await fetch(`http://localhost:3001/jobs/${j.id}`, { method: "DELETE" });
    }
    setJobs([]);
  };

  const deleteFinished = async () => {
    const finished = jobs.filter((j) => j.isComplete);
    for (let j of finished) {
      await fetch(`http://localhost:3001/jobs/${j.id}`, { method: "DELETE" });
    }
    setJobs(jobs.filter((j) => !j.isComplete));
  };

  const editJob = async (id: number, newName: string) => {
    const res = await fetch(`http://localhost:3001/jobs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ job: newName }),
    });
    const updated = await res.json();
    setJobs(jobs.map((j) => (j.id === id ? updated : j)));
  };

  const filteredJobs = jobs.filter((j) => {
    if (filter === "done") return j.isComplete;
    if (filter === "doing") return !j.isComplete;
    return true;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "#efefef", width: "400px" }}>
      <h2>Quản lý công việc</h2>
      <AddJob onAdd={addJob} />
      <JobProgress setFilter={setFilter} filter={filter} />
      <ListJob
        jobs={filteredJobs}
        onToggle={toggleComplete}
        onDelete={deleteJob}
        onEdit={(job) => setEditingJob(job)}
      />
      <DeleteJob onDeleteAll={deleteAll} onDeleteFinished={deleteFinished} />

      <EditJobModal
        job={editingJob}
        onClose={() => setEditingJob(null)}
        onSave={editJob}
      />
    </div>
  );
};

export default JobForm;
