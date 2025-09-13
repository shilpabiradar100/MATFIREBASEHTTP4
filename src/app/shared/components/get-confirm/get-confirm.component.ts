import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent {
  msg !: string;
  constructor(private _matDialgRef : MatDialogRef<GetConfirmComponent>,@Inject(MAT_DIALOG_DATA) dMsg : string){
    this.msg = dMsg
  }

  onClose(flag:boolean){
    this._matDialgRef.close(flag)
  }
}
