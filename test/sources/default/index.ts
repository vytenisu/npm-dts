import {A} from './src/a'

export * from './src/a'
export * from './src/c'
export * from './src/a.schema'
export * from './src/b.js'
export type Pair = [import('./src/a').A, import('./src/b').B]
export type Literal = 'declare x' | 'y'

A.test(A.getText().value)
