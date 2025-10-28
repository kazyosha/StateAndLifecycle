export default function StudentInfoComponent() {
  const students = [
    { id: 1, name: "Nguyễn Văn Tâm", age: 20, address: "TP.HCM", email: "tam@example.com" },
    { id: 2, name: "Trần Thị Hoa", age: 21, address: "Đà Nẵng", email: "hoa@example.com" },
    { id: 3, name: "Lê Minh Tuấn", age: 19, address: "Hà Nội", email: "tuan@example.com" },
  ];

  return (
    <div style={{ width: "80%", margin: "30px auto", textAlign: "center" }}>
      <h2>📋 Danh sách sinh viên</h2>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f8f9fa" }}>
          <tr>
            <th>STT</th>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Địa chỉ</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.address}</td>
              <td>{s.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
