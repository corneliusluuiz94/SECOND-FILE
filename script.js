const display = document.getElementById("display");
    const historyBox = document.getElementById("history-list");

    display.textContent = "0";

    let justcalculated = false;

    function append(value) {
      const operators = "+-×÷%^";
      const lastChar = display.textContent.slice(-1);

      //Split get the last number segment 
      const parts = display.textContent.split(/[+\-×÷^%]/);
      const lastNumber = parts[parts.length - 1];

      /* PREVENT INVALID INPUTS */

      //prevent operator stacking
      if (operators.includes(lastChar) && operators.includes(value)) return;

      //prevent starting with invalid operator
      if (display.textContent === "0" && operators.includes(value) && value !== "-")
        return;

      // prevent multiple dots in a number
      if (value === "." && lastNumber.includes(".")) return;

      // convert "." to "0."
      if (value === "." && lastNumber === "") value = "0.";



      if (justcalculated) {
        if (!isNaN(value) || value === ".") {
          display.textContent = value;
        } else {
          display.textContent += value;
        }
        justcalculated = false;
        return;
      }

      /* NORMAL APPEND */

      display.textContent =
        display.textContent === "0" && !operators.includes(value)
          ? value
          : display.textContent + value;
      }

    function clearDisplay() {
      display.textContent = "0";
      justcalculated = false;
    }

    function backspace() {
      if (justcalculated) {
        clearDisplay();
        return;
      }
      display.textContent =
        display.textContent.length > 1
          ? display.textContent.slice(0, -1)
          : "0";
    }

    /* History control */
    function clearHistory() {
      historyBox.innerHTML ="";
    }

    /* CALCULATE  */
    function calculate() {
      try {
        let expression = display.textContent;

        // Convert display symbols to JS operators
        expression = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/");

        const result = evaluateExpression(expression);

        const item= document.createElement("div");
        item.className= "history-item";
        item.innerHTML= `${display.textContent} = <strong>${result}</strong>`;

        // click to delete single record
        item.onclick = () => item.remove();

        historyBox.appendChild(item);

        display.textContent = result;
        justcalculated = true;

      } catch {
        display.textContent = "Error";
      }
    }

    /*  CUSTOM EXPRESSION PARSER */
    function evaluateExpression(expr) {
      const tokens = expr.match(/(\d+\.?\d*|\.\d+|[%^*/+-])/g);
      const values = [];
      const ops = [];

      const precedence = {
        "+": 1,
        "-": 1,
        "*": 2,
        "/": 2,
        "^": 3,
        "%": 4
      };

      function applyOperator() {
        const op = ops.pop();
        
        if (op === "%") {
          const a = values.pop();
          values.push(a/100);
          return;
        }
        const b = values.pop();
        const a = values.pop();

        // Division by Zero check
        if (op === "/" && b === 0) {
          throw new Error("Division by zero ");
        }

        switch (op) {
          case "+": values.push(a + b); break;
          case "-": values.push(a - b); break;
          case "*": values.push(a * b); break;
          case "/": values.push(a / b); break;
          case "^": values.push(Math.pow(a, b)); break;
        }
      }

      tokens.forEach(token => {
        if (!isNaN(token)) {
          values.push(parseFloat(token));
        } else {
          while (
            ops.length &&
            precedence[ops[ops.length - 1]] >= precedence[token]
          ) {
            applyOperator();
          }
          ops.push(token);
        }
      });

      while (ops.length) applyOperator();
      return values[0];
    }

    /* KEYBOARD SUPPORT (BONUS)  */
    document.addEventListener("keydown", e => {
      if ("0123456789.+-%^".includes(e.key)) append(e.key);
      if (e.key === "*") append("×");
      if (e.key === "/") append("÷");
      if (e.key === "Enter") calculate();
      if (e.key === "Backspace") backspace();
      if (e.key === "Escape") clearDisplay();
    });