
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { GetFileUlsModel } from 'src/app/core/sdk/models/homologation/get_file_urls.model';
import { HomologationUserDxc } from 'src/app/core/sdk/models/homologation/homogation_result.model';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent{

  @Input() itemHomologationModel :HomologationUserDxc
  @Input() itemGetFileUls$: Observable<GetFileUlsModel>;
  @Output() viewImage = new EventEmitter<string>();



  itemShow(value: string) {
    this.viewImage.emit(value);
  }


}
