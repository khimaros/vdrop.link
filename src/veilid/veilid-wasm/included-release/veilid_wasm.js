let wasm;

let WASM_VECTOR_LEN = 0;

let cachedUint8ArrayMemory0 = null;

function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

const cachedTextEncoder = (typeof TextEncoder !== 'undefined' ? new TextEncoder('utf-8') : { encode: () => { throw Error('TextEncoder not available') } } );

const encodeString = (typeof cachedTextEncoder.encodeInto === 'function'
    ? function (arg, view) {
    return cachedTextEncoder.encodeInto(arg, view);
}
    : function (arg, view) {
    const buf = cachedTextEncoder.encode(arg);
    view.set(buf);
    return {
        read: arg.length,
        written: buf.length
    };
});

function passStringToWasm0(arg, malloc, realloc) {

    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }

    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = encodeString(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

let cachedDataViewMemory0 = null;

function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_export_4.set(idx, obj);
    return idx;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

const cachedTextDecoder = (typeof TextDecoder !== 'undefined' ? new TextDecoder('utf-8', { ignoreBOM: true, fatal: true }) : { decode: () => { throw Error('TextDecoder not available') } } );

if (typeof TextDecoder !== 'undefined') { cachedTextDecoder.decode(); };

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => {
    wasm.__wbindgen_export_6.get(state.dtor)(state.a, state.b)
});

function makeMutClosure(arg0, arg1, dtor, f) {
    const state = { a: arg0, b: arg1, cnt: 1, dtor };
    const real = (...args) => {
        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            if (--state.cnt === 0) {
                wasm.__wbindgen_export_6.get(state.dtor)(a, state.b);
                CLOSURE_DTORS.unregister(state);
            } else {
                state.a = a;
            }
        }
    };
    real.original = state;
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function debugString(val) {
    // primitive types
    const type = typeof val;
    if (type == 'number' || type == 'boolean' || val == null) {
        return  `${val}`;
    }
    if (type == 'string') {
        return `"${val}"`;
    }
    if (type == 'symbol') {
        const description = val.description;
        if (description == null) {
            return 'Symbol';
        } else {
            return `Symbol(${description})`;
        }
    }
    if (type == 'function') {
        const name = val.name;
        if (typeof name == 'string' && name.length > 0) {
            return `Function(${name})`;
        } else {
            return 'Function';
        }
    }
    // objects
    if (Array.isArray(val)) {
        const length = val.length;
        let debug = '[';
        if (length > 0) {
            debug += debugString(val[0]);
        }
        for(let i = 1; i < length; i++) {
            debug += ', ' + debugString(val[i]);
        }
        debug += ']';
        return debug;
    }
    // Test for built-in
    const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
    let className;
    if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
    } else {
        // Failed to match the standard '[object ClassName]'
        return toString.call(val);
    }
    if (className == 'Object') {
        // we're a user defined class or Object
        // JSON.stringify avoids problems with cycles, and is generally much
        // easier than looping through ownProperties of `val`.
        try {
            return 'Object(' + JSON.stringify(val) + ')';
        } catch (_) {
            return 'Object';
        }
    }
    // errors
    if (val instanceof Error) {
        return `${val.name}: ${val.message}\n${val.stack}`;
    }
    // TODO we could test for more things here, like `Set`s and `Map`s.
    return className;
}

export function initialize_veilid_wasm() {
    wasm.initialize_veilid_wasm();
}

/**
 * @param {string} platform_config
 */
export function initialize_veilid_core(platform_config) {
    const ptr0 = passStringToWasm0(platform_config, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    wasm.initialize_veilid_core(ptr0, len0);
}

/**
 * @param {string} layer
 * @param {string} log_level
 */
export function change_log_level(layer, log_level) {
    const ptr0 = passStringToWasm0(layer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(log_level, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    wasm.change_log_level(ptr0, len0, ptr1, len1);
}

/**
 * @param {string} layer
 * @param {string} log_ignore
 */
export function change_log_ignore(layer, log_ignore) {
    const ptr0 = passStringToWasm0(layer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(log_ignore, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    wasm.change_log_ignore(ptr0, len0, ptr1, len1);
}

/**
 * @param {Function} update_callback_js
 * @param {string} json_config
 * @returns {Promise<any>}
 */
export function startup_veilid_core(update_callback_js, json_config) {
    const ptr0 = passStringToWasm0(json_config, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.startup_veilid_core(update_callback_js, ptr0, len0);
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function get_veilid_state() {
    const ret = wasm.get_veilid_state();
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function attach() {
    const ret = wasm.attach();
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function detach() {
    const ret = wasm.detach();
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function shutdown_veilid_core() {
    const ret = wasm.shutdown_veilid_core();
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function routing_context() {
    const ret = wasm.routing_context();
    return ret;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function release_routing_context(id) {
    const ret = wasm.release_routing_context(id);
    return ret;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function routing_context_with_default_safety(id) {
    const ret = wasm.routing_context_with_default_safety(id);
    return ret >>> 0;
}

/**
 * @param {number} id
 * @param {string} safety_selection
 * @returns {number}
 */
export function routing_context_with_safety(id, safety_selection) {
    const ptr0 = passStringToWasm0(safety_selection, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_with_safety(id, ptr0, len0);
    return ret >>> 0;
}

/**
 * @param {number} id
 * @param {string} sequencing
 * @returns {number}
 */
export function routing_context_with_sequencing(id, sequencing) {
    const ptr0 = passStringToWasm0(sequencing, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_with_sequencing(id, ptr0, len0);
    return ret >>> 0;
}

/**
 * @param {number} id
 * @returns {Promise<any>}
 */
export function routing_context_safety(id) {
    const ret = wasm.routing_context_safety(id);
    return ret;
}

/**
 * @param {number} id
 * @param {string} target_string
 * @param {string} request
 * @returns {Promise<any>}
 */
export function routing_context_app_call(id, target_string, request) {
    const ptr0 = passStringToWasm0(target_string, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(request, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_app_call(id, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {string} target_string
 * @param {string} message
 * @returns {Promise<any>}
 */
export function routing_context_app_message(id, target_string, message) {
    const ptr0 = passStringToWasm0(target_string, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(message, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_app_message(id, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {string} schema
 * @param {string | null | undefined} owner
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function routing_context_create_dht_record(id, schema, owner, kind) {
    const ptr0 = passStringToWasm0(schema, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    var ptr1 = isLikeNone(owner) ? 0 : passStringToWasm0(owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len1 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_create_dht_record(id, ptr0, len0, ptr1, len1, kind);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {string | null} [writer]
 * @returns {Promise<any>}
 */
export function routing_context_open_dht_record(id, key, writer) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    var ptr1 = isLikeNone(writer) ? 0 : passStringToWasm0(writer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len1 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_open_dht_record(id, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @returns {Promise<any>}
 */
export function routing_context_close_dht_record(id, key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_close_dht_record(id, ptr0, len0);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @returns {Promise<any>}
 */
export function routing_context_delete_dht_record(id, key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_delete_dht_record(id, ptr0, len0);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {number} subkey
 * @param {boolean} force_refresh
 * @returns {Promise<any>}
 */
export function routing_context_get_dht_value(id, key, subkey, force_refresh) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_get_dht_value(id, ptr0, len0, subkey, force_refresh);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {number} subkey
 * @param {string} data
 * @param {string | null} [writer]
 * @returns {Promise<any>}
 */
export function routing_context_set_dht_value(id, key, subkey, data, writer) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    var ptr2 = isLikeNone(writer) ? 0 : passStringToWasm0(writer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len2 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_set_dht_value(id, ptr0, len0, subkey, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {string} subkeys
 * @param {string} expiration
 * @param {number} count
 * @returns {Promise<any>}
 */
export function routing_context_watch_dht_values(id, key, subkeys, expiration, count) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(subkeys, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(expiration, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_watch_dht_values(id, ptr0, len0, ptr1, len1, ptr2, len2, count);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {string} subkeys
 * @returns {Promise<any>}
 */
export function routing_context_cancel_dht_watch(id, key, subkeys) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(subkeys, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_cancel_dht_watch(id, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {string} key
 * @param {string} subkeys
 * @param {string} scope
 * @returns {Promise<any>}
 */
export function routing_context_inspect_dht_record(id, key, subkeys, scope) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(subkeys, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(scope, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.routing_context_inspect_dht_record(id, ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @returns {Promise<any>}
 */
export function new_private_route() {
    const ret = wasm.new_private_route();
    return ret;
}

/**
 * @param {string} stability
 * @param {string} sequencing
 * @returns {Promise<any>}
 */
export function new_custom_private_route(stability, sequencing) {
    const ptr0 = passStringToWasm0(stability, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(sequencing, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.new_custom_private_route(ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {string} blob
 * @returns {Promise<any>}
 */
export function import_remote_private_route(blob) {
    const ptr0 = passStringToWasm0(blob, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.import_remote_private_route(ptr0, len0);
    return ret;
}

/**
 * @param {string} route_id
 * @returns {Promise<any>}
 */
export function release_private_route(route_id) {
    const ptr0 = passStringToWasm0(route_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.release_private_route(ptr0, len0);
    return ret;
}

/**
 * @param {string} call_id
 * @param {string} message
 * @returns {Promise<any>}
 */
export function app_call_reply(call_id, message) {
    const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(message, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.app_call_reply(ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {string} name
 * @param {number} column_count
 * @returns {Promise<any>}
 */
export function open_table_db(name, column_count) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.open_table_db(ptr0, len0, column_count);
    return ret;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function release_table_db(id) {
    const ret = wasm.release_table_db(id);
    return ret;
}

/**
 * @param {string} name
 * @returns {Promise<any>}
 */
export function delete_table_db(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.delete_table_db(ptr0, len0);
    return ret;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function table_db_get_column_count(id) {
    const ret = wasm.table_db_get_column_count(id);
    return ret >>> 0;
}

/**
 * @param {number} id
 * @param {number} col
 * @returns {Promise<any>}
 */
export function table_db_get_keys(id, col) {
    const ret = wasm.table_db_get_keys(id, col);
    return ret;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function table_db_transact(id) {
    const ret = wasm.table_db_transact(id);
    return ret >>> 0;
}

/**
 * @param {number} id
 * @returns {number}
 */
export function release_table_db_transaction(id) {
    const ret = wasm.release_table_db_transaction(id);
    return ret;
}

/**
 * @param {number} id
 * @returns {Promise<any>}
 */
export function table_db_transaction_commit(id) {
    const ret = wasm.table_db_transaction_commit(id);
    return ret;
}

/**
 * @param {number} id
 * @returns {Promise<any>}
 */
export function table_db_transaction_rollback(id) {
    const ret = wasm.table_db_transaction_rollback(id);
    return ret;
}

/**
 * @param {number} id
 * @param {number} col
 * @param {string} key
 * @param {string} value
 * @returns {Promise<any>}
 */
export function table_db_transaction_store(id, col, key, value) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(value, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.table_db_transaction_store(id, col, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {number} col
 * @param {string} key
 * @returns {Promise<any>}
 */
export function table_db_transaction_delete(id, col, key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.table_db_transaction_delete(id, col, ptr0, len0);
    return ret;
}

/**
 * @param {number} id
 * @param {number} col
 * @param {string} key
 * @param {string} value
 * @returns {Promise<any>}
 */
export function table_db_store(id, col, key, value) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(value, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.table_db_store(id, col, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} id
 * @param {number} col
 * @param {string} key
 * @returns {Promise<any>}
 */
export function table_db_load(id, col, key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.table_db_load(id, col, ptr0, len0);
    return ret;
}

/**
 * @param {number} id
 * @param {number} col
 * @param {string} key
 * @returns {Promise<any>}
 */
export function table_db_delete(id, col, key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.table_db_delete(id, col, ptr0, len0);
    return ret;
}

/**
 * @returns {string}
 */
export function valid_crypto_kinds() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.valid_crypto_kinds();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {number}
 */
export function best_crypto_kind() {
    const ret = wasm.best_crypto_kind();
    return ret >>> 0;
}

/**
 * @param {string} node_ids
 * @param {string} data
 * @param {string} signatures
 * @returns {Promise<any>}
 */
export function verify_signatures(node_ids, data, signatures) {
    const ptr0 = passStringToWasm0(node_ids, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(signatures, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.verify_signatures(ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @param {string} data
 * @param {string} key_pairs
 * @returns {Promise<any>}
 */
export function generate_signatures(data, key_pairs) {
    const ptr0 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(key_pairs, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.generate_signatures(ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function generate_key_pair(kind) {
    const ret = wasm.generate_key_pair(kind);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} secret
 * @returns {Promise<any>}
 */
export function crypto_cached_dh(kind, key, secret) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_cached_dh(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} secret
 * @returns {Promise<any>}
 */
export function crypto_compute_dh(kind, key, secret) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_compute_dh(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} secret
 * @param {string} domain
 * @returns {Promise<any>}
 */
export function crypto_generate_shared_secret(kind, key, secret, domain) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(domain, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_generate_shared_secret(kind, ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @param {number} kind
 * @param {number} len
 * @returns {Promise<any>}
 */
export function crypto_random_bytes(kind, len) {
    const ret = wasm.crypto_random_bytes(kind, len);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function crypto_default_salt_length(kind) {
    const ret = wasm.crypto_default_salt_length(kind);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} password
 * @param {string} salt
 * @returns {Promise<any>}
 */
export function crypto_hash_password(kind, password, salt) {
    const ptr0 = passStringToWasm0(password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(salt, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_hash_password(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} password
 * @param {string} password_hash
 * @returns {Promise<any>}
 */
export function crypto_verify_password(kind, password, password_hash) {
    const ptr0 = passStringToWasm0(password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(password_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_verify_password(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} password
 * @param {string} salt
 * @returns {Promise<any>}
 */
export function crypto_derive_shared_secret(kind, password, salt) {
    const ptr0 = passStringToWasm0(password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(salt, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_derive_shared_secret(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function crypto_random_nonce(kind) {
    const ret = wasm.crypto_random_nonce(kind);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function crypto_random_shared_secret(kind) {
    const ret = wasm.crypto_random_shared_secret(kind);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function crypto_generate_key_pair(kind) {
    const ret = wasm.crypto_generate_key_pair(kind);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} data
 * @returns {Promise<any>}
 */
export function crypto_generate_hash(kind, data) {
    const ptr0 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_generate_hash(kind, ptr0, len0);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} secret
 * @returns {Promise<any>}
 */
export function crypto_validate_key_pair(kind, key, secret) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_validate_key_pair(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} data
 * @param {string} hash
 * @returns {Promise<any>}
 */
export function crypto_validate_hash(kind, data, hash) {
    const ptr0 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_validate_hash(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key1
 * @param {string} key2
 * @returns {Promise<any>}
 */
export function crypto_distance(kind, key1, key2) {
    const ptr0 = passStringToWasm0(key1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(key2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_distance(kind, ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} secret
 * @param {string} data
 * @returns {Promise<any>}
 */
export function crypto_sign(kind, key, secret, data) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_sign(kind, ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} key
 * @param {string} data
 * @param {string} signature
 * @returns {Promise<any>}
 */
export function crypto_verify(kind, key, data, signature) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(signature, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_verify(kind, ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @param {number} kind
 * @returns {Promise<any>}
 */
export function crypto_aead_overhead(kind) {
    const ret = wasm.crypto_aead_overhead(kind);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} body
 * @param {string} nonce
 * @param {string} shared_secret
 * @param {string | null} [associated_data]
 * @returns {Promise<any>}
 */
export function crypto_decrypt_aead(kind, body, nonce, shared_secret, associated_data) {
    const ptr0 = passStringToWasm0(body, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    var ptr3 = isLikeNone(associated_data) ? 0 : passStringToWasm0(associated_data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len3 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_decrypt_aead(kind, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} body
 * @param {string} nonce
 * @param {string} shared_secret
 * @param {string | null} [associated_data]
 * @returns {Promise<any>}
 */
export function crypto_encrypt_aead(kind, body, nonce, shared_secret, associated_data) {
    const ptr0 = passStringToWasm0(body, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    var ptr3 = isLikeNone(associated_data) ? 0 : passStringToWasm0(associated_data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len3 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_encrypt_aead(kind, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
    return ret;
}

/**
 * @param {number} kind
 * @param {string} body
 * @param {string} nonce
 * @param {string} shared_secret
 * @returns {Promise<any>}
 */
export function crypto_crypt_no_auth(kind, body, nonce, shared_secret) {
    const ptr0 = passStringToWasm0(body, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.crypto_crypt_no_auth(kind, ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}

/**
 * @returns {string}
 */
export function now() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.now();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} command
 * @returns {Promise<any>}
 */
export function debug(command) {
    const ptr0 = passStringToWasm0(command, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.debug(ptr0, len0);
    return ret;
}

/**
 * @returns {string}
 */
export function veilid_version_string() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.veilid_version_string();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {any}
 */
export function veilid_version() {
    const ret = wasm.veilid_version();
    return ret;
}

/**
 * @returns {string}
 */
export function default_veilid_config() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.default_veilid_config();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_export_4.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}
function __wbg_adapter_52(arg0, arg1, arg2) {
    wasm.closure1470_externref_shim(arg0, arg1, arg2);
}

function __wbg_adapter_55(arg0, arg1) {
    wasm._dyn_core__ops__function__FnMut_____Output___R_as_wasm_bindgen__closure__WasmClosure___describe__invoke__h66ce1fa6bc42e55c(arg0, arg1);
}

function __wbg_adapter_58(arg0, arg1, arg2) {
    wasm.closure3251_externref_shim(arg0, arg1, arg2);
}

function __wbg_adapter_61(arg0, arg1) {
    wasm._dyn_core__ops__function__FnMut_____Output___R_as_wasm_bindgen__closure__WasmClosure___describe__invoke__h631b07710fba1866(arg0, arg1);
}

function __wbg_adapter_64(arg0, arg1, arg2) {
    wasm.closure3305_externref_shim(arg0, arg1, arg2);
}

function __wbg_adapter_67(arg0, arg1, arg2) {
    wasm.closure3321_externref_shim(arg0, arg1, arg2);
}

function __wbg_adapter_458(arg0, arg1, arg2, arg3) {
    wasm.closure3676_externref_shim(arg0, arg1, arg2, arg3);
}

const __wbindgen_enum_BinaryType = ["blob", "arraybuffer"];

const __wbindgen_enum_IdbTransactionMode = ["readonly", "readwrite", "versionchange", "readwriteflush", "cleanup"];

const VeilidRoutingContextFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_veilidroutingcontext_free(ptr >>> 0, 1));

export class VeilidRoutingContext {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(VeilidRoutingContext.prototype);
        obj.__wbg_ptr = ptr;
        VeilidRoutingContextFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        VeilidRoutingContextFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_veilidroutingcontext_free(ptr, 0);
    }
    /**
     * Create a new VeilidRoutingContext, without any privacy or sequencing settings.
     */
    constructor() {
        const ret = wasm.veilidroutingcontext_new();
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0] >>> 0;
        VeilidRoutingContextFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Same as `new VeilidRoutingContext()` except easier to chain.
     * @returns {VeilidRoutingContext}
     */
    static create() {
        const ret = wasm.veilidroutingcontext_create();
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return VeilidRoutingContext.__wrap(ret[0]);
    }
    /**
     * Allocate a new private route set with default cryptography and network options.
     * Returns a route id and a publishable 'blob' with the route encrypted with each crypto kind.
     * Those nodes importing the blob will have their choice of which crypto kind to use.
     *
     * Returns a route id and 'blob' that can be published over some means (DHT or otherwise) to be imported by another Veilid node.
     * @returns {Promise<VeilidRouteBlob>}
     */
    static newPrivateRoute() {
        const ret = wasm.veilidroutingcontext_newPrivateRoute();
        return ret;
    }
    /**
     * Import a private route blob as a remote private route.
     *
     * Returns a route id that can be used to send private messages to the node creating this route.
     * @param {string} blob
     * @returns {CryptoKey}
     */
    importRemotePrivateRoute(blob) {
        const ptr0 = passStringToWasm0(blob, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_importRemotePrivateRoute(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * Allocate a new private route and specify a specific cryptosystem, stability and sequencing preference.
     * Returns a route id and a publishable 'blob' with the route encrypted with each crypto kind.
     * Those nodes importing the blob will have their choice of which crypto kind to use.
     *
     * Returns a route id and 'blob' that can be published over some means (DHT or otherwise) to be imported by another Veilid node.
     * @param {Stability} stability
     * @param {Sequencing} sequencing
     * @returns {Promise<VeilidRouteBlob>}
     */
    static newCustomPrivateRoute(stability, sequencing) {
        const ret = wasm.veilidroutingcontext_newCustomPrivateRoute(stability, sequencing);
        return ret;
    }
    /**
     * Release either a locally allocated or remotely imported private route.
     *
     * This will deactivate the route and free its resources and it can no longer be sent to or received from.
     * @param {string} route_id
     */
    static releasePrivateRoute(route_id) {
        const ptr0 = passStringToWasm0(route_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_releasePrivateRoute(ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Respond to an AppCall received over a VeilidUpdate::AppCall.
     *
     * * `call_id` - specifies which call to reply to, and it comes from a VeilidUpdate::AppCall, specifically the VeilidAppCall::id() value.
     * * `message` - is an answer blob to be returned by the remote node's RoutingContext::app_call() function, and may be up to 32768 bytes
     * @param {string} call_id
     * @param {Uint8Array} message
     * @returns {Promise<void>}
     */
    static appCallReply(call_id, message) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_appCallReply(ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Turn on sender privacy, enabling the use of safety routes. This is the default and
     * calling this function is only necessary if you have previously disable safety or used other parameters.
     * Returns a new instance of VeilidRoutingContext - does not mutate.
     *
     * Default values for hop count, stability and sequencing preferences are used.
     *
     * * Hop count default is dependent on config, but is set to 1 extra hop.
     * * Stability default is to choose 'low latency' routes, preferring them over long-term reliability.
     * * Sequencing default is to have no preference for ordered vs unordered message delivery
     *
     * To customize the safety selection in use, use [VeilidRoutingContext::withSafety].
     * @returns {VeilidRoutingContext}
     */
    withDefaultSafety() {
        const ret = wasm.veilidroutingcontext_withDefaultSafety(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return VeilidRoutingContext.__wrap(ret[0]);
    }
    /**
     * Use a custom [SafetySelection]. Can be used to disable safety via [SafetySelection::Unsafe]
     * Returns a new instance of VeilidRoutingContext - does not mutate.
     * @param {SafetySelection} safety_selection
     * @returns {VeilidRoutingContext}
     */
    withSafety(safety_selection) {
        const ret = wasm.veilidroutingcontext_withSafety(this.__wbg_ptr, safety_selection);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return VeilidRoutingContext.__wrap(ret[0]);
    }
    /**
     * Use a specified `Sequencing` preference.
     * Returns a new instance of VeilidRoutingContext - does not mutate.
     * @param {Sequencing} sequencing
     * @returns {VeilidRoutingContext}
     */
    withSequencing(sequencing) {
        const ret = wasm.veilidroutingcontext_withSequencing(this.__wbg_ptr, sequencing);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return VeilidRoutingContext.__wrap(ret[0]);
    }
    /**
     * Get the safety selection in use on this routing context
     * @returns the SafetySelection currently in use if successful.
     * @returns {SafetySelection}
     */
    safety() {
        const ret = wasm.veilidroutingcontext_safety(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * App-level unidirectional message that does not expect any value to be returned.
     *
     * Veilid apps may use this for arbitrary message passing.
     *
     * @param {string} target - can be either a direct node id or a private route.
     * @param {string} message - an arbitrary message blob of up to `32768` bytes.
     */
    appMessage(target_string, message) {
        const ptr0 = passStringToWasm0(target_string, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_appMessage(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * App-level bidirectional call that expects a response to be returned.
     *
     * Veilid apps may use this for arbitrary message passing.
     *
     * @param {string} target_string - can be either a direct node id or a private route.
     * @param {Uint8Array} message - an arbitrary message blob of up to `32768` bytes.
     * @returns {Uint8Array} an answer blob of up to `32768` bytes.
     */
    appCall(target_string, request) {
        const ptr0 = passStringToWasm0(target_string, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(request, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_appCall(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * DHT Records
     * Deterministicly builds the record key for a given schema and owner public key
     * @param {DHTSchema} schema
     * @param {string} owner
     * @param {string | null} [kind]
     * @returns {Promise<string>}
     */
    getDhtRecordKey(schema, owner, kind) {
        const ptr0 = passStringToWasm0(owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(kind) ? 0 : passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_getDhtRecordKey(this.__wbg_ptr, schema, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Creates a new DHT record
     *
     * The record is considered 'open' after the create operation succeeds.
     * * 'schema' - the schema to use when creating the DHT record
     * * 'owner' - optionally specify an owner keypair to use. If you leave this as None then a random one will be generated
     * * 'kind' - specify a cryptosystem kind to use. Normally you will leave this as None to choose the 'best' cryptosystem available.
     * Returns the newly allocated DHT record's key if successful.
     *
     * Note: if you pass in an owner keypair this call is a deterministic! This means that if you try to create a new record for a given owner and schema that already exists it *will* fail.
     * @param {DHTSchema} schema
     * @param {string | null} [owner]
     * @param {string | null} [kind]
     * @returns {Promise<DHTRecordDescriptor>}
     */
    createDhtRecord(schema, owner, kind) {
        var ptr0 = isLikeNone(owner) ? 0 : passStringToWasm0(owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(kind) ? 0 : passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_createDhtRecord(this.__wbg_ptr, schema, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Opens a DHT record at a specific key.
     *
     * Associates a 'default_writer' secret if one is provided to provide writer capability. The
     * writer can be overridden if specified here via the set_dht_value writer.
     *
     * Records may only be opened or created. If a record is re-opened it will use the new writer and routing context
     * ignoring the settings of the last time it was opened. This allows one to open a record a second time
     * without first closing it, which will keep the active 'watches' on the record but change the default writer or
     * safety selection.
     *
     * @returns the DHT record descriptor for the opened record if successful.
     * @param {string} key - key of the DHT record.
     * @param {string} default_writer - Stringified key pair, in the form of `key:secret` where `key` and `secret` are base64Url encoded.
     */
    openDhtRecord(key, default_writer) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(default_writer) ? 0 : passStringToWasm0(default_writer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_openDhtRecord(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Closes a DHT record at a specific key that was opened with create_dht_record or open_dht_record.
     *
     * Closing a record allows you to re-open it with a different routing context
     * @param {string} key
     * @returns {Promise<void>}
     */
    closeDhtRecord(key) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_closeDhtRecord(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Deletes a DHT record at a specific key.
     *
     * If the record is opened, it must be closed before it is deleted.
     * Deleting a record does not delete it from the network, but will remove the storage of the record
     * locally, and will prevent its value from being refreshed on the network by this node.
     * @param {string} key
     * @returns {Promise<void>}
     */
    deleteDhtRecord(key) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_deleteDhtRecord(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Gets the latest value of a subkey.
     *
     * May pull the latest value from the network, but by settings 'force_refresh' you can force a network data refresh.
     *
     * Returns `undefined` if the value subkey has not yet been set.
     * Returns a Uint8Array of `data` if the value subkey has valid data.
     * @param {string} key
     * @param {number} subkey
     * @param {boolean} forceRefresh
     * @returns {Promise<ValueData | undefined>}
     */
    getDhtValue(key, subkey, forceRefresh) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_getDhtValue(this.__wbg_ptr, ptr0, len0, subkey, forceRefresh);
        return ret;
    }
    /**
     * Pushes a changed subkey value to the network.
     * The DHT record must first by opened via open_dht_record or create_dht_record.
     *
     * The writer, if specified, will override the 'default_writer' specified when the record is opened.
     *
     * Returns `undefined` if the value was successfully put.
     * Returns a Uint8Array of `data` if the value put was older than the one available on the network.
     * @param {string} key
     * @param {number} subkey
     * @param {Uint8Array} data
     * @param {string | null} [writer]
     * @returns {Promise<ValueData | undefined>}
     */
    setDhtValue(key, subkey, data, writer) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(writer) ? 0 : passStringToWasm0(writer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_setDhtValue(this.__wbg_ptr, ptr0, len0, subkey, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * Add or update a watch to a DHT value that informs the user via an VeilidUpdate::ValueChange callback when the record has subkeys change.
     * One remote node will be selected to perform the watch and it will offer an expiration time based on a suggestion, and make an attempt to
     * continue to report changes via the callback. Nodes that agree to doing watches will be put on our 'ping' list to ensure they are still around
     * otherwise the watch will be cancelled and will have to be re-watched.
     *
     * There is only one watch permitted per record. If a change to a watch is desired, the previous one will be overwritten.
     * * `key` is the record key to watch. it must first be opened for reading or writing.
     * * `subkeys` is the the range of subkeys to watch. The range must not exceed 512 discrete non-overlapping or adjacent subranges. If no range is specified, this is equivalent to watching the entire range of subkeys.
     * * `expiration` is the desired timestamp of when to automatically terminate the watch, in microseconds. If this value is less than `network.rpc.timeout_ms` milliseconds in the future, this function will return an error immediately.
     * * `count` is the number of times the watch will be sent, maximum. A zero value here is equivalent to a cancellation.
     *
     * Returns a timestamp of when the watch will expire. All watches are guaranteed to expire at some point in the future,
     * and the returned timestamp will be no later than the requested expiration, but -may- be before the requested expiration.
     * If the returned timestamp is zero it indicates that the watch creation or update has failed. In the case of a faild update, the watch is considered cancelled.
     *
     * DHT watches are accepted with the following conditions:
     * * First-come first-served basis for arbitrary unauthenticated readers, up to network.dht.public_watch_limit per record
     * * If a member (either the owner or a SMPL schema member) has opened the key for writing (even if no writing is performed) then the watch will be signed and guaranteed network.dht.member_watch_limit per writer
     *
     * Members can be specified via the SMPL schema and do not need to allocate writable subkeys in order to offer a member watch capability.
     * @param {string} key
     * @param {ValueSubkeyRangeSet | null} [subkeys]
     * @param {string | null} [expiration]
     * @param {number | null} [count]
     * @returns {Promise<string>}
     */
    watchDhtValues(key, subkeys, expiration, count) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(expiration) ? 0 : passStringToWasm0(expiration, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_watchDhtValues(this.__wbg_ptr, ptr0, len0, isLikeNone(subkeys) ? 0 : addToExternrefTable0(subkeys), ptr1, len1, isLikeNone(count) ? 0x100000001 : (count) >>> 0);
        return ret;
    }
    /**
     * Cancels a watch early
     *
     * This is a convenience function that cancels watching all subkeys in a range. The subkeys specified here
     * are subtracted from the watched subkey range. If no range is specified, this is equivalent to cancelling the entire range of subkeys.
     * Only the subkey range is changed, the expiration and count remain the same.
     * If no subkeys remain, the watch is entirely cancelled and will receive no more updates.
     *
     * Returns true if there is any remaining watch for this record
     * Returns false if the entire watch has been cancelled
     * @param {string} key
     * @param {ValueSubkeyRangeSet | null} [subkeys]
     * @returns {Promise<boolean>}
     */
    cancelDhtWatch(key, subkeys) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_cancelDhtWatch(this.__wbg_ptr, ptr0, len0, isLikeNone(subkeys) ? 0 : addToExternrefTable0(subkeys));
        return ret;
    }
    /**
     * Inspects a DHT record for subkey state.
     * This is useful for checking if you should push new subkeys to the network, or retrieve the current state of a record from the network
     * to see what needs updating locally.
     *
     * * `key` is the record key to watch. it must first be opened for reading or writing.
     * * `subkeys` is the the range of subkeys to inspect. The range must not exceed 512 discrete non-overlapping or adjacent subranges.
     *    If no range is specified, this is equivalent to inspecting the entire range of subkeys. In total, the list of subkeys returned will be truncated at 512 elements.
     * * `scope` is what kind of range the inspection has:
     *
     *   - DHTReportScope::Local
     *     Results will be only for a locally stored record.
     *     Useful for seeing what subkeys you have locally and which ones have not been retrieved
     *
     *   - DHTReportScope::SyncGet
     *     Return the local sequence numbers and the network sequence numbers with GetValue fanout parameters
     *     Provides an independent view of both the local sequence numbers and the network sequence numbers for nodes that
     *     would be reached as if the local copy did not exist locally.
     *     Useful for determining if the current local copy should be updated from the network.
     *
     *   - DHTReportScope::SyncSet
     *     Return the local sequence numbers and the network sequence numbers with SetValue fanout parameters
     *     Provides an independent view of both the local sequence numbers and the network sequence numbers for nodes that
     *     would be reached as if the local copy did not exist locally.
     *     Useful for determining if the unchanged local copy should be pushed to the network.
     *
     *   - DHTReportScope::UpdateGet
     *     Return the local sequence numbers and the network sequence numbers with GetValue fanout parameters
     *     Provides an view of both the local sequence numbers and the network sequence numbers for nodes that
     *     would be reached as if a GetValue operation were being performed, including accepting newer values from the network.
     *     Useful for determining which subkeys would change with a GetValue operation
     *
     *   - DHTReportScope::UpdateSet
     *     Return the local sequence numbers and the network sequence numbers with SetValue fanout parameters
     *     Provides an view of both the local sequence numbers and the network sequence numbers for nodes that
     *     would be reached as if a SetValue operation were being performed, including accepting newer values from the network.
     *     This simulates a SetValue with the initial sequence number incremented by 1, like a real SetValue would when updating.
     *     Useful for determine which subkeys would change with an SetValue operation
     *
     * Returns a DHTRecordReport with the subkey ranges that were returned that overlapped the schema, and sequence numbers for each of the subkeys in the range.
     * @param {string} key
     * @param {ValueSubkeyRangeSet | null} [subkeys]
     * @param {DHTReportScope | null} [scope]
     * @returns {Promise<DHTRecordReport>}
     */
    inspectDhtRecord(key, subkeys, scope) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidroutingcontext_inspectDhtRecord(this.__wbg_ptr, ptr0, len0, isLikeNone(subkeys) ? 0 : addToExternrefTable0(subkeys), isLikeNone(scope) ? 0 : addToExternrefTable0(scope));
        return ret;
    }
}

const VeilidTableDBFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_veilidtabledb_free(ptr >>> 0, 1));

export class VeilidTableDB {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        VeilidTableDBFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_veilidtabledb_free(ptr, 0);
    }
    /**
     * If the column count is greater than an existing TableDB's column count,
     * the database will be upgraded to add the missing columns.
     * @param {string} tableName
     * @param {number} columnCount
     */
    constructor(tableName, columnCount) {
        const ptr0 = passStringToWasm0(tableName, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledb_new(ptr0, len0, columnCount);
        this.__wbg_ptr = ret >>> 0;
        VeilidTableDBFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Get or create the TableDB database table.
     * This is called automatically when performing actions on the TableDB.
     * @returns {Promise<void>}
     */
    openTable() {
        const ret = wasm.veilidtabledb_openTable(this.__wbg_ptr);
        return ret;
    }
    /**
     * Delete this TableDB.
     * @returns {Promise<boolean>}
     */
    deleteTable() {
        const ret = wasm.veilidtabledb_deleteTable(this.__wbg_ptr);
        return ret;
    }
    /**
     * Read a key from a column in the TableDB immediately.
     * @param {number} columnId
     * @param {Uint8Array} key
     * @returns {Promise<Uint8Array | undefined>}
     */
    load(columnId, key) {
        const ptr0 = passArray8ToWasm0(key, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledb_load(this.__wbg_ptr, columnId, ptr0, len0);
        return ret;
    }
    /**
     * Store a key with a value in a column in the TableDB.
     * Performs a single transaction immediately.
     * @param {number} columnId
     * @param {Uint8Array} key
     * @param {Uint8Array} value
     * @returns {Promise<void>}
     */
    store(columnId, key, value) {
        const ptr0 = passArray8ToWasm0(key, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(value, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledb_store(this.__wbg_ptr, columnId, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Delete key with from a column in the TableDB.
     * @param {number} columnId
     * @param {Uint8Array} key
     * @returns {Promise<Uint8Array | undefined>}
     */
    delete(columnId, key) {
        const ptr0 = passArray8ToWasm0(key, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledb_delete(this.__wbg_ptr, columnId, ptr0, len0);
        return ret;
    }
    /**
     * Get the list of keys in a column of the TableDB.
     *
     * Returns an array of Uint8Array keys.
     * @param {number} columnId
     * @returns {Promise<Uint8Array[]>}
     */
    getKeys(columnId) {
        const ret = wasm.veilidtabledb_getKeys(this.__wbg_ptr, columnId);
        return ret;
    }
    /**
     * Start a TableDB write transaction.
     * The transaction object must be committed or rolled back before dropping.
     * @returns {Promise<VeilidTableDBTransaction>}
     */
    createTransaction() {
        const ret = wasm.veilidtabledb_createTransaction(this.__wbg_ptr);
        return ret;
    }
}

const VeilidTableDBTransactionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_veilidtabledbtransaction_free(ptr >>> 0, 1));

export class VeilidTableDBTransaction {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(VeilidTableDBTransaction.prototype);
        obj.__wbg_ptr = ptr;
        VeilidTableDBTransactionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        VeilidTableDBTransactionFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_veilidtabledbtransaction_free(ptr, 0);
    }
    /**
     * Don't use this constructor directly.
     * Use `.createTransaction()` on an instance of `VeilidTableDB` instead.
     * @deprecated
     */
    constructor() {
        const ret = wasm.veilidtabledbtransaction_new();
        this.__wbg_ptr = ret >>> 0;
        VeilidTableDBTransactionFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Commit the transaction. Performs all actions atomically.
     * @returns {Promise<void>}
     */
    commit() {
        const ret = wasm.veilidtabledbtransaction_commit(this.__wbg_ptr);
        return ret;
    }
    /**
     * Rollback the transaction. Does nothing to the TableDB.
     */
    rollback() {
        const ret = wasm.veilidtabledbtransaction_rollback(this.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Store a key with a value in a column in the TableDB.
     * Does not modify TableDB until `.commit()` is called.
     * @param {number} col
     * @param {Uint8Array} key
     * @param {Uint8Array} value
     */
    store(col, key, value) {
        const ptr0 = passArray8ToWasm0(key, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(value, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledbtransaction_store(this.__wbg_ptr, col, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Delete key with from a column in the TableDB
     * @param {number} col
     * @param {Uint8Array} key
     */
    deleteKey(col, key) {
        const ptr0 = passArray8ToWasm0(key, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidtabledbtransaction_deleteKey(this.__wbg_ptr, col, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
}

const veilidClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_veilidclient_free(ptr >>> 0, 1));

export class veilidClient {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        veilidClientFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_veilidclient_free(ptr, 0);
    }
    /**
     * @param {VeilidWASMConfig} platformConfig
     * @returns {Promise<void>}
     */
    static initializeCore(platformConfig) {
        const ret = wasm.veilidclient_initializeCore(platformConfig);
        return ret;
    }
    /**
     * Initialize a Veilid node, with the configuration in JSON format
     *
     * Must be called only once at the start of an application
     *
     * @param {UpdateVeilidFunction} update_callback_js - called when internal state of the Veilid node changes, for example, when app-level messages are received, when private routes die and need to be reallocated, or when routing table states change
     * @param {string} json_config - called at startup to supply a JSON configuration object.
     * @param {UpdateVeilidFunction} update_callback_js
     * @param {string} json_config
     * @returns {Promise<void>}
     */
    static startupCore(update_callback_js, json_config) {
        const ptr0 = passStringToWasm0(json_config, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidclient_startupCore(update_callback_js, ptr0, len0);
        return ret;
    }
    /**
     * @param {string} layer
     * @param {VeilidConfigLogLevel} log_level
     */
    static changeLogLevel(layer, log_level) {
        const ptr0 = passStringToWasm0(layer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.veilidclient_changeLogLevel(ptr0, len0, log_level);
    }
    /**
     * @param {string} layer
     * @param {string[]} changes
     */
    static changeLogIgnore(layer, changes) {
        const ptr0 = passStringToWasm0(layer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayJsValueToWasm0(changes, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.veilidclient_changeLogIgnore(ptr0, len0, ptr1, len1);
    }
    /**
     * Shut down Veilid and terminate the API.
     * @returns {Promise<void>}
     */
    static shutdownCore() {
        const ret = wasm.veilidclient_shutdownCore();
        return ret;
    }
    /**
     * Get a full copy of the current state of Veilid.
     * @returns {Promise<VeilidState>}
     */
    static getState() {
        const ret = wasm.veilidclient_getState();
        return ret;
    }
    /**
     * Connect to the network.
     * @returns {Promise<void>}
     */
    static attach() {
        const ret = wasm.veilidclient_attach();
        return ret;
    }
    /**
     * Disconnect from the network.
     * @returns {Promise<void>}
     */
    static detach() {
        const ret = wasm.veilidclient_detach();
        return ret;
    }
    /**
     * Get the current timestamp, in string format
     * @returns {string}
     */
    static now() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.veilidclient_now();
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Execute an 'internal debug command'.
     * @param {string} command
     * @returns {Promise<string>}
     */
    static debug(command) {
        const ptr0 = passStringToWasm0(command, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidclient_debug(ptr0, len0);
        return ret;
    }
    /**
     * Return the cargo package version of veilid-core, in object format.
     * @returns {VeilidVersion}
     */
    static version() {
        const ret = wasm.veilidclient_version();
        return ret;
    }
    /**
     * Return the cargo package version of veilid-core, in string format.
     * @returns {string}
     */
    static versionString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.veilidclient_versionString();
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Return the default veilid configuration, in string format
     * @returns {string}
     */
    static defaultConfig() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.veilidclient_defaultConfig();
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}

const veilidCryptoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_veilidcrypto_free(ptr >>> 0, 1));

export class veilidCrypto {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        veilidCryptoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_veilidcrypto_free(ptr, 0);
    }
    /**
     * @returns {string[]}
     */
    static validCryptoKinds() {
        const ret = wasm.veilidcrypto_validCryptoKinds();
        return ret;
    }
    /**
     * @returns {string}
     */
    static bestCryptoKind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.veilidcrypto_bestCryptoKind();
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {string} secret
     * @returns {string}
     */
    static cachedDh(kind, key, secret) {
        let deferred5_0;
        let deferred5_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len2 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_cachedDh(ptr0, len0, ptr1, len1, ptr2, len2);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {string} secret
     * @returns {string}
     */
    static computeDh(kind, key, secret) {
        let deferred5_0;
        let deferred5_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len2 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_computeDh(ptr0, len0, ptr1, len1, ptr2, len2);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {string} secret
     * @param {Uint8Array} domain
     * @returns {string}
     */
    static generateSharedSecret(kind, key, secret, domain) {
        let deferred6_0;
        let deferred6_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len2 = WASM_VECTOR_LEN;
            const ptr3 = passArray8ToWasm0(domain, wasm.__wbindgen_malloc);
            const len3 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_generateSharedSecret(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
            var ptr5 = ret[0];
            var len5 = ret[1];
            if (ret[3]) {
                ptr5 = 0; len5 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred6_0 = ptr5;
            deferred6_1 = len5;
            return getStringFromWasm0(ptr5, len5);
        } finally {
            wasm.__wbindgen_free(deferred6_0, deferred6_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {number} len
     * @returns {Uint8Array}
     */
    static randomBytes(kind, len) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_randomBytes(ptr0, len0, len);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v2;
    }
    /**
     * @param {string} kind
     * @returns {number}
     */
    static defaultSaltLength(kind) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_defaultSaltLength(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} password
     * @param {Uint8Array} salt
     * @returns {string}
     */
    static hashPassword(kind, password, salt) {
        let deferred5_0;
        let deferred5_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passArray8ToWasm0(password, wasm.__wbindgen_malloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passArray8ToWasm0(salt, wasm.__wbindgen_malloc);
            const len2 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_hashPassword(ptr0, len0, ptr1, len1, ptr2, len2);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} password
     * @param {string} password_hash
     * @returns {boolean}
     */
    static verifyPassword(kind, password, password_hash) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(password, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(password_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_verifyPassword(ptr0, len0, ptr1, len1, ptr2, len2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} password
     * @param {Uint8Array} salt
     * @returns {string}
     */
    static deriveSharedSecret(kind, password, salt) {
        let deferred5_0;
        let deferred5_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passArray8ToWasm0(password, wasm.__wbindgen_malloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passArray8ToWasm0(salt, wasm.__wbindgen_malloc);
            const len2 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_deriveSharedSecret(ptr0, len0, ptr1, len1, ptr2, len2);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @returns {string}
     */
    static randomNonce(kind) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_randomNonce(ptr0, len0);
            var ptr2 = ret[0];
            var len2 = ret[1];
            if (ret[3]) {
                ptr2 = 0; len2 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred3_0 = ptr2;
            deferred3_1 = len2;
            return getStringFromWasm0(ptr2, len2);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @returns {string}
     */
    static randomSharedSecret(kind) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_randomSharedSecret(ptr0, len0);
            var ptr2 = ret[0];
            var len2 = ret[1];
            if (ret[3]) {
                ptr2 = 0; len2 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred3_0 = ptr2;
            deferred3_1 = len2;
            return getStringFromWasm0(ptr2, len2);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {string[]} node_ids
     * @param {Uint8Array} data
     * @param {string[]} signatures
     * @returns {string[] | undefined}
     */
    static verifySignatures(node_ids, data, signatures) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_verifySignatures(node_ids, ptr0, len0, signatures);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * @param {Uint8Array} data
     * @param {string[]} key_pairs
     * @returns {string[]}
     */
    static generateSignatures(data, key_pairs) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_generateSignatures(ptr0, len0, key_pairs);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * @param {string} kind
     * @returns {string}
     */
    static generateKeyPair(kind) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_generateKeyPair(ptr0, len0);
            var ptr2 = ret[0];
            var len2 = ret[1];
            if (ret[3]) {
                ptr2 = 0; len2 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred3_0 = ptr2;
            deferred3_1 = len2;
            return getStringFromWasm0(ptr2, len2);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} data
     * @returns {string}
     */
    static generateHash(kind, data) {
        let deferred4_0;
        let deferred4_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
            const len1 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_generateHash(ptr0, len0, ptr1, len1);
            var ptr3 = ret[0];
            var len3 = ret[1];
            if (ret[3]) {
                ptr3 = 0; len3 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred4_0 = ptr3;
            deferred4_1 = len3;
            return getStringFromWasm0(ptr3, len3);
        } finally {
            wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {string} secret
     * @returns {boolean}
     */
    static validateKeyPair(kind, key, secret) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_validateKeyPair(ptr0, len0, ptr1, len1, ptr2, len2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} data
     * @param {string} hash
     * @returns {boolean}
     */
    static validateHash(kind, data, hash) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_validateHash(ptr0, len0, ptr1, len1, ptr2, len2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * @param {string} kind
     * @param {string} key1
     * @param {string} key2
     * @returns {string}
     */
    static distance(kind, key1, key2) {
        let deferred5_0;
        let deferred5_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(key1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passStringToWasm0(key2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len2 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_distance(ptr0, len0, ptr1, len1, ptr2, len2);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {string} secret
     * @param {Uint8Array} data
     * @returns {string}
     */
    static sign(kind, key, secret, data) {
        let deferred6_0;
        let deferred6_1;
        try {
            const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ptr2 = passStringToWasm0(secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len2 = WASM_VECTOR_LEN;
            const ptr3 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
            const len3 = WASM_VECTOR_LEN;
            const ret = wasm.veilidcrypto_sign(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
            var ptr5 = ret[0];
            var len5 = ret[1];
            if (ret[3]) {
                ptr5 = 0; len5 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred6_0 = ptr5;
            deferred6_1 = len5;
            return getStringFromWasm0(ptr5, len5);
        } finally {
            wasm.__wbindgen_free(deferred6_0, deferred6_1, 1);
        }
    }
    /**
     * @param {string} kind
     * @param {string} key
     * @param {Uint8Array} data
     * @param {string} signature
     * @returns {boolean}
     */
    static verify(kind, key, data, signature) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(signature, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_verify(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * @param {string} kind
     * @returns {number}
     */
    static aeadOverhead(kind) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_aeadOverhead(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} body
     * @param {string} nonce
     * @param {string} shared_secret
     * @param {Uint8Array | null} [associated_data]
     * @returns {Uint8Array}
     */
    static decryptAead(kind, body, nonce, shared_secret, associated_data) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(body, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        var ptr4 = isLikeNone(associated_data) ? 0 : passArray8ToWasm0(associated_data, wasm.__wbindgen_malloc);
        var len4 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_decryptAead(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v6 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v6;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} body
     * @param {string} nonce
     * @param {string} shared_secret
     * @param {Uint8Array | null} [associated_data]
     * @returns {Uint8Array}
     */
    static encryptAead(kind, body, nonce, shared_secret, associated_data) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(body, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        var ptr4 = isLikeNone(associated_data) ? 0 : passArray8ToWasm0(associated_data, wasm.__wbindgen_malloc);
        var len4 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_encryptAead(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v6 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v6;
    }
    /**
     * @param {string} kind
     * @param {Uint8Array} body
     * @param {string} nonce
     * @param {string} shared_secret
     * @returns {Uint8Array}
     */
    static cryptNoAuth(kind, body, nonce, shared_secret) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(body, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(nonce, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(shared_secret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        const ret = wasm.veilidcrypto_cryptNoAuth(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v5 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v5;
    }
    /**
     * Length of a crypto key in bytes
     * @returns {number}
     */
    static get CRYPTO_KEY_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a crypto key in bytes after encoding to base64url
     * @returns {number}
     */
    static get CRYPTO_KEY_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a hash digest in bytes
     * @returns {number}
     */
    static get HASH_DIGEST_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a hash digest in bytes after encoding to base64url
     * @returns {number}
     */
    static get HASH_DIGEST_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a nonce in bytes
     * @returns {number}
     */
    static get NONCE_LENGTH() {
        const ret = wasm.veilidcrypto_NONCE_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a nonce in bytes after encoding to base64url
     * @returns {number}
     */
    static get NONCE_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a crypto key in bytes
     * @returns {number}
     */
    static get PUBLIC_KEY_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a crypto key in bytes after encoding to base64url
     * @returns {number}
     */
    static get PUBLIC_KEY_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a route id in bytes
     * @returns {number}
     */
    static get ROUTE_ID_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a route id in bytes after encoding to base64url
     * @returns {number}
     */
    static get ROUTE_ID_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a secret key in bytes
     * @returns {number}
     */
    static get SECRET_KEY_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a secret key in bytes after encoding to base64url
     * @returns {number}
     */
    static get SECRET_KEY_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a shared secret in bytes
     * @returns {number}
     */
    static get SHARED_SECRET_LENGTH() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a shared secret in bytes after encoding to base64url
     * @returns {number}
     */
    static get SHARED_SECRET_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED();
        return ret >>> 0;
    }
    /**
     * Length of a signature in bytes
     * @returns {number}
     */
    static get SIGNATURE_LENGTH() {
        const ret = wasm.veilidcrypto_SIGNATURE_LENGTH();
        return ret >>> 0;
    }
    /**
     * Length of a signature in bytes after encoding to base64url
     * @returns {number}
     */
    static get SIGNATURE_LENGTH_ENCODED() {
        const ret = wasm.veilidcrypto_SIGNATURE_LENGTH_ENCODED();
        return ret >>> 0;
    }
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);

            } catch (e) {
                if (module.headers.get('Content-Type') != 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else {
                    throw e;
                }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);

    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };

        } else {
            return instance;
        }
    }
}

function __wbg_get_imports() {
    const imports = {};
    imports.wbg = {};
    imports.wbg.__wbg_String_eecc4a11987127d6 = function(arg0, arg1) {
        const ret = String(arg1);
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_bound_f2afc3766d4545cf = function() { return handleError(function (arg0, arg1, arg2, arg3) {
        const ret = IDBKeyRange.bound(arg0, arg1, arg2 !== 0, arg3 !== 0);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_buffer_609cc3eee51ed158 = function(arg0) {
        const ret = arg0.buffer;
        return ret;
    };
    imports.wbg.__wbg_call_672a4d21634d4a24 = function() { return handleError(function (arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_call_7cccdd69e0791ae2 = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.call(arg1, arg2);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_clearTimeout_96804de0ab838f26 = function(arg0) {
        const ret = clearTimeout(arg0);
        return ret;
    };
    imports.wbg.__wbg_close_26fc2e6856d8567a = function(arg0) {
        arg0.close();
    };
    imports.wbg.__wbg_close_2893b7d056a0627d = function() { return handleError(function (arg0) {
        arg0.close();
    }, arguments) };
    imports.wbg.__wbg_code_cfd8f6868bdaed9b = function(arg0) {
        const ret = arg0.code;
        return ret;
    };
    imports.wbg.__wbg_code_f4ec1e6e2e1b0417 = function(arg0) {
        const ret = arg0.code;
        return ret;
    };
    imports.wbg.__wbg_continue_c46c11d3dbe1b030 = function() { return handleError(function (arg0) {
        arg0.continue();
    }, arguments) };
    imports.wbg.__wbg_count_613cb921d67a4f26 = function() { return handleError(function (arg0) {
        const ret = arg0.count();
        return ret;
    }, arguments) };
    imports.wbg.__wbg_count_9dbedee4d2474ff8 = function() { return handleError(function (arg0, arg1) {
        const ret = arg0.count(arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_createObjectStore_e566459f7161f82f = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.createObjectStore(getStringFromWasm0(arg1, arg2));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_crypto_ed58b8e10a292839 = function(arg0) {
        const ret = arg0.crypto;
        return ret;
    };
    imports.wbg.__wbg_data_432d9c3df2630942 = function(arg0) {
        const ret = arg0.data;
        return ret;
    };
    imports.wbg.__wbg_deleteDatabase_b8f234aeb7ad3452 = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.deleteDatabase(getStringFromWasm0(arg1, arg2));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_delete_200677093b4cf756 = function() { return handleError(function (arg0, arg1) {
        const ret = arg0.delete(arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_delete_5ffea89592972463 = function() { return handleError(function (arg0, arg1, arg2) {
        delete arg0[getStringFromWasm0(arg1, arg2)];
    }, arguments) };
    imports.wbg.__wbg_done_769e5ede4b31c67b = function(arg0) {
        const ret = arg0.done;
        return ret;
    };
    imports.wbg.__wbg_entries_3265d4158b33e5dc = function(arg0) {
        const ret = Object.entries(arg0);
        return ret;
    };
    imports.wbg.__wbg_error_7534b8e9a36f1ab4 = function(arg0, arg1) {
        let deferred0_0;
        let deferred0_1;
        try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            console.error(getStringFromWasm0(arg0, arg1));
        } finally {
            wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
        }
    };
    imports.wbg.__wbg_eval_e10dc02e9547f640 = function() { return handleError(function (arg0, arg1) {
        const ret = eval(getStringFromWasm0(arg0, arg1));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_from_2a5d3e218e67aa85 = function(arg0) {
        const ret = Array.from(arg0);
        return ret;
    };
    imports.wbg.__wbg_getItem_17f98dee3b43fa7e = function() { return handleError(function (arg0, arg1, arg2, arg3) {
        const ret = arg1.getItem(getStringFromWasm0(arg2, arg3));
        var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    }, arguments) };
    imports.wbg.__wbg_getRandomValues_bcb4912f16000dc4 = function() { return handleError(function (arg0, arg1) {
        arg0.getRandomValues(arg1);
    }, arguments) };
    imports.wbg.__wbg_getUTCDate_81a922644bdea1c8 = function(arg0) {
        const ret = arg0.getUTCDate();
        return ret;
    };
    imports.wbg.__wbg_getUTCFullYear_a6f9c66b6c8698dd = function(arg0) {
        const ret = arg0.getUTCFullYear();
        return ret;
    };
    imports.wbg.__wbg_getUTCHours_0500625a80f72d27 = function(arg0) {
        const ret = arg0.getUTCHours();
        return ret;
    };
    imports.wbg.__wbg_getUTCMilliseconds_2c3722e9edc6032b = function(arg0) {
        const ret = arg0.getUTCMilliseconds();
        return ret;
    };
    imports.wbg.__wbg_getUTCMinutes_1d5b5b8a363e98f8 = function(arg0) {
        const ret = arg0.getUTCMinutes();
        return ret;
    };
    imports.wbg.__wbg_getUTCMonth_1628c88863ef1084 = function(arg0) {
        const ret = arg0.getUTCMonth();
        return ret;
    };
    imports.wbg.__wbg_getUTCSeconds_0eed426529881daa = function(arg0) {
        const ret = arg0.getUTCSeconds();
        return ret;
    };
    imports.wbg.__wbg_get_67b2ba62fc30de12 = function() { return handleError(function (arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_get_b9b93047fe3cf45b = function(arg0, arg1) {
        const ret = arg0[arg1 >>> 0];
        return ret;
    };
    imports.wbg.__wbg_getwithrefkey_6550b2c093d2eb18 = function(arg0, arg1) {
        const ret = arg0[arg1];
        return ret;
    };
    imports.wbg.__wbg_has_a5ea9117f258a0ec = function() { return handleError(function (arg0, arg1) {
        const ret = Reflect.has(arg0, arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_indexedDB_b1f49280282046f8 = function() { return handleError(function (arg0) {
        const ret = arg0.indexedDB;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    }, arguments) };
    imports.wbg.__wbg_instanceof_ArrayBuffer_e14585432e3737fc = function(arg0) {
        let result;
        try {
            result = arg0 instanceof ArrayBuffer;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_Blob_ca721ef3bdab15d1 = function(arg0) {
        let result;
        try {
            result = arg0 instanceof Blob;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_IdbCursorWithValue_18f39d69ed298f6f = function(arg0) {
        let result;
        try {
            result = arg0 instanceof IDBCursorWithValue;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_IdbDatabase_a3ef009ca00059f9 = function(arg0) {
        let result;
        try {
            result = arg0 instanceof IDBDatabase;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_IdbRequest_4813c3f207666aa4 = function(arg0) {
        let result;
        try {
            result = arg0 instanceof IDBRequest;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_Uint8Array_17156bcf118086a9 = function(arg0) {
        let result;
        try {
            result = arg0 instanceof Uint8Array;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_instanceof_Window_def73ea0955fc569 = function(arg0) {
        let result;
        try {
            result = arg0 instanceof Window;
        } catch (_) {
            result = false;
        }
        const ret = result;
        return ret;
    };
    imports.wbg.__wbg_isArray_a1eab7e0d067391b = function(arg0) {
        const ret = Array.isArray(arg0);
        return ret;
    };
    imports.wbg.__wbg_isSafeInteger_343e2beeeece1bb0 = function(arg0) {
        const ret = Number.isSafeInteger(arg0);
        return ret;
    };
    imports.wbg.__wbg_iterator_9a24c88df860dc65 = function() {
        const ret = Symbol.iterator;
        return ret;
    };
    imports.wbg.__wbg_key_29fefecef430db96 = function() { return handleError(function (arg0) {
        const ret = arg0.key;
        return ret;
    }, arguments) };
    imports.wbg.__wbg_length_52b6c4580c5ec934 = function(arg0) {
        const ret = arg0.length;
        return ret;
    };
    imports.wbg.__wbg_length_a446193dc22c12f8 = function(arg0) {
        const ret = arg0.length;
        return ret;
    };
    imports.wbg.__wbg_length_e2d2a49132c1b256 = function(arg0) {
        const ret = arg0.length;
        return ret;
    };
    imports.wbg.__wbg_localStorage_1406c99c39728187 = function() { return handleError(function (arg0) {
        const ret = arg0.localStorage;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    }, arguments) };
    imports.wbg.__wbg_log_66cd85cbab70b1ab = function(arg0, arg1) {
        let deferred0_0;
        let deferred0_1;
        try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            console.log(getStringFromWasm0(arg0, arg1));
        } finally {
            wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
        }
    };
    imports.wbg.__wbg_log_9a52e54a8db8d0ca = function(arg0, arg1) {
        console.log(getStringFromWasm0(arg0, arg1));
    };
    imports.wbg.__wbg_log_c3cd5ae66eda2b40 = function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
        let deferred0_0;
        let deferred0_1;
        try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            console.log(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3), getStringFromWasm0(arg4, arg5), getStringFromWasm0(arg6, arg7));
        } finally {
            wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
        }
    };
    imports.wbg.__wbg_lowerBound_bba8bb913d04a3b5 = function() { return handleError(function (arg0) {
        const ret = IDBKeyRange.lowerBound(arg0);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_mark_133a02e89a5a1a0a = function(arg0, arg1) {
        performance.mark(getStringFromWasm0(arg0, arg1));
    };
    imports.wbg.__wbg_measure_b215274d11c20fc0 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
        let deferred0_0;
        let deferred0_1;
        let deferred1_0;
        let deferred1_1;
        try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            deferred1_0 = arg2;
            deferred1_1 = arg3;
            performance.measure(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3));
        } finally {
            wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }, arguments) };
    imports.wbg.__wbg_msCrypto_0a36e2ec3a343d26 = function(arg0) {
        const ret = arg0.msCrypto;
        return ret;
    };
    imports.wbg.__wbg_new0_f788a2397c7ca929 = function() {
        const ret = new Date();
        return ret;
    };
    imports.wbg.__wbg_new_23a2665fac83c611 = function(arg0, arg1) {
        try {
            var state0 = {a: arg0, b: arg1};
            var cb0 = (arg0, arg1) => {
                const a = state0.a;
                state0.a = 0;
                try {
                    return __wbg_adapter_458(a, state0.b, arg0, arg1);
                } finally {
                    state0.a = a;
                }
            };
            const ret = new Promise(cb0);
            return ret;
        } finally {
            state0.a = state0.b = 0;
        }
    };
    imports.wbg.__wbg_new_405e22f390576ce2 = function() {
        const ret = new Object();
        return ret;
    };
    imports.wbg.__wbg_new_78feb108b6472713 = function() {
        const ret = new Array();
        return ret;
    };
    imports.wbg.__wbg_new_8a6f238a6ece86ea = function() {
        const ret = new Error();
        return ret;
    };
    imports.wbg.__wbg_new_92c54fc74574ef55 = function() { return handleError(function (arg0, arg1) {
        const ret = new WebSocket(getStringFromWasm0(arg0, arg1));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_new_a12002a7f91c75be = function(arg0) {
        const ret = new Uint8Array(arg0);
        return ret;
    };
    imports.wbg.__wbg_newnoargs_105ed471475aaf50 = function(arg0, arg1) {
        const ret = new Function(getStringFromWasm0(arg0, arg1));
        return ret;
    };
    imports.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(arg0, arg1, arg2) {
        const ret = new Uint8Array(arg0, arg1 >>> 0, arg2 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_newwithlength_a381634e90c276d4 = function(arg0) {
        const ret = new Uint8Array(arg0 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_newwithstrsequence_6e9d6479e1cf978d = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = new WebSocket(getStringFromWasm0(arg0, arg1), arg2);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_next_25feadfc0913fea9 = function(arg0) {
        const ret = arg0.next;
        return ret;
    };
    imports.wbg.__wbg_next_6574e1a8a62d1055 = function() { return handleError(function (arg0) {
        const ret = arg0.next();
        return ret;
    }, arguments) };
    imports.wbg.__wbg_node_02999533c4ea02e3 = function(arg0) {
        const ret = arg0.node;
        return ret;
    };
    imports.wbg.__wbg_now_807e54c39636c349 = function() {
        const ret = Date.now();
        return ret;
    };
    imports.wbg.__wbg_objectStoreNames_9bb1ab04a7012aaf = function(arg0) {
        const ret = arg0.objectStoreNames;
        return ret;
    };
    imports.wbg.__wbg_objectStore_21878d46d25b64b6 = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.objectStore(getStringFromWasm0(arg1, arg2));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_openCursor_238e247d18bde2cd = function() { return handleError(function (arg0) {
        const ret = arg0.openCursor();
        return ret;
    }, arguments) };
    imports.wbg.__wbg_openCursor_f4b061aa6d804b93 = function() { return handleError(function (arg0, arg1) {
        const ret = arg0.openCursor(arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_open_88b1390d99a7c691 = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.open(getStringFromWasm0(arg1, arg2));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_open_e0c0b2993eb596e1 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
        const ret = arg0.open(getStringFromWasm0(arg1, arg2), arg3 >>> 0);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_parse_def2e24ef1252aff = function() { return handleError(function (arg0, arg1) {
        const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_process_5c1d670bc53614b8 = function(arg0) {
        const ret = arg0.process;
        return ret;
    };
    imports.wbg.__wbg_push_737cfc8c1432c2c6 = function(arg0, arg1) {
        const ret = arg0.push(arg1);
        return ret;
    };
    imports.wbg.__wbg_put_066faa31a6a88f5b = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.put(arg1, arg2);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_queueMicrotask_97d92b4fcc8a61c5 = function(arg0) {
        queueMicrotask(arg0);
    };
    imports.wbg.__wbg_queueMicrotask_d3219def82552485 = function(arg0) {
        const ret = arg0.queueMicrotask;
        return ret;
    };
    imports.wbg.__wbg_randomFillSync_ab2cfe79ebbf2740 = function() { return handleError(function (arg0, arg1) {
        arg0.randomFillSync(arg1);
    }, arguments) };
    imports.wbg.__wbg_readyState_7ef6e63c349899ed = function(arg0) {
        const ret = arg0.readyState;
        return ret;
    };
    imports.wbg.__wbg_reason_49f1cede8bcf23dd = function(arg0, arg1) {
        const ret = arg1.reason;
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_require_79b1e9274cde3c87 = function() { return handleError(function () {
        const ret = module.require;
        return ret;
    }, arguments) };
    imports.wbg.__wbg_resolve_4851785c9c5f573d = function(arg0) {
        const ret = Promise.resolve(arg0);
        return ret;
    };
    imports.wbg.__wbg_result_f29afabdf2c05826 = function() { return handleError(function (arg0) {
        const ret = arg0.result;
        return ret;
    }, arguments) };
    imports.wbg.__wbg_send_0293179ba074ffb4 = function() { return handleError(function (arg0, arg1, arg2) {
        arg0.send(getStringFromWasm0(arg1, arg2));
    }, arguments) };
    imports.wbg.__wbg_send_fc0c204e8a1757f4 = function() { return handleError(function (arg0, arg1, arg2) {
        arg0.send(getArrayU8FromWasm0(arg1, arg2));
    }, arguments) };
    imports.wbg.__wbg_setItem_212ecc915942ab0a = function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
        arg0.setItem(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
    }, arguments) };
    imports.wbg.__wbg_setTime_8afa2faa26e7eb59 = function(arg0, arg1) {
        const ret = arg0.setTime(arg1);
        return ret;
    };
    imports.wbg.__wbg_setTimeout_eefe7f4c234b0c6b = function() { return handleError(function (arg0, arg1) {
        const ret = setTimeout(arg0, arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_set_37837023f3d740e8 = function(arg0, arg1, arg2) {
        arg0[arg1 >>> 0] = arg2;
    };
    imports.wbg.__wbg_set_3807d5f0bfc24aa7 = function(arg0, arg1, arg2) {
        arg0[arg1] = arg2;
    };
    imports.wbg.__wbg_set_3f1d0b984ed272ed = function(arg0, arg1, arg2) {
        arg0[arg1] = arg2;
    };
    imports.wbg.__wbg_set_65595bdd868b3009 = function(arg0, arg1, arg2) {
        arg0.set(arg1, arg2 >>> 0);
    };
    imports.wbg.__wbg_setbinaryType_92fa1ffd873b327c = function(arg0, arg1) {
        arg0.binaryType = __wbindgen_enum_BinaryType[arg1];
    };
    imports.wbg.__wbg_setonclose_14fc475a49d488fc = function(arg0, arg1) {
        arg0.onclose = arg1;
    };
    imports.wbg.__wbg_setoncomplete_4d19df0dadb7c4d4 = function(arg0, arg1) {
        arg0.oncomplete = arg1;
    };
    imports.wbg.__wbg_setonerror_8639efe354b947cd = function(arg0, arg1) {
        arg0.onerror = arg1;
    };
    imports.wbg.__wbg_setonerror_b0d9d723b8fddbbb = function(arg0, arg1) {
        arg0.onerror = arg1;
    };
    imports.wbg.__wbg_setonerror_d7e3056cc6e56085 = function(arg0, arg1) {
        arg0.onerror = arg1;
    };
    imports.wbg.__wbg_setonmessage_6eccab530a8fb4c7 = function(arg0, arg1) {
        arg0.onmessage = arg1;
    };
    imports.wbg.__wbg_setonopen_2da654e1f39745d5 = function(arg0, arg1) {
        arg0.onopen = arg1;
    };
    imports.wbg.__wbg_setonsuccess_afa464ee777a396d = function(arg0, arg1) {
        arg0.onsuccess = arg1;
    };
    imports.wbg.__wbg_setonupgradeneeded_fcf7ce4f2eb0cb5f = function(arg0, arg1) {
        arg0.onupgradeneeded = arg1;
    };
    imports.wbg.__wbg_stack_0ed75d68575b0f3c = function(arg0, arg1) {
        const ret = arg1.stack;
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_static_accessor_GLOBAL_88a902d13a557d07 = function() {
        const ret = typeof global === 'undefined' ? null : global;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0 = function() {
        const ret = typeof globalThis === 'undefined' ? null : globalThis;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_SELF_37c5d418e4bf5819 = function() {
        const ret = typeof self === 'undefined' ? null : self;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_WINDOW_5de37043a91a9c40 = function() {
        const ret = typeof window === 'undefined' ? null : window;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_subarray_aa9065fa9dc5df96 = function(arg0, arg1, arg2) {
        const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_target_0a62d9d79a2a1ede = function(arg0) {
        const ret = arg0.target;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_then_44b73946d2fb3e7d = function(arg0, arg1) {
        const ret = arg0.then(arg1);
        return ret;
    };
    imports.wbg.__wbg_transaction_84bc88683956ea8b = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.transaction(getStringFromWasm0(arg1, arg2));
        return ret;
    }, arguments) };
    imports.wbg.__wbg_transaction_d6d07c3c9963c49e = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.transaction(arg1, __wbindgen_enum_IdbTransactionMode[arg2]);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_type_16f2b8031796512f = function(arg0, arg1) {
        const ret = arg1.type;
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_url_ce9ab75bf9627ae4 = function(arg0, arg1) {
        const ret = arg1.url;
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_value_68c4e9a54bb7fd5e = function() { return handleError(function (arg0) {
        const ret = arg0.value;
        return ret;
    }, arguments) };
    imports.wbg.__wbg_value_cd1ffa7b1ab794f1 = function(arg0) {
        const ret = arg0.value;
        return ret;
    };
    imports.wbg.__wbg_veilidtabledbtransaction_new = function(arg0) {
        const ret = VeilidTableDBTransaction.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_version_a70a33e5bbc6d6db = function(arg0) {
        const ret = arg0.version;
        return ret;
    };
    imports.wbg.__wbg_versions_c71aa1626a93e0a1 = function(arg0) {
        const ret = arg0.versions;
        return ret;
    };
    imports.wbg.__wbg_wasClean_605b4fd66d44354a = function(arg0) {
        const ret = arg0.wasClean;
        return ret;
    };
    imports.wbg.__wbindgen_bigint_from_i64 = function(arg0) {
        const ret = arg0;
        return ret;
    };
    imports.wbg.__wbindgen_bigint_from_u64 = function(arg0) {
        const ret = BigInt.asUintN(64, arg0);
        return ret;
    };
    imports.wbg.__wbindgen_bigint_get_as_i64 = function(arg0, arg1) {
        const v = arg1;
        const ret = typeof(v) === 'bigint' ? v : undefined;
        getDataViewMemory0().setBigInt64(arg0 + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
    };
    imports.wbg.__wbindgen_boolean_get = function(arg0) {
        const v = arg0;
        const ret = typeof(v) === 'boolean' ? (v ? 1 : 0) : 2;
        return ret;
    };
    imports.wbg.__wbindgen_cb_drop = function(arg0) {
        const obj = arg0.original;
        if (obj.cnt-- == 1) {
            obj.a = 0;
            return true;
        }
        const ret = false;
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper15659 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 3200, __wbg_adapter_55);
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper15941 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 3250, __wbg_adapter_58);
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper15942 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 3250, __wbg_adapter_61);
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper16246 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 3306, __wbg_adapter_64);
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper16310 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 3322, __wbg_adapter_67);
        return ret;
    };
    imports.wbg.__wbindgen_closure_wrapper7550 = function(arg0, arg1, arg2) {
        const ret = makeMutClosure(arg0, arg1, 1471, __wbg_adapter_52);
        return ret;
    };
    imports.wbg.__wbindgen_debug_string = function(arg0, arg1) {
        const ret = debugString(arg1);
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbindgen_error_new = function(arg0, arg1) {
        const ret = new Error(getStringFromWasm0(arg0, arg1));
        return ret;
    };
    imports.wbg.__wbindgen_in = function(arg0, arg1) {
        const ret = arg0 in arg1;
        return ret;
    };
    imports.wbg.__wbindgen_init_externref_table = function() {
        const table = wasm.__wbindgen_export_4;
        const offset = table.grow(4);
        table.set(0, undefined);
        table.set(offset + 0, undefined);
        table.set(offset + 1, null);
        table.set(offset + 2, true);
        table.set(offset + 3, false);
        ;
    };
    imports.wbg.__wbindgen_is_bigint = function(arg0) {
        const ret = typeof(arg0) === 'bigint';
        return ret;
    };
    imports.wbg.__wbindgen_is_function = function(arg0) {
        const ret = typeof(arg0) === 'function';
        return ret;
    };
    imports.wbg.__wbindgen_is_null = function(arg0) {
        const ret = arg0 === null;
        return ret;
    };
    imports.wbg.__wbindgen_is_object = function(arg0) {
        const val = arg0;
        const ret = typeof(val) === 'object' && val !== null;
        return ret;
    };
    imports.wbg.__wbindgen_is_string = function(arg0) {
        const ret = typeof(arg0) === 'string';
        return ret;
    };
    imports.wbg.__wbindgen_is_undefined = function(arg0) {
        const ret = arg0 === undefined;
        return ret;
    };
    imports.wbg.__wbindgen_jsval_eq = function(arg0, arg1) {
        const ret = arg0 === arg1;
        return ret;
    };
    imports.wbg.__wbindgen_jsval_loose_eq = function(arg0, arg1) {
        const ret = arg0 == arg1;
        return ret;
    };
    imports.wbg.__wbindgen_memory = function() {
        const ret = wasm.memory;
        return ret;
    };
    imports.wbg.__wbindgen_number_get = function(arg0, arg1) {
        const obj = arg1;
        const ret = typeof(obj) === 'number' ? obj : undefined;
        getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
    };
    imports.wbg.__wbindgen_number_new = function(arg0) {
        const ret = arg0;
        return ret;
    };
    imports.wbg.__wbindgen_string_get = function(arg0, arg1) {
        const obj = arg1;
        const ret = typeof(obj) === 'string' ? obj : undefined;
        var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
        const ret = getStringFromWasm0(arg0, arg1);
        return ret;
    };
    imports.wbg.__wbindgen_throw = function(arg0, arg1) {
        throw new Error(getStringFromWasm0(arg0, arg1));
    };

    return imports;
}

function __wbg_init_memory(imports, memory) {

}

function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    __wbg_init.__wbindgen_wasm_module = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;


    wasm.__wbindgen_start();
    return wasm;
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (typeof module !== 'undefined') {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();

    __wbg_init_memory(imports);

    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }

    const instance = new WebAssembly.Instance(module, imports);

    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (typeof module_or_path !== 'undefined') {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (typeof module_or_path === 'undefined') {
        module_or_path = new URL('veilid_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    __wbg_init_memory(imports);

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync };
export default __wbg_init;
