<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import * as dataStore from '../store/chartDataStore'

const props = defineProps(['dataset']);

let chart = null;
const chartDom = ref(null);
let refreshInterval = null;

onMounted(() => {
    chart = echarts.init(chartDom.value)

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

    chart.setOption(config)

    refreshInterval = setInterval(() => {
        chart.setOption({
            series: [{
                data: props.dataset
            }]
        })
    }, 250);
})

onUnmounted(() => {
    if (chart != null) {
        chart.dispose();
    }

    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
})

</script>


<template>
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