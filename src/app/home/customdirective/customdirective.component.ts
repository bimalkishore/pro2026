import { Component } from '@angular/core';
import { UxtrendzDirectiveDirective } from "../../uxtrendz-directive.directive";

@Component({
  selector: 'app-customdirective',
  imports: [UxtrendzDirectiveDirective],
  templateUrl: './customdirective.component.html',
  styleUrl: './customdirective.component.css'
})
export class CustomdirectiveComponent {

}
