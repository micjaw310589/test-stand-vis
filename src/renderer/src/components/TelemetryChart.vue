<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

let chart = null
const chartDom = ref(null)

onMounted(() => {
    chart = echarts.init(chartDom.value)

    const config = {
        animation: false,
        xAxis: {
            type: 'value'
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
})

onUnmounted(() => {
    if (chart != null) {
        chart.dispose()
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