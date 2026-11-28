import { firstDefined } from "@zthun/helpful-fn";
import { defineMetadata, getMetadata } from "reflect-metadata/no-conflict";

const Key = "zthunworks:tags";

/**
 * Creates a legacy decorator that attaches a named tag to a class or member.
 *
 * @param by -
 *        The name to store in the target's metadata.
 *
 * @returns
 *        A class, method, or property decorator.
 */
export function ZTag(
  by: string,
): MethodDecorator & ClassDecorator & PropertyDecorator {
  return (target: any, property?: string | symbol) => {
    if (property == null) {
      // Class.
      const current = firstDefined({}, getMetadata(Key, target));
      defineMetadata(Key, { ...current, [by]: true }, target);
    } else {
      // Member.
      const current = firstDefined({}, getMetadata(Key, target, property));
      defineMetadata(Key, { ...current, [by]: true }, target, property);
    }
  };
}

/**
 * Checks a class or member for a named tag, including inherited metadata.
 *
 * @param by -
 *        The tag name to look up.
 * @param target -
 *        The constructor for class or static member tags, or the prototype for
 *        instance member tags.
 * @param property -
 *        The member name. Omit it to look up a class tag.
 *
 * @returns
 *        Whether the target has the tag. Nullish targets and primitives return false.
 */
export function isTagged(
  by: string,
  target: any,
  property?: string | symbol,
): boolean {
  const candidates = ["function", "object"];
  const type = typeof target;

  if (target == null || !candidates.includes(type)) {
    return false;
  }

  const tags = property
    ? getMetadata(Key, target, property)
    : getMetadata(Key, target);

  return Object.prototype.hasOwnProperty.call(firstDefined({}, tags), by);
}
