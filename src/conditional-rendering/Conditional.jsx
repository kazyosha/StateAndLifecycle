import React, { Component } from "react";

class Conditional extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isExpand: false
    };
  }

  handleToggle = () => {
    this.setState((prevState) => ({
      isExpand: !prevState.isExpand
    }));
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Conditional Rendering</h2>

        {this.state.isExpand ? (
          <div>
            <p>
              Đây là phần nội dung giới thiệu. React là một thư viện JavaScript mạnh mẽ
              dùng để xây dựng giao diện người dùng (UI) theo hướng component.
            </p>
            <button onClick={this.handleToggle}>Đóng giới thiệu</button>
          </div>
        ) : (
          <button onClick={this.handleToggle}>Xem giới thiệu</button>
        )}
      </div>
    );
  }
}

export default Conditional;