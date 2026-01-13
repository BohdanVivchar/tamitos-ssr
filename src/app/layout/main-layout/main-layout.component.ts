import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../footer/footer.component';
import { ClientOnlyComponent } from '../../shared/components/client-only/client-only.component';

@Component({
  selector: 'ta-main-layout',
  imports: [HeaderComponent, RouterModule, FooterComponent, ClientOnlyComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MainLayoutComponent {}
