declare module "gsap-trial/SplitText" {
  export class SplitText {
    chars: Element[];
    words: Element[];
    lines: Element[];
    constructor(
      targets: string | string[] | Element | Element[],
      vars?: { type?: string; linesClass?: string; charsClass?: string; wordsClass?: string }
    );
    revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(vars: Record<string, unknown>): ScrollSmoother;
    static get(): ScrollSmoother | undefined;
    static refresh(skipRevert?: boolean): void;
    scrollTop(value?: number): number | ScrollSmoother;
    paused(value?: boolean): boolean | ScrollSmoother;
    scrollTo(target: string, smooth?: boolean, position?: string): void;
  }
}
