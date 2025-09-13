import { Component, OnInit } from '@angular/core';
import { PostServices } from '../../services/post.service';
import { Ipost } from '../../models/posts.model';
import { Observable } from "rxjs";
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  allPOstsObs$ !: Observable<Ipost[]>
  postsArr: Ipost[] = []

  constructor(private _postsService: PostServices, private _matDialog: MatDialog) { }

  ngOnInit(): void {
    this.getAllPosts()
    this.allPOstsObs$ = this._postsService.fetchAllPosts()
  }

  getAllPosts() {
    this._postsService.fetchAllPosts().subscribe({
      next: data => {
        this.postsArr = data
      },
      error: err => {
        console.log(err);
      }
    })
  }

  onPostAdd() {
    let matConfig: MatDialogConfig = new MatDialogConfig()
    matConfig.width = "600px"
    matConfig.disableClose = true

    let matDialogRef = this._matDialog.open(PostFormComponent, matConfig)
    matDialogRef.afterClosed().subscribe({
      next: (post) => {
        this.postsArr.push(post)
      },
      error: err => console.log(err)

    })
  }
  onPostRemove(id: string) {
    let getIndex = this.postsArr.findIndex(post => post.id === id)
    this.postsArr.splice(getIndex, 1)
  }
}
