function calculate() {
            let totalWatts = 0;
            const checkboxes = document.querySelectorAll('.device-checkbox:checked');
            checkboxes.forEach(cb => { totalWatts += parseInt(cb.value); });

            let hours = 0;
            const radios = document.getElementsByName('hours');
            for (let r of radios) { if (r.checked) hours = parseInt(r.value); }

            let neededKwh = (totalWatts * hours) / 1000;
            neededKwh = neededKwh / 0.85;

            const resultEl = document.getElementById('result-kwh');
            const modelEl = document.getElementById('result-model');
            const descEl = document.getElementById('result-desc');

            animateValue(resultEl, parseFloat(resultEl.innerText), neededKwh, 500);

            if (totalWatts === 0) {
                modelEl.innerText = "Choose your devices";
                descEl.innerText = "to see a recommended station";
                modelEl.className = "text-xl font-bold text-white";
                return;
            }

            if (neededKwh <= 1.0) {
                modelEl.innerText = "EcoFlow Delta 2";
                descEl.innerText = "Compact and lightweight for laptops and lights.";
                modelEl.className = "text-2xl font-bold text-green-400";
            } else if (neededKwh <= 2.2) {
                modelEl.innerText = "Oukitel P2001 Plus";
                descEl.innerText = "A 2 kW model for a boiler and fridge.";
                modelEl.className = "text-2xl font-bold text-yellow-400";
            } else if (neededKwh <= 3.8) {
                modelEl.innerText = "FOSSiBOT F3600";
                descEl.innerText = "Higher capacity for longer outages.";
                modelEl.className = "text-2xl font-bold text-purple-400";
            } else {
                modelEl.innerText = "Custom setup";
                descEl.innerText = "Contact us about multiple stations or a generator.";
                modelEl.className = "text-2xl font-bold text-red-400";
            }
        }

        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                obj.innerHTML = (progress * (end - start) + start).toFixed(1);
                if (progress < 1) { window.requestAnimationFrame(step); }
            };
            window.requestAnimationFrame(step);
        }
        calculate();
