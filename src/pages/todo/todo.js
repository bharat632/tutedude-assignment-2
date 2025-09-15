import React, { Component } from "react";
import { FaPlus } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";

import "./todo.css";

class Todo extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todo: [],
      title: "",
      isDeleteBtnVisible: false,
      isEmptyTextError: false,
      isTodoAdded: false,
      isComplete: false
    };
  }

  markAsComplete = (status,  index)=>{
        
  const updatedTodos = [...this.state.todo]; 
  updatedTodos[index].isComplete = !updatedTodos[index].isComplete; 

  this.setState({ todo: updatedTodos });
  }

  handleChange = (event) => {
    this.setState({ [event.target.id]: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.title.trim() === "") {
      this.setState({ isEmptyTextError: true });
      return;
    }
    const newTodo = {
      title: this.state.title,
      isComplete: this.state.isComplete
    };
    this.setState(
      (prevState) => ({
        todo: [...prevState.todo, newTodo],
        title: "",
        isDeleteBtnVisible: prevState.todo.length + 1 > 0,
        isEmptyTextError: false,
        isTodoAdded: true
      }),
      () => {
        console.log(this.state);
      }

      
    );

    console.log('Todo added', this.state.todo);
    setTimeout(() => {
        this.setState({ isTodoAdded: false });
    }, 1000);
  };

  handleDelete = (index) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (confirm === false) return;
    const updatedTodo = this.state.todo.filter((_, i) => i !== index);
    this.setState({
      todo: updatedTodo,
      isDeleteBtnVisible: updatedTodo.length > 0,
    });
  };

  render() {
    return (
      <div className="container">
        <h1 className="text-center heading">Daily Task Manager</h1>
        {this.state.isEmptyTextError && (
          <div class="alert alert-danger" role="alert">
            Input can not be empty, Please write something!
          </div>
        )}

        {this.state.isTodoAdded && (
          <div class="alert alert-success" role="alert">
            Your daily task has been added successfully!
          </div>
        )}
        <div className="todo">
          <input
            type="text"
            id="title"
            name="title"
            placeholder="write here..."
            onChange={this.handleChange}
            value={this.state.title}
          />
          <button
            type="submit"
            className="btn counter-btn"
            onClick={this.handleSubmit}
          >
            <FaPlus style={{ color: "white", fontSize: "40px" }} />
          </button>
        </div>
        <div className="todo-list">
          {this.state.isDeleteBtnVisible && (
            <div className="todo-item">
              {this.state.todo.map((item, index) => {
                return (
                  <div className="body">
                    <input type="checkbox" onClick={()=> this.markAsComplete(item.isComplete, index)} />
                    <h4 key={index}>{item.title}</h4>
                    <span>{item.isComplete? 'completed': 'Pending'}</span>
                    <button
                      className="btn"
                      onClick={() => this.handleDelete(index)}
                    >
                      <MdDeleteForever
                        style={{ color: "red", fontSize: "40px" }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Todo;
