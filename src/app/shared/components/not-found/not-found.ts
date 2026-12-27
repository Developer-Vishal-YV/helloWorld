import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  selector: 'app-not-found',
  templateUrl: './not-found.html',
})
export class NotFound {

  statusCode : number = 404;
  statusDescription : string = "Page Not Found!";
  buttonName : string = "Back To Home Page";

}
