import { type ComponentFixture, TestBed } from '@angular/core/testing';
import type { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { CelsiusDialComponent } from './celsius-dial.component';

describe('CelsiusDialComponent', () => {
  let component: CelsiusDialComponent;
  let fixture: ComponentFixture<CelsiusDialComponent>;
  let needle: DebugElement;
  let lcd: DebugElement;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [CelsiusDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(CelsiusDialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    needle = fixture.debugElement.query(By.css('.needle'));
    lcd = fixture.debugElement.query(By.css('.lcd'));
  });

  it('should render default temperature', () => {
    expect(component).toBeTruthy();
    expect(component.temperature).toBe(20);
    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toMatch(/20.*C/);
  });

  it('should update temperature when temperature changes', () => {
    fixture.componentRef.setInput("temperature", 37);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(34)');
    expect(needle.attributes.transform).toBe('rotate(34)');
    expect(lcd.nativeElement.textContent).toMatch(/37.*C/);

    fixture.componentRef.setInput("temperature", 20);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toMatch(/20.*C/);
  });

  it('should not update temperature for other changes', () => {
    fixture.componentRef.setInput("temperature", 37);
    fixture.detectChanges();

    component.ngOnChanges({});
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(34)');
    expect(needle.attributes.transform).toBe('rotate(34)');
  });
});
