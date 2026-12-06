import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, SimpleChange } from '@angular/core';
import { By } from '@angular/platform-browser';
import { PressureMbDialComponent } from './pressure-mb-dial.component';

describe('PressureMbDialComponent', () => {
  let component: PressureMbDialComponent;
  let fixture: ComponentFixture<PressureMbDialComponent>;
  let redNeedle: DebugElement;
  let blueNeedle: DebugElement;
  let lcd: DebugElement;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [PressureMbDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(PressureMbDialComponent);
    component = fixture.componentInstance;
    // Set pressure value to avoid having to look up blue needle every test.
    fixture.componentRef.setInput("previous", 980);
    fixture.detectChanges();

    redNeedle = fixture.debugElement.query(By.css('.red-needle'));
    blueNeedle = fixture.debugElement.query(By.css('.blue-needle'));
    lcd = fixture.debugElement.query(By.css('.lcd'));
  });

  it('should render with default values', () => {
    expect(component).toBeTruthy();
    expect(component.current).toBe(980);
    expect(component.previous).toBe(980);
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
    fixture.componentRef.setInput("current", 1080);
    fixture.detectChanges();

    expect(component.rotCurrent).toBe('rotate(125)');
    expect(redNeedle.attributes.transform).toBe('rotate(125)');
    expect(lcd.nativeElement.textContent).toBe('1,080 mb');

    fixture.componentRef.setInput("current", 980);
    fixture.detectChanges();

    expect(component.rotCurrent).toBe('rotate(0)');
    expect(redNeedle.attributes.transform).toBe('rotate(0)');
    expect(lcd.nativeElement.textContent).toBe('980 mb');
  });

  it('should update previous pressure when previous changes', () => {
    fixture.componentRef.setInput("previous", 1080);
    fixture.detectChanges();

    expect(component.rotPrevious).toBe('rotate(125)');
    expect(blueNeedle.attributes.transform).toBe('rotate(125)');

    fixture.componentRef.setInput("previous", 980);
    fixture.detectChanges();

    expect(component.rotPrevious).toBe('rotate(0)');
    expect(blueNeedle.attributes.transform).toBe('rotate(0)');

  });

  it('should not update for other changes', () => {
    component.current = 980;
    component.rotCurrent = 'rotate(0)';
    component.previous = 980;
    component.rotPrevious = 'rotate(0)';
    fixture.detectChanges();

    component.ngOnChanges({ });
    fixture.detectChanges();

    expect(component.rotCurrent).toBe('rotate(0)');
    expect(component.rotPrevious).toBe('rotate(0)');
  });
});
