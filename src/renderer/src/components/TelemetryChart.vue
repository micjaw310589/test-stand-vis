<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';
import CboxChartDataset from './controls/CboxChartDataset.vue';

let chart = null;
let resizeObserver = null;

const chartDom = ref(null);
const dataset = ref([]);
const datasetName = ref('');
const limit = ref(10);

function getUnit(name) {
	if (name.toLowerCase().includes('thermo')) {
		return '[\u00B0C]';
	}

	if (name.toLowerCase().includes('force')) {
		return '[N]';
	}

	return '';
}

const baseChartOption = {
  animation: false,
  useUTC: true,
  backgroundColor: 'transparent',
  grid: {
    top: 20,
    right: 20,
    bottom: 28,
    left: 52
  },
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#27272a',
    borderColor: '#3f3f46',
    textStyle: {
      color: '#f4f4f5',
      fontSize: 12
    }
  },
  xAxis: {
    type: 'time',
		name: 'Czas [mm:ss]',
    nameLocation: 'middle',
    nameGap: 30,
    axisLine: { lineStyle: { color: '#3f3f46' } },
    axisTick: { lineStyle: { color: '#3f3f46' } },
    axisLabel: {
      color: '#a1a1aa',
      fontSize: 11,
      formatter: '{mm}:{ss}'
    },
    splitLine: {
      show: true,
      lineStyle: { color: '#27272a', type: 'dashed' }
    }
  },
  yAxis: {
    type: 'value',
		name: '',
    nameLocation: 'end',
    nameGap: 30,
    axisLine: { show: true, lineStyle: { color: '#3f3f46' } },
    axisLabel: {
      color: '#a1a1aa',
      fontSize: 11
    },
    splitLine: {
      lineStyle: { color: '#27272a' }
    }
  }
};

function getZoomWindow(data) {
  const last = data.at(-1)?.at(0) ?? 0;
  const first = last - limit.value * 1000 < 0 ? 0 : last - limit.value * 1000;
  return { first, last };
}

onMounted(() => {
  chart = echarts.init(chartDom.value);

  chart.setOption({
    ...baseChartOption,
    series: [
      {
        type: 'line',
        showSymbol: false,
        lineStyle: { color: '#3b82f6', width: 2 },
        itemStyle: { color: '#3b82f6' },
        areaStyle: { color: 'rgba(59, 130, 246, 0.12)' },
        data: []
      }
    ]
  });

  resizeObserver = new ResizeObserver(() => {
    chart?.resize();
  });
  resizeObserver.observe(chartDom.value);
});

watch(
  dataset,
  (newData, oldData) => {
    if (!chart) return;

    const { first, last } = getZoomWindow(newData);

    if (newData !== oldData) {
      console.log('Changed chart binding to new dataset');

      chart.clear();
      chart.setOption(
        {
          ...baseChartOption,
					yAxis: {
						name: getUnit(datasetName.value),
					},
          dataZoom: [
            {
              type: 'inside',
              startValue: first,
              endValue: last,
              filterMode: 'none'
            }
          ],
          series: [
            {
              type: 'line',
              showSymbol: false,
              lineStyle: { color: '#3b82f6', width: 2 },
              itemStyle: { color: '#3b82f6' },
              data: newData
            }
          ]
        },
        true
      );
    } else {
      chart.setOption({
        dataZoom: [
          {
            type: 'inside',
            startValue: first,
            endValue: last,
            filterMode: 'none'
          }
        ],
        series: [
          {
            data: [...newData]
          }
        ]
      });
    }
  },
  { deep: true }
);

watch(limit, () => {
  if (!chart || !dataset.value.length) return;

  const { first, last } = getZoomWindow(dataset.value);
  chart.setOption({
    dataZoom: [
      {
        type: 'inside',
        startValue: first,
        endValue: last,
        filterMode: 'none'
      }
    ]
  });
});

onUnmounted(() => {
  resizeObserver?.disconnect();
  if (chart != null) {
    chart.dispose();
  }
});
</script>

<template>
  <div class="panel telemetry-panel">
    <div class="toolbar">
      <div class="controls">
        <div class="control-item">
          <label for="set-chart-dataset">Dataset:</label>
          <CboxChartDataset @selectedDataset="(arr, str) => {dataset = arr; datasetName = str;}" />
        </div>

        <div class="control-item">
          <label for="limit">Limit [s]:</label>
          <input
            id="limit"
            v-model.number="limit"
            name="limit"
            type="number"
            min="1"
            max="20"
          >
        </div>
      </div>
    </div>

    <div class="chart-wrapper">
      <div
        ref="chartDom"
        class="chart-container"
      />
    </div>
  </div>
</template>

<style scoped>
@import '../assets/panel.css';

.telemetry-panel {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.toolbar {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  padding-bottom: 12px;
  border-bottom: 1px solid #2e2e32;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  flex-shrink: 0;
}

.controls {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 16px;
  flex-shrink: 0;
}

.control-item {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.control-item label {
  font-size: 13px;
  font-weight: 500;
  color: #a1a1aa;
  white-space: nowrap;
}

.control-item input,
.control-item :deep(select) {
  background-color: #27272a;
  color: #f4f4f5;
  border: 1px solid #3f3f46;
  padding: 7px 10px;
  border-radius: 2px;
  font-size: 13px;
  transition: border-color 0.2s;
}

.control-item :deep(select) {
  min-width: 140px;
}

.control-item input {
  width: 72px;
}

.control-item input:focus,
.control-item :deep(select):focus {
  outline: none;
  border-color: #3b82f6;
}

.chart-wrapper {
  flex: 1;
  min-width: 0;
  min-height: 0;
  background-color: #18181b;
  border: 1px solid #2e2e32;
  border-radius: 2px;
  padding: 8px;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
</style>