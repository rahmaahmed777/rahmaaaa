
class Student {

    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("من فضلك اكتب اسم الطالب.");
        }

        this.name = name.trim();
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    set subject1(value) {
        const grade = this.checkValue(value, "المادة الأولى");
        this.#subject1 = grade;
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        const grade = this.checkValue(value, "المادة الثانية");
        this.#subject2 = grade;
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        const grade = this.checkValue(value, "المادة الثالثة");
        this.#subject3 = grade;
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        this.#attendance = this.checkValue(value, "نسبة الحضور");
    }

    get attendance() {
        return this.#attendance;
    }

    checkValue(value, field) {

        if (value === "" || value === null || value === undefined) {
            throw new Error(field + " مطلوبة.");
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(field + " يجب أن تكون بين 0 و100.");
        }

        return number;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}


// Main data

const students = [];


// HTML Elements

const nameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addButton = document.getElementById("addStudentBtn");
const mercyButton = document.getElementById("mercyBtn");

const studentsList = document.getElementById("studentsList");
const studentCount = document.getElementById("studentCount");

const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const mercyReport = document.getElementById("mercyReport");


// Messages

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.hidden = false;
    successMessage.hidden = true;
}

function showSuccess(message) {

    successMessage.textContent = message;
    successMessage.hidden = false;
    errorMessage.hidden = true;
}


// Clear form

function clearForm() {

    nameInput.value = "";
    subject1Input.value = "";
    subject2Input.value = "";
    subject3Input.value = "";
    attendanceInput.value = "";
}


// Display students

function displayStudents() {

    studentsList.innerHTML = "";

    if (students.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "لا توجد بيانات حتى الآن";

        row.appendChild(cell);
        studentsList.appendChild(row);

    } else {

        students.forEach(student => {

            const row = document.createElement("tr");

            const values = [
                student.name,
                student.subject1,
                student.subject2,
                student.subject3,
                student.attendance + "%",
                student.average.toFixed(2)
            ];

            values.forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            studentsList.appendChild(row);

        });
    }

    studentCount.textContent = "عدد الطلاب: " + students.length;
}


// Add student

addButton.addEventListener("click", function() {

    try {

        const student = new Student(
            nameInput.value,
            subject1Input.value,
            subject2Input.value,
            subject3Input.value,
            attendanceInput.value
        );

        students.push(student);

        displayStudents();
        clearForm();

        showSuccess("تم تسجيل بيانات الطالب بنجاح.");

        mercyReport.innerHTML = "<p>تم تحديث البيانات. اضغط على زر تقرير الرأفة مرة أخرى.</p>";

    } catch (error) {

        showError(error.message);

    }

});


// Mercy report

mercyButton.addEventListener("click", function() {

    const eligibleStudents = students.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    mercyReport.innerHTML = "";

    const heading = document.createElement("h4");
    heading.textContent = "تقرير لجنة الرأفة";

    mercyReport.appendChild(heading);

    if (eligibleStudents.length === 0) {

        const message = document.createElement("p");
        message.textContent = "لا يوجد طلاب مستحقون للرأفة.";

        mercyReport.appendChild(message);
        return;
    }

    const results = eligibleStudents.map(student => {

        return {
            name: student.name,
            before: student.average,
            after: student.average + 5
        };

    });

    const total = results.reduce((sum, student) => {
        return sum + student.after;
    }, 0);

    const average = total / results.length;

    const count = document.createElement("p");
    count.textContent = "عدد الطلاب المستحقين: " + results.length;

    mercyReport.appendChild(count);

    results.forEach((student, index) => {

        const line = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = (index + 1) + ". " + student.name;

        const oldGrade = document.createElement("p");
        oldGrade.textContent = "المتوسط قبل الرأفة: " + student.before.toFixed(2);

        const newGrade = document.createElement("p");
        newGrade.textContent = "المتوسط بعد الرأفة: " + student.after.toFixed(2);

        line.appendChild(name);
        line.appendChild(oldGrade);
        line.appendChild(newGrade);

        mercyReport.appendChild(line);

    });

    const finalAverage = document.createElement("h3");

    finalAverage.textContent =
        "المتوسط العام بعد الرأفة: " + average.toFixed(2);

    mercyReport.appendChild(finalAverage);

});
