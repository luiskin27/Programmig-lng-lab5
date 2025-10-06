 let seconds = 0;
        let intervalId = null;
        let speed = 1000; // Initial speed in milliseconds
        const counterDisplay = document.getElementById('counter');
        const body = document.body;

        function updateCounter() {
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            counterDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }

        function startCounter() {
            if (intervalId) clearInterval(intervalId);
            intervalId = setInterval(() => {
                seconds++;
                updateCounter();
            }, speed);
        }

        document.getElementById('speedUp').addEventListener('click', () => {
            speed = Math.max(100, speed - 100); // Increase speed (decrease interval)
            body.style.backgroundColor = '#90EE90'; // Light green background
            counterDisplay.style.color = '#FF9999'; // Light red digits
            startCounter();
        });

        document.getElementById('speedDown').addEventListener('click', () => {
            speed += 100; // Decrease speed (increase interval)
            body.style.backgroundColor = '#FF9999'; // Light red background
            counterDisplay.style.color = '#90EE90'; // Light green digits
            startCounter();
        });

        document.getElementById('reset').addEventListener('click', () => {
            seconds = 0;
            speed = 1000;
            if (intervalId) clearInterval(intervalId);
            intervalId = null;
            body.style.backgroundColor = '#808080'; // Gray background
            counterDisplay.style.color = '#000000'; // Black digits
            updateCounter();
        });

        updateCounter(); // Initialize display