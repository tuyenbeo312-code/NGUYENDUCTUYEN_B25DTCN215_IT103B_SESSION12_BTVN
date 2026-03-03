let students = [
  { id: "S01", name: "Nguyen Van A", age: 19, gpa: 8.9, status: "active" },
  { id: "S02", name: "Tran Thi B", age: 18, gpa: 7.5, status: "active" },
  { id: "S03", name: "Le Van C", age: 21, gpa: 6.2, status: "active" },
  { id: "S04", name: "Pham Thi D", age: 20, gpa: 0, status: "inactive" },
  { id: "S05", name: "Hoang Van E", age: 22, gpa: 2.8, status: "active" },
  { id: "S06", name: "Do Thi F", age: 17, gpa: 9.1, status: "active" },
  { id: "S07", name: "Bui Van G", age: 25, gpa: 4.9, status: "inactive" },
  { id: "S08", name: "Vu Thi H", age: 23, gpa: 8.4, status: "active" },
  { id: "S09", name: "Dang Van I", age: 28, gpa: 7.0, status: "active" },
  { id: "S10", name: "Nguyen Thi K", age: 16, gpa: 5.5, status: "active" },
];
let nextID = "S11";

const showMenu = () => {
  let choice = +prompt(`
===============================
 STUDENT MANAGEMENT SYSTEM v2
===============================
1. Create Student
2. Update Student (Partial)
3. Soft Delete Student
4. Restore Student
5. View Students (Pipeline Mode)
6. Analytics Dashboard
7. Read All Students (Raw List)
0. Exit
`);
  return choice;
};

const creatStudent = () => {
  let id = prompt("Enter student ID");
  if (students.some((s) => s.id === id)) return alert("ID already exists!");
  let name = prompt("Enter student name :");
  if (name.trim() === "") return alert("Name cannot be empty!");

  let age = parseInt(prompt("Enter age: "));
  if (age < 16 || age > 60) return alert("Invalid age!");

  let gpa = parseFloat(prompt("Enter GPA (0.0 - 10.0"));
  if (gpa < 0 || gpa > 10) return alert("Invalid GPA!");
  let status = prompt("Enter startus (active / inactive)")
    .trim()
    .toLocaleLowerCase();
  if (status !== "active" && status !== "inactive")
    return alert(`Status must be "active" or "inactive"!`);
  let newStudent = {
    id: nextID++,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };
  students.push(newStudent);
};

const updateStudent = () => {
  let id = prompt("Enter student ID to update").trim().toUpperCase();
  let student = students.find((s) => s.id === id);
  if (!student) return alert("ID không tồn tại");

  let newName = prompt("Enter new name");
  if (newName !== "") {
    newName = newName.trim();
    if (newName === "") return alert("Ten khong hop le");
    student.newName = newName;
  }
  let age = Number(prompt("Enter new age"));
  if (age !== "") {
    if (!isNaN(age) || age < 16 || age > 60) return alert("Invalid age");
    student.age = age;
  }

  let gpaInput = prompt("Enter new GPA :");
  if (gpaInput !== "") {
    let gpa = Number(gpaInput);
    if (isNaN(gpa) || gpa < 0 || gpa > 10) return alert("Invalid GPA (0–10)!");
    student.gpa = gpa;
  }

  let status = prompt("Enter new status (active / inactive):");
  if (status !== "") {
    status = status.trim().toLowerCase();
    if (status !== "active" && status !== "inactive")
      return alert("Invalid status!");
    student.status = status;
  }

  student.updatedAt = new Date();

  alert("Update student successfully!");
};

function softDeleteStudent() {
  let id = prompt("Enter student ID to delete:");

  let student = students.find((s) => s.id === id);

  if (student == null) {
    alert("ID không hợp lệ");
    return;
  }
  let confirmDelete = confirm("Are you sure you want to delete this student");

  if (confirmDelete == false) {
    alert("Delete khong thanh cong");
    return;
  }

  student.status = "inactive";
  student.deletedAt = new Date();

  alert("Soft delete student successfully!");
}

function restoreStudent() {
  let id = prompt("Enter student ID to restore:");

  let student = students.find((s) => s.id === id);

  if (student == null) {
    alert("Student ID not found!");
    return;
  }
  if (student.status !== "inactive" || student.deletedAt == null) {
    alert("Student khong the khoi phuc");
    return;
  }

  student.status = "active";
  student.deletedAt = null;
  student.updatedAt = new Date();

  alert("Restore student successfully!");
}

function viewStudentsPipeline() {
  let data = [...students];

  let keyword = prompt("Enter name to search:");
  data = searchStudents(data, keyword);

  let status = prompt("Filter by status (active/inactive):");
  if (status !== "" && status != null) {
    data = data.filter(function (s) {
      return s.status === status;
    });
  }

  let sortType = prompt("Sort GPA: asc / desc:");
  if (sortType === "asc") {
    data.sort(function (a, b) {
      return a.gpa - b.gpa;
    });
  } else if (sortType === "desc") {
    data.sort(function (a, b) {
      return b.gpa - a.gpa;
    });
  }
}

const main = () => {
  let condition = true;
  while (condition) {
    switch (showMenu()) {
      case 1:
        creatStudent();
        break;
      case 2:
        updateStudent();
        break;
      case 3:
        softDeleteStudent();
        break;
      case 4:
        restoreStudent;
        break;
      case 5:
        viewStudentsPipeline;
        break;
      case 6:
        break;
      case 7:
        break;
      case 8:
        break;
      case 0:
        alert("Goodbye! Thank you for using Student Management System.");
        condition = false;
        break;
      default:
        break;
    }
  }
};
main();