import { Component } from '@angular/core';
import { CustomerService } from '../services/customer';
import { ActivatedRoute, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer-details',
  imports: [RouterLink, RouterModule],
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css',
})
export class CustomerDetails {
 //aqui é injetar
  constructor(private route: ActivatedRoute, private customerService: CustomerService) {

  }

  customer: any ;
  ngOnInit() {

    //pegar o id da URL
    let id= this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      this.customer = this.customerService.getById(+id);

    }

  }

}
