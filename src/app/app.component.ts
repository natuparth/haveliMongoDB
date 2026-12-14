import { Component, ChangeDetectionStrategy } from "@angular/core";
import { Router } from "@angular/router";
import { config } from "rxjs";
import { AuthService } from "./Services/authService/auth.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  title = "myProject";
  constructor(
    private router: Router,
    private authservice: AuthService,
  ) {
    // const db=firebase.firestore();
    // db.settings({timestampsInSnapshots:true});
    // if(authservice.getUserAuthenticated())
    // {
    //   router.navigate(['/main/grocery']);
    // } else {
    //   router.navigate(['/home/login'])
    // }
    console.log("app component instantiated");
  }
}
