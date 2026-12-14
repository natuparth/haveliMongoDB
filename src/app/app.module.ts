import { BrowserModule } from "@angular/platform-browser";
import { SharedModule } from "src/shared/shared.module";
import { NgModule } from "@angular/core";
import { provideHighcharts } from "highcharts-angular";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { ItemFilterPipe } from "./item-filter.pipe";
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from "@angular/common/http";
import { AuthInterceptor } from "./Services/authService/auth-interceptor";
import { ErrorComponent } from "./error/error.component";
@NgModule({
  declarations: [AppComponent, ItemFilterPipe, ErrorComponent],
  bootstrap: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
  ],
  providers: [
    provideHighcharts({ instance: () => import("highcharts") }),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
  ],
})
export class AppModule {}
