$(document).ready(function () {
    var toastElement = $('#myToast');
    if (toastElement.length) {
        toastElement.toast('show');
        setTimeout(function () {
            toastElement.fadeOut();
        }, 4500);
    }
});

// Live chronograph clock
function updateChronographClocks() {
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    var ss = String(now.getSeconds()).padStart(2, '0');
    var str = hh + ':' + mm + ':' + ss;
    document.querySelectorAll('.js-live-clock').forEach(function (el) {
        el.textContent = str;
    });
}
setInterval(updateChronographClocks, 1000);

document.addEventListener("DOMContentLoaded", function () {
    updateChronographClocks();

    if (window.chartData) {
        var hoursCanvas = document.getElementById('hoursChart');
        if (hoursCanvas) {
            var ctx1 = hoursCanvas.getContext('2d');
            new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: window.chartData.hours.labels,
                    datasets: [{
                        label: 'Logged Hours',
                        data: window.chartData.hours.values,
                        backgroundColor: function (context) {
                            return context.dataIndex % 2 === 0 ? '#111111' : '#e84a27';
                        },
                        borderRadius: 0,
                        maxBarThickness: 42
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#111111',
                            titleFont: { family: 'JetBrains Mono', size: 12 },
                            bodyFont: { family: 'JetBrains Mono', size: 12 },
                            cornerRadius: 0,
                            padding: 10
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: '#44403c', font: { family: 'JetBrains Mono', size: 11 } }
                        },
                        y: {
                            beginAtZero: true,
                            grid: { color: '#e7e5e4' },
                            ticks: { color: '#78716c', font: { family: 'JetBrains Mono', size: 11 } }
                        }
                    }
                }
            });
        }

        var trendCanvas = document.getElementById('dailyTrendChart');
        if (trendCanvas) {
            var ctx2 = trendCanvas.getContext('2d');
            new Chart(ctx2, {
                type: 'line',
                data: {
                    labels: window.chartData.dailyTrend.labels,
                    datasets: [{
                        label: 'Completed Tasks',
                        data: window.chartData.dailyTrend.values,
                        borderColor: '#e84a27',
                        backgroundColor: 'rgba(232, 74, 39, 0.12)',
                        borderWidth: 2.5,
                        pointBackgroundColor: '#111111',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.15,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#111111',
                            titleFont: { family: 'JetBrains Mono', size: 12 },
                            bodyFont: { family: 'JetBrains Mono', size: 12 },
                            cornerRadius: 0,
                            padding: 10
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: '#44403c', font: { family: 'JetBrains Mono', size: 11 } }
                        },
                        y: {
                            beginAtZero: true,
                            grid: { color: '#e7e5e4' },
                            ticks: { color: '#78716c', stepSize: 1, font: { family: 'JetBrains Mono', size: 11 } }
                        }
                    }
                }
            });
        }
    }
});
