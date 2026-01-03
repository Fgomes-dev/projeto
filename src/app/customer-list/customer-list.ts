import { Component } from '@angular/core';
import { CustomerService } from '../services/customer';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-customer-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList {
  constructor(private customer: CustomerService) {
  }

  customers: any;

  ngOnInit () {

    this.customers = this.customer.getCustomers();

  }

}
