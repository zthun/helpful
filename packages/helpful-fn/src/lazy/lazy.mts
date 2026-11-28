import type { ZSupplierAsync } from "../function/supplier.mjs";

/**
 * Initializes a value on demand and caches the promise returned by its factory.
 */
export class ZLazy<T> {
  private _value: Promise<T>;

  /**
   * Initializes a new instance of this object.
   *
   * @param _factory -
   *        The asynchronous factory to call on the first request for the value.
   */
  public constructor(private _factory: ZSupplierAsync<T>) {}

  /**
   * Checks whether the factory has returned a promise, even if it is pending or rejected.
   */
  public initialized() {
    return this._value != null;
  }

  /**
   * Requests the value, invoking the factory if no promise has been cached.
   *
   * @returns
   *        A promise for the factory result. A rejected factory promise is
   *        cached. If the factory throws before returning a promise, this call
   *        rejects and a later call can retry initialization.
   */
  public async get() {
    if (this._value == null) {
      this._value = this._factory();
    }

    return this._value;
  }
}
