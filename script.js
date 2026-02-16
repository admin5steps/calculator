function validateInputs() {
    const A = parseFloat(document.getElementById('profitPerSales').value);
    const B = parseFloat(document.getElementById('marketingBudget').value);
    const C = parseFloat(document.getElementById('targetCustomer').value);
    const D = parseFloat(document.getElementById('closingRate').value);
    
    let errors = [];
    
    if (isNaN(A) || A <= 0) errors.push('Profit Per Sales must be a positive number');
    if (isNaN(B) || B <= 0) errors.push('Marketing Budget must be a positive number');
    if (isNaN(C) || C <= 0) errors.push('Target Customer must be a positive number');
    if (isNaN(D) || D <= 0 || D > 100) errors.push('Closing Rate must be between 0 and 100');
    
    return { valid: errors.length === 0, errors, values: { A, B, C, D } };
}

function formatMoney(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

function formatNumber(value) {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

function calculateCPL() {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.style.display = 'none';
    
    const validation = validateInputs();
    
    if (!validation.valid) {
        errorDiv.innerHTML = validation.errors.join('<br>');
        errorDiv.style.display = 'block';
        return;
    }

    const { A, B, C, D } = validation.values;

    // Calculations
    const bilanganLeads = C / (D / 100);
    const maxCPA = B;
    const maxAdSpend = maxCPA * C;
    const maxProfit = (C * A) - maxAdSpend;
    const maxCPL = maxAdSpend / bilanganLeads;

    const targetCPA = maxCPA * 0.5;
    const targetAdSpend = targetCPA * C;
    const targetProfit = (C * A) - targetAdSpend;
    const targetCPL = targetAdSpend / bilanganLeads;

    // Display results
    document.getElementById('bilanganLeads').textContent = formatNumber(bilanganLeads);
    document.getElementById('maxCPA').textContent = formatMoney(maxCPA);
    document.getElementById('maxAdSpend').textContent = formatMoney(maxAdSpend);
    document.getElementById('maxCPL').textContent = formatMoney(maxCPL);
    document.getElementById('maxProfit').textContent = formatMoney(maxProfit);

    document.getElementById('targetCPA').textContent = formatMoney(targetCPA);
    document.getElementById('targetAdSpend').textContent = formatMoney(targetAdSpend);
    document.getElementById('targetCPL').textContent = formatMoney(targetCPL);
    document.getElementById('targetCPLCalc').textContent = formatMoney(targetAdSpend / C);
    document.getElementById('targetProfit').textContent = formatMoney(targetProfit);

    // Show results
    document.getElementById('resultsSection').classList.add('show');
}

// Allow Enter key to calculate
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateCPL();
    }
});
