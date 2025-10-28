import React, { Component } from "react";

class Create extends Component {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
      item: ""
    };
  }

  handleChange = (event) => {
    this.setState({ item: event.target.value });
  };

  handleAddItem = () => {
    const { item, list } = this.state;

    if (item.trim() !== "") {
      this.setState({
        list: [...list, item],
        item: "" 
      });
    } else {
      alert("Vui lòng nhập nội dung trước khi thêm!");
    }
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h2>Todo List App</h2>

        <input
          type="text"
          placeholder="Nhập công việc..."
          value={this.state.item}
          onChange={this.handleChange}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />

        <button onClick={this.handleAddItem} style={{ padding: "8px 16px" }}>
          Add
        </button>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {this.state.list.map((task, index) => (
            <li key={index} style={{ margin: "8px 0" }}>
               {task}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Create;