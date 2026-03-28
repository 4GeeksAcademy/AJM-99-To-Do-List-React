import React from "react";
import "../../styles/index.css";
import {useState} from "react"

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

const Home = () => {
	const [toDos, setToDos] = useState([])
	const [newToDo, setNewToDo] = useState("")

	const addNewToDo = (e) => {
		if (e.key === "Enter" && newToDo.trim() !== "") {
			setToDos([...toDos, { id: Date.now(), newToDo }]);
			setNewToDo("");
		}
	};
	

	const deleteToDo = (id) => {
		setToDos(toDos.filter((t) => t.id != id))
	}

	return (
		<div className="text-center">
            <div className="d-flex align-items-center justify-content-center flex-column my-5">
				<h1 className="title">todos</h1>
				<div className="d-flex align-items-center justify-content-center flex-column mt-3 cards">
					<input type="text" className="my-2 w-100 inputToDo" placeholder="What needs to be done?" value={newToDo}
						onChange={(e) => setNewToDo(e.target.value)} onKeyDown={addNewToDo}></input>
					<ul className="flex-column p-2 w-100 justify-content-center d-flex">
						{(toDos.length > 0) ? (toDos.map((toDo) => (
						<li key={toDo.id} className="w-100 d-flex justify-content-between toDosDiv p-2">
								<span>{toDo.newToDo}</span>
								<button className="deleteBtn" onClick={() => deleteToDo(toDo.id)}>X</button>
						</li>
						))) : (
							<li className="w-100 d-flex justify-content-between sinToDos p-2">
								<span> No hay tareas en tu lista, añade alguna nueva</span>
							</li>
						)}

					</ul>
				</div>
			</div>
		</div>
	);
};

export default Home;
