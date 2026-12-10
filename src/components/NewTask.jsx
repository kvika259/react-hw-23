import { useState } from "react";
import { useDispatch } from "react-redux";

const NewTask = () => {
  const [title, setTitle] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch({
      type: "ADD",
      payload: { title: title, id: crypto.randomUUID(), completed: false },
    });
  };
  return (
    <>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}> Добавить</button>
    </>
  );
};

export default NewTask;
