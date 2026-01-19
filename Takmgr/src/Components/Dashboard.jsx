import StatsCard from "./StatsCard";
import TaskCard from "./TaskCard";
import style from "../Styles/Dash.module.css";

function Dashboard() {
  return (
    <div className={style.dashboard}>
      <h1>Welcome back!</h1>
      <p className={style.sub}>Here’s your task overview for today</p>

      <div className={style.stats}>
        <StatsCard title="All Tasks" value="24" color="purple" />
        <StatsCard title="In Progress" value="8" color="orange" />
        <StatsCard title="Completed" value="12" color="green" />
      </div>

      <h2 className={style.section}>All Tasks</h2>

      <TaskCard title="Design landing page" status="In Progress" />
      <TaskCard title="Fix bugs in app" status="Completed" />
    </div>
  );
}

export default Dashboard;
