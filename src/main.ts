import { provideHttpClient } from '@angular/common/http';
import {
  effect,
  signal,
  Component,
  provideZonelessChangeDetection,
  resource,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { facts } from './facts';

@Component({
  selector: 'app-root',
  imports: [],
  template: `<h2>Get facts on numbers from 0-3.</h2>
  <input type="number" min="0" max="6" setp="1" value="0" (input)="setValue($event)">
@if(testResource.hasValue()) {
  <div>Facts:</div>
  @for (item of testResource.value(); track $index) {
    <div>
      {{$index + 1}}: {{item}}
    </div>
  }
}
@if(testResource.error()) {
  <div>ERROR: {{testResource.error()?.message}}</div>
}
<div>STATUS: {{testResource.status()}}</div>
  `,
})
export class App {
  protected selectedNumber = signal(0);
  private mockResponse = facts;

  setValue(event: any) {
    this.selectedNumber.set(event.target.value);
  }

  testResource = resource({
    params: () => this.selectedNumber(),
    loader: ({ params }) => {
      return this.fetchData(params);
    },
    // defaultValue: []
  });

  async fetchData(params: number): Promise<string[]> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          if (params > 3) {
            throw new Error('Something went wrong!');
          }
        } catch (err: any) {
          reject(err);
        }
        resolve(this.mockResponse[params]);
      }, 3000);
    });
  }
}

bootstrapApplication(App, {
  providers: [provideHttpClient(), provideZonelessChangeDetection()],
});
