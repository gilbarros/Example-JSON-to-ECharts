var dom = document.getElementById('chart-container');
var myChart = echarts.init(dom, null, {
  renderer: 'canvas',
  useDirtyRect: false
});

fetch('data.json')
  .then(response => response.json())
  .then(data => {
    var option = {
      title: {
        text: data.title,
        left: 'center'
      },
      xAxis: {
        type: 'category',
        data: data.xAxis,
        name: data.xAxisName
      },
      yAxis: {
        type: 'value',
        name: data.yAxisName
      },
      series: [
        {
          data: data.series,
          type: 'line',
          smooth: true,
          name: data.seriesName
        }
      ],
      tooltip: {
        trigger: 'axis'
      }
    };

    myChart.setOption(option);
  });

window.addEventListener('resize', myChart.resize);