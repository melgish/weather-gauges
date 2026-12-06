import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { type DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FahrenheitDialComponent } from './fahrenheit-dial.component';

describe('FahrenheitDialComponent', () => {
  let component: FahrenheitDialComponent;
  let fixture: ComponentFixture<FahrenheitDialComponent>;
  let needle: DebugElement;
  let lcd: DebugElement;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [FahrenheitDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(FahrenheitDialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    needle = fixture.debugElement.query(By.css('.needle'));
    lcd = fixture.debugElement.query(By.css('.lcd'));
  });

  it('should render default temperature', () => {
    expect(component).toBeTruthy();
    expect(component.temperature).toBe(60);
    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toMatch(/60.*F/);
  });

  it('should update temperature when temperature changes', () => {
    fixture.componentRef.setInput("temperature", 75);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(21)');
    expect(needle.attributes.transform).toBe('rotate(21)');
    expect(lcd.nativeElement.textContent).toMatch(/75.*F/);

    fixture.componentRef.setInput("temperature", 60);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toMatch(/60.*F/);
  });

  it('should not update temperature for other changes', () => {
    fixture.componentRef.setInput("temperature", 60);
    fixture.detectChanges();

    component.ngOnChanges({ });
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toMatch(/60.*F/);
  });
});
