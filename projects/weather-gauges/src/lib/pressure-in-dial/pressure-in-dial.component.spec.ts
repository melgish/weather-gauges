import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, SimpleChange } from '@angular/core';
import { By } from '@angular/platform-browser';
import { PressureInDialComponent } from './pressure-in-dial.component';

describe('PressureInDialComponent', () => {
  let component: PressureInDialComponent;
  let fixture: ComponentFixture<PressureInDialComponent>;
  let redNeedle: DebugElement;
  let blueNeedle: DebugElement;
  let lcd: DebugElement;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [PressureInDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(PressureInDialComponent);
    component = fixture.componentInstance;
    // Set pressure value to avoid having to look up blue needle every test.
    fixture.componentRef.setInput("previous", 29);
    fixture.detectChanges();

    redNeedle = fixture.debugElement.query(By.css('.red-needle'));
    blueNeedle = fixture.debugElement.query(By.css('.blue-needle'));
    lcd = fixture.debugElement.query(By.css('.lcd'));
  });

  it('should render default values', () => {
    expect(component).toBeTruthy();
    expect(component.current).toBe(29);
    expect(component.previous).toBe(29);
    expect(redNeedle.attributes.transform).toBe("rotate(0)");
    // while not the default, that is covered next test.
    expect(blueNeedle.attributes.transform).toBe("rotate(0)");
  });

  it('should hide blue needle when there is no previous value', () => {
    fixture.componentRef.setInput("previous", false);
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.blue-needle'))).toBeNull();
  });

  it('should update current pressure when current changes', () => {
    fixture.componentRef.setInput("current", 29);
    fixture.detectChanges();

    expect(component.rotCurrent).toBe('rotate(0)');
    expect(redNeedle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toBe('29.00 in');

    fixture.componentRef.setInput("current", 26);
    fixture.detectChanges();

    expect(component.rotCurrent).toBe('rotate(-90)');
    expect(redNeedle.attributes.transform).toBe('rotate(-90)');
    expect(lcd.nativeElement.textContent).toBe('26.00 in');
  });

  it('should update previous pressure when previous changes', () => {
    fixture.componentRef.setInput("previous", 29);
    fixture.detectChanges();

    expect(component.rotPrevious).toBe('rotate(0)');
    expect(blueNeedle.attributes.transform).toBe('rotate(0)');

    fixture.componentRef.setInput("previous", 26);
    component.ngOnChanges({ previous: new SimpleChange(29, 26, false) });
    fixture.detectChanges();

    expect(component.rotPrevious).toBe('rotate(-90)');
    expect(blueNeedle.attributes.transform).toBe('rotate(-90)');
  });

  it('should not update for other changes', () => {
    fixture.componentRef.setInput("current", 29);
    fixture.componentRef.setInput("previous", 26);
    fixture.detectChanges();

    component.ngOnChanges({});
    fixture.detectChanges();

    expect(redNeedle.attributes.transform).toBe('rotate(0)');
    expect(blueNeedle.attributes.transform).toBe('rotate(-90)');
  });
});
