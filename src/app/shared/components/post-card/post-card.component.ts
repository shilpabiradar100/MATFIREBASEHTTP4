import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ipost } from '../../models/posts.model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostServices } from '../../services/post.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent {
  @Input() postObj !: Ipost;
  @Output () removePostEvent  = new EventEmitter()
  constructor(private _matDialog: MatDialog,private _postService:PostServices) { }

  onEdit() {
    //Open matDialog with PostFormComponent
    let matConfig: MatDialogConfig = new MatDialogConfig()
    matConfig.width = "600px";
    matConfig.data = this.postObj
    let matDialogRef = this._matDialog.open(PostFormComponent, matConfig)
    //Patch Data
    matDialogRef.afterClosed().subscribe({
      next: res => this.postObj = res,
      error: err => console.error(err)

    })
  }
  onRemove(){
    // mat dialog opne
    let matConfig : MatDialogConfig = new MatDialogConfig()
    matConfig.width = "600px",
    matConfig.disableClose = true
    matConfig.data = `Are sure,youy want to remove ${this.postObj.title}`
    let matDialogRef = this._matDialog.open(GetConfirmComponent,matConfig)
    //getConfirm
    matDialogRef.afterClosed().subscribe(res => {
      if(res){
        this._postService.removePost(this.postObj.id).subscribe({
          next : (data) => {
            console.log(data);
            this.removePostEvent.emit(data)
          },
          error : (err) => console.log(err)
        })
      }
    })
    //API call to remove data using postService


    //remove this card form UI


    
  }
}
