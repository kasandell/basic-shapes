type RangedNumber<Min extends number, Max extends number> = number & {
  readonly min: Min;
  readonly max: Max;
};

//const x: RangedNumber<1, 100> = 1;

/*
function Ranged<Min extends number, Max extends number>(min: Min, max: Max) {
  return function(target: Object, propertyKey: string | symbol): void {
    let value: number;

    function getter(this: any): RangedNumber<Min, Max> {
      const rangedNumber = Object.create(Number.prototype, {
        valueOf: { value: () => value },
        toString: { value: () => value.toString() },
        min: { value: min, writable: false, configurable: false },
        max: { value: max, writable: false, configurable: false }
      }) as RangedNumber<Min, Max>;
      return rangedNumber;
    }

    function setter(this: any, newVal: number): void {
      if (newVal < min || newVal > max) {
        throw new Error(`Value ${newVal} is out of range [${min}, ${max}]`);
      }
      value = newVal;
    }

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true,
    });
  }
}
*/

