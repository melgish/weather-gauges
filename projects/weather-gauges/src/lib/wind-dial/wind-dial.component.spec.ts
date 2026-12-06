import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement, SimpleChange } from '@angular/core';
import { WindDialComponent } from './wind-dial.component';

describe('WindDialComponent', () => {
  let component: WindDialComponent;
  let fixture: ComponentFixture<WindDialComponent>;
  let needle: DebugElement;
  let lcd0: DebugElement;
  let lcd1: DebugElement;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [WindDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(WindDialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    needle = fixture.debugElement.query(By.css('.needle'));
    lcd0 = fixture.debugElement.query(By.css('.lcd-0'));
    lcd1 = fixture.debugElement.query(By.css('.lcd-1'));
  });

  it('should render with default values', () => {
    expect(component).toBeTruthy();
    expect(component.direction).toBe(0);
    expect(component.speed).toBe(0);
    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd0.nativeElement.textContent).toMatch(/0\.0/);
    expect(lcd1.nativeElement.textContent).toMatch(/0\.0/);
  });

  it('should update speed when speed changes', () => {
    fixture.componentRef.setInput("speed", 37);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd1.nativeElement.textContent).toBe('37.0');
  });

  it('should update direction when direction changes', () => {
    fixture.componentRef.setInput("direction", 37);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(37)');
    expect(needle.attributes.transform).toBe('rotate(37)');
    expect(lcd0.nativeElement.textContent).toMatch(/37\.0/);

    fixture.componentRef.setInput("direction", 0);
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(0)');
    expect(needle.attributes.transform).toBe('rotate(0)');
    expect(lcd0.nativeElement.textContent).toMatch(/0\.0/);
  });

  it('should not update direction for other changes', () => {
    fixture.componentRef.setInput("direction", 50);
    fixture.detectChanges();

    component.ngOnChanges({});
    fixture.detectChanges();

    expect(component.rotate).toBe('rotate(50)');
    expect(needle.attributes.transform).toBe('rotate(50)');
    expect(lcd0.nativeElement.textContent).toMatch(/50\.0/);
  });
});
