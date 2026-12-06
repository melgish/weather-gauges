import { inject, Pipe, type PipeTransform } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { createHighlighterCore } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import solarizedLight from "shiki/themes/solarized-light.mjs";
import angularHtml from "shiki/langs/angular-html.mjs";

const highlighter = createHighlighterCore({
	langs: [angularHtml],
	themes: [solarizedLight],
	engine: createOnigurumaEngine(import("shiki/wasm")),
});

const options = {
	lang: "angular-html",
	theme: "solarized-light",
};

@Pipe({
	name: "highlight",
	pure: true,
})
export class HighlightPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer);

	transform(value: string): Promise<SafeHtml> {
		return new Promise(async (resolve) => {
			if (!value) {
				return "";
			}
			const code = (await highlighter).codeToHtml(value.trim(), options);
			resolve(this.sanitizer.bypassSecurityTrustHtml(code));
		});
	}
}
