import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

type InputType = "text" | "email" | "password"

@Component({
  selector: 'app-primary-input',
  imports: [
    ReactiveFormsModule
  ],
  providers:[
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PrimaryInput),
      multi: true
    }
  ],
  templateUrl: './primary-input.html',
  styleUrl: './primary-input.scss'
})
export class PrimaryInput implements ControlValueAccessor {
  
  @Input() type: InputType = "text";
  @Input() placeholder: string = "";
  @Input() label: string = "";
  @Input() inputName: string = "";
  
  value: string =''
  onTouche: any = () => {}
  onChage: any = () => {}

  onInput(event: Event){
    const value = (event.target as HTMLInputElement).value
    this.onChage(value)
  }

  writeValue(value: any): void {
    this.value = value
  }

  registerOnChange(fn: any): void {
    this.onChage = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouche = fn
  }
  setDisabledState(isDisabled: boolean): void {}


}
