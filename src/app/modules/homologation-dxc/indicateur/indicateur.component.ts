import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable, switchMap } from 'rxjs';



import * as Highcharts from 'highcharts';
import HC_more from 'highcharts/highcharts-more';
import { HomologationDashboardDxcService } from 'src/app/core/sdk/http/homologation-dashboard-dxc.service';
import { DataHomologationDossier, DataHomologationFrauders, DataHomologationGlobalPerfom } from 'src/app/core/sdk/models/homologation/super_frauders.model';

HC_more(Highcharts);


@Component({
  selector: 'app-indicateur',
  templateUrl: './indicateur.component.html',
  styleUrls: ['./indicateur.component.scss'],
  providers: [DialogService, ConfirmationService, MessageService] 
})
export class IndicateurComponent implements OnInit{

  constructor( public dialogService: DialogService, private fb: FormBuilder, public homologationDashboardDxcService:HomologationDashboardDxcService,
    
  ) {}

    ref: DynamicDialogRef | undefined;
    startDate: number | string  =20240710 
    endDate: number | string = 20240710
    
    filterSuperFrauderByDateForm: FormGroup;
    filterSuperFrauderBySearchForm: FormGroup;
    search: string = ''
    page_size:number = 10
    page:number = 1
    homologationFrauders$:Observable<DataHomologationFrauders[]>
    totalHomologationFrauders$:Observable<number>
    performHomologationFrauders$:Observable<number>
    loaderHomologationFrauders$:Observable<boolean>
    homologationDossier$:Observable<DataHomologationDossier>
    
    totalDossiers$:Observable<number>
    dossiersValides$:Observable<number>
    dossiersInvalides$:Observable<number>
    globalPerform$:Observable<DataHomologationGlobalPerfom>

    totalDossiersValide = 5020; 
    totalDossiersInvalide = 6020;
  
    Highcharts: typeof Highcharts = Highcharts;
    HighchartsColumn: typeof Highcharts = Highcharts; 
    HighchartsPacked: typeof Highcharts = Highcharts; 
   
  
    chartOptionsColumn: any; 
    chartOptionsGauge: any;
    chartOptionsPackedBubble: any;
     
    ngOnInit(): void {
      const today = new Date().toISOString().split('T')[0];
      console.log("today", today);

      this.filterSuperFrauderByDateForm = this.fb.group({
        startDatePicker: [today],
        endDatePicker: [today],
      });
      this.startDate = this.transformDate(this.filterSuperFrauderByDateForm.value.startDatePicker)
      console.log("this.startDate", this.startDate);
      this.endDate = this.transformDate(this.filterSuperFrauderByDateForm.value.endDatePicker)
      console.log("this.endDate", this.endDate);

      this.filterSuperFrauderBySearchForm = this.fb.group({
        searchInput: [''],
      });
      this.filterSuperFrauderBySearchForm.controls.searchInput.valueChanges.pipe(
        switchMap(
          (el:any)=>{
            this.search = el
            console.log("this.endDate =>", this.endDate); 
           return this.homologationDashboardDxcService.findAllHomologationFrauders(this.startDate, this.endDate, this.page_size, this.page, this.search)
          
          }
        )
      ).subscribe()

      
      
      this.PackedBubbleChart();
      this.homologationDashboardDxcService.findAllHomologationFrauders(this.startDate, this.endDate, this.page_size, this.page, this.search).subscribe()
      this.homologationFrauders$ = this.homologationDashboardDxcService.homologationFraudersObs$
      this.totalHomologationFrauders$ = this.homologationDashboardDxcService.totalObs$
      
      this.loaderHomologationFrauders$ = this.homologationDashboardDxcService.loaderObs$
      
      this.totalDossiers$ =  this.homologationDashboardDxcService.totalDossiersObs$
      this.dossiersValides$ =  this.homologationDashboardDxcService.dossiersValidesObs$
      this.dossiersValides$.subscribe(
        (el:any)=>{console.log("el", el);
        }
      )
      this.dossiersInvalides$ =  this.homologationDashboardDxcService.dossiersInvalidesObs$

      this.homologationDashboardDxcService.findAllHomologationGlobalPerform(this.startDate, this.endDate).subscribe()
      this.globalPerform$ =  this.homologationDashboardDxcService.globalPerformObs$
      this.globalPerform$ .subscribe(
        (el:any)=>{
          console.log("el perform", el.global_perfom);
          
          this.GaugeChart(el.global_perfom)
        }
      )
      
      

      this.homologationDashboardDxcService.findAllHomologationDossier(this.startDate, this.endDate).subscribe()
      this.homologationDossier$ = this.homologationDashboardDxcService.homologationDossierObs$
      this.homologationDossier$.subscribe(
        (el)=>{
          console.log("dossier el", el);
          
        }
      )

    }


    loadHomologationFrauders(event){
      this.page = (event.first / event.rows) + 1
      this.homologationDashboardDxcService.findAllHomologationFrauders(this.startDate, this.endDate, this.page_size, this.page, this.search).subscribe()
      
    }

   
  
    GaugeChart(data) {
      this.chartOptionsGauge = {
        chart: {
          type: 'gauge',
          height: '', 
          width: '',
          backgroundColor:'transparent'
        },
        title: {
          text: '' 
        },
        pane: {
          startAngle: -90,
          endAngle: 90,
          size: '100%',
          background: []  
        },
        yAxis: {
          min: 0,
          max: 200,
          tickPixelInterval: 50,
          tickPosition: '',
          labels: {
            style: {
              fontSize: '12px' 
            }
          },
          lineWidth: 0,
          plotBands: [{
            from: 0,
            to: 100,
            color: '#B5E8F7', 
            thickness: 20 
          }, {
            from: 100,
            to: 150,
            color: '#4BB4E6', 
            thickness: 20 
          }, {
            from: 150,
            to: 200,
            color: '#085EBD', 
            thickness: 20 
          }]
        },
        series: [{
          type: 'gauge', 
          name: 'Speed',
          data: [ data],
          tooltip: {
            valueSuffix: '%' 
          },
        }]
      };
    }
  
    filter(){
      let formValues = this.filterSuperFrauderByDateForm.value;
      console.log("this.startDate", this.startDate);
      let formatStartDate =  this.transformDate(formValues.startDatePicker)
      let formatEndDate =  this.transformDate(formValues.endDatePicker)
      
      this.startDate = formatStartDate
      this.endDate = formatEndDate
      console.log("this.startDate", this.startDate);
      
      
      this.homologationDashboardDxcService.findAllHomologationFrauders(this.startDate,this.endDate, this.page_size, this.page, this.search).subscribe()
      this.homologationDashboardDxcService.findAllHomologationDossier(this.startDate,this.endDate).subscribe()
      this.homologationDashboardDxcService.findAllHomologationGlobalPerform(this.startDate,this.endDate).subscribe()
  
    }
  
    PackedBubbleChart() {
      this.chartOptionsPackedBubble = {
        chart: {
          type: 'packedbubble', 
          height: '100%' 
        },
        title: {
          text: '', 
        },
        legend: {
          enabled: false 
        },
        tooltip: {
          useHTML: true,
          pointFormat: '<b>{point.name}:</b> {point.value}</sub>' 
        },
        plotOptions: {
          packedbubble: {
            minSize: '20%', 
            maxSize: '130%',
            zMin: 0, 
            zMax: 1000, 
            
            dataLabels: {
              enabled: true, 
              format: '{point.name}', 
              filter: {
                property: 'y',
                operator: '>',
                value: 50 
              },
              style: {
                color: 'black', 
                textOutline: 'none',
                fontWeight: 'normal' 
              }
            }
          }
        },
        series: [{
          data: [
            { name: 'Photo flou', value: 767.1, color: '#4BB4E6' } 
          ]
        }, {
          data: [
            { name: 'Nom', value: 93.9, color: '#B5E8F7' } 
          ]
        }, {
          data: [
            { name: 'Prenom', value: 93.9, color: '#50BE87' } 
          ]
        }, {
          data: [
            { name: 'numero', value: 10540.8, color: '#085EBD' } 
          ]
        }]
      };
    }

    transformDate(date) {
      return date.replace(/-/g, "");
    }

}
