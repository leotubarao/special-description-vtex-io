export interface IPipe {
  <A>(input: A): A
  <A, B>(input: A, fn1: (input: A) => B): B
  <A, B, C>(input: A, fn1: (input: A) => B, fn2: (input: B) => C): C
  <A, B, C, D>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D
  ): D
  <A, B, C, D, E>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E
  ): E
  <A, B, C, D, E, F>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E,
    fn5: (input: F) => F
  ): F
  <A, B, C, D, E, F, G>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E,
    fn5: (input: F) => F,
    fn6: (input: G) => G
  ): G
  <A, B, C, D, E, F, G, H>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E,
    fn5: (input: F) => F,
    fn6: (input: G) => G,
    fn7: (input: H) => H
  ): H
  <A, B, C, D, E, F, G, H, I>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E,
    fn5: (input: F) => F,
    fn6: (input: G) => G,
    fn7: (input: H) => H,
    fn8: (input: H) => I
  ): I
  <A, B, C, D, E, F, G, H, I, J>(
    input: A,
    fn1: (input: A) => B,
    fn2: (input: B) => C,
    fn3: (input: C) => D,
    fn4: (input: D) => E,
    fn5: (input: F) => F,
    fn6: (input: G) => G,
    fn7: (input: H) => H,
    fn8: (input: H) => I,
    fn9: (input: H) => J
  ): J
}
