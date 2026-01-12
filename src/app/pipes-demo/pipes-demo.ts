import { Component } from '@angular/core';
import { DatePipe, LowerCasePipe, UpperCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, PercentPipe, TitleCasePipe,} from '@angular/common';

@Component({
selector: 'app-pipes-demo',
standalone: true,
imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, PercentPipe, TitleCasePipe],
templateUrl: './pipes-demo.html',
styleUrls: ['./pipes-demo.css']
})
export class PipesDemo {
presentDate = new Date();
fullName = 'Adrian Elijah A. San Pedro';
price = 20000;
Fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"];
decimalNum1: number = 8.7589623;
decimalNum2: number = 5.43;
decimalNum3: number = 3.23567;
decimalNum4: number = 4.28989;
decimalNum5: number = 1.3467;
demo_sents = 'weewoo'




}
