import { type DebugElement } from "@angular/core";
import { type ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { HumidityDialComponent } from "./humidity-dial.component";

describe("HumidityDialComponent", () => {
	let component: HumidityDialComponent;
	let fixture: ComponentFixture<HumidityDialComponent>;
	let needle: DebugElement;
	let lcd: DebugElement;

	beforeEach(() =>
		TestBed.configureTestingModule({
			imports: [HumidityDialComponent],
		}).compileComponents(),
	);

	beforeEach(() => {
		fixture = TestBed.createComponent(HumidityDialComponent);
		component = fixture.componentInstance;
    fixture.detectChanges();

		needle = fixture.debugElement.query(By.css(".needle"));
		lcd = fixture.debugElement.query(By.css(".lcd"));
	});


  it("should render the default humidity", () => {
    expect(component.humidity).toBe(50);
    expect(component.rotate).toBe("rotate(0)");
    expect(needle.attributes.transform).toBe("rotate(0)");
    expect(lcd.nativeElement.textContent).toMatch(/50.*%/);
  });

  it.each([
    [0, "rotate(-100)"],
    [37, "rotate(-26)"],
    [50, "rotate(0)"],
    [100, "rotate(100)"],
  ])("should render humidity %i with transform %s", (humidity, transform) => {
    fixture.componentRef.setInput("humidity", humidity);
    fixture.detectChanges();

    expect(component.rotate).toBe(transform);
    expect(needle.attributes.transform).toBe(transform);
    expect(lcd.nativeElement.textContent).toMatch(
      new RegExp(`${humidity}.*%`),
    );
  });

	it("should update humidity when humidity changes", () => {
    fixture.componentRef.setInput("humidity", 37);
		fixture.detectChanges();

		expect(component.rotate).toBe("rotate(-26)");
		expect(needle.attributes.transform).toBe("rotate(-26)");
		expect(lcd.nativeElement.textContent).toMatch(/37.*%/);

    fixture.componentRef.setInput("humidity", 50);
		fixture.detectChanges();

		expect(component.rotate).toBe("rotate(0)");
		expect(needle.attributes.transform).toBe("rotate(0)");
		expect(lcd.nativeElement.textContent).toMatch(/50.*%/);
	});

	it("should not update humidity for other changes", () => {
    fixture.componentRef.setInput("humidity", 50);
		fixture.detectChanges();

		component.ngOnChanges({ });
		fixture.detectChanges();

    expect(component.rotate).toBe("rotate(0)");
	});
});
