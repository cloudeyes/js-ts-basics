// https://nestedsoftware.com/2018/02/27/lazy-evaluation-in-javascript-with-generators-map-filter-and-reduce-36h5.21002.html

class Lazy {
    constructor(iterable, callback) {
        this.iterable = iterable
        this.callback = callback
    }

    filter(callback) {
        return new LazyFilter(this, callback)
    }

    map(callback) {
        return new LazyMap(this, callback)
    }

    next() {
        return this.iterable.next()
    }

    take(n) {
        const values = []
        for (let i = 0; i < n; i++) {
            values.push(this.next().value)
        }

        return values
    }

    array() {
        const values = []
        while (true) {
            const { value, done } = this.next()
            if (done) { break }
            values.push(value)
        }
        return values
    }

    dict() {
        const dict = new Map()
        while (true) {
            const { value, done } = this.next()
            if (done) { break }
            dict.set(value[0], value[1])
        }
        return dict
    }

    set() {
        const set = new Set()
        while (true) {
            const { value, done } = this.next()
            if (done) { break }
            set.add(value)
        }
        return set
    }
}

Lazy.prototype.iter = function* () {
    let { value, done } = this.next()
    while (!done) {
        yield value
        const next = this.next()
        done = next.done
        value = next.value
    }
}

class LazyFilter extends Lazy {
    next() {
        while (true) {
            const item = this.iterable.next()

            if (this.callback(item.value)) {
                return item
            }
        }
    }
}

class LazyMap extends Lazy {
    next() {
        const item = this.iterable.next()

        const mappedValue = this.callback(item.value)
        return { value: mappedValue, done: item.done }
    }
}

module.exports = (it, callback) => new Lazy(it, callback)
