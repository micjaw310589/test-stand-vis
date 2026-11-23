<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import CboxChartDataset from './controls/CboxChartDataset.vue';

let chart = null;
const chartDom = ref(null);

const dataset = ref([]);

onMounted(() => {
	chart = echarts.init(chartDom.value);

	const config = {
		animation: false,
		useUTC: true,
		xAxis: {
			type: 'time'
		},
		yAxis: {
			type: 'value'
		},
		series: [
			{
				type: 'line',
				showSymbol: false,
				data: []
			}
		]
	}

	chart.setOption(config);
});

watch(dataset, (newData, oldData) => {
	if (!chart) {
		return;
	}

	if (newData !== oldData) {
		console.log("Changed chart binding to new dataset");

		chart.clear();
		chart.setOption({
			animation: false,
			xAxis: {
				axisLabel: {
				formatter: '{mm}:{ss}.{SSS}'
    		},
				type: 'time'
			},
			yAxis: {
				type: 'value'
			},
			series: [{
				type: 'line',
				showSymbol: false,
				data: newData // Przypisanie świeżo wybranej tablicy
			}]
		}, true);
	}
	else {
		chart.setOption({
			series: [{
				data: [...newData]
			}]
		});
	}

}, { deep: true });

onUnmounted(() => {
	if (chart != null) {
		chart.dispose();
	}
});

</script>


<template>
	<CboxChartDataset @selectedDataset="(arr) => dataset = arr"/>
  <div
    ref="chartDom"
    class="chart-container"
  />
</template>

<style scoped>
    .chart-container {
        width: 100%;
        height: 400px;
    }
</style>