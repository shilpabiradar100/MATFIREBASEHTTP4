

export interface Ipost{
    title : string;
    content : string;
    userId : string;
    id:string
}

export interface IpostRes{
    [key : string] : Ipost
}