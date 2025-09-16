async function carregarDados() {

    const url = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJEuZLh3JUbr6YtdX7B5ROCTBOaVe0i-ldXk30mC3de8MroZqcmuaRu6jo2q2gU8IPzuFRloYYx9CG/pub?output=csv"
    const resposta = await fetch(url);
    const texto = await resposta.text();

    const linhas = texto.split("\n").slice(1);
    const dados = linhas.map(linha => {
        const [data, feitas, avaliadas] = linha.split(",");
        return {
            data : new Date(data),
            feitas: Number(feitas),
            avaliadas: Number(avaliadas)
        };
    });

    const ultimo = dados[dados.length - 1];
    const percDia = (ultimo.avaliadas / ultimo.feitas) * 100;

    const mesatual = new Date().getMonth();
    const doMes = dados.filter(d => d.data.getMonth() === mesatual);
    const somaFeitas = doMes.reduce((acc, d) => acc + d.feitas, 0);
    const somaAvaliadas = doMes.reduce((acc, d) => acc + d.avaliadas, 0);
    const percMes = (somaAvaliadas / somaFeitas) * 100;


       new Chart(document.getElementById("graficoDia"), {
        type: "bar",
        data: {
            labels: ["Meta", "Realizado"],
            datasets: [{
                label: "Dia Anterior",
                data: [35, percDia],
                backgroundColor: ["#888", "#4caf50"]
            }]
        },
        options: {
            Plugins: {
                legend: {
                    labels: { color: "#fff"}
                }
            },
            scales: {

                x : {
                    tricks: { color: "#fff"},
                    grid: { color: "#555"}
                },
                 y: { 
                    min: 0, max: 100,
                    tricks: { color: "#fff"},
                    grid: { color: "#555"}
                } 
            },
            backgroundColor: "#000"
        }
    });

    new Chart(document.getElementById("graficoMes"), {
        type: "bar",
        data: {
            labels: ["Meta", "Realizado"],
            datasets: [{
                label: "Mês Atual",
                data: [35, percMes],
                backgroundColor: ["#888", "#ff7300fb"]
            }]
        },
        options: {
            Plugins: {
                legend: {
                    labels: { color: "#fff"}
                }
            },
            scales: {

                x : {
                    tricks: { color: "#fff"},
                    grid: { color: "#555"}
                },
                 y: { 
                    min: 0, max: 100,
                    tricks: { color: "#fff"},
                    grid: { color: "#555"}
                } 
            },
            backgroundColor: "#000"
        }
    });
}
carregarDados();

document.getElementById("atualizar").addEventListener("click", () => {
    location.reload();
} );
