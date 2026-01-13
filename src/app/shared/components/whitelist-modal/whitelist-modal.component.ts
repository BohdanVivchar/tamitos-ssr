import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonComponent } from '../button/button.component';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

@Component({
  selector: 'ta-whitelist-modal',
  imports: [ReactiveFormsModule, CommonModule, ButtonComponent, ClickOutsideDirective],
  templateUrl: './whitelist-modal.component.html',
  styleUrl: './whitelist-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class WhitelistModalComponent {
  dialogRef = inject<DialogRef<string>>(DialogRef<string>);
  tamitosDropdownOpen = false;

  profileForm = new FormGroup({
    name: new FormControl(''),
    country: new FormControl(''),
    message: new FormControl(''),
    xAccount: new FormControl(''),
    tamitosId: new FormControl(''), // 👈 new control
  });

  closeModal() {
    this.dialogRef.close();
  }

  countries = [
    { code: 'us', name: 'United States' },
    { code: 'uk', name: 'United Kingdom' },
    { code: 'ca', name: 'Canada' },
    { code: 'de', name: 'Germany' },
    { code: 'fr', name: 'France' },
    { code: 'es', name: 'Spain' },
    { code: 'it', name: 'Italy' },
    { code: 'ru', name: 'Russia' },
    { code: 'jp', name: 'Japan' },
    { code: 'in', name: 'India' },
  ];

  tamitos = [
    {
      id: '1',
      name: 'Tamitos 01',
      image: '/assets/images/whitelist-page/hero/img.png',
    },
    {
      id: '2',
      name: 'Tamitos 02',
      image: '/assets/images/whitelist-page/hero/img2.png',
    },
    {
      id: '3',
      name: 'Tamitos 03',
      image: '/assets/images/whitelist-page/hero/img3.png',
    },
    {
      id: '4',
      name: 'Tamitos 04',
      image: '/assets/images/whitelist-page/hero/img4.png',
    },
    {
      id: '5',
      name: 'Tamitos 05',
      image: '/assets/images/whitelist-page/hero/img5.png',
    },
  ];

  handleSubmit() {}
  dropdownOpen = false;

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selectCountry(code: string) {
    this.profileForm.get('country')?.setValue(code);
    this.dropdownOpen = false;
  }

  get selectedCountryName(): string {
    const code = this.profileForm.get('country')?.value;
    const country = this.countries.find((c) => c.code === code);
    return country ? country.name : 'Select your country';
  }
  selectTamitos(id: string) {
    this.profileForm.get('tamitosId')?.setValue(id);
  }
  get selectedTamitosName(): string {
    const id = this.profileForm.get('tamitosId')?.value;
    const t = this.tamitos.find((t) => t.id === id);
    return t ? t.name : '';
  }

  get selectedTamitosImage(): string {
    const id = this.profileForm.get('tamitosId')?.value;
    const t = this.tamitos.find((t) => t.id === id);
    return t ? t.image : 'Select a Tamitos';
  }
  toggleTamitosDropdown() {
    this.tamitosDropdownOpen = !this.tamitosDropdownOpen;
  }
}
