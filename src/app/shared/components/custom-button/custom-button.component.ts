import { Component, input } from '@angular/core';

@Component({
  selector: 'app-custom-button',
  imports: [],
  templateUrl: './custom-button.component.html',
  styleUrl: './custom-button.component.scss',
})
export class CustomButtonComponent {
  text = input.required<string>();
  type = input<'button' | 'submit'>('submit');
  loading = input<boolean>(false);
  disabled = input.required<boolean>();
}
