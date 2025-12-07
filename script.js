let display = document.getElementById("display");

/* ---------------------------------
   APPEND VALUE (With % Fix)
---------------------------------- */
function appendValue(value) {
    if (value === "%") {
        // Convert last number into percentage (like real calculator)
        let match = display.value.match(/(\d+\.?\d*)$/);

        if (match) {
            let number = match[0];
            let percentValue = number / 100;

            // Replace last number with its percentage value
            display.value = display.value.replace(/(\d+\.?\d*)$/, percentValue);
        }
    } else {
        display.value += value;
    }
}

/* ---------------------------------
   CLEAR DISPLAY
---------------------------------- */
function clearDisplay() {
    display.value = "";
}

/* ---------------------------------
   DELETE LAST CHARACTER
---------------------------------- */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* ---------------------------------
   CALCULATE RESULT
---------------------------------- */
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (err) {
        display.value = "Error";
    }
}

/* ---------------------------------
   KEYBOARD SUPPORT
---------------------------------- */
document.addEventListener("keydown", function (event) {
    const key = event.key;

    // Allow numbers and basic operators
    if (!isNaN(key) || "+-*/.%".includes(key)) {
        appendValue(key);
    }

    // Enter = Calculate
    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace = Delete
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape = AC
    if (key === "Escape") {
        clearDisplay();
    }
});
