let w_list = [];
let labels = [];
let chartRef = null;

function calculate(){
    let M1 = parseFloat(document.getElementById("m1").value);
    let M2 = parseFloat(document.getElementById("m2").value);
    let M3 = parseFloat(document.getElementById("m3").value);

    if(isNaN(M1) || isNaN(M2) || isNaN(M3)){
        alert("Enter all values correctly!");
        return;
    }

    let Mw = M2 - M3;
    let Ms = M3 - M1;
    let w  = (Mw / Ms) * 100;

    w_list.push(w.toFixed(2));
    labels.push("S" + w_list.length);

    document.getElementById("resultBox").style.display = "block";

    document.getElementById("output").textContent = `
Mass of Water = ${Mw.toFixed(2)} g
Mass of Solids = ${Ms.toFixed(2)} g
Water Content = ${w.toFixed(2)} %
`;

    renderChart();
}

function renderChart(){
    const ctx = document.getElementById("chart");

    if(chartRef){
        chartRef.destroy();
    }

    chartRef = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Water Content (%)',
                data: w_list,
                borderWidth: 1
            }]
        },
        options:{
            plugins:{
                legend:{ display:false }
            },
            scales:{
                y:{ beginAtZero:true }
            }
        }
    });
}
