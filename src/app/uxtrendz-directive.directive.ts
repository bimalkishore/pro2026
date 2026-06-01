import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appUxtrendzDirective]'
})
export class UxtrendzDirectiveDirective implements OnInit {
//custom Directive  https://www.youtube.com/watch?v=9fMCbPlOTK8
@Input() color: string = '';   //part 1
  constructor(private el: ElementRef) { }
  ngOnInit() {
    this.el.nativeElement.style.backgroundColor = 'yellow';
    //console.log(this.el);
    this.el.nativeElement.style.padding = '10px';
    this.el.nativeElement.style.border = '1px solid black';
    this.el.nativeElement.style.borderRadius = '5px';
    this.el.nativeElement.style.fontWeight = 'bold';
    this.el.nativeElement.style.fontSize = '16px';
    this.el.nativeElement.style.textAlign = 'center';
    this.el.nativeElement.style.margin = '10px 0';
    this.el.nativeElement.style.padding = '10px';
    //part 1
   // this.el.nativeElement.classList.add('card-success');
    this.el.nativeElement.classList.add('card-waring');
    this.el.nativeElement.style.backgroundColor = this.color;
  }  
  //part 2
  @HostListener('click') 
  onClick() {
   window.scrollTo({ top: 0, behavior: 'smooth' });
}
//part 3
@HostListener('class-spin') animate = false;
 @HostListener('click') myclick() {
   this.animate = true;
    setTimeout(() => {
      this.animate = false;
 },400);
 }

}