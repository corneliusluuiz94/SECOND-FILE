## System Architecture

The calculator application follows a simple frontend architecture built with three core technologies:

- **HTML5:** Provides the calculator structure and user interface.
- **CSS3:** Handles styling, layout, and responsiveness.
- **JavaScript:** Manages user interactions, mathematical calculations, expression parsing, and calculation history.

### Architecture Diagram

```mermaid
flowchart TB
    A(["👤 USER"]) --> B["🌐 HTML5<br/>Calculator Interface"]

    B --> C["🎨 CSS3<br/>Presentation Layer"]
    B --> D["⚙️ JavaScript<br/>Application Logic"]

    D --> E["🧮 Expression Parser"]
    D --> F["📚 History Manager"]

    E --> G["✅ Calculation Result"]
    F --> H["🗂️ Calculation History"]

    G --> I["Calculator Display"]
    H --> J["History Display"]

    classDef user fill:#172554,stroke:#60A5FA,color:#fff
    classDef html fill:#164E63,stroke:#22D3EE,color:#fff
    classDef css fill:#312E81,stroke:#818CF8,color:#fff
    classDef js fill:#4C1D95,stroke:#A78BFA,color:#fff
    classDef parser fill:#14532D,stroke:#4ADE80,color:#fff
    classDef history fill:#713F12,stroke:#FBBF24,color:#fff
    classDef output fill:#1E3A8A,stroke:#60A5FA,color:#fff

    class A user
    class B html
    class C css
    class D js
    class E parser
    class F history
    class G,H,I,J output
```

### Application Flow

1. The user enters a mathematical expression through the calculator interface.
2. JavaScript captures and processes the input.
3. The custom expression parser evaluates the mathematical expression.
4. The result is displayed on the calculator screen.
5. The history manager stores previous calculations and allows users to delete individual records or clear the entire history.

### Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Custom Mathematical Expression Parser
- Git and GitHub  
