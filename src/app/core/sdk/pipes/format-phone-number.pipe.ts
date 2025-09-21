import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appFormatPhoneNumber]'
})
export class FormatPhoneNumberDirective implements OnInit {

  @Input('appFormatPhoneNumber') phoneNumber: string;

  constructor(private elementRef: ElementRef) { }

  ngOnInit() {
    if (this.phoneNumber && typeof this.phoneNumber === 'string') {
      const formattedPhoneNumber = this.formatPhoneNumber(this.phoneNumber);
      this.elementRef.nativeElement.textContent = formattedPhoneNumber;
    }
  }

  private formatPhoneNumber(phoneNumber: string): string {
    return phoneNumber.replace(/(\d{2})(?=\d)/g, '$1 ');
  }
}
