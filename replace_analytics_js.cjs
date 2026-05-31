const fs = require('fs');
let js = fs.readFileSync('src/main.js', 'utf8');

const oldFuncRegex = /function showAnalytics\(\) \{[\s\S]*?\}(?=\s*function generatePDFReport)/;

const newFunc = `
        let timeOfDayChartInstance = null;

        function renderStandaloneHatchChart(destination) {
            const container = getElem('standaloneHatchRender');
            if (!container) return;
            if (!hatchDB[destination]) {
                container.innerHTML = '<p class="text-gray-400">No hatch data available for this destination.</p>';
                return;
            }
            
            // Re-use the existing visual hatch logic, defaulting to 'Spring' to show the full year cleanly
            // (The season parameter just highlights the current season column, the data is year-round)
            const chartHTML = displayVisualHatchChart(destination, getElem('season')?.value || 'Spring');
            container.innerHTML = chartHTML;
        }

        function showAnalytics() {
            const modal = getElem('analyticsModal');
            if (!modal) return;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            // Build Time of Day Chart
            const ctx = getElem('timeOfDayChart');
            if (ctx && !timeOfDayChartInstance) {
                // Determine optimal times based on Target Species (fallback to Trout)
                const speciesName = getElem('targetSpecies')?.value || 'Brown Trout';
                const species = speciesData[speciesName];
                
                // Define activity scores (0-100) based on species light preference
                let data = [50, 50, 50, 50, 50]; // Default flat
                
                if (species && species.light) {
                    if (species.light.prime.includes('Morning') || species.light.prime.includes('Evening')) {
                        // Crepuscular (Trout)
                        data = [90, 30, 85, 40, 20];
                    } else if (species.light.prime.includes('Midday')) {
                        // Diurnal (Yellowfish)
                        data = [40, 95, 60, 20, 10];
                    } else if (species.light.prime.includes('Night')) {
                        // Nocturnal (Kob/Geelbek)
                        data = [40, 10, 50, 90, 95];
                    }
                }

                timeOfDayChartInstance = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Morning', 'Midday', 'Afternoon', 'Evening', 'Night'],
                        datasets: [{
                            label: 'Feeding Activity Index',
                            data: data,
                            borderColor: '#00ff7f',
                            backgroundColor: 'rgba(0, 255, 127, 0.2)',
                            tension: 0.4,
                            fill: true,
                            pointBackgroundColor: '#fff',
                            pointRadius: 5
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                max: 100,
                                ticks: { color: 'rgba(255,255,255,0.7)' },
                                grid: { color: 'rgba(255,255,255,0.1)' }
                            },
                            x: {
                                ticks: { color: 'rgba(255,255,255,0.7)' },
                                grid: { display: false }
                            }
                        }
                    }
                });
            } else if (timeOfDayChartInstance) {
                // Update chart if it exists based on new species
                const speciesName = getElem('targetSpecies')?.value || 'Brown Trout';
                const species = speciesData[speciesName];
                let data = [50, 50, 50, 50, 50];
                if (species && species.light) {
                    if (species.light.prime.includes('Morning') || species.light.prime.includes('Evening')) {
                        data = [90, 30, 85, 40, 20];
                    } else if (species.light.prime.includes('Midday')) {
                        data = [40, 95, 60, 20, 10];
                    } else if (species.light.prime.includes('Night')) {
                        data = [40, 10, 50, 90, 95];
                    }
                }
                timeOfDayChartInstance.data.datasets[0].data = data;
                timeOfDayChartInstance.update();
            }

            // Default render hatch chart
            renderStandaloneHatchChart(getElem('hatchDestinationSelect').value);
        }
`;

js = js.replace(oldFuncRegex, newFunc);
fs.writeFileSync('src/main.js', js, 'utf8');
console.log("Replaced showAnalytics");
