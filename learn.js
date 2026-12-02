
const birthyear = document.getElementById("birthyear");

const button = document.getElementById("calculatebtn");

const result = document.getElementById("result");


function calculateAge() {

    const year = Number(birthyear.value);

    const currentyear = 1405;

    if (year === 0 || year > currentyear || year < 1300) {

        result.textContent = "لطفاً سال تولد معتبر وارد کن";

    } else {

        const age = currentyear - year;

        result.textContent = "سن شما " + age + " سال است";

    }

}

button.addEventListener("click", calculateAge);

