<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import CboxChartDataset from './CboxChartDataset.vue';

const props = defineProps(['dataset']);

let chart = null;
const chartDom = ref(null);

onMounted(() => {
    chart = echarts.init(chartDom.value);

    const config = {
        animation: false,
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Thrust',
                type: 'line',
                showSymbol: false,
                data: []
            }
        ]
    }

    chart.setOption(config);
});

watch(() => props.dataset, (newData) => {
    if (chart) {
        chart.setOption({
            series: [{
                data: [...newData]
            }]
        })
    }
}, { deep: true });

onUnmounted(() => {
    if (chart != null) {
        chart.dispose();
    }
});

</script>


<template>
	<CboxChartDataset />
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