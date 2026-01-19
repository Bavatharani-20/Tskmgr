import { useState } from "react";
import style from "../Styles/Sidebar.module.css";

function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div className={style.sidebar}>
      <h2 className={style.logo}>Takmgr</h2>

      <div
        className={style.dashboard}
        onClick={() => setOpen(!open)}
      >
        Dashboard
      </div>

      {open && (
        <ul className={style.menu}>
          <li>All Tasks </li>
          <li>In Progress</li>
          <li>Completed</li>
        </ul>
      )}

      <button className={style.createBtn}>Create Task</button>
    </div>
  );
}

export default Sidebar;
