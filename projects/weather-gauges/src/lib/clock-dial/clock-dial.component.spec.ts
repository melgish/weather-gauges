import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { ClockDialComponent } from './clock-dial.component';

describe('ClockDialComponent', () => {
  let component: ClockDialComponent;
  let fixture: ComponentFixture<ClockDialComponent>;

  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [ClockDialComponent],
    }).compileComponents()
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(ClockDialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('ngOnChanges', () => {
    it('should call updateHands when time is set', () => {
      const now = new Date();
      jest.spyOn(component, 'updateHands');

      fixture.componentRef.setInput("time", now);
      fixture.detectChanges();

      expect(component.updateHands).toHaveBeenCalledWith(now);
    });

    it('should not call updateHands if time is not set', () => {
      jest.spyOn(component, 'updateHands');

      fixture.componentRef.setInput("time", new Date());
      fixture.detectChanges();

      fixture.componentRef.setInput("time", null);
      fixture.detectChanges();

      expect(component.updateHands).toHaveBeenCalledTimes(1);
    });
  });
});
