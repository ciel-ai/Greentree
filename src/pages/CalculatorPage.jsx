import { useState } from 'react';
import '../styles/Calculator.css';

export default function CalculatorPage() {
    const [inputs, setInputs] = useState({
        location: '',
        dailyEnergy: '',
        panelEfficiency: '',
        sunlightHours: ''
    });

    const [results, setResults] = useState(null);

    const handleChange = (e) => {
        setInputs({
            ...inputs,
            [e.target.name]: e.target.value
        });
    };

    const handleCalculate = () => {
        const energy = parseFloat(inputs.dailyEnergy);
        const efficiency = parseFloat(inputs.panelEfficiency);
        const hours = parseFloat(inputs.sunlightHours);

        if (isNaN(energy) || isNaN(efficiency) || isNaN(hours)) {
            alert("Please enter valid numbers for Energy, Efficiency, and Sunlight Hours.");
            return;
        }

        // Capacity Needed (kW) = Daily Energy / Sunlight Hours
        // Adding a 20% system loss factor (division by 0.8) for more realistic estimates
        const capacityKw = (energy / hours) / 0.8;

        // Assume standard panel area is ~2 sq meters. Panel wattage = Area * 1000W/m2 * Efficiency
        const panelWattage = 2 * 1000 * (efficiency / 100);

        // Number of panels = Total Watts / Watts per panel
        const numPanels = Math.ceil((capacityKw * 1000) / panelWattage);

        // Simple payback period estimate (assuming fixed cost and savings rate)
        // Let's say cost is ₹50,000 per kW, and savings is ₹8 per kWh generated
        const costEstimate = capacityKw * 50000;
        const yearlySavings = energy * 365 * 8;
        const payback = costEstimate / yearlySavings;

        setResults({
            capacity: capacityKw.toFixed(2),
            panels: numPanels,
            payback: payback.toFixed(1),
            savings: Math.round(yearlySavings).toLocaleString('en-IN')
        });
    };

    const handleReset = () => {
        setInputs({
            location: '',
            dailyEnergy: '',
            panelEfficiency: '',
            sunlightHours: ''
        });
        setResults(null);
    };

    const handleDownload = () => {
        if (!results) {
            alert("Please calculate the results first.");
            return;
        }

        const report = `
Solar Calculator Report
-------------------------
Location: ${inputs.location || 'N/A'}
Daily Energy Usage: ${inputs.dailyEnergy} kWh
Panel Efficiency: ${inputs.panelEfficiency}%
Sunlight Hours/Day: ${inputs.sunlightHours}

Results:
Estimated capacity needed: ${results.capacity} kW
Recommended number of panels: ${results.panels}
Payback Period: ${results.payback} years
Potential Yearly Savings: ₹${results.savings}
        `.trim();

        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Solar_Estimate_Report.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="calculator-page">
            <div className="calculator-header">
                <h1>Solar Calculator</h1>
                <p>Estimate your solar power needs efficiently.</p>
            </div>

            <div className="calculator-card">
                <div className="calculator-section">
                    <h2>Input Details</h2>

                    <div className="input-group full-width">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            placeholder="Enter your location"
                            value={inputs.location}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group full-width">
                        <label>Daily Energy Usage (kWh)</label>
                        <input
                            type="number"
                            name="dailyEnergy"
                            placeholder="e.g., 30"
                            value={inputs.dailyEnergy}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-row">
                        <div className="input-group">
                            <label>Panel Efficiency (%)</label>
                            <input
                                type="number"
                                name="panelEfficiency"
                                placeholder="e.g., 18"
                                value={inputs.panelEfficiency}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="input-group">
                            <label>Sunlight Hours/Day</label>
                            <input
                                type="number"
                                name="sunlightHours"
                                placeholder="e.g., 5"
                                value={inputs.sunlightHours}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="calculator-section">
                    <h2>Results</h2>
                    <div className="results-box">
                        <p>Estimated Solar Panel Capacity Needed: <strong>{results ? results.capacity : '--'} kW</strong></p>
                        <p>Recommended Number of Panels: <strong>{results ? results.panels : '--'}</strong></p>
                        <p>Payback Period: <strong>{results ? results.payback : '--'} years</strong></p>
                        <p>Potential Yearly Savings: <strong>{results ? `₹${results.savings}` : '--'}</strong></p>
                    </div>
                </div>

                <div className="calculator-actions">
                    <button className="calc-btn btn-blue" onClick={handleCalculate}>Calculate</button>
                    <button className="calc-btn btn-gray" onClick={handleReset}>Reset</button>
                    <button className="calc-btn btn-green" onClick={handleDownload}>Download Report</button>
                </div>
            </div>
        </div>
    );
}
