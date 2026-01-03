import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  
  constructor () { }

  private customers = [
      {id: 1, nome: 'João'},
      {id: 2, nome: 'Victor'},
      {id: 3, nome: 'Vanessa'},
     
    ];
  //competencia do customerService guardar a lista de  clientes//
  getCustomers() {

    return this.customers;       
  }
  getById(id: number) {
    let customer = this.customers.find((c) =>  {
      return c.id=== id;
    });

    return customer;
  }
  
}
