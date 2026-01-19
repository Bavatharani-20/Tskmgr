import style from "../Styles/TaskCard.module.css";

function TaskCard({ title, status }) {
  return (
    <div className={style.card}>
      <h3>{title}</h3>
      <div className={style.status}>{status}</div>
    </div>
  );
}

export default TaskCard;
