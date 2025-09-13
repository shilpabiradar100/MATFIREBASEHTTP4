import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { PostServices } from '../../services/post.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Ipost } from '../../models/posts.model';
import { Observable, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnDestroy {
  postsForm !: FormGroup;
  isEditMode: boolean = false;
  editPostObj !: Ipost;
  destory$  = new Subject<void>()
  userIdArr: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  constructor(private _postService: PostServices, private _matDialogRef: MatDialogRef<PostFormComponent>, @Inject(MAT_DIALOG_DATA) postObj: Ipost) {
    this.createPostsForm()
    console.log(postObj);
    if (postObj) {
      this.editPostObj = postObj
      this.isEditMode = true
      this.postsForm.patchValue(postObj)
    }
  }
  ngOnInit(): void {

  }
  createPostsForm() {
    this.postsForm = new FormGroup({
      title: new FormControl('', [Validators.required]),
      content: new FormControl('', [Validators.required]),
      userId: new FormControl('', [Validators.required])
    })
  }
  onPostSubmit() {
    if (this.postsForm.valid) {
      let postObj = this.postsForm.value
      console.log(postObj);
      this.postsForm.reset()
      this._postService.craeatePost(postObj)
      .pipe(
        takeUntil(this.destory$)
      )
      .subscribe({
        next: res => {
          /// res was get id always
          console.log(res)
          //api call success >> send this object to dashboard
          this._matDialogRef.close({ ...postObj, id: res.name })
        },
        error: err => console.log(err)
      })
    }
  }

  onUpdate() {
    //get update object from with id
    if (this.postsForm.valid) {
      let UPDATE_OBJ: Ipost = {
        ...this.postsForm.value,
        id: this.editPostObj.id
      }
      console.log(UPDATE_OBJ);

      //Api call using postService
      this._postService.updatePost(UPDATE_OBJ).subscribe({
        next: (data) => {
          console.log(data);
          this.postsForm.reset()
          this.isEditMode = false;
          this._matDialogRef.close(UPDATE_OBJ)
        },
        error: err => console.log(err)

      })
      //callBackFun is
    }




  }

  ngOnDestroy(): void {
    this.destory$.next()
    this.destory$.unsubscribe()
  }
}
