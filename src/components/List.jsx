import { useDispatch, useSelector } from "react-redux";
import Filter from "./Filter";
import { useState } from "react";

const List = () => {
  const { tasks } = useSelector((store) => store.tasks);
  const dispatch = useDispatch();

  const [filterTasks, setFilter] = useState([]);

  const filteredTasks = tasks.filter((item) => {
    if (filterTasks == "false") {
      return !item.completed;
    }
    if (filterTasks == "true") {
      return item.completed;
    }
    return item;
  });
  console.log(filteredTasks);
  console.log(filterTasks);

  const handleDelete = (id) => {
    dispatch({ type: "DELETE", payload: id });
  };
  const handleCompleted = (id) => {
    dispatch({ type: "COMPLETED", payload: id });
  };
  return (
    <div>
      <Filter setFilter={setFilter} />
      {filteredTasks.length == 0 ? (
        "Нет задач"
      ) : (
        <ul>
          {filteredTasks.map((item) => (
            <li key={item.id}>
              {item.title} - {item.completed ? "выполнена" : "не выполнена"}
              <button onClick={() => handleDelete(item.id)}>Удалить</button>
              <button onClick={() => handleCompleted(item.id)}>
                Переключить статус
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default List;
