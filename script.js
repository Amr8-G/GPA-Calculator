function addCourse() {
    const container = document.getElementById('course-container');
    const firstRow = document.querySelector('.course-row');
    const newRow = firstRow.cloneNode(true);
    
    newRow.querySelector('.hours-input').value = "";
    container.appendChild(newRow);
}

function calculate() {
    const hours = document.querySelectorAll('.hours-input');
    const grades = document.querySelectorAll('.grade-select');
    
    let totalPoints = 0;
    let totalHours = 0;

    hours.forEach((hInput, index) => {
        const hValue = parseFloat(hInput.value);
        const gValue = parseFloat(grades[index].value);
        
        if (!isNaN(hValue) && hValue > 0) {
            totalHours += hValue;
            totalPoints += (hValue * gValue);
        }
    });

    const display = document.getElementById('gpa-display');
    const resultBox = document.getElementById('result-box');

    if (totalHours > 0) {
        const finalGPA = totalPoints / totalHours;
        display.innerText = finalGPA.toFixed(2);
        resultBox.classList.remove('hidden');
    } else {
        alert("يرجى إدخال عدد الساعات أولاً");
    }
}