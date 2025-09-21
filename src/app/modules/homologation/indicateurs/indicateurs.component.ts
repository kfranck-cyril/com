import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";

HC_more(Highcharts);


@Component({
  selector: 'app-indicateurs',
  templateUrl: './indicateurs.component.html',
  styleUrls: ['./indicateurs.component.scss']
})
export class IndicateursComponent implements OnInit{
  code_module = "hmlg"; //page tiitle attribute
  name_module = "Homologation"; //page tiitle attribute
  title_page = "Indicateurs de performances"; //page tiitle attribute

  highcharts: typeof Highcharts = Highcharts;
  chartOptionsPerfGlob : any;
  chartOptionsHistPerfGlob : any;
  chartOptionsMotifs : any
  chartOptionsTraitement : any
  dateDebut: any
  dateFin:any
  loader : boolean = false

  ngOnInit(): void {
    this.displayGaugePerfGlob();
    this.displayHistoryPerfGlob();
    this.displayMotifs();
    this.displayTraitement();
  }



  displayGaugePerfGlob(){
    this.highcharts = Highcharts
    this.chartOptionsPerfGlob = {
      chart: {
        type: 'gauge',
        plotBackgroundColor: null,
        plotBackgroundImage: null,
        backgroundColor:'transparent',
        plotBorderWidth: 0,
        plotShadow: false,
        height: '80%'
    },

    title: {
        text: ''
    },

    credits:{
      enabled:false,
    },

    exporting:{
      enabled:false,
    },

    pane: {
        startAngle: -90,
        endAngle: 89.9,
        background: null,
        center: ['50%', '75%'],
        size: '110%'
    },

    // the value axis
    yAxis: {
        min: 0,
        max: 100,
        tickPixelInterval: 72,
        tickPosition: 'inside',
        //tickColor: '#fff',
        tickLength: 20,
        tickWidth: 2,
        minorTickInterval: null,
        labels: {
            distance: 20,
            style: {
                fontSize: '14px',
                color:'#fff'
            }
        },
        lineWidth: 0,
        plotBands: [{
            from: 0,
            to: 50,
            color: '#DF5353', // red
            thickness: 20
        }, {
            from: 50,
            to: 75,
            color: '#DDDF0D', // yellow
            thickness: 20
        }, {
            from: 75,
            to: 100,
            color: '#55BF3B', // green
            thickness: 20
        }]
    },

    series: [{
        name: 'Performance',
        data: [55.5],
        tooltip: {
            valueSuffix: ' %'
        },
        dataLabels: {
            format: '{y} %',
            borderWidth: 0,
            color: '#fff',
            style: {
                fontSize: '20px'
            }
        },
        dial: {
            radius: '80%',
            backgroundColor: 'gray',
            baseWidth: 12,
            baseLength: '0%',
            rearLength: '0%'
        },
        pivot: {
            backgroundColor: 'gray',
            radius: 6
        }

    }]

    }

  }

  displayHistoryPerfGlob(){
    this.highcharts = Highcharts
    this.chartOptionsHistPerfGlob = {
  chart: {
      type: 'line',
      backgroundColor:'transparent'
  },
  credits:{
    enabled:false,
  },
  exporting:{
    enabled:false,
  },
  title: {
      text: '',
      style: {
        color:'#fff',
        fontSize:'13px'
    }
  },
  subtitle: {
      text: ''
  },
  xAxis: {
      categories: ['29/10', '30/10', '31/10', '01/11', '02/11', '03/11', '04/11', '05/11', '06/11', '07/11', '08/11', '09/11'],
      labels: {
        style: {
            color:'#fff'
        }
    },
  },
  yAxis: {
      min: 0,
      max: 100,
      title: {
          text: ''
      },
      labels: {
        
        style: {
            color:'#fff'
        }
    },
   /* plotBands: [{
      from: 0,
      to: 50,
      color: 'rgba(85, 191, 59, 0.2)', // green
      //thickness: 20
  }, {
      from: 50,
      to: 75,
      color: 'rgba(197, 199, 11, 0.2)', // yellow
      //thickness: 20
  }, {
      from: 75,
      to: 100,
      color: 'rgba(223, 83, 83, 0.2)', // red
      thickness: 20
  }]*/
  },
  tooltip: {
    pointFormat: 'La performance a atteint {point.y:,.1f}%',
    enabled: true
},
  plotOptions: {
      line: {
          dataLabels: {
              enabled: false
          },
          enableMouseTracking: true
      }
  },
  series: [{
      name: 'Jour',
      data: [16.0, 18.2, 23.1, 27.9, 92.2, 76.4, 79.8, 88.4, 35.5, 29.2,
          22.0, 17.8]
  }]


    }
  }

  displayMotifs(){
    this.highcharts = Highcharts
    this.chartOptionsMotifs = {
      chart: {
          type: 'packedbubble',
          height: '100%',
          backgroundColor:'transparent',
      },
      exporting:{
        enabled : false
      },
      title: {
          text: '',
          align: 'left'
      },
      tooltip: {
          useHTML: true,
         pointFormat: ' {point.value}'
      },
      plotOptions: {
          packedbubble: {
              minSize: '30%',
              maxSize: '120%',
              zMin: 0,
              zMax: 1000,
              layoutAlgorithm: {
                  splitSeries: false,
                  gravitationalConstant: 0.05,
                  dragBetweenSeries: true,
              },
              dataLabels: {
                  enabled: true,
                  format: '{point.name}<br><span style="font-size:15px;">{point.value}</span>',
                  filter: {
                      property: 'y',
                      operator: '>',
                      value: 0
                  },
                  style: {
                      color: '#fff',
                      textOutline: 'none',
                      fontWeight: 'bold',
                      textAlign:'center'
                      //fontSize:'20px'
                  }
              }
          }
      },
      legend :{
        itemStyle: {
          color:'#fff'
      }
    },
      series: [
          {
          name: 'Nom',
          data:[{value: 895, name: 'Nom',}]
          },
          {
          name: 'Date de naissance',
          data:[{value: 14, name: 'Date de naissance'}]
          },
          {
          name: 'Numéro Pièce',
          data:[{value: 3348,  name: 'Numéro Pièce'}]
          },
          {
          name: 'Prénoms',
          data:[{value: 51,name: 'Prénoms'}]
          }
          
        ]
  }
  

  }

  displayTraitement(){
    this.highcharts = Highcharts
    this.chartOptionsTraitement = {
      chart: {
          type: 'column',
          backgroundColor:'transparent',
      },
      exporting:{enabled : false},
      title: {
          text: '',
          align: 'left'
      },
      subtitle: {
          text: '',
          align: 'left'
      },
      xAxis: {
          categories: ['Manuel', 'Automatique'],
          labels: {
            style: {
                color:'#fff'
            }
        },
      },
      yAxis: {
          min: 0,
          title: {
              text: 'Pourcentage',
              color:'#fff'
          },
          labels: {
            style: {
                color:'#fff'
            }
        },
      },
      tooltip: {
          pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b> ({point.percentage:.0f}%)<br/>',
          shared: true
      },
      plotOptions: {
          column: {
              stacking: 'percent',
              dataLabels: {
                  enabled: true,
                  format: '{point.percentage:.0f}%'
              }
          }
      },
      legend :{
          itemStyle: {
            color:'#fff'
        }
      },
      series: [{
          name: 'Valides',
          data: [2010, 1735],
          color:"green",
      }, {
          name: 'Valides lite',
          data: [2940, 1530],
          color:"yellow"
      }, {
          name: 'Invalides',
          data: [130, 700],
          color:"red"
      }]
  }
  

  }


}
