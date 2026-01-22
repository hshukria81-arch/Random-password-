document.addEventListener('DOMContentLoaded', () => {

    // Tab Interface Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.generator-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            // Add active class
            tab.classList.add('active');
            const targetId = tab.dataset.tab;
            document.getElementById(targetId).classList.add('active');

            // Generate initial value for the view if needed
            if (targetId === 'color') generateColor();
        });
    });

    // Check URL params for initial tab
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('type');
    if (tabParam) {
        const targetTab = document.querySelector(`.tab-btn[data-tab="${tabParam}"]`);
        if (targetTab) targetTab.click();
    }


    /* --- Number Generator --- */
    const numMin = document.getElementById('num-min');
    const numMax = document.getElementById('num-max');
    const btnGenNum = document.getElementById('btn-gen-number');
    const numResult = document.getElementById('number-result');

    if (btnGenNum) {
        btnGenNum.addEventListener('click', () => {
            const min = parseInt(numMin.value) || 0;
            const max = parseInt(numMax.value) || 100;

            if (min > max) {
                numResult.textContent = "Error";
                numResult.style.fontSize = "2rem";
                return;
            }

            const rand = Math.floor(Math.random() * (max - min + 1)) + min;

            // Animation effect
            let i = 0;
            const interval = setInterval(() => {
                numResult.textContent = Math.floor(Math.random() * (max - min + 1)) + min;
                i++;
                if (i > 10) {
                    clearInterval(interval);
                    numResult.textContent = rand;
                    numResult.style.fontSize = "3.5rem";
                }
            }, 30);
        });
    }

    /* --- Password Generator --- */
    const passLength = document.getElementById('pass-length');
    const lengthVal = document.getElementById('length-val');
    const useUpper = document.getElementById('use-upper');
    const useLower = document.getElementById('use-lower');
    const useNum = document.getElementById('use-num');
    const useSym = document.getElementById('use-sym');
    const btnGenPass = document.getElementById('btn-gen-pass');
    const passResult = document.getElementById('pass-result');
    const copyPassBtn = document.getElementById('copy-pass');

    if (passLength) {
        passLength.addEventListener('input', () => {
            lengthVal.textContent = passLength.value;
        });

        const generatePassword = () => {
            const length = parseInt(passLength.value) || 12;
            const lower = "abcdefghijklmnopqrstuvwxyz";
            const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const nums = "0123456789";
            const syms = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

            let allChars = "";
            let password = "";

            if (useLower.checked) allChars += lower;
            if (useUpper.checked) allChars += upper;
            if (useNum.checked) allChars += nums;
            if (useSym.checked) allChars += syms;

            if (allChars === "") {
                passResult.textContent = "Select Options";
                return;
            }

            for (let i = 0; i < length; i++) {
                password += allChars[Math.floor(Math.random() * allChars.length)];
            }
            passResult.textContent = password;
        };

        btnGenPass.addEventListener('click', generatePassword);

        // Copy
        copyPassBtn.addEventListener('click', () => {
            if (passResult.textContent === "-" || passResult.textContent === "Select Options") return;
            navigator.clipboard.writeText(passResult.textContent).then(() => {
                const oldText = copyPassBtn.textContent;
                copyPassBtn.textContent = "Copied!";
                setTimeout(() => copyPassBtn.textContent = oldText, 2000);
            });
        });

        // Initial generation
        generatePassword();
    }

    /* --- Color Generator --- */
    const colorPreview = document.getElementById('color-preview');
    const colorHex = document.getElementById('color-hex');
    const colorRgb = document.getElementById('color-rgb');
    const btnGenColor = document.getElementById('btn-gen-color');
    const copyColorBtn = document.getElementById('copy-color');

    const generateColor = () => {
        const randomColor = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        const hex = `#${randomColor}`;

        // Convert to RGB
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);

        // Update UI
        colorPreview.style.backgroundColor = hex;
        colorPreview.style.boxShadow = `0 0 30px ${hex}`;
        colorHex.textContent = hex;
        colorRgb.textContent = `rgb(${r}, ${g}, ${b})`;

        // Use contrasting text color based on brightness
        // (Not strictly necessary for the result box as it has a bg, but good for preview)
    };

    if (btnGenColor) {
        btnGenColor.addEventListener('click', generateColor);

        copyColorBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(colorHex.textContent).then(() => {
                const oldText = copyColorBtn.textContent;
                copyColorBtn.textContent = "Copied!";
                setTimeout(() => copyColorBtn.textContent = oldText, 2000);
            });
        });

        // Initial
        generateColor();
    }
});
