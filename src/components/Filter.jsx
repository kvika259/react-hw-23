const Filter = ({ setFilter }) => {
  return (
    <div>
      <button onClick={() => setFilter("all")}>Все</button>
      <button onClick={() => setFilter("false")}>Активные</button>
      <button onClick={() => setFilter("true")}>Выполненные</button>
    </div>
  );
};

export default Filter;
