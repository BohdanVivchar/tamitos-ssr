import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CharityCardComponent } from './charity-card/charity-card.component';
import { TranslateModule } from '@ngx-translate/core';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-charity',
  imports: [CharityCardComponent, TranslateModule],
  templateUrl: './charity.component.html',
  styleUrl: './charity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharityComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'TAMITOS - Charity',
      description:
        'Podporte charitné aktivity Tamitos. Pomáhame deťom s autizmom a šírime povedomie o empatii a porozumení.',
      url: 'https://tamitos.com/charity',
    });
  }
}
