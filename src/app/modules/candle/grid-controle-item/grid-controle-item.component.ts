import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-grid-controle-item',
  templateUrl: './grid-controle-item.component.html',
  styleUrls: ['./grid-controle-item.component.scss']
})
export class GridControleItemComponent implements OnInit{

  constructor(private router:Router){

  }


  HighchartsControle: typeof Highcharts = Highcharts;
  chartControleOptions;

  @Input()
  public testsFailed :number;
  @Input()
  public testsTotal :number;
  @Input()
  public ref:string;
  @Input()
  public cname:string;
  @Input()
  public cid:string;
  @Input()
  public misajour:string;

  testsSuccess : number = 0

  ngOnInit(): void {
    this.showControlePie();
  }
  goToPageControl(id){
this.router.navigate(['/candle/control-page/'+Number(id)])
  }

  showControlePie(){

    this.testsSuccess = this.testsTotal - this.testsFailed
    const percenttestsSucces = (this.testsSuccess / this.testsTotal)*100;

    this.HighchartsControle = Highcharts;
    this.chartControleOptions =  {
        title: {
            text: '',
            align: 'center'
        },
        subtitle: {
            useHTML: true,
            text: '<div class="chart-success"><span>'+percenttestsSucces.toFixed(0)+'%</span><br>de succès</div>',
            floating: true,
            verticalAlign: 'middle',
            y: 13
        },
        plotOptions: {
          series: {
              borderWidth: 0,
              colorByPoint: true,
              //type: 'pie',
              size: '140%',
              innerSize: '80%',
              dataLabels: {
                  enabled: false,
                  crop: true,
                  distance: '-10%',
                  style: {
                      fontWeight: 'bold',
                      fontSize: '16px'
                  },
                  connectorWidth: 0
              }
          }
        },
        colors: ['#32C832', '#CD3C14'],
        series: [
          { name:'Nombre de tests',
            type: 'pie',
            data: [this.testsSuccess,this.testsFailed],
          },
        ],
    };

  }

}
