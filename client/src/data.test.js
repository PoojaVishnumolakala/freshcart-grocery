import { describe, expect, it } from 'vitest'; import { products } from './data';
describe('catalogue',()=>{it('contains valid sellable products',()=>{expect(products.length).toBeGreaterThan(3);expect(products.every(p=>p.price>0&&p.stock>=0)).toBe(true)})});

