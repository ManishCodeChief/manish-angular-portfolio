import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section not-found">
      <div class="container">
        <p class="eyebrow">404</p>
        <h1 class="section-title">This route doesn't exist yet.</h1>
        <p class="section-sub">Let's get you back to solid ground.</p>
        <a class="btn btn-primary" routerLink="/">Back home</a>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      padding-top: 200px;
      padding-bottom: 160px;
      text-align: center;
    }
    .not-found .btn {
      margin-top: 24px;
    }
  `,
})
export class NotFoundComponent {}
