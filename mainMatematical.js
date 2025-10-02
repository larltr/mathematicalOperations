    //Task 1
    let temperature = Number(prompt("Введите температуру:"))
    console.log("Fahrenheit:"+temperature*9/5+32)

    //Task 2
    let A = Number(prompt("Введите число А:"))
    let B = Number(prompt("Введите число B:"))
    let C = Number(prompt("Введите число С:"))
    let D = B**2 - 4 * A * C;
    console.log("Дискриминант D =", D);
    if (D > 0) {
        console.log("x1 = " + (-B + Math.sqrt(D)) / (2 * A), "x2 = " + (-B - Math.sqrt(D)) / (2 * A));
    } else if (D === 0) {
        console.log("1 корень = " + (-B / (2 * A)));
    } else {
     console.log("Корней нет");
    }

    //Task 3
    let length = Number(prompt("Введите длину:"))
    let width = Number(prompt("Введите ширину:"))
    if (length===width){
        console.log("Пириметр квадрата="+length*4)
    }else if (length>width||length< width){
        console.log("Пириметр прямоугольника="+2*(length+width))
    }

    //Task 4
    console.log("рандомный 6-ти значный пароль:"+ Math.floor(100000 + Math.random() * 900000))

    //Task 5
    let randomNumber = Math.floor(Math.random() * 10) + 1
    let userNumber = Number(prompt("Угадайте число"))
    console.log(randomNumber)
    if (randomNumber===userNumber){
        console.log("Правильно")
    }else{
        console.log("Неправильно")
    }

    //Task 6
    let grade1 = Number(prompt("Введите 1ю оценку:"))
    let grade2 = Number(prompt("Введите 2ю оценку:"))
    let grade3 = Number(prompt("Введите 3ю оценку:"))
    let grade4 = Number(prompt("Введите 4ю оценку:"))
    let grade5 = Number(prompt("Введите 5ю оценку:"))
    let averageGradeEvaluation = (grade1+grade2+grade3+grade4+grade5)/5
    console.log("Средняя оценка:"+ averageGradeEvaluation)
    if(averageGradeEvaluation >= 90){
        console.log("Отлично")
    } else if (averageGradeEvaluation >= 70 && averageGradeEvaluation <= 89) {
    console.log("Хорошо");
    } else if (averageGradeEvaluation >= 50 && averageGradeEvaluation <= 69) {
    console.log("Зачет");
    }else{
        console.log("Незачет")
    }

    //Task 7
    let num1 = Number(prompt("Введите 1ое число"));
    let num2 = Number(prompt("Введите 2ое число"));
    let num3 = Number(prompt("Введите 3е число"));
    if (num1 <= num2 && num1 <= num3) {
        if (num2 <= num3) {
            console.log(num1, num2, num3);
        } else {
            console.log(num1, num3, num2);
        }
    } else if (num2 <= num1 && num2 <= num3) {
        if (num1 <= num3) {
            console.log(num2, num1, num3);
        } else {
            console.log(num2, num3, num1);
        }
    } else {
        if (num1 <= num2) {
            console.log(num3, num1, num2);
        } else {
            console.log(num3, num2, num1);
        }
    }

    //Task 8
    let number1 = Number(prompt("Введите первое число:"));
    let number2 = Number(prompt("Введите второе число:"));
    let operator = prompt("Введите оператор (+, -, *, /):");
    switch(operator){
        case "+":
            console.log("Сложение:"+(number1+number2))
            break
        case "-":
            console.log("Вычитание:"+(number1-number2))
            break
        case "*":
            console.log("Умножение:"+(number1*number2))
            break
        case "/":
            if (number2===0){
                console.error("Деление на ноль невозможно")
            }else{
                console.log("Деление:"+(number1/number2))
            }   
            break
    }

    //Task 9
    let year = Number(prompt("Введите год:"))
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        console.log(year + " — високосный год.");
    }else if(year){
        console.log(year + " — не високосный год.");
    }else{
        console.error("Ошибка: введено некорректное значение.");
    }

    //Task 10
    let randomNumber2 = Math.floor(Math.random() * 20) + 1
    let userNumber2 = Number(prompt("Угадайте число"))
    console.log(randomNumber2)
    if (userNumber2<randomNumber2){
        console.log("Слишком мало")
    }else if(userNumber2> randomNumber2){
        console.log("Слишком много")
    }else{
        console.log("Верно!")
    }