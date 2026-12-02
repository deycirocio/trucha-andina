import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renderiza un único h1', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('h1').length).toBe(1);
  });
});
