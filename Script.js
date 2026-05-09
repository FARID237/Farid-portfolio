body {
    margin: 0;
    background: black;
    color: #00ff9f;
    font-family: monospace;
}

/* Matrix background */
.matrix {
    position: fixed;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
        0deg,
        rgba(0,255,159,0.05) 0px,
        rgba(0,255,159,0.05) 1px,
        transparent 1px,
        transparent 2px
    );
    z-index: -1;
}

/* Header */
header {
    text-align: center;
    padding: 40px;
}

.glow {
    text-shadow: 0 0 10px #00ff9f;
}

/* Terminal style */
.terminal {
    width: 80%;
    margin: auto;
    background: rgba(0,0,0,0.8);
    padding: 20px;
    border: 1px solid #00ff9f;
    box-shadow: 0 0 15px #00ff9f;
}

/* Card */
.card {
    width: 80%;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #00ff9f;
}

/* Button */
button {
    background: black;
    color: #00ff9f;
    border: 1px solid #00ff9f;
    padding: 10px;
    cursor: pointer;
}

button:hover {
    background: #00ff9f;
    color: black;
}

/* Input */
input {
    background: black;
    border: 1px solid #00ff9f;
    color: #00ff9f;
    padding: 8px;
}

/* Footer */
footer {
    text-align: center;
    padding: 20px;
}