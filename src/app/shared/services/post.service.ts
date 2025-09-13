import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable, retry } from "rxjs";
import { environment } from "src/app/environments/environment.prod";
import { Ipost } from "../models/posts.model";


@Injectable({
    providedIn : 'root'
})

export class PostServices{
    BASE_URL : string = `${environment.BASE_URL}`
    POST_URL : string = `${environment.BASE_URL}/posts.json`

    constructor(private _http : HttpClient){}

    fetchAllPosts():Observable<Ipost[]>{
        return this._http.get<any>(this.POST_URL)
                                        .pipe(
                                            map(data =>{
                                                let postsArr : Ipost[] = []
                                                for (const key in data){
                                                    postsArr.push({
                                                        ...data[key],
                                                        id: key
                                                    }) 
                                                }
                                                return postsArr
                                            })
                                          
                                        )
    }
    craeatePost(postObj:Ipost):Observable<{name:string}>{
        return this._http.post<any>(this.POST_URL,postObj)
    }
    updatePost(updateObj:Ipost):Observable<Ipost>{
        let UPDATE_URL =  `${this.BASE_URL}/posts/${updateObj.id}.json`
        return this._http.patch<Ipost>(UPDATE_URL,updateObj)
    }
    removePost(id:string):Observable<any>{
        let REMOVE_URL =  `${this.BASE_URL}/posts/${id}.json`;
        return this._http.delete<any>(REMOVE_URL)
    }
}   