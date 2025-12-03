console.log('\n[5.1]')
import * as zoo from './zoo.mjs'
zoo.hours()

console.log('\n[5.2]')
import * as menagerie from './zoo.mjs'
menagerie.hours()

console.log('\n[5.3]')
import { hours } from './zoo.mjs'
hours()

console.log('\n[5.4]')
import { hours as info } from './zoo.mjs'
info()