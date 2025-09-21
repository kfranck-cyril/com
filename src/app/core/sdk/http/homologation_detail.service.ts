import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import {
    DataHomologation,
    RootHomologation,
} from '../models/homologation/homogation_result.model';
import { HttpClient } from '@angular/common/http';
import {
    BehaviorSubject,
    Observable,
    Subject,
    map,
    tap,
    switchMap,
} from 'rxjs';

interface SearchResult {
    listHomologation: DataHomologation[];
    total: number;
    perform:number;

}
interface State {
    page: number;
    pageSize: number;
    msisdn: string;
    start_date: string;
    end_date: string;
    compliance: string;

}

@Injectable({ providedIn: 'root' })
export class HomologationDetailService extends BaseService {
    private loading = new BehaviorSubject<boolean>(true);
    private search = new Subject<void>();
    private dataHomologations = new BehaviorSubject<DataHomologation[]>([]);
    private total = new BehaviorSubject<number>(0);
    private perform = new BehaviorSubject<number>(0);
    private state: State = {
        page: 1,
        pageSize: 10,
        msisdn: '',
        start_date: '',
        end_date: '',
        compliance: '',
       
    };

    constructor(
        public http: HttpClient
    ) {
        super(http);
    }

    get _startDate() {
        return this.state.start_date;
    }
    get _endDate() {
        return this.state.end_date;
    }
    get _msisdn(){
        return this.state.msisdn;
    }
    get _dataHomologations() {
        return this.dataHomologations.asObservable();
    }
    get _total() {
        return this.total.asObservable();
    }
    get _loading() {
        return this.loading.asObservable();
    }
    get _page() {
        return this.state.page;
    }
    get _pageSize() {
        return this.state.pageSize;
    }

    get _compliance() {
        return this.state.compliance;
    }

    get _perform() {
        return this.perform.asObservable();
    }

    set _page(page: number) {
        this._set({ page });
    }
    set _pageSize(pageSize: number) {
        this._set({ pageSize });
    }

    set _startDate(start_date: string) {
        this._set({ start_date });
    }
    set _endDate(end_date: string) {
        this._set({ end_date });
    }

    set _compliance(compliance: string) {

        this._set({ compliance })
    }

    set _msisdn(msisdn:string){

        this._set({msisdn})
    }



    private _set(patch: Partial<State>) {
        Object.assign(this.state, patch);
        this.search.next();
        // this.filter.next()
    }

    makeSearch() {
        this.search
            .pipe(
                tap(() => this.loading.next(true)),
                switchMap(() => this._search()),
                tap(() => this.loading.next(false))
            )
            .subscribe((result) => {
                this.dataHomologations.next(result.listHomologation);
                this.total.next(result.total);
                this.perform.next(result.perform)
            });
        this.search.next();
    }

    _search(): Observable<SearchResult> {
        const { page, msisdn, start_date, end_date, compliance } = this.state;

        return this.getData(
            `homologation/details/?start_date=${start_date}&end_date=${end_date}&page=${page}&compliant=${compliance}&msisdn=${msisdn}`
        ).pipe(
            map((resp: RootHomologation) => {
                let listHomologation: DataHomologation[] = [];

                listHomologation = resp.datas;

                const total = resp.total_size;
                const perform = resp.perform
                return { listHomologation, total , perform };
            })
        );
    }

    

    updateIsVerifiedValue(idNomad , data){

        return this.create(`homologation/validation/${idNomad}/`,data);
    }

    // Fonction pour formater la date
    formatModelDate(date): string {
        if (!date) {
            return ''; // Retourne une chaîne vide si la date n'est pas définie
        }

        const year = date.year.toString();
        const month = this.padZero(date.month);
        const day = this.padZero(date.day);

        return `${year}${month}${day}`;
    }

    padZero(value: number): string {
        return value < 10 ? `0${value}` : value.toString();
    }


    formatDate(date: Date) {
        const year = date.getFullYear().toString();
        let month = (date.getMonth() + 1).toString();
        let day = date.getDate().toString();
        if (date.getMonth() + 1 < 10) {
            month = '0' + month;
        }
        if (date.getDate() < 10) {
            day = '0' + day;
        }
        return year + month + day;
    }


}
