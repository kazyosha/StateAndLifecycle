import React, { Component } from 'react';
import './style.css';

class AppCRUD extends Component {
  constructor(props) {
    super(props);
    this.state = {
      studentList: [],
      form: { name: '', phone: '', email: '' },
      isValid: false,
      indexSelected: -1
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState(
      (state) => ({
        form: { ...state.form, [name]: value }
      }),
      () => this.checkInvalidForm()
    );
  };

  checkInvalidForm = () => {
    const { name, phone, email } = this.state.form;
    const isValid = name.trim() !== '' && phone.trim() !== '' && email.trim() !== '' && /^\d+$/.test(phone);
    this.setState({ isValid });
  };

  handleSubmit = () => {
    if (this.state.isValid) {
      const { studentList, form, indexSelected } = this.state;
      const newList = [...studentList];

      if (indexSelected > -1) {
        newList.splice(indexSelected, 1, form);
      } else {
        newList.push(form);
      }

      this.setState({
        studentList: newList,
        form: { name: '', phone: '', email: '' },
        isValid: false,
        indexSelected: -1
      });
    } else {
      alert('Vui lòng nhập đầy đủ thông tin hợp lệ!');
    }
  };

  handleSelect = (student, index) => {
    this.setState({
      form: JSON.parse(JSON.stringify(student)), 
      //JSON.parse(JSON.stringify(student)) để sao chép đối tượng student
      // Nếu không dùng sẽ vô tình thay đổi trực tiếp object student trong studentList (mà chưa bấm “Update”) => Vi phạm nguyên tắc bất biến của React
      indexSelected: index
    });
  };

  handleDelete = (index) => {
    const newList = [...this.state.studentList];
    newList.splice(index, 1);
    this.setState({ studentList: newList });
  };

  render() {
    const { studentList, form, indexSelected } = this.state;

    return (
      <div className="App">
        <h1>Student List</h1>

        <div>
          <label>Name: </label>
          <input
            name="name"
            value={form.name}
            onChange={this.handleChange}
            placeholder="Enter name"
          />

          <label>Phone: </label>
          <input
            type="number"
            name="phone"
            value={form.phone}
            onChange={this.handleChange}
            placeholder="Enter phone"
          />

          <label>Email: </label>
          <input
            name="email"
            value={form.email}
            onChange={this.handleChange}
            placeholder="Enter email"
          />

          <button onClick={this.handleSubmit}>
            {indexSelected > -1 ? 'Update' : 'Submit'}
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {studentList.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>No data</td>
              </tr>
            ) : (
              studentList.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.phone}</td>
                  <td>{student.email}</td>
                  <td>
                    <button onClick={() => this.handleSelect(student, index)}>Edit</button>
                    <button onClick={() => this.handleDelete(index)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }
}

export default AppCRUD;
