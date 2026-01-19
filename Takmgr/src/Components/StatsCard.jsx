import style from "../Styles/StatsCard.module.css";

function StatsCard({ title, value, color }) {
  return (
    <div className={`${style.card} ${style[color]}`}>
      <span>{title}</span>
      <h2>{value}</h2>
    </div>
  );
}

export default StatsCard;
