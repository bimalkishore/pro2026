import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProserviceService {

  constructor( private http: HttpClient) { }

  GetAlldata(id: string | number ){
    return this.http.get(`https://fakestoreapi.com/products/${id}`);
  }
  
  getdataloop(){
    return this.http.get(`https://fakestoreapi.com/products`);
  }

}
