<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import CboxChartDataset from './controls/CboxChartDataset.vue';

let chart = null;
const chartDom = ref(null);
const dataset = ref([]);
const limit = ref(10);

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

	const last = newData.at(-1)?.at(0) ?? 0;
	const first = (last - limit.value * 1000 < 0)
		? 0
		: last - limit.value * 1000;

	if (newData !== oldData) {
		console.log("Changed chart binding to new dataset");

		chart.clear();
		chart.setOption({
			animation: false,
			useUTC: true,
			xAxis: {
				axisLabel: {
					formatter: '{mm}:{ss}.{SSS}'
    		},
				type: 'time'
			},
			yAxis: {
				type: 'value'
			},
			dataZoom: [
				{
					type: 'inside',
					startValue: first,
					endValue: last,
					filterMode: 'none'
				}
			],
			series: [{
				type: 'line',
				showSymbol: false,
				data: newData // Assign freshly chosen dataset
			}]
		}, true);
	}
	else {
		chart.setOption({
			dataZoom: [
				{
					type: 'inside',
					startValue: first,
					endValue: last,
					filterMode: 'none'
				}
			],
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
	<label for="limit">Limit:</label>
	<input
		v-model="limit"
		name="limit"
		type="number"
		min="1"
		max="20"
	/>
</template>

<style scoped>
	.chart-container {
			width: 100%;
			height: 400px;
	}
</style>