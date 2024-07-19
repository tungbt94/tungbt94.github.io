<template>
	<div class="chart-container">
		<Radar :chart-options="chartOptions" :chart-data="chartData" />
	</div>
</template>

<script>
import { Radar } from 'vue-chartjs'
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default {
	name: 'RadarChart',
	components: { Radar },
	data() {
		return {
			chartData: {
				labels: ['Domain Knowledge', 'Analytical Skills', 'Negotiation Skills', 'Database', 'Programming', 'Data Visualization', 'Communication Skills'],
				datasets: [
					{
						label: 'Product Manager Skills',
						data: [4, 5, 4, 3, 2, 3, 5],
						backgroundColor: 'rgba(75, 192, 192, 0.2)',
						borderColor: 'rgba(75, 192, 192, 1)',
						pointBackgroundColor: 'rgba(75, 192, 192, 1)',
						pointBorderColor: '#fff',
						pointHoverBackgroundColor: '#fff',
						pointHoverBorderColor: 'rgba(75, 192, 192, 1)'
					}
				]
			},
			chartOptions: {
				responsive: true,
				maintainAspectRatio: false,
				scales: {
					r: {
						angleLines: {
							display: false
						},
						suggestedMin: 0,
						suggestedMax: 5
					}
				},
				plugins: {
					legend: {
						position: 'top',
					},
					title: {
						display: true,
						text: 'Product Manager Skills Requirements'
					}
				}
			}
		}
	}
}
</script>

<style scoped>
.chart-container {
	position: relative;
	height: 60vh;
	width: 60vw;
	margin: auto;
}
</style>